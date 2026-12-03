# Origem dos recursos visuais

Registro atualizado em 3 de dezembro de 2026. A referência de composição é a [CASE IH Brasil](https://www.caseih.com/pt-br/brasil), indicada a partir de `https://www.caseih.com/`. Logotipo e fotografia foram obtidos do site oficial da PRIMAQ Agrícola em 2 de dezembro de 2026 para esta apresentação destinada à PRIMAQ.

## Marcas e fotografia utilizadas

| Arquivo | Dimensões | Origem |
| --- | --- | --- |
| `assets/logo-header.png` | 196 × 23 px | [Arquivo oficial da PRIMAQ](https://primaqagricola.com.br/wp-content/uploads/2026/05/logo-header.png) |
| `assets/Axial-FLow_em_campo_colhendo.webp` | 1920 × 1080 px | [Arquivo oficial da PRIMAQ](https://primaqagricola.com.br/wp-content/uploads/2026/05/Axial-FLow_em_campo_colhendo.webp) |

O logotipo reúne CASE IH e PRIMAQ em composição horizontal branca, com transparência. A fotografia mostra uma colheitadeira CASE IH em operação e ocupa toda a largura da abertura do site e a capa do PDF de escopo. Os arquivos de origem foram preservados. No site, enquadramento e sobreposição de contraste são feitos por CSS; no PDF, o gerador posiciona os recursos na composição da página.

A origem pública desses arquivos não estabelece uma licença de redistribuição. Marcas e fotografias pertencem aos respectivos titulares.

## Tipografia

| Arquivo | Família e pesos | Origem e licença |
| --- | --- | --- |
| `assets/open-sans-latin.woff2` | Open Sans variável, 300 a 800, estilo normal | [Arquivo do Google Fonts](https://fonts.gstatic.com/s/opensans/v44/memvYaGs126MiZpBA-UvWbX2vVnXBbObj2OVTS-muw.woff2), SIL Open Font License 1.1. |

Open Sans foi identificada nos estilos computados da referência CASE IH. O arquivo latino foi baixado sem transformação e tem seu eixo variável, pesos e caracteres portugueses confirmados com fontTools. A fonte é servida localmente, sem chamada a Google Fonts durante o uso da aplicação.

A licença integral está em `docs/licenses/Open-Sans-OFL.txt`; a origem e a verificação detalhada estão em `docs/research/case-ih/fonts.md`. As fontes da versão anterior foram substituídas pelo arquivo acima.

## PDF de escopo

`docs/PRIMAQ-Servicos-Proposta.pdf` é uma adaptação editorial do documento fornecido pelo usuário, com o escopo preservado. O arquivo tem seis páginas A4, capa com a fotografia e o logotipo oficiais listados acima, Open Sans incorporada e tabelas e diagramas nativos.

O gerador `scripts/build_scope_pdf.py` utiliza o arquivo variável local da Open Sans para obter os pesos estáticos incorporados. A licença SIL Open Font License permanece em `docs/licenses/Open-Sans-OFL.txt`. As decisões de composição e os detalhes de produção estão em `docs/research/case-ih/pdf-design.md`.

## Fluxo de referência

O projeto utilizou o fluxo `clone-website` de [JCodesMore/ai-website-cloner-template](https://github.com/JCodesMore/ai-website-cloner-template) para observar a referência, mapear sua aplicação e implementar a adaptação na base existente.

A cópia do fluxo está em `docs/research/case-ih/reference-workflow.md`, com a licença MIT preservada em `docs/licenses/Website-Cloner-MIT.txt`. Essa licença cobre o conteúdo proveniente do template; não altera os direitos dos recursos de marca e fotografia.

## Referências institucionais

- [CASE IH Brasil](https://www.caseih.com/pt-br/brasil), referência de composição, Open Sans, vermelho `#A71930`, carvão `#1E1E1D` e ações retangulares.
- [PRIMAQ Agrícola](https://primaqagricola.com.br/) e sua [história institucional](https://primaqagricola.com.br/historia), origem dos recursos de marca e fotografia utilizados.

A experiência apresentada é um conceito para a PRIMAQ. O uso das referências visuais não representa uma integração com serviços da CASE IH nem uma declaração de autorização da fabricante.
