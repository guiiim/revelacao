// Cada pergunta precisa de uma ou duas mensagens de erro; duas serão alternadas.
window.QUIZ_CONFIG = {
  questions: [
    {
      text: "Qual é a capital do Brasil?",
      answer: "Brasília",
      errorMessages: [
        "Não foi dessa vez, precisa estudar mais",
        "Ainda não. Tente lembrar o que você estudou."
      ]
    },
    {
      text: "Quanto é 7 × 8?",
      answer: "56",
      errorMessages: ["Resposta incorreta. Tente outra vez."]
    },
    {
      text: "Qual planeta é conhecido como Planeta Vermelho?",
      answer: "Marte",
      errorMessages: [
        "Essa não é a resposta certa. Tente novamente.",
        "Pense em outra possibilidade e tente de novo."
      ]
    }
  ],
  finalScreen: {
    text: "Alvinho terá um irm",
    backgroundColor: "#90D5FF"
    //backgroundColor: "#FF97CF"
  }
};
