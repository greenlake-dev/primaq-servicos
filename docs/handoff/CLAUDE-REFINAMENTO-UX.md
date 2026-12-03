# PRIMAQ Serviços: refinamento de UX para Claude

## 1. Missão

Refine a navegação, a jornada de primeira visita e o acabamento visual do site PRIMAQ Serviços. Faça sua própria análise complementar, implemente as melhorias e valide o resultado no navegador. Entregue uma experiência que uma pessoa nova consiga explorar sem conhecer as telas ou receber explicações do autor.

O usuário aprovou a direção visual, as cores, a tipografia, a marca, a fotografia inicial e, especialmente, o PDF. O trabalho agora é tornar as interações mais coerentes e previsíveis dentro dessa identidade.

### Pontos de entrada

| Item | Referência |
| --- | --- |
| Repositório | https://github.com/greenlake-dev/primaq-servicos |
| Site publicado | https://greenlake-dev.github.io/primaq-servicos/ |
| Base de código revisada | `7539858a7a61c0c944577c376f15c9a4e46be447` |
| Branch de partida | `main` atualizada, preservando qualquer trabalho posterior à base revisada |
| Branch de trabalho sugerida | `feat/refinamento-ux` |
| Plataforma | Desktop exclusivo, largura operacional mínima de 1100 px |
| Stack | HTML, CSS e JavaScript nativos, Tailwind compilado, GitHub Pages |

Confira o estado do checkout e a versão remota antes de começar. Preserve alterações existentes. Use uma branch própria; um worktree é útil apenas se houver trabalho paralelo ou alterações locais que precisem de isolamento.

## 2. Aprovações que orientam todas as decisões

Preserve:

- Vermelho CASE `#A71930`, carvão `#1E1E1D` e a paleta atual.
- Open Sans, sua hierarquia visual e os recursos locais da fonte.
- Marca CASE IH com PRIMAQ e a fotografia da abertura.
- Personalidade visual atual, composição agrícola e presença de cor.
- PDF de escopo, seu conteúdo, composição e arquivo. O gerador do PDF também fica fora desta etapa.
- Dados, fórmulas, conceitos financeiros e escopo funcional do protótipo.
- Arquitetura estática e publicação pelo GitHub Pages.

Você pode reorganizar ações, ajustar posições, espaçamentos, alinhamentos, densidade, hierarquia local, rótulos e transições. Pode corrigir comportamentos da navegação, do guia e dos filtros. Faça essas mudanças respeitando o sistema visual aprovado.

O produto continua concentrado na operação. Mantenha fora da interface os avisos repetidos de “protótipo interativo” e “ambiente demonstrativo”, identificação de proponente, formulários de contato, preço e aceite comercial. A natureza fictícia dos dados já está documentada no projeto.

### Arquivos de contexto e implementação

| Arquivo | O que ler |
| --- | --- |
| `README.md` | Execução, build, testes e publicação |
| `PRODUCT.md` | Público, capacidades, restrições e regras de negócio |
| `DESIGN.md` | Identidade aprovada e comportamento visual atual |
| `assets/app.js` | Abertura, navegação global, implantação, rotas, rolagem e foco |
| `assets/demo.js` | Estado, visita guiada, quatro visões, filtros e ficha de OS |
| `assets/demo.css` | Composição do painel, controles do guia, ficha e movimento |
| `assets/styles.css` | Estilos globais, abertura e implantação |
| `assets/filters.js` e `assets/filters.css` | Listas suspensas e navegação por teclado |
| `scripts/check.mjs` | Verificações existentes de dados, estado, CSV, foco e rotas |
| `docs/research/case-ih/` | Referência visual e decisões já tomadas |
| `docs/PRIMAQ-Servicos-Proposta.pdf` | Material aprovado. Conferir apenas a preservação do arquivo e do acesso |

## 3. Análise complementar obrigatória

Faça um percurso próprio pelo site inteiro antes de usar os achados abaixo como checklist. A lista desta seção de trabalho é um ponto de partida, não uma auditoria exaustiva nem uma lista fechada de tarefas.

Percorra a abertura, as quatro visões, a ficha da OS, a implantação e o acesso ao PDF. Considere uma pessoa da gestão que conhece o negócio, mas nunca abriu esse produto. Ela não sabe antecipadamente o que cada botão faz.

Investigue:

