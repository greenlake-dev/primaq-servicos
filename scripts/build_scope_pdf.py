#!/usr/bin/env python3
"""Build the six-page PRIMAQ scope as a native, selectable-text PDF.

Run from any directory:
    python3 scripts/build_scope_pdf.py

Dependencies: reportlab, Pillow, fonttools, Brotli.
No browser, external downloads, or runtime website dependencies are needed.
"""

from __future__ import annotations

import argparse
from io import BytesIO
import tempfile
from pathlib import Path

from fontTools.ttLib import TTFont as SourceFont
from fontTools.varLib.instancer import instantiateVariableFont
from PIL import Image
from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.utils import ImageReader
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas
from reportlab.platypus import Paragraph


ROOT = Path(__file__).resolve().parents[1]
DEFAULT_OUTPUT = ROOT / "docs" / "PRIMAQ-Servicos-Proposta.pdf"
PANEL_URL = "https://greenlake-dev.github.io/primaq-servicos/"
W, H = A4
M = 42
CW = W - 2 * M
RED = colors.HexColor("#A71930")
INK = colors.HexColor("#1E1E1D")
MUTED = colors.HexColor("#62686A")
LINE = colors.HexColor("#D8DAD8")
PAPER = colors.HexColor("#F3F3F0")
RED_TINT = colors.HexColor("#F8ECEE")
WHITE = colors.white


def register_fonts(work_dir: Path) -> None:
    """Instantiate the same variable Open Sans used by the approved site."""
    source = ROOT / "assets" / "open-sans-latin.woff2"
    for weight, name in ((400, "OpenSans"), (600, "OpenSans-Semibold"),
                         (700, "OpenSans-Bold"), (800, "OpenSans-ExtraBold")):
        font = SourceFont(source)
        static = instantiateVariableFont(font, {"wght": weight}, inplace=True)
        # ReportLab identifies embedded faces by their PostScript name.
        # Variable-font instances must not retain a shared Regular face name.
        subfamily = {400: "Regular", 600: "Semibold", 700: "Bold", 800: "ExtraBold"}[weight]
        names = {1: "Open Sans", 2: subfamily, 4: f"Open Sans {subfamily}",
                 6: f"OpenSans-{subfamily}", 16: "Open Sans", 17: subfamily}
        for record in static["name"].names:
            if record.nameID in names:
                record.string = names[record.nameID].encode(record.getEncoding())
        static.flavor = None
        target = work_dir / f"OpenSans-{weight}.ttf"
        static.save(target)
        pdfmetrics.registerFont(TTFont(name, str(target)))
    pdfmetrics.registerFontFamily(
        "OpenSans", normal="OpenSans", bold="OpenSans-Bold",
        italic="OpenSans", boldItalic="OpenSans-Bold",
    )


