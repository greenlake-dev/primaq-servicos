# PRIMAQ Serviços

<!-- impeccable:product-schema 1 -->

## Platform

Web, exclusivamente desktop, com largura mínima de 1100 pixels.

## Stack

HTML, CSS e JavaScript estáticos, com Tailwind compilado. Publicação no GitHub Pages a partir do repositório `greenlake-dev/primaq-servicos`. Fontes, imagens e CSS são locais; o site não depende de servidor de aplicação.

O fluxo `clone-website` do repositório `JCodesMore/ai-website-cloner-template` orientou a inspeção da referência e sua adaptação à aplicação existente. A arquitetura estática foi preservada para o GitHub Pages. O uso desse fluxo não representa uma migração para Next.js.

## Users

Diretoria da PRIMAQ Agrícola, Gerência de Serviços e liderança da oficina, avaliando a experiência de gestão prevista para o Departamento de Serviços.

## Product Purpose

Transformar o protótipo fornecido em uma experiência visual mais clara e fluida. A pessoa deve conseguir percorrer o resultado consolidado, investigar uma filial, consultar a equipe e abrir uma ordem de serviço. A proposta é o próprio produto navegável.

## Operating Context

As unidades são Matriz e Tailândia. Solution é a origem de dados prevista no escopo original. O protótipo usa valores e nomes de técnicos fictícios, com referência em novembro de 2026 e posição da carteira em 30/11/2026. Não há conexão ativa com Solution ou Power BI.

Receita, resultado gerencial e desvio em relação ao ponto de equilíbrio são medidas diferentes. A provisão de OS representa o saldo aprovado ainda não faturado das ordens elegíveis; não deve ser apresentada como receita realizada. Faturamento parcial reduz esse saldo.

## Capabilities and Constraints

- Quatro visões: executiva, equilíbrio por filial, equipe técnica e ordens de serviço.
- Filtros compartilhados com listas suspensas próprias da interface, busca por OS, exportação do recorte em CSV e ficha lateral da ordem.
- “Visita guiada” inicia uma jornada opcional do consolidado até a OS-260131, com pausa, retomada e conclusão explícita. “Explorar livremente” e os quatro acessos iniciais permitem exploração livre.
- Filial e técnico são preservados na navegação entre as visões, com controles de retorno ao contexto anterior.
- Página de implantação em quatro etapas. As quatro semanas são uma estimativa condicionada à liberação dos acessos e das regras.
- Desktop exclusivo. Não há adaptação das telas operacionais para celular.
- Sem captura de contatos, identificação de proponente, preço, envio de mensagens ou aceite comercial.

## Brand Commitments

A referência visual definida pelo usuário é `https://www.caseih.com/`, observada na versão brasileira `https://www.caseih.com/pt-br/brasil`. A experiência utiliza vermelho CASE IH, carvão, Open Sans, fotografia agrícola em toda a largura, títulos claros e ações retangulares. A marca exibida é PRIMAQ com CASE IH, conforme o recurso oficial utilizado.

O conteúdo operacional é próprio do protótipo PRIMAQ. O trabalho adapta a linguagem visual da referência; não reproduz integralmente seu catálogo, suas páginas ou suas funcionalidades. A origem dos recursos está em `ASSET-SOURCES.md`.

## Evidence on Hand

O HTML `PRIMAQ-Servicos-Demonstracao.html` e o PDF `PRIMAQ-Servicos-Proposta.pdf` foram fornecidos pelo usuário. O HTML define o cenário ilustrativo; o PDF fornece o escopo e a implantação. A CASE IH Brasil foi inspecionada como referência de composição e tipografia, e recursos oficiais da PRIMAQ fornecem logotipo e fotografia.

O fluxo de inspeção e implementação utilizado está preservado em `docs/research/case-ih/reference-workflow.md`. O mapeamento entre fontes e rotas está em `docs/research/case-ih/README.md`. Open Sans é servida localmente, com licença e verificação do arquivo registradas.

## Product Principles

1. Fazer dados e ações conduzirem a leitura.
2. Preservar a coerência de cálculos e recortes entre as telas.
3. Usar poucas palavras, títulos diretos e explicações sob demanda.
4. Aplicar a linguagem visual CASE IH às necessidades de gestão de serviços.
5. Usar movimento perceptível para manter a continuidade da navegação e respeitar a preferência por movimento reduzido.
6. Documentar aqui a natureza fictícia dos dados, sem repetir avisos óbvios na interface.

## Refinamento solicitado durante a revisão

O usuário rejeitou o excesso de texto e a composição genérica da primeira versão. A direção final foi ancorada no site da CASE IH. A abertura combina fotografia em toda a largura, título branco, chamada principal e faixa vermelha de acessos. O painel usa navegação carvão, faixa de indicadores, superfícies claras e próximas ações explícitas.

## Movimento e acabamento dos controles

A abertura revela fotografia, título e acessos em sequência. No painel, a entrada acompanha a leitura dos indicadores, a evolução da receita e a comparação entre filiais. A navegação mantém direção espacial e a ficha de OS entra e sai pela lateral. Alterar filtros gera retorno visual rápido, sem repetir toda a sequência de abertura. As listas suspensas têm seleção, hover e foco próprios da interface. Não há animações infinitas, e a preferência por movimento reduzido é respeitada.
