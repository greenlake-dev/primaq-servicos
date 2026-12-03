# Escopo em PDF

O documento em `docs/PRIMAQ-Servicos-Proposta.pdf` foi recomposto em seis páginas A4 retrato a partir do escopo fornecido pelo usuário. A identidade deriva do site aprovado e dos tokens registrados em `DESIGN.md`. A redação foi condensada e reorganizada com autorização do usuário.

## Composição

| Página | Conteúdo | Tratamento |
| --- | --- | --- |
| 1 | Gestão de Serviços e decisões dos três públicos | Capa fotográfica e tabela editorial de perguntas |
| 2 | Quatro visões e investigação até a OS | Sequência numerada, comparação de receita e equilíbrio, percurso vetorial |
| 3 | Resultado, equilíbrio e regras de conciliação | Tabela financeira, fórmula em destaque e critérios em duas colunas |
| 4 | Solution, Power BI e provisão de carteira | Fluxo de dados, regra de saldo e exemplo de OS |
| 5 | Implantação | Quatro etapas com responsáveis e entregas, prazo apresentado como estimativa |
| 6 | Aceite, entrega e início | Critérios por área, materiais entregues e link para o painel |

Vermelho `#A71930`, carvão `#1E1E1D`, fundos brancos e formas retas mantêm a continuidade visual. Open Sans está incorporada nos pesos 400, 600, 700 e 800. O corpo usa de 10,5 a 12 pontos. Títulos, tabelas e diagramas são nativos do PDF. Há marcadores de navegação do próprio documento, sem reproduzir abas ou outros controles da interface web.

## Recursos

- `assets/Axial-FLow_em_campo_colhendo.webp`: fotografia oficial já usada no site, exportada em JPEG na memória com qualidade 92 e resolução preservada.
- `assets/logo-header.png`: marca oficial sobre o cabeçalho carvão.
- `assets/open-sans-latin.woff2`: fonte variável do site, convertida em instâncias TrueType temporárias para o PDF. Os nomes internos são distintos para preservar cada peso.
- A procedência dos recursos e suas licenças estão em `ASSET-SOURCES.md`, `docs/research/case-ih/fonts.md` e `docs/licenses/`.

## Reprodução

O gerador está em `scripts/build_scope_pdf.py`. Requer Python com `reportlab`, `Pillow`, `fonttools` e `Brotli`.

```sh
python3 scripts/build_scope_pdf.py
python3 scripts/build_scope_pdf.py --output /caminho/PRIMAQ-Servicos-Proposta.pdf
```

A geração usa somente os arquivos locais e não exige navegador nem dependências adicionais do site. As fontes intermediárias são criadas em diretório temporário e removidas ao concluir.

## Preservação do escopo e revisão

O documento mantém os três públicos, as quatro visões, a formação do resultado, o ponto de equilíbrio, os critérios de atribuição por técnico, o fluxo Solution/Power BI, as regras e limitações da provisão, a OS de referência, as quatro etapas com seus responsáveis, os critérios de aceite e os próximos passos.

Os exemplos foram conferidos: receita de R$ 352.000, gastos variáveis de R$ 140.800, contribuição de R$ 211.200 e 60%, gastos fixos de R$ 192.000, resultado de R$ 19.200 e equilíbrio de R$ 320 mil. Em Tailândia, a diferença entre receita de R$ 132 mil e equilíbrio de R$ 140 mil é de R$ 8 mil. Na OS-260131, R$ 12.000 aprovados menos R$ 800 faturados deixam R$ 11.200. Uma única nota identifica os valores fictícios junto ao primeiro exemplo financeiro.

O prazo de quatro semanas permanece condicionado ao acesso ao Solution e à disponibilidade dos responsáveis. Margem nula ou negativa mantém o equilíbrio como não aplicável. O histórico da carteira depende das posições armazenadas quando o sistema conserva somente o status atual.

As seis páginas foram renderizadas com Poppler e inspecionadas visualmente. A revisão confirmou ausência de cortes e sobreposições, incorporação dos quatro pesos de Open Sans, texto selecionável, paginação, valores e estrutura dos links. Os antigos destinos Figma e rótulos de demonstração foram removidos. O link “Abrir painel” usa `https://greenlake-dev.github.io/primaq-servicos/` e acompanha a publicação do projeto.