class ScopePDF:
    def __init__(self, output: Path):
        output.parent.mkdir(parents=True, exist_ok=True)
        self.c = canvas.Canvas(str(output), pagesize=A4, pageCompression=1,
                               invariant=1, initialFontName="OpenSans")
        self.c.setTitle("PRIMAQ | Gestão de Serviços | Escopo de Power BI")
        self.c.setSubject("Jornada de análise, regras de negócio e implantação")
        self.c.setAuthor("")
        self.c.setCreator("PRIMAQ Serviços / ReportLab")
        self.c.setViewerPreference("DisplayDocTitle", "true")
        self.logo = ImageReader(str(ROOT / "assets" / "logo-header.png"))
        self.photo = Image.open(ROOT / "assets" / "Axial-FLow_em_campo_colhendo.webp")
        # Encode the existing photograph efficiently without changing its crop
        # or visual content; this keeps the downloadable document compact.
        encoded_photo = BytesIO()
        self.photo.convert("RGB").save(encoded_photo, format="JPEG", quality=92, optimize=True)
        encoded_photo.seek(0)
        self.photo_reader = ImageReader(encoded_photo)
        self.paragraphs: list[tuple[int, str, float, float, float, float]] = []
        self.page = 0

    def rect(self, x, top, width, height, fill):
        self.c.setFillColor(fill)
        self.c.rect(x, H - top - height, width, height, fill=1, stroke=0)

    def line(self, x1, top1, x2, top2, color=LINE, width=0.7):
        self.c.setStrokeColor(color)
        self.c.setLineWidth(width)
        self.c.line(x1, H - top1, x2, H - top2)

    def text(self, x, top, value, size=11, font="OpenSans", color=INK, align="left"):
        self.c.setFillColor(color)
        self.c.setFont(font, size)
        baseline = H - top - size
        if align == "right":
            self.c.drawRightString(x, baseline, value)
        elif align == "center":
            self.c.drawCentredString(x, baseline, value)
        else:
            self.c.drawString(x, baseline, value)

    def para(self, x, top, value, width=CW, size=11, leading=15.5,
             color=INK, font="OpenSans", max_height=None):
        style = ParagraphStyle(
            "body", fontName=font, fontSize=size, leading=leading,
            textColor=color, alignment=TA_LEFT, spaceAfter=0,
            splitLongWords=False, allowWidows=0, allowOrphans=0,
        )
        p = Paragraph(value, style)
        _, height = p.wrap(width, 1000)
        if max_height is not None and height > max_height + 0.1:
            raise ValueError(f"Page {self.page}: text exceeds allocated height: {value}")
        if top + height > 783:
            raise ValueError(f"Page {self.page}: paragraph enters footer: {value}")
        self.paragraphs.append((self.page, value, x, top, width, height))
        p.drawOn(self.c, x, H - top - height)
        return height

    def arrow(self, x, top, length=20, color=RED, width=1.2):
        self.line(x, top, x + length, top, color, width)
        self.line(x + length - 4, top - 4, x + length, top, color, width)
        self.line(x + length - 4, top + 4, x + length, top, color, width)

    def photo_fill(self, x, top, width, height):
        iw, ih = self.photo.size
        scale = max(width / iw, height / ih)
        dw, dh = iw * scale, ih * scale
        self.c.saveState()
        clip = self.c.beginPath()
        clip.rect(x, H - top - height, width, height)
        self.c.clipPath(clip, stroke=0, fill=0)
        self.c.drawImage(self.photo_reader, x + (width - dw) / 2,
                         H - top - height + (height - dh) / 2,
                         width=dw, height=dh)
        self.c.restoreState()

    def header(self, title, bookmark):
        self.page += 1
        self.c.bookmarkPage(bookmark)
        self.c.addOutlineEntry(title, bookmark, level=0, closed=False)
        self.rect(0, 0, W, 56, INK)
        self.c.drawImage(self.logo, M, H - 36.3, width=145, height=17,
                         mask="auto")
        self.text(W - M, 22.5, "SERVIÇOS / POWER BI", 9,
                  "OpenSans-Semibold", WHITE, "right")

    def footer(self):
        self.line(M, 792, W - M, 792)
        self.text(M, 805, "PRIMAQ AGRÍCOLA  /  ESCOPO DE SERVIÇOS", 8.3,
                  "OpenSans-Semibold", MUTED)
        self.text(W - M, 803.5, f"{self.page:02d} / 06", 10,
                  "OpenSans-Semibold", INK, "right")
        self.c.showPage()

    def title(self, lines, top=88, size=31):
        for i, value in enumerate(lines):
            self.text(M, top + i * (size + 5), value, size,
                      "OpenSans-ExtraBold", INK)

    def cover(self):
        self.header("Gestão de Serviços", "capa")
        self.photo_fill(0, 56, W, 365)
        # One translucent shape keeps the photographed machine legible and
        # avoids stitching artifacts between overlapping transparency strips.
        self.c.saveState()
        self.c.setFillColor(INK)
        self.c.setFillAlpha(0.46)
        self.c.rect(0, H - 421, W, 365, fill=1, stroke=0)
        self.c.restoreState()
        self.text(M, 96, "GESTÃO DE", 44, "OpenSans-ExtraBold", WHITE)
        self.text(M, 145, "SERVIÇOS.", 44, "OpenSans-ExtraBold", WHITE)
        self.para(M, 221,
                  "Da receita da filial à ordem de serviço que explica o resultado da oficina.",
                  width=254, size=12, leading=17.2, color=WHITE)
        self.rect(M, 316, 162, 33, RED)
        self.text(M + 13, 326, "ESCOPO DE POWER BI", 9.6,
                  "OpenSans-Bold", WHITE)
        self.rect(0, 421, W, 8, RED)

        self.text(M, 455, "Decidir com contexto.", 23, "OpenSans-Bold")
        rows = [
            (507, "Diretoria", "A receita cobre a estrutura de Serviços em Matriz e Tailândia?"),
            (579, "Gerência de Serviços", "Qual filial ou técnico explica a variação do resultado?"),
            (651, "Liderança da oficina", "Quais OS exigem atenção e quanto ainda está pendente de faturamento?"),
        ]
        for top, role, question in rows:
            self.line(M, top - 10, W - M, top - 10)
            self.para(M, top, role, width=149, size=11, leading=15.2,
                      color=RED, font="OpenSans-Bold")
            self.para(M + 178, top, question, width=CW - 178,
                      size=11.5, leading=16.5, max_height=51)
        self.text(M, 748, "MATRIZ E TAILÂNDIA", 10, "OpenSans-Semibold", MUTED)
        self.footer()

    def journey(self):
        self.header("Quatro visões, uma investigação", "jornada")
        self.title(["DA RECEITA À", "ORDEM DE SERVIÇO."])
        self.para(M, 174,
                  "Uma leitura contínua do departamento. O contexto de filial e técnico acompanha o aprofundamento.",
                  size=11.5, leading=16.5, max_height=34)

        x = M + 73
        width = CW - 73
        steps = [
            (234, "01", "Visão executiva"),
            (342, "02", "Equilíbrio por filial"),
            (508, "03", "Equipe técnica"),
            (612, "04", "Ordens de serviço"),
        ]
        for top, number, heading in steps:
            self.text(M, top - 2, number, 29, "OpenSans-ExtraBold", RED)
            self.text(x, top, heading, 15, "OpenSans-Bold")
            self.line(x, top - 13, W - M, top - 13)
        self.para(x, 260,
                  "Compare receita, resultado, ponto de equilíbrio e provisão. No histórico, veja quando a receita passa a cobrir a estrutura.",
                  width=width, size=11, leading=15.5, max_height=48)
        self.para(x, 368,
                  "Em Tailândia, R$ 132 mil de receita frente a R$ 140 mil de equilíbrio. Faltam R$ 8 mil de receita para cobrir a estrutura.",
                  width=width, size=11, leading=15.5, max_height=48)

        bar_x, bar_y, bar_w = x, 436, width - 118
        self.rect(bar_x, bar_y, bar_w, 10, PAPER)
        self.rect(bar_x, bar_y, bar_w * 132 / 140, 10, RED)
        self.line(bar_x + bar_w, bar_y - 5, bar_x + bar_w, bar_y + 16, INK, 1)
        self.text(bar_x, 454, "Receita: R$ 132 mil", 10.5, "OpenSans-Semibold", RED)
        self.text(W - M, 432, "R$ 140 mil", 13, "OpenSans-Bold", INK, "right")
        self.text(W - M, 452, "equilíbrio", 10.5, "OpenSans", MUTED, "right")
        self.text(x, 477, "Exemplos financeiros com valores fictícios para validação.",
                  9.4, "OpenSans", MUTED)

        self.para(x, 534,
                  "Selecione um técnico para analisar receita, custos e despesas, resultado e carteira atribuídos a ele. O filtro segue com a navegação.",
                  width=width, size=11, leading=15.5, max_height=48)
        self.para(x, 638,
                  "Filtre por status ou busque pelo número. Na ficha, confira o valor aprovado, o faturamento parcial e o saldo a faturar.",
                  width=width, size=11, leading=15.5, max_height=48)

        self.rect(M, 716, CW, 49, INK)
        self.text(M + 18, 730, "FILIAL", 11, "OpenSans-Bold", WHITE)
        self.arrow(M + 102, 742, 29, WHITE)
        self.text(M + 157, 730, "TÉCNICO", 11, "OpenSans-Bold", WHITE)
        self.arrow(M + 266, 742, 29, WHITE)
        self.text(M + 322, 730, "ORDEM DE SERVIÇO", 11, "OpenSans-Bold", WHITE)
        self.footer()

    def financials(self):
        self.header("Resultado e ponto de equilíbrio", "resultado")
        self.title(["O EQUILÍBRIO", "EM NÚMEROS."])
        self.para(M, 174,
                  "A receita precisa cobrir os gastos da operação. A margem de contribuição transforma essa receita em resultado.",
                  size=11.5, leading=16.5, max_height=34)
        self.text(M, 223, "Consolidado / novembro de 2026", 11,
                  "OpenSans-Semibold")

        y = 267
        self.rect(M, y, CW, 29, INK)
        self.text(M + 14, y + 7, "Formação do resultado", 10.8, "OpenSans-Bold", WHITE)
        self.text(W - M - 14, y + 7, "Valor", 10.8, "OpenSans-Bold", WHITE, "right")
        rows = [
            ("Receita líquida de serviços", "R$ 352.000", WHITE, 36),
            ("Custos e despesas variáveis", "− R$ 140.800", WHITE, 36),
            ("Margem de contribuição", "R$ 211.200 / 60%", PAPER, 36),
            ("Custos e despesas fixos", "− R$ 192.000", WHITE, 36),
            ("Resultado gerencial", "R$ 19.200", RED_TINT, 39),
        ]
        y += 29
        for i, (label, value, bg, height) in enumerate(rows):
            self.rect(M, y, CW, height, bg)
            self.text(M + 14, y + 10, label, 11,
                      "OpenSans-Bold" if i == 4 else "OpenSans")
            self.text(W - M - 14, y + 9, value, 12,
                      "OpenSans-Bold" if i == 4 else "OpenSans-Semibold",
                      RED if i == 4 else INK, "right")
            self.line(M, y + height, W - M, y + height)
            y += height

        self.text(M, 508, "Receita para cobrir a estrutura", 12, "OpenSans-Bold")
        self.text(M, 530, "R$ 192 mil ÷ 60% = R$ 320 mil", 24,
                  "OpenSans-ExtraBold", RED)
        self.text(M, 564, "Custos fixos ÷ margem de contribuição = ponto de equilíbrio", 10.5,
                  "OpenSans", MUTED)
        self.para(M, 591,
                  "A receita de <b>R$ 352 mil</b> supera o equilíbrio em <b>R$ 32 mil</b>. "
                  "Essa diferença, multiplicada por 60%, produz <b>R$ 19,2 mil</b> de resultado gerencial.",
                  size=11, leading=15.5, max_height=47)
        self.line(M, 641, W - M, 641)
        col_w = (CW - 28) / 2
        self.text(M, 658, "Contas e competência", 11, "OpenSans-Bold")
        self.para(M, 681,
                  "Controladoria confirma contas fixas e variáveis, deduções e competência da receita. "
                  "Margem percentual nula ou negativa: equilíbrio <b>não aplicável</b>.",
                  width=col_w, size=10.5, leading=14.5, max_height=88)
        self.text(M + col_w + 28, 658, "Atribuição por técnico", 11, "OpenSans-Bold")
        self.para(M + col_w + 28, 681,
                  "Serviços e Controladoria definem a atribuição de receita e custos nas OS com vários técnicos. "
                  "O total atribuído deve conciliar com a filial.",
                  width=col_w, size=10.5, leading=14.5, max_height=88)
        self.footer()

    def data_and_portfolio(self):
        self.header("Dados e provisão da carteira", "dados")
        self.title(["DO SOLUTION", "AO POWER BI."])
        self.para(M, 174, "Uma base comum para receita, gastos e carteira.",
                  size=11.5, leading=16.5)

        col_w, gap = (CW - 38) / 3, 19
        stages = [
            ("Solution", "OS e itens aprovados.<br/>Documentos de faturamento.<br/>Custos e vínculos de técnicos."),
            ("Power BI", "Fatos de faturamento, gastos e posição da carteira por data.<br/><br/>Dimensões: filial, calendário, técnico e status."),
            ("Relatório de Serviços", "Cartões e gráficos nativos.<br/>Segmentações sincronizadas.<br/>Detalhe até a OS.<br/>Atualização com horário visível."),
        ]
        for i, (name, description) in enumerate(stages):
            x = M + i * (col_w + gap)
            self.line(x, 222, x + col_w, 222, RED, 2)
            self.para(x, 238, name, width=col_w, size=14,
                      leading=17.5, font="OpenSans-Bold", max_height=36)
            self.para(x, 287, description, width=col_w, size=10.5,
                      leading=14.5, max_height=117)
            if i < 2:
                self.arrow(x + col_w + 3, 254, 12, MUTED, 0.9)
        self.para(M, 411,
                  "TI e Serviços confirmam campos, chaves e forma de extração do Solution.",
                  size=10.5, leading=15, color=MUTED, max_height=30)

        self.text(M, 455, "Carteira: o saldo a faturar.", 21, "OpenSans-Bold")
        self.para(M, 491,
                  "Critério proposto: somar, na data de posição, o saldo aprovado ainda pendente de faturar de cada OS aberta e aprovada. "
                  "Cada OS entra uma única vez; faturamento parcial reduz o saldo.",
                  size=11, leading=15.5, max_height=47)

        self.rect(M, 554, CW, 31, INK)
        self.text(M + 15, 561, "OS-260131", 12, "OpenSans-Bold", WHITE)
        self.text(W - M - 15, 562, "Tailândia / Em execução", 10.5,
                  "OpenSans", WHITE, "right")
        self.rect(M, 585, CW, 72, PAPER)
        columns = [
            (M + 15, "Aprovado", "R$ 12.000", INK),
            (M + 194, "Faturado", "R$ 800", INK),
            (M + 360, "Saldo a faturar", "R$ 11.200", RED),
        ]
        for x, label, value, color in columns:
            self.text(x, 598, label, 10.5, "OpenSans", MUTED)
            self.text(x, 617, value, 18, "OpenSans-Bold", color)
        self.text(M + 160, 617, "−", 18, "OpenSans", MUTED)
        self.text(M + 328, 617, "=", 18, "OpenSans", MUTED)

        self.para(M, 677,
                  "<b>Definir na homologação:</b> status elegíveis, cancelamentos, estornos, garantia e data de corte.",
                  size=10.5, leading=15, max_height=31)
        self.para(M, 724,
                  "Se o Solution guardar apenas o status atual, o histórico da carteira começa na primeira posição armazenada.",
                  size=10.5, leading=15, max_height=31)
        self.footer()

    def implementation(self):
        self.header("Plano de implantação", "implantacao")
        self.title(["IMPLANTAÇÃO.", "EM QUATRO ETAPAS."], size=30)
        self.para(M, 174,
                  "Estimativa de quatro semanas, condicionada ao acesso ao Solution e à disponibilidade dos responsáveis.",
                  size=11.5, leading=16.5, max_height=34)

        phases = [
            ("01", "Mapear", "Selecionar mês de referência, contas, status e critérios de atribuição.",
             "Serviços, Controladoria e TI", "Amostra das duas filiais e regras registradas."),
            ("02", "Conciliar", "Modelar faturamento e gastos por competência; carteira na data de posição.",
             "BI e Controladoria", "Receita, custos, saldo e quantidade de OS conciliados."),
            ("03", "Construir", "Implementar as quatro visões, filtros e ficha de OS em relatório editável.",
             "BI e gerência de Serviços", "Percurso de filial a técnico e ordem aprovado."),
            ("04", "Homologar", "Publicar no ambiente da PRIMAQ e orientar os usuários de negócio.",
             "Serviços, BI e TI", "Atualização testada e perfis de acesso conferidos."),
        ]
        x, text_w = M + 78, CW - 78
        for i, (week, title, action, owners, delivery) in enumerate(phases):
            y = 240 + 129 * i
            self.line(M, y - 14, W - M, y - 14)
            self.text(M, y - 1, week, 29, "OpenSans-ExtraBold", RED)
            self.text(M, y + 38, "SEMANA", 8.6, "OpenSans-Semibold", MUTED)
            self.text(x, y, title, 16, "OpenSans-Bold")
            self.para(x, y + 28, action, width=text_w, size=10.75,
                      leading=15, max_height=31)
            self.text(x, y + 69, owners, 10.5, "OpenSans-Semibold", RED)
            self.para(x, y + 90, "<b>Entrega:</b> " + delivery, width=text_w,
                      size=10.5, leading=14.5, max_height=30)
        self.footer()

    def acceptance(self):
        self.header("Aceite e próximos passos", "aceite")
        self.title(["CRITÉRIOS", "DE ACEITE."])
        self.para(M, 174,
                  "O aceite conecta a leitura de gestão, a conciliação financeira e a rotina de atualização.",
                  size=11.5, leading=16.5, max_height=34)

        checks = [
            (240, "Gerência de Serviços", "Reproduzir um caso de Matriz e outro de Tailândia, do resultado até o detalhe da OS."),
            (330, "Controladoria", "Conciliar um mês fechado com o Solution, incluindo faturamento parcial, cancelamentos e ordens com mais de um técnico."),
            (435, "TI", "Confirmar forma de extração, responsáveis e frequência de atualização, além do acesso por perfil."),
        ]
        for top, role, criterion in checks:
            self.line(M, top - 14, W - M, top - 14)
            self.para(M, top, role, width=143, size=12,
                      leading=17, color=RED, font="OpenSans-Bold")
            self.para(M + 171, top, criterion, width=CW - 171,
                      size=11.25, leading=16, max_height=65)

        self.rect(M, 526, CW, 105, INK)
        self.text(M + 19, 542, "ENTREGA PARA A EQUIPE", 9.5, "OpenSans-Bold", WHITE)
        self.line(M + 258, 552, M + 258, 613, colors.HexColor("#5B5B58"), 0.6)
        self.text(M + 19, 567, "Relatório editável", 17, "OpenSans-Bold", WHITE)
        self.para(M + 19, 595, "Cópia do relatório Power BI.", width=218,
                  size=10.5, leading=14.5, color=WHITE)
        self.text(M + 278, 567, "Roteiro de uso", 17, "OpenSans-Bold", WHITE)
        self.para(M + 278, 595, "Orientação para Serviços.", width=213,
                  size=10.5, leading=14.5, color=WHITE)

        self.text(M, 661, "Para iniciar", 19, "OpenSans-Bold")
        self.para(M, 694,
                  "Indicar os pontos focais de Serviços, Controladoria e TI. "
                  "Escolher um mês fechado de Matriz e Tailândia.",
                  size=11, leading=16, max_height=33)

        self.rect(M, 745, 153, 31, RED)
        self.text(M + 13, 754, "ABRIR PAINEL", 10, "OpenSans-Bold", WHITE)
        self.arrow(M + 119, 761, 18, WHITE)
        self.c.linkURL(PANEL_URL, (M, H - 776, M + 153, H - 745), relative=0)
        self.text(M + 169, 754, "greenlake-dev.github.io/primaq-servicos", 9.2,
                  "OpenSans", MUTED)
        self.c.linkURL(PANEL_URL, (M + 169, H - 773, W - M, H - 747), relative=0)
        self.footer()

    def build(self):
        self.cover()
        self.journey()
        self.financials()
        self.data_and_portfolio()
        self.implementation()
        self.acceptance()
        self.c.save()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, default=DEFAULT_OUTPUT)
    args = parser.parse_args()
    with tempfile.TemporaryDirectory(prefix="primaq-pdf-fonts-") as tmp:
        register_fonts(Path(tmp))
        document = ScopePDF(args.output.resolve())
        document.build()
    print(f"Built {args.output.resolve()} (6 pages, A4 portrait)")


if __name__ == "__main__":
    main()