1. Se a entrada comunica a diferença entre visita guiada e exploração livre.
2. Se cada ação permite prever seu destino e efeito antes do clique.
3. Se a pessoa mantém uma referência estável de localização, filial, técnico e etapa.
4. Se controles principais continuam visíveis após mudanças de tela, rolagem e abertura da ficha.
5. Se voltar, sair, retomar, limpar e concluir têm comportamentos distintos e compreensíveis.
6. Se filtros, busca, resultados vazios e recortes persistentes são explicáveis pela interface.
7. Se há ações redundantes, concorrentes ou visualmente equivalentes com resultados diferentes.
8. Se espaçamentos, alinhamentos, tabelas, textos, estados ativos e áreas clicáveis estão consistentes.
9. Se as animações ajudam a perceber a mudança de contexto e respondem bem a cliques rápidos.
10. Se mouse, teclado e movimento reduzido permitem completar a mesma tarefa.

Registre problemas adicionais com tela, reprodução, evidência, impacto e proposta de correção. Diferencie um defeito reproduzido de uma hipótese de usabilidade. Você pode revisar ou descartar um apontamento deste briefing quando tiver evidência contrária. Explique a decisão.

Uma simulação de primeira visita é uma revisão especializada. Só declare validação com usuários se pessoas reais tiverem participado.

## 4. Achados iniciais para reproduzir

Base observada em 3 de dezembro de 2026. Houve leitura de código e um percurso no Chrome publicado, com viewport de 1536 × 791 px. As dimensões menores citadas nos aceites ainda precisam ser verificadas nesta etapa.

### P1. O controle do guia muda de região

**Evidência:** `sidebar()` coloca “Visita guiada” na base da lateral. `tourBand()` coloca a próxima ação no topo do conteúdo. Na etapa 4, `drawer()` adiciona “Concluir visita” ao final da área rolável da ficha. `.demo-drawer-footer` mantém “Voltar à carteira” em uma região fixa.

Na inspeção publicada, a entrada do guia estava próxima de `x=18, y=667`. Na ficha, o botão “Concluir visita” estava na área rolável, próximo de `y=746`, cortado no limite da área rolável, junto ao rodapé, no estado inicial da captura. Foi necessário alcançar essa região do conteúdo para concluir.

**Direção:** estabelecer uma localização previsível para início, progresso e avanço. Na ficha modal, a continuação ou conclusão deve permanecer visível dentro da região interativa da própria ficha. Preserve a contenção de foco e o bloqueio do conteúdo de fundo.

**Aceite:** iniciar, avançar e concluir sem procurar a próxima ação em regiões distantes ou rolar somente para descobrir o botão principal. A abertura da ficha deve deixar clara a continuidade do mesmo percurso.

### P1. Iniciar o guia pode deixar sua próxima ação fora da área visível

**Evidência:** no listener de `hashchange` de `assets/app.js`, `changedPage` considera `p` e `view`. `startedTour` influencia a animação, mas `savedScroll` e `moveFocus` continuam dependendo da troca de página ou visão. A renderização substitui o elemento que estava focado.

Na inspeção publicada, após iniciar a visita na Visão executiva, o estado observado tinha `scrollY=188`, foco em `BODY` e “Ver Tailândia” em `y=-67`, acima da área visível.

**Direção:** tratar o início do guia como uma transição de tarefa. Garantir que sua orientação e próxima ação fiquem visíveis e que o foco passe para um elemento pertinente, inclusive quando a visão não muda.

**Aceite:** abrir a Visão executiva, rolar e iniciar a visita por mouse e por teclado. A etapa 1 deve estar visível abaixo do cabeçalho e o foco deve permitir continuidade imediata.

### P1. Uma ação contextual coerente encerra o guia silenciosamente

**Evidência:** durante a etapa 1, “Ver Tailândia” avança para a etapa 2. O cartão “Analisar filial Tailândia” abre a mesma filial, mas envia `tour: ''`. Isso foi reproduzido no site. Há comportamento semelhante a investigar nas ações de técnico, navegação, busca e filtros.

**Direção:** alinhar as ações contextuais ao percurso quando representam a mesma próxima etapa. Para uma saída real do roteiro, indicar a passagem para exploração livre e oferecer uma retomada coerente. Preserve a validação que impede mostrar instruções incompatíveis com os dados exibidos.

**Aceite:** ações equivalentes conduzem a estados equivalentes do guia. A pessoa não perde o roteiro sem perceber, e o texto do guia nunca descreve uma filial, técnico ou OS diferente do recorte atual.

### P2. A entrada não distingue claramente os dois modos

**Evidência:** “Explorar operação” inicia `tour=1`; “Abrir painel” entra livremente. Os quatro acessos inferiores são numerados e descritos como etapas, embora abram visões independentes.

**Hipótese:** um visitante pode interpretar os acessos livres como o percurso guiado ou não perceber a ajuda disponível.

