# Refinamento de UX: diagnóstico e decisões

Base analisada: `61fc2eb` (`main`, um commit após `7539858`, com o briefing `docs/handoff/CLAUDE-REFINAMENTO-UX.md`). Análise feita em 3 de dezembro de 2026 por leitura de código e percurso automatizado no Chromium 145 (Playwright), em 1280 × 720, 1440 × 900, 1100 × 700 e 1920 × 1080, além de 1280 × 720 com `prefers-reduced-motion: reduce`.

Esta é uma revisão especializada que simula uma primeira visita. Nenhuma pessoa real participou; não há validação com usuários.

As capturas e a gravação citadas estão em `docs/ux/evidencias/`.

## Critério

Depois de cada ação, a pessoa deve reconhecer onde está, entender o que mudou e encontrar a próxima ação. A identidade visual, os dados, as fórmulas e o PDF aprovados ficaram fora do escopo de alteração.

## Achados do briefing

Todos foram reproduzidos. Nenhum foi descartado.

| Id | Tipo | Reprodução e evidência | Correção |
| --- | --- | --- | --- |
| B1. Controle do guia muda de região | Defeito reproduzido | Início na base da lateral, progresso no topo do conteúdo e conclusão no fim da área rolável da ficha. Em 1280 × 720 e 1100 × 700, “Concluir visita” ficava em `y=720`, fora da área visível (`antes-ficha-etapa-4.png`). Em 1440 × 900 aparecia, mas no fim do conteúdo. | Um único controle do guia, sempre no topo do conteúdo: início, progresso, pausa e conclusão ocupam o mesmo lugar. Na ficha, “Concluir visita” fica no rodapé fixo, ao lado de “Voltar à carteira”, e recebe o foco ao abrir. |
| B2. Iniciar o guia deixa a próxima ação fora da tela | Defeito reproduzido | Visão executiva, rolar 400 px e clicar em “Visita guiada”: `scrollY=237`, foco em `BODY`, faixa em `y=-132` (`antes-inicio-apos-rolagem.png`). | Mudança de etapa é tratada como transição de tarefa: rolagem ao topo, foco na próxima ação e anúncio em região viva. Coberto por teste de mouse e teclado. |
| B3. Ação contextual equivalente encerra o guia | Defeito reproduzido | Etapa 1, cartão “Analisar filial Tailândia”: o guia sumia (`tour` ausente no hash). | Ações sem comando explícito do guia passam por `nextDemoState`: mantêm a etapa, avançam ou voltam para a etapa que reproduzem, ou pausam com retomada. |
| B4. A entrada não distingue os modos | Hipótese de usabilidade | “Explorar operação” iniciava o guia; “Abrir painel” entrava livre; acessos numerados 01 a 04 pareciam etapas. | “Visita guiada” e “Explorar livremente”, cada um com legenda curta. A faixa inferior virou “Acesso direto às visões”, com ícones das visões no lugar dos números. |
| B5. Conclusão e interrupção indistintas | Defeito reproduzido | Escape na etapa 4 removia o guia em silêncio e deixava `tour=4` no hash. | X, Escape e fundo fecham a ficha e mantêm a etapa 4 com “Abrir OS-260131”. “Concluir visita” mostra “Visita guiada concluída”, mantém o recorte de Rui Alves e oferece “Ver consolidado” e “Refazer visita”. |
| B6. Cabeçalho e lateral preservam contexto de forma diferente | Defeito reproduzido | Com Tailândia e Rui, “Painel” no cabeçalho levava a `#p=demo&view=exec`, sem o recorte. | “Painel” no cabeçalho volta ao recorte atual. “Todas as filiais” e “Ver consolidado” continuam como retorno explícito ao consolidado. |
| B7. Busca e status ativos sem controle visível | Defeito reproduzido | `#p=demo&view=orders&status=Faturada&q=999` e lateral para Visão executiva: “Limpar” aparecia com Filial “Todas” e Técnico “Todos” (`antes-limpar-sem-motivo.png`). | Regra adotada abaixo. |

## Problemas adicionais

