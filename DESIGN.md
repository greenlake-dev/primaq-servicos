# Sistema visual

## Referência e adaptação

A referência definida para esta versão é a [CASE IH Brasil](https://www.caseih.com/pt-br/brasil), acessada a partir de `https://www.caseih.com/`. A composição adota cabeçalho carvão, fotografia em toda a largura, título branco à esquerda, ações retangulares e uma faixa de acessos. A experiência de gestão e seus dados vêm dos materiais da PRIMAQ.

O resultado é uma adaptação ao produto, não uma reprodução integral do site institucional. O mapeamento entre fontes, rotas e arquivos está em `docs/research/case-ih/README.md`.

## Composição

| Área | Implementação |
| --- | --- |
| Cabeçalho | 76 px, fundo carvão, marca horizontal e navegação em caixa alta. Permanece no topo durante a rolagem. |
| Abertura | Fotografia em toda a largura, com sobreposição escura à esquerda para o título e as ações. Altura mínima de 580 px. |
| Ação principal | “Visita guiada” inicia o percurso de quatro etapas; “Explorar livremente” abre o painel no consolidado. Cada ação tem uma legenda curta abaixo. Em telas de até 800 px de altura, a abertura reduz altura mínima e respiros para manter a faixa de acessos visível. |
| Acessos iniciais | Faixa vermelha “Acesso direto às visões”, com ícone e nome de Resultados, Filiais, Equipe técnica e Ordens de serviço. Sem numeração, para não sugerir sequência. |
| Painel | Navegação lateral carvão de 228 px, reduzida para 214 px até 1280 px, com as quatro visões e “Voltar ao início”. Conteúdo com largura máxima de 1700 px. |
| Visita guiada | Controle único no topo do conteúdo. Sem visita, botão contornado “Visita guiada” ao lado do período. Em andamento, faixa carvão fixa sob o cabeçalho com etapa, trilha de quatro segmentos, texto do recorte, “Anterior”, próxima ação vermelha e sair. Pausada, faixa branca com filete vermelho e “Retomar etapa N”. Concluída, faixa carvão com selo vermelho, “Ver consolidado” e “Refazer visita”. |
| Indicadores | Faixa contínua carvão com quatro valores; a receita ocupa o primeiro segmento vermelho. |
| Conteúdo | Superfícies brancas sobre fundo claro, colunas assimétricas e tabelas com valores alinhados à direita. Gráfico vermelho com preenchimento discreto de 7%. |
| Ficha de OS | Painel lateral de 530 px, cabeçalho carvão, rolagem interna, dados da ordem e composição do saldo. O rodapé fixo tem “Voltar à carteira”; na visita guiada, também “Concluir visita” à direita, e o cabeçalho indica “Visita guiada · Etapa 4 de 4”. |
| Implantação | Quatro abas com etapa ativa vermelha, tarefas expansíveis e entregas em coluna lateral. |

As telas operacionais exigem pelo menos 1100 px de largura. A experiência foi definida exclusivamente para desktop.

## Cores e tipografia

| Token ou uso | Valor atual |
| --- | --- |
| Vermelho principal, `--red` | `#A71930` |
| Vermelho de hover, `--red-hover` | `#8B1020` |
| Texto, cabeçalho e navegação lateral, `--ink` | `#1E1E1D` |
| Faixa de indicadores | `#222426` |
| Texto secundário global, `--muted` | `#62686A` |
| Texto secundário do painel, `--demo-muted` | `#696B6D` |
| Divisórias globais, `--line` | `#E2E4E3` |
| Divisórias do painel, `--demo-line` | `#E4E4E4` |
| Fundo global, `--paper` | `#F5F5F4` |
| Fundo operacional | `#F4F4F2` |
| Superfícies de conteúdo | `#FFFFFF` |

Open Sans é usada em toda a interface. O arquivo variável local atende pesos de 300 a 800, confirmados nos metadados da fonte. Sua origem, verificação e licença estão em `docs/research/case-ih/fonts.md` e `docs/licenses/Open-Sans-OFL.txt`.

O título inicial usa peso 800 e tamanho de 56 a 76 px conforme a largura, com ajuste para 60 px até 1280 px. Os títulos do painel usam 32 px e peso 700. A receita usa 38 px; os demais indicadores, 34 px. Rótulos usam 13 px e tabelas, 14 px. Os valores do painel utilizam números tabulares.

Botões principais e listas suspensas têm cantos retos. Os filtros apresentam rótulo, campo com borda, opção selecionada em vermelho e estados próprios de hover e foco. `assets/filters.js` sincroniza a seleção com o controle nativo e mantém o comportamento por teclado.

## Movimento

| Elemento | Comportamento atual |
| --- | --- |
| Título inicial | Revelação vertical em 800 ms, iniciada em 120 ms e 230 ms nas duas linhas. |
| Fotografia inicial | Revelação horizontal em 1100 ms e escala de 1,12 para 1 em 2000 ms. |
| Acessos iniciais | Entrada em 650 ms, com início entre 650 e 920 ms. |
| Troca de página ou visão | Entrada do conteúdo por CSS em 450 ms, com opacidade e deslocamento direcional de 38 px. Os controles permanecem interativos; cabeçalho e navegação lateral ficam estáticos. A abertura mantém sua sequência própria. |
| Indicadores | Entrada em 550 ms, com 80 ms entre indicadores. |
| Gráfico de receita | Desenho da linha em 1200 ms, iniciado após 300 ms; os pontos acompanham o traçado. O preenchimento entra em 500 ms a partir de 1100 ms, depois do traçado. |
| Visita guiada | Mudança de etapa usa a atualização rápida de valores e linhas quando a visão não muda. A trilha de progresso troca de cor em 300 ms. A conclusão entra em 450 ms, com deslocamento de 8 px. |
| Barras das filiais | Crescimento em 700 ms, com início em 300 ms e 440 ms. |
| Linhas de dados | Entrada em 460 ms, com intervalos de 45 ms e atraso máximo de 315 ms. |
| Alteração de filtros | Atualização visual dos valores e linhas em 220 ms, sem repetir a sequência completa de entrada. |
| Listas suspensas | Entrada e saída em 170 ms, com opacidade e deslocamento de 6 px; a seta gira em 170 ms. O hover das opções usa 120 ms. |
| Ficha de OS | Entrada lateral em 600 ms. View Transitions é usado somente no fechamento: saída da ficha em 380 ms e do fundo em 300 ms, com sobreposições sem interceptar cliques. O conteúdo entra em 420 ms, com atrasos de 160 a 400 ms. |
| Etapa de implantação | Entrada lateral do conteúdo em 450 ms. |

A curva principal é `cubic-bezier(.16,1,.3,1)`; o traçado do gráfico é linear. As animações usam CSS e View Transitions. A preferência `prefers-reduced-motion` desativa animações e reduz as transições; a navegação continua funcionando sem View Transitions. O foco por teclado interrompe as entradas decorativas dos elementos em uso.

## Conteúdo e interação

As telas apresentam títulos diretos, valores e próximas ações. Explicações de critérios ficam em áreas expansíveis. A proveniência fictícia dos dados está em `README.md` e `PRODUCT.md`, sem avisos repetidos na interface.

A jornada guiada conecta consolidado, Tailândia, Rui Alves e OS-260131. Ações do painel que reproduzem uma etapa mantêm a visita; as que saem do recorte a pausam com retomada. Fechar a ficha não conclui a visita. Iniciar, avançar, pausar e concluir levam a etapa ao topo, movem o foco para a próxima ação e são anunciados em região viva. As regras completas estão em `docs/ux/refinamento-ux.md`.

Filial e técnico acompanham a navegação entre as visões. Busca e status pertencem a Ordens e voltam ao padrão fora dela. “Painel”, no cabeçalho, volta ao recorte atual; “Todas as filiais” e “Ver consolidado” voltam ao consolidado. A ficha de OS contém o foco, fecha por Escape e devolve o foco à ordem de origem. Há atalho para o conteúdo, estados de foco visíveis e navegação das etapas por teclado.

## PDF de escopo

O documento disponível em “Escopo completo” adapta o material fornecido para seis páginas A4 em orientação retrato, preservando o escopo. A capa utiliza a fotografia oficial da colheitadeira e a marca PRIMAQ com CASE IH. O corpo tem composição editorial, com tabelas e diagramas construídos como elementos nativos do PDF.

Open Sans é incorporada ao arquivo, mantendo a família utilizada no site. A paleta de vermelho e carvão conecta o documento à interface, com hierarquia própria para leitura e impressão. O gerador é `scripts/build_scope_pdf.py`; o registro de composição está em `docs/research/case-ih/pdf-design.md`.

## Arquivos de referência

`assets/styles.css` contém os estilos globais e da apresentação; `assets/demo.css`, o painel; `assets/filters.css`, as listas suspensas. `assets/tailwind.css` declara as fontes e cores compartilhadas com as utilidades compiladas. Este documento descreve a implementação atual.