**Direção:** tornar a diferença reconhecível com rótulos ou uma indicação curta, preservando a composição da abertura. Escolha uma nomenclatura única para o percurso e use-a com consistência.

**Aceite:** a abertura permite escolher entre orientação passo a passo e exploração livre antes de experimentar os dois botões.

### P2. Conclusão e interrupção são pouco distinguíveis

**Evidência:** “Concluir visita” fecha a ficha e limpa o guia. Fechar a ficha também provoca a limpeza do guia por normalização. Na conclusão observada, o usuário voltou à carteira filtrada sem confirmação de que terminou a visita.

**Direção:** dar retorno breve, visível e acessível à conclusão. Fechar, sair e concluir devem representar intenções distintas. Mantenha uma próxima ação clara, sem criar uma página promocional adicional.

**Aceite:** concluir confirma o término e mantém o recorte correto. X, Escape ou fundo não declaram conclusão por engano.

### P2. O cabeçalho e a lateral preservam o contexto de formas diferentes

**Evidência de código:** `header()` usa `demoLink()` sem os filtros atuais. A lateral preserva parte do estado ao trocar `view`. Assim, “Painel” pode funcionar como reinício implícito mesmo sendo o item atual.

**Direção:** definir uma regra previsível. Preserve o contexto ao usar a navegação recorrente e mantenha o retorno ao consolidado em uma ação explícita.

**Aceite:** com Tailândia e Rui selecionados, clicar em “Painel” não apaga silenciosamente o recorte. “Todas as filiais” continua tendo um efeito claro.

### P2. Busca e status podem ficar ativos onde não são visíveis

**Evidência de código:** a lateral preserva `q` e `status`, enquanto seus controles só aparecem em Ordens. `filters()` considera esses campos para mostrar “Limpar”, mesmo nas outras visões. Os indicadores dessas visões usam outros seletores.

**Direção:** definir o escopo dos filtros. Filial e técnico devem acompanhar a investigação. Para busca e status, escolha conscientemente entre limpar ao sair de Ordens ou preservar com indicação perceptível. Registre a regra adotada.

**Aceite:** nenhuma tela mostra “Limpar” sem um motivo reconhecível. Ao voltar a Ordens, os resultados e controles correspondem à regra de persistência adotada. Voltar e Avançar do navegador continuam úteis.

## 5. Resultado de UX esperado

Mantenha o percurso de referência: consolidado, Tailândia, Rui Alves e OS-260131. Você tem liberdade para melhorar como ele é apresentado e operado.

O fluxo deve oferecer:

- Entrada compreensível e opcional.
- Progresso reconhecível e contexto do recorte visível.
- Próxima ação contextual, com destino ou objetivo claro.
- Uma forma simples de voltar, sair e retomar ou reiniciar, conforme o estado.
- Continuidade entre ações do guia e ações do próprio painel.
- Conclusão perceptível e continuidade para exploração livre.

Resolva a orientação com hierarquia, localização e comportamento. Use texto curto quando ele ajudar a decidir. Evite transformar cada tela em um tutorial extenso ou sobrepor instruções a toda a interface.

No movimento, preserve a presença visual aprovada e ajuste os trechos que atrapalham a leitura ou interação. O próximo clique deve funcionar enquanto uma transição ainda está acontecendo. A preferência por movimento reduzido deve manter o percurso completo utilizável.

## 6. Skills e referências para execução

Confira primeiro os nomes, namespaces e versões instalados no seu ambiente. Os nomes abaixo representam capacidades; alguns pacotes expõem comandos agrupados. Escolha as skills pelo problema identificado, sem executar todo o catálogo indiscriminadamente.

| Etapa | Skills pertinentes | Aplicação nesta tarefa |
| --- | --- | --- |
| Contexto e diagnóstico | `using-superpowers`, `superpowers:brainstorming`, Impeccable `critique` e `onboard` | Fazer análise complementar da primeira visita e do fluxo existente |
| Plano e execução | `superpowers:writing-plans`; `executing-plans` ou `subagent-driven-development` | Plano curto, implementação completa e escopo controlado |
| Clareza e composição | Impeccable `clarify`, `distill`, `layout` e `polish`; `copy-editing` | Organizar ações, hierarquia, rótulos e acabamento preservando a identidade |
| Movimento | Impeccable `animate` ou a implementação de `animate` já instalada; `choreograph` quando necessário | Explicar mudanças de estado e coordenar transições do percurso |
| Revisão de movimento | `review-animations` | Revisar propósito, ritmo, interrupção e movimento reduzido após a implementação |
| Revisão técnica da interface | `web-design-guidelines` e Impeccable `audit` | Foco, teclado, semântica, estados e integridade das interações |
| Correções de comportamento | `superpowers:systematic-debugging` e `test-driven-development` | Reproduzir regressões e testar regras de estado relevantes |
| Simplicidade | `engineering-suite-ponytail:ponytail`, `ponytail-review`, `code-simplification` | Preferir a base existente, reduzir duplicação e evitar dependências sem necessidade |
| Encerramento | `verification-before-completion`, `requesting-code-review`, `receiving-code-review` | Conferir o resultado real e tratar os problemas materiais encontrados |

