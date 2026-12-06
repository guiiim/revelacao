(function () {
  "use strict";

  const config = window.QUIZ_CONFIG;
  const questionScreen = document.querySelector("#question-screen");
  const questionText = document.querySelector("#question-text");
  const answerHint = document.querySelector("#answer-hint");
  const progress = document.querySelector("#progress");
  const answerForm = document.querySelector("#answer-form");
  const answerInput = document.querySelector("#answer");
  const finalScreen = document.querySelector("#final-screen");
  const finalMessage = document.querySelector("#final-message");
  const feedbackToast = document.querySelector("#feedback-toast");
  let currentQuestionIndex = 0;
  let incorrectAnswerCount = 0;
  let errorMessageIndex = 0;
  let feedbackToastTimeoutId;

  function validateConfig(value) {
    return (
      value &&
      Array.isArray(value.questions) &&
      value.questions.length > 0 &&
      value.questions.every(
        (question) =>
          typeof question.text === "string" &&
          question.text.trim() &&
          typeof question.answer === "string" &&
          question.answer.trim() &&
          Array.isArray(question.errorMessages) &&
          question.errorMessages.length >= 1 &&
          question.errorMessages.length <= 2 &&
          question.errorMessages.every(
            (message) => typeof message === "string" && message.trim()
          )
      ) &&
      value.finalScreen &&
      typeof value.finalScreen.text === "string" &&
      typeof value.finalScreen.backgroundColor === "string"
    );
  }

  if (!validateConfig(config)) {
    throw new Error(
      "Configuração inválida. Verifique as perguntas e a tela final em config.js."
    );
  }

  function normalizeAnswer(value) {
    return value
      .trim()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLocaleLowerCase("pt-BR");
  }

  function showQuestion() {
    const question = config.questions[currentQuestionIndex];
    incorrectAnswerCount = 0;
    errorMessageIndex = 0;
    questionText.textContent = question.text;
    answerHint.hidden = true;
    answerHint.textContent = "";
    progress.textContent = `Pergunta ${currentQuestionIndex + 1} de 35`;
    answerInput.value = "";
    answerInput.focus();
  }

  function showFinalScreen() {
    questionScreen.hidden = true;
    finalMessage.textContent = config.finalScreen.text;
    finalScreen.hidden = false;
    document.body.style.backgroundColor = config.finalScreen.backgroundColor;
    finalMessage.focus();
  }

  function showIncorrectAnswerFeedback(message) {
    document.body.classList.remove("shake");
    void document.body.offsetWidth;
    document.body.classList.add("shake");

    feedbackToast.textContent = message;
    feedbackToast.hidden = false;
    feedbackToast.classList.remove("feedback-toast-visible");
    void feedbackToast.offsetWidth;
    feedbackToast.classList.add("feedback-toast-visible");

    window.clearTimeout(feedbackToastTimeoutId);
    feedbackToastTimeoutId = window.setTimeout(function () {
      feedbackToast.hidden = true;
      feedbackToast.classList.remove("feedback-toast-visible");
    }, 5000);
  }

  answerForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const submittedAnswer = normalizeAnswer(answerInput.value);
    const expectedAnswer = normalizeAnswer(
      config.questions[currentQuestionIndex].answer
    );

    if (submittedAnswer !== expectedAnswer) {
      incorrectAnswerCount += 1;
      const errorMessages =
        config.questions[currentQuestionIndex].errorMessages;
      showIncorrectAnswerFeedback(errorMessages[errorMessageIndex]);
      errorMessageIndex = (errorMessageIndex + 1) % errorMessages.length;
      if (incorrectAnswerCount >= 3) {
        answerHint.textContent =
          `Tente escrever ${config.questions[currentQuestionIndex].answer}`;
        answerHint.hidden = false;
      }
      answerInput.focus();
      return;
    }

    currentQuestionIndex += 1;
    if (currentQuestionIndex === config.questions.length) {
      showFinalScreen();
      return;
    }

    showQuestion();
  });

  showQuestion();
})();
