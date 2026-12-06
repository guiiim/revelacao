# Revelação

Quiz interativo para fazer a revelação do sexo de um bebê. A pessoa responde
às perguntas uma por vez e, ao concluir o quiz, recebe a mensagem final com o
fundo escolhido para a revelação.

## Como funciona

- As perguntas e respostas são carregadas de `config.js`.
- As respostas não diferenciam maiúsculas de minúsculas nem acentos.
- Ao errar, a tela treme e aparece uma mensagem no aviso do topo por cinco
  segundos. Após três respostas incorretas na mesma pergunta, uma dica em
  itálico mostra a resposta correta. Ao acertar, o quiz avança para a próxima
  pergunta.
- Depois da última pergunta cadastrada, a tela final mostra a mensagem
  configurada. O fundo da página usa a cor escolhida e o cartão da mensagem
  permanece branco.
- O indicador de progresso exibe o total fixo de 35 perguntas. Para que ele
  corresponda ao andamento do quiz, cadastre 35 perguntas em `config.js`.

## Configuração

Edite `config.js` para personalizar o conteúdo:

- `questions`: lista de perguntas. Cada item deve ter:
  - `text`: texto da pergunta;
  - `answer`: resposta correta;
  - `errorMessages`: uma ou duas mensagens para respostas incorretas. Com duas,
    elas se alternam a cada erro; com uma, ela é exibida em todas as tentativas.
- `finalScreen.text`: mensagem mostrada ao concluir o quiz.
- `finalScreen.backgroundColor`: cor CSS do fundo da tela final. Por exemplo,
  escolha uma cor adequada à revelação, como azul ou rosa.

Exemplo:

```js
window.QUIZ_CONFIG = {
  questions: [
    {
      text: "Qual é a primeira pergunta?",
      answer: "Resposta correta",
      errorMessages: [
        "Tente novamente.",
        "Ainda não, pense mais um pouco."
      ]
    }
  ],
  finalScreen: {
    text: "A mensagem da revelação aparece aqui.",
    backgroundColor: "#90D5FF"
  }
};
```

## Como abrir

Não é necessário instalar dependências ou compilar o projeto. Abra `index.html`
diretamente em um navegador ou use a extensão Live Server no Visual Studio Code.
