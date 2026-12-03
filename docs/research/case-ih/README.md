# Referência CASE IH e aplicação local

Registro da revisão de 3 de dezembro de 2026.

## Fontes e destinos

| Fonte | Destino local | Aplicação e arquivos |
| --- | --- | --- |
| [CASE IH](https://www.caseih.com/), observada em [CASE IH Brasil](https://www.caseih.com/pt-br/brasil) | `#p=home` e navegação global | Cabeçalho carvão, fotografia em toda a largura, título à esquerda, ações retangulares e faixa de acessos. `assets/app.js` e `assets/styles.css`. |
| `PRIMAQ-Servicos-Demonstracao.html`, fornecido pelo usuário | `#p=demo&view=exec`, `#p=demo&view=filial`, `#p=demo&view=team`, `#p=demo&view=orders` | Dados, cálculos e quatro visões operacionais, com apresentação reformulada. `assets/demo.js` e `assets/demo.css`; listas suspensas em `assets/filters.js` e `assets/filters.css`. |
| `PRIMAQ-Servicos-Proposta.pdf`, fornecido pelo usuário | `#p=plan` | Implantação em quatro etapas estimadas, critérios e entregas. `assets/app.js` e `assets/styles.css`. A versão editorial atual, com escopo preservado, está em `docs/PRIMAQ-Servicos-Proposta.pdf`; composição e produção estão registradas em `pdf-design.md`. |
| [ai-website-cloner-template](https://github.com/JCodesMore/ai-website-cloner-template) | Fluxo de trabalho do projeto | Inspeção da referência, mapa de rotas, implementação na base existente e comparação visual. Cópia do fluxo em `reference-workflow.md`. |

## Observação da referência

A revisão principal observou a CASE IH Brasil em viewport de 1536 × 770 px e registrou:

- Cabeçalho carvão `#1E1E1D` e vermelho de ação `#A71930`.
- Open Sans, com título observado em 56 px, peso 700 e entrelinha de 64 px.
- Ação principal vermelha e retangular, com texto de 16 px e peso 700, sem arredondamento.
- Banner fotográfico em toda a largura, texto branco à esquerda e barra de acessos rápidos.

Esses pontos orientam a hierarquia visual. A abertura local usa título de 56 a 76 px, peso 800, para o conteúdo “Gestão de serviços.”. A fotografia é um recurso oficial da PRIMAQ. As quatro entradas da faixa vermelha levam às visões de gestão, e o botão “Explorar operação” inicia o percurso consolidado → Tailândia → Rui Alves → OS-260131.

## Uso do template

Foram consultados o README, as instruções do projeto, o fluxo `clone-website` e suas referências. O fluxo foi aplicado à aplicação existente: observar a fonte, estabelecer as decisões compartilhadas, mapear conteúdos e implementar as interações locais. `reference-workflow.md` preserva o conteúdo utilizado; `../../licenses/Website-Cloner-MIT.txt` preserva sua licença.

A aplicação continua em HTML, CSS e JavaScript estáticos com Tailwind compilado, conforme o escopo de GitHub Pages. Não houve migração para a arquitetura Next.js do template. O produto adapta a linguagem da CASE IH aos dados e à navegação da PRIMAQ; não é uma cópia integral ou uma alegação de equivalência visual de todas as páginas do site institucional.

O escopo de avaliação é desktop, por orientação explícita do usuário. A tipografia é local e foi verificada; detalhes em `fonts.md`. Origem dos demais recursos: `../../../ASSET-SOURCES.md`.

## Verificação e publicação

`npm test` verifica dados, estados e interações cobertas pelo script. `npm run build` produz o site estático em `dist/`. O workflow do GitHub Actions executa essas duas etapas antes da publicação. A inspeção visual das telas e dos percursos complementa os testes automatizados.

Este registro documenta fontes e decisões. A publicação depende da configuração do GitHub Pages e da conclusão do workflow; a existência destes arquivos não confirma um deploy concluído.