| Id | Tela | Tipo | Reprodução e evidência | Impacto | Correção |
| --- | --- | --- | --- | --- | --- |
| N1 | Abertura | Defeito reproduzido | Em 1280 × 720, a faixa de acessos terminava em `y=768`, cortada no rodapé da janela. | A exploração livre ficava parcialmente escondida na primeira dobra. | Altura mínima e respiros menores em telas de até 800 px de altura. A faixa termina em `y=720`. |
| N2 | Guia | Defeito reproduzido | Etapa 2 com rolagem: faixa e próxima ação saíam da tela. | A pessoa perdia o progresso ao ler os dados da etapa. | Faixa do guia fixa sob o cabeçalho enquanto a etapa está ativa. |
| N3 | Ordens | Defeito reproduzido | Cartões de status têm `aria-pressed`, mas um segundo clique não desmarcava. | Estado de botão alternável sem alternância; a saída era outro controle. | Segundo clique volta para “Todos”, com dica do efeito. |
| N4 | Ordens | Defeito reproduzido | Busca vazia oferecia apenas “Limpar filtros”, que também apagava filial, técnico e status. | Corrigir um erro de digitação desfazia o recorte. | Título com o termo buscado, explicação do alcance da busca, “Limpar busca” como ação principal e “Limpar filtros” como alternativa. |
| N5 | Guia | Defeito reproduzido | Mudança de etapa substituía o elemento focado; o foco caía em `BODY` e nada era anunciado. | Leitores de tela perdiam a continuidade. | Região viva `#announcer` anuncia etapa, pausa e conclusão; o foco vai para a próxima ação. |
| N6 | Visão executiva | Hipótese de movimento | O preenchimento do gráfico aparecia inteiro antes do traçado da linha. | A forma final era antecipada e o traçado perdia função. | O preenchimento entra depois do traçado, em 500 ms. |
| N7 | Equipe técnica | Hipótese de usabilidade | “Ver ordens” levava apenas às ordens em aberto; o valor de provisão não tinha nome acessível de destino. | O destino só era descoberto depois do clique. | “Ver ordens em aberto” e rótulo acessível “Provisão de Rui Alves: R$ 27,2 mil. Ver ordens em aberto”. |

## Regras adotadas

### Visita guiada

O percurso continua sendo consolidado, Tailândia, Rui Alves e OS-260131.

| Estado | Faixa no topo do conteúdo | Como se chega |
| --- | --- | --- |
| Sem visita | Botão “Visita guiada” ao lado do período | Estado inicial ou após sair |
| Etapa 1 a 4 | Faixa fixa com “Etapa N de 4 · nome”, trilha de progresso, texto do recorte, “Anterior”, próxima ação e sair | Botões do guia ou ações do painel que reproduzem uma etapa |
| Pausada | Faixa clara com “Visita guiada pausada na etapa N de 4” e “Retomar etapa N” | Ação do painel que sai do recorte da etapa |
| Concluída | “Visita guiada concluída”, “Ver consolidado” e “Refazer visita” | “Concluir visita” na ficha |

- Ações com comando explícito do guia (`tour` no patch) são aplicadas como pedidas.
- Outras ações mantêm a etapa quando o recorte continua compatível. Caso reproduzam outra etapa, a visita passa para ela. Caso contrário, a visita é pausada e guarda a etapa em `resume`.
- O texto de uma etapa só aparece quando o recorte visível é exatamente o daquela etapa. A normalização continua descartando estados incompatíveis vindos do endereço.
- A etapa 4 vale com a ficha aberta ou com a carteira de Rui atrás dela. Assim, fechar a ficha não conclui nem encerra a visita.
- A conclusão some na próxima ação do painel. “Refazer visita” recomeça pelo consolidado.

### Persistência dos filtros

- Filial e técnico acompanham a investigação entre as quatro visões.
- Busca e status pertencem à visão Ordens e voltam ao padrão ao sair dela. Voltar do navegador restaura o estado anterior, porque o endereço guarda o recorte.
- “Limpar filtros” só aparece quando um filtro visível na tela está diferente do padrão.
- “Painel”, no cabeçalho, volta ao recorte atual. Os acessos da abertura começam no consolidado. “Todas as filiais” e “Ver consolidado” voltam explicitamente ao consolidado.

## Verificação

- `npm test`: os testes anteriores continuam valendo. Novas verificações cobrem continuidade do guia, coerência do texto com o recorte em todas as combinações, escopo de busca e status, alternância dos cartões, busca vazia, conclusão, Escape, “Painel” com recorte e início do guia após rolagem.
- Navegador: 28 cenários por configuração, em quatro tamanhos e com movimento reduzido, mais a ausência de erros de console nos quatro tamanhos. São 144 verificações, todas aprovadas. Inclui início por mouse e teclado após rolagem, ações equivalentes, pausa e retomada, ficha com X, Escape e fundo, foco contido, conclusão, filtros, Voltar e Avançar, CSV do recorte, cliques rápidos, implantação e PDF.
- PDF: SHA-256 `62756b37d60140162a051d766a92cd67efd07006f7aa6cbbb177501c2bacc6b1`, idêntico à base aprovada.

## Limitações

- Não houve teste com pessoas nem com leitor de tela real. A região viva foi verificada pelo conteúdo no DOM.
- Os testes automatizados usam um DOM mínimo; aparência e movimento foram conferidos por capturas e gravação.
- A gravação está em WebM, formato padrão do Playwright.
