# Tipografia de referência da Case IH

Consulta realizada em 3 de dezembro de 2026.

## Referência e origem

A inspeção da página [Case IH Brasil](https://www.caseih.com/pt-br/brasil), realizada na tarefa principal, identificou Open Sans nos estilos computados: peso 400 no corpo, 700 no título principal e 600 em elementos de destaque.

A página carregava esta [folha do Google Fonts](https://fonts.googleapis.com/css2?family=Open+Sans:wght@300;400;600;700;900&display=swap). A resposta HTTP obtida com identificação de um navegador atual anunciou os pesos 300, 400, 600 e 700. Todos apontaram para o mesmo arquivo variável em cada conjunto de caracteres. O peso 900, embora solicitado pela página, não foi anunciado na resposta.

O [arquivo latino original](https://fonts.gstatic.com/s/opensans/v44/memvYaGs126MiZpBA-UvWbX2vVnXBbObj2OVTS-muw.woff2) foi baixado sem transformação para `assets/open-sans-latin.woff2`.

## Verificação do arquivo

Os metadados foram lidos com fontTools. A descompressão Brotli utilizou a biblioteca nativa do Node disponível no ambiente.

| Propriedade | Valor verificado |
| --- | --- |
| Família | Open Sans |
| Versão | 3.003 |
| Estilo | Normal |
| Eixo variável | `wght` |
| Peso mínimo | 300 |
| Peso padrão | 400 |
| Peso máximo | 800 |
| Caracteres mapeados | 231 |
| Tamanho | 48.320 bytes |
| SHA256 | `d8e4fe0452aa2076429a9bb5d8757d00a994dd95986cf950e9a1a371b9a072a0` |

O conjunto latino contém todos os caracteres portugueses verificados, incluindo `ÀÁÂÃÇÉÊÍÓÔÕÚÜàáâãçéêíóôõúü`. Não é necessário carregar o conjunto latino estendido para o texto em português desta interface.

## Declaração para os estilos locais

Declaração apropriada para uma folha CSS no diretório `assets`:

```css
@font-face {
  font-family: 'Open Sans';
  font-style: normal;
  font-weight: 300 800;
  font-stretch: 100%;
  font-display: swap;
  src: url('./open-sans-latin.woff2') format('woff2');
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC,
    U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F,
    U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}
```

Os pesos 400, 600 e 700 observados na referência são atendidos pelo mesmo arquivo. A hospedagem local dispensa chamadas a Google Fonts durante o uso da aplicação.

## Licença

A licença foi obtida pelo conector GitHub a partir do [arquivo oficial do Google Fonts](https://github.com/google/fonts/blob/main/ofl/opensans/OFL.txt) e preservada integralmente em `docs/licenses/Open-Sans-OFL.txt`. O arquivo é distribuído sob SIL Open Font License 1.1, com copyright de 2020 dos autores do projeto Open Sans.
