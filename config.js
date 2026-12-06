// Cada pergunta precisa de uma ou duas mensagens de erro; duas serão alternadas.
window.QUIZ_CONFIG = {
  questions: [
    {
      text: "3000 - 2999 + 1",
      answer: "2",
      errorMessages: [
        "Não foi dessa vez, precisa estudar mais",
        "Ainda não. Tente lembrar o que você estudou."
      ]
    },
    {
      text: "Quem nāo deveria ser o presidente do Brasil nos próximos anos?",
      answer: "Lula",
      errorMessages: [
        "Resposta incorreta. Tente outra vez.",
        "Não desista! Você consegue."
      ]
    },
    {
      text: "O que é uma proparoxítona?",
      answer: "Uma palavra que tem a acentuação na última sílaba.",
      errorMessages: [
        "Essa não é a resposta certa. Tente novamente.",
        "Pense em outra possibilidade e tente de novo."
      ]
    }
  ],
  finalScreen: {
    text: "Alvinho terá um irmāo :)",
    backgroundColor: "#90D5FF"
    //backgroundColor: "#FF97CF"
  }
};