Use `using-git-worktrees` se houver necessidade de isolamento. `dispatching-parallel-agents` pode separar análise de UX e revisão técnica, com no máximo dois subagentes em paralelo. `finishing-a-development-branch` pode orientar a entrega da branch e do PR.

Antes de usar `ui-taste`, leia a implementação instalada e limite sua aplicação ao acabamento dentro do sistema aprovado. `humanizer` e `copywriting` podem ajudar em trechos pontuais, mantendo termos e valores. A identidade e os recursos já aprovados não precisam de uma nova rodada de geração de imagens ou de construção de site. `cro` e `customer-research` só entram se resolverem uma questão concreta deste fluxo, sem inventar pesquisa com clientes ou introduzir captura comercial.

Se uma skill não estiver disponível, informe isso de forma breve e continue usando as referências verificadas e os recursos existentes. Não declare que executou uma skill apenas por citar seu nome.

### Fontes primárias verificadas

Consulta realizada em 3 de dezembro de 2026. Use a instrução da versão instalada e consulte a origem para resolver diferenças de sintaxe.

- [Impeccable, projeto de Paul Bakaus](https://github.com/pbakaus/impeccable). A documentação atual organiza os comandos sob `/impeccable <comando> <alvo>`; atalhos isolados dependem da instalação. O projeto já contém `PRODUCT.md` e `DESIGN.md`.
- [Vercel, web-design-guidelines](https://github.com/vercel-labs/agent-skills/blob/main/skills/web-design-guidelines/SKILL.md). Revisão de arquivos de UI. A versão consultada, 1.1.0, usa regras empacotadas em [references/command.md](https://github.com/vercel-labs/agent-skills/blob/main/skills/web-design-guidelines/references/command.md).
- [Emil Kowalski, review-animations](https://github.com/emilkowalski/skills/blob/main/skills/review-animations/SKILL.md) e [documentação do autor](https://aiforui.dev/skills/review-animations). Revisão específica de movimento, com achados concretos e parecer final.
- [Emil Kowalski, choreograph](https://github.com/emilkowalski/skills/blob/main/skills/choreograph/SKILL.md) e [documentação do autor](https://aiforui.dev/skills/choreograph). Coordenação de vários elementos na mesma interação. Aplicar onde essa coordenação realmente existir.
- [NN/g, dez heurísticas de usabilidade](https://www.nngroup.com/articles/ten-usability-heuristics/). Referência para estado visível, controle da navegação, consistência e reconhecimento.
- [W3C, identificação consistente de componentes](https://www.w3.org/WAI/WCAG22/Understanding/consistent-identification.html). Referência para reconhecer controles recorrentes e reaproveitar o que foi aprendido entre telas.

As preferências de motion dos autores são referências de design, não limites universais de acessibilidade. Aplique-as considerando a frequência da interação, o produto e as aprovações do usuário.

## 7. Invariantes de dados e implementação

| Item | Valor ou regra preservada |
| --- | --- |
| Consolidado | Receita R$ 352.000; variáveis R$ 140.800; fixos R$ 192.000; resultado R$ 19.200 |
| Contribuição e equilíbrio | Margem 60%; contribuição R$ 211.200; equilíbrio R$ 320.000 |
| Carteira | Saldo R$ 129.200; 20 OS únicas; 12 abertas e 8 faturadas |
| Tailândia | Receita R$ 132.000; equilíbrio R$ 140.000; receita R$ 8.000 abaixo do ponto de equilíbrio; resultado negativo de R$ 4.800 |
| Rui Alves | Receita R$ 50.000; equilíbrio R$ 70.000; resultado negativo de R$ 12.000; saldo em aberto R$ 27.200 |
| OS-260131 | Aprovado R$ 12.000; faturado R$ 800; saldo R$ 11.200 |
| Provisão | Saldo aprovado ainda não faturado. Faturamento parcial reduz o saldo. Não equivale a receita realizada |
| CSV | Reflete o recorte exibido, BOM UTF-8, separador `;` e valores com vírgula decimal |
| Acessibilidade | Contenção e restauração de foco na ficha, Escape, `inert`, teclado dos filtros, foco visível e movimento reduzido |
| Rotas | Hash e caminhos relativos compatíveis com o subdiretório do GitHub Pages |

Preserve a conciliação do faturamento por técnico e a normalização de estados incompatíveis. Ao alterar intencionalmente uma regra do guia ou da persistência de filtros, atualize as verificações para o comportamento novo. Mantenha as proteções que não dependem dessa mudança.

As transições globais já foram ajustadas para aceitar cliques rápidos. Hoje a entrada de página usa CSS; View Transitions fica no fechamento da ficha. Qualquer mudança nessa estrutura precisa demonstrar que não bloqueia cliques, teclado ou histórico.

### Integridade do PDF aprovado

Arquivo: `docs/PRIMAQ-Servicos-Proposta.pdf`

SHA-256 da base aprovada:

```text
62756b37d60140162a051d766a92cd67efd07006f7aa6cbbb177501c2bacc6b1
```

O resultado desta etapa deve manter esse arquivo idêntico e o acesso “Escopo completo” funcional.

## 8. Plano de trabalho e verificação

1. Leia o contexto, confira a base e faça sua análise complementar no navegador.
2. Registre um plano curto, priorizado pelo impacto sobre a pessoa que chega pela primeira vez. Diferencie os achados deste briefing dos problemas novos encontrados por você.
3. Implemente as melhorias de forma completa na branch de refinamento. Use os componentes, dados e arquitetura existentes.
4. Execute as verificações e uma rodada visual concentrada. Corrija os problemas materiais encontrados e faça uma confirmação final. Evite ciclos indefinidos de polimento.
5. Entregue a branch e um PR com motivação, mudanças, evidências e limitações reais. Atualize `DESIGN.md` apenas nos comportamentos e decisões efetivamente alterados.

O escopo está definido para você avançar além do diagnóstico e do plano. Resolva escolhas rotineiras de implementação com julgamento técnico e preserve as aprovações acima.

### Verificação automatizada

```sh
npm ci
npm test
npm run build
```

Os testes atuais cobrem 360 combinações de estado e comportamentos com adaptadores mínimos de DOM. Isso não comprova a experiência visual. Acrescente testes úteis para as regras de navegação e guia que forem alteradas, especialmente as regressões reproduzidas. Não crie testes que apenas repitam valores de CSS.

### Cenários de navegador

| Cenário | Resultado esperado |
| --- | --- |
| Primeira visita | Diferença compreensível entre percurso guiado e exploração livre |
| Início após rolagem | Orientação, foco e próxima ação ficam visíveis |
| Etapas do guia | Progressão coerente, contexto visível e retorno previsível |
| Cartão de Tailândia e ação de Rui | Comportamento alinhado ao percurso quando equivalentes ao próximo passo |
| Mudança de contexto durante o guia | Saída ou pausa perceptível, sem instrução incompatível com os dados |
| Ficha da OS | Conclusão acessível sem caçar o botão; foco contido; X e Escape corretos |
| Conclusão | Retorno explícito de término e próxima ação clara |
| Filtros, busca e limpar | Regra de persistência reconhecível, inclusive entre visões |
| Voltar e Avançar do navegador | Estado, recorte e ficha coerentes |
| Cliques rápidos e movimento reduzido | Mesmas tarefas concluídas, sem controles bloqueados ou transições quebradas |
| CSV e pesquisa sem resultado | Exportação do recorte correto e recuperação simples de busca vazia |
| Implantação e PDF | Abas e detalhes operáveis; arquivo aprovado abre corretamente |

Concentre a revisão visual em 1280 × 720 e 1440 × 900. Confira também o limite de 1100 px e um desktop amplo de 1920 × 1080 para cortes ou excesso de dispersão. Verifique as telas críticas nessas dimensões, sem ampliar a tarefa para mobile.

## 9. Entrega esperada

- Diagnóstico complementar, com evidências e prioridades.
- Implementação funcional do refinamento.
- Comparação visual das áreas alteradas e demonstração curta do percurso completo, se a ferramenta permitir gravação.
- Registro do que mudou na jornada, nos controles e na escrita.
- Testes executados, cenários de navegador verificados e limitações ainda existentes.
- Confirmação da integridade do PDF, da identidade e dos dados.
- Commits e PR organizados para revisão.

O critério central é a continuidade: depois de cada ação, a pessoa deve reconhecer onde está, entender o que mudou e encontrar a próxima ação sem precisar reaprender a interface.
