# PRIMAQ Serviços

Protótipo desktop de gestão de serviços para a PRIMAQ Agrícola. O percurso conecta resultado consolidado, filiais, equipe técnica e ordens de serviço, com filtros compartilhados e uma ficha de OS.

“Visita guiada” inicia uma jornada de quatro etapas, do consolidado à OS-260131. “Explorar livremente” e os acessos de Resultados, Filiais, Equipe técnica e Ordens de serviço permitem navegar livremente. As regras do guia e dos filtros estão em `docs/ux/refinamento-ux.md`.

Os dados e nomes de técnicos são fictícios, conforme o material fornecido. A referência é novembro de 2026, com a carteira posicionada em 30/11/2026. O código não se conecta ao Solution nem ao Power BI. Essas informações ficam documentadas aqui para manter a interface concentrada na operação.

## Executar

Requisitos: Node.js 22 ou superior, npm e um servidor HTTP estático. O exemplo abaixo utiliza Python 3.

```bash
npm ci
npm test
npm run build
python3 -m http.server 8080 --directory dist
```

Abra `http://localhost:8080` em um navegador desktop com largura de pelo menos 1100 pixels. Abaixo dessa largura, a página apresenta uma orientação para abrir em um computador. Depois de editar os arquivos, execute o build novamente.

## Desenvolvimento e verificação

| Comando | Função |
| --- | --- |
| `npm test` | Verifica cálculos, conciliação das ordens, filtros, normalização de estado, visita guiada, CSV e lógica de foco e navegação. |
| `npm run build` | Verifica a sintaxe dos módulos, copia os arquivos públicos para `dist/` e compila o Tailwind minificado. |

Os testes usam recursos nativos do Node. A parte de foco e eventos usa um DOM mínimo para verificar a lógica; aparência, comportamento real do teclado e animações também precisam de revisão no navegador.

## Estrutura

O projeto usa HTML, CSS e módulos JavaScript nativos. Tailwind, fontes e imagens são servidos localmente. Não há dependência de CDN em execução.

A direção visual toma a [CASE IH Brasil](https://www.caseih.com/pt-br/brasil) como referência de composição, Open Sans, carvão e vermelho. O fluxo `clone-website` de [JCodesMore/ai-website-cloner-template](https://github.com/JCodesMore/ai-website-cloner-template) foi aplicado à base existente. A arquitetura estática foi preservada para o GitHub Pages; não houve migração para Next.js. O mapa de fontes e adaptações está em `docs/research/case-ih/README.md`.

| Arquivo | Responsabilidade |
| --- | --- |
| `assets/app.js` | Rotas, navegação principal, abertura e implantação. |
| `assets/demo.js` | Dados, cálculos, filtros, quatro visões, visita guiada e ficha de OS. |
| `assets/filters.js` | Listas suspensas personalizadas, seleção e navegação por teclado. |
| `assets/styles.css` | Estilos globais, abertura e implantação. |
| `assets/demo.css` | Layout e componentes do painel. |
| `assets/filters.css` | Aparência, estados e transições das listas suspensas. |
| `assets/tailwind.css` | Entrada do Tailwind compilado no build. |
| `assets/open-sans-latin.woff2` | Fonte Open Sans variável local, com pesos de 300 a 800. |
| `scripts/check.mjs` | Verificações automatizadas. |
| `scripts/build.mjs` | Geração de `dist/`. |
| `scripts/build_scope_pdf.py` | Geração do PDF de escopo com composição editorial e fontes incorporadas. |

A navegação utiliza o hash da URL. Filtros e seleção de OS podem ser preservados no endereço, e caminhos relativos permitem servir o site no subdiretório do GitHub Pages. Não é necessário configurar redirecionamento de rotas no servidor.

Os filtros usam listas suspensas com opção selecionada marcada, navegação por setas e busca por digitação. Escape fecha a lista e devolve o foco ao botão. A seleção é sincronizada com o controle nativo e com o estado do painel. Filial e técnico acompanham a navegação entre as visões; busca e status pertencem a Ordens e voltam ao padrão fora dela. Os caminhos de retorno permitem subir no recorte.

## GitHub Pages

Repositório: [greenlake-dev/primaq-servicos](https://github.com/greenlake-dev/primaq-servicos).

O repositório está público e a origem de publicação em **Settings > Pages** está configurada como **GitHub Actions**. Para publicar uma versão:

1. Envie o código para `main` ou execute o workflow **Publicar protótipo no GitHub Pages**.
2. Aguarde a conclusão dos jobs de build e publicação. O endereço do site aparece no ambiente `github-pages`.

O workflow executa `npm test` e `npm run build` antes de publicar. Usa o `GITHUB_TOKEN` automático com permissões de leitura de código e publicação do Pages, sem exigir token pessoal ou segredo adicional. A presença do workflow no repositório, por si só, não confirma uma publicação concluída.

## PDF de escopo

`docs/PRIMAQ-Servicos-Proposta.pdf` é a adaptação editorial do documento fornecido, com o escopo preservado. São seis páginas A4 em orientação retrato, com capa fotográfica, Open Sans incorporada, tabelas e diagramas nativos. O arquivo acompanha o site no acesso “Escopo completo”.

O gerador está em `scripts/build_scope_pdf.py`; as decisões de composição e o registro de produção estão em `docs/research/case-ih/pdf-design.md`. A geração do PDF é independente do build do site, que copia a versão já produzida para `dist/docs/`.

Para regenerar o documento, utilize Python 3 com `reportlab`, `Pillow`, `fonttools` e `Brotli` instalados:

```bash
python3 scripts/build_scope_pdf.py
```

O comando utiliza somente os recursos locais, incorpora os pesos necessários da Open Sans e grava `docs/PRIMAQ-Servicos-Proposta.pdf`. A opção `--output` permite escolher outro caminho.

## Conteúdo e referências

- `PRODUCT.md`: público, escopo e regras do conteúdo.
- `DESIGN.md`: composição, tipografia, cores e movimento implementados.
- `ASSET-SOURCES.md`: origem das marcas, fotografia e fontes.
- `docs/research/case-ih/README.md`: referência observada, mapa de rotas e aplicação do fluxo de trabalho.
- `docs/research/case-ih/fonts.md`: origem e verificação da Open Sans.
- `docs/research/case-ih/pdf-design.md`: composição e produção do PDF de escopo.
- `docs/licenses/`: licença SIL Open Font License da fonte e licença MIT do conteúdo utilizado do template.
- `docs/PRIMAQ-Servicos-Proposta.pdf`: adaptação editorial do documento fornecido, com o escopo preservado.

Referências técnicas: [Tailwind CLI](https://tailwindcss.com/docs/installation/tailwind-cli) e [workflows do GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).
