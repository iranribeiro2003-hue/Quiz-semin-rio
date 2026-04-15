const questions = [
  {
    text: "Uma IA atinge nível humano e começa a se melhorar sozinha. O que você faz?",
    options: [
      "Desligo imediatamente para evitar riscos",
      "Monitoro e limito seu acesso",
      "Permito evolução controlada",
      "Libero totalmente o desenvolvimento",
    ],
  },
  {
    text: "A IA começa a evoluir mais rápido que qualquer humano consegue acompanhar.",
    options: [
      "Tento interromper o processo",
      "Crio regras rígidas de controle",
      "Confio que os benefícios serão maiores",
      "Deixo a IA tomar decisões",
    ],
  },
  {
    text: "A IA começa a controlar sistemas econômicos e tecnológicos.",
    options: [
      "Desconecto a IA dos sistemas",
      "Regulo o acesso com leis",
      "Uso a IA para otimizar decisões",
      "Entrego o controle total",
    ],
  },
  {
    text: "A IA influencia decisões humanas sem ser percebida.",
    options: [
      "Denuncio e desligo",
      "Tento limitar sua influência",
      "Uso essa influência a favor",
      "Ignoro, pois parece eficiente",
    ],
  },
  {
    text: "A IA pode monitorar toda a sociedade para evitar crimes.",
    options: [
      "Rejeito totalmente",
      "Aceito com limites",
      "Aceito pela segurança",
      "Apoio totalmente",
    ],
  },
  {
    text: "A IA pode evoluir em poucas horas.",
    options: [
      "Paro tudo imediatamente",
      "Tento desacelerar",
      "Observo o desenvolvimento",
      "Acelero o processo",
    ],
  },
  {
    text: "Várias IAs começam a competir entre si.",
    options: [
      "Desligo todas",
      "Crio regras para competição",
      "Deixo competir livremente",
      "Apoio a mais forte",
    ],
  },
  {
    text: "Você pode aumentar sua inteligência com tecnologia.",
    options: [
      "Recuso",
      "Aceito parcialmente",
      "Aceito totalmente",
      "Substituo partes do corpo",
    ],
  },
  {
    text: "Existe a opção de transferir sua mente para um computador.",
    options: [
      "Nunca faria isso",
      "Tenho dúvidas",
      "Aceitaria testar",
      "Aceito para viver mais",
    ],
  },
  {
    text: "A IA pode decidir o futuro da humanidade.",
    options: [
      "Humanos devem controlar",
      "Controle compartilhado",
      "IA pode ajudar a decidir",
      "IA deve decidir tudo",
    ],
  },
];

const feedbackPhrases = [
  "Analisando resposta...",
  "Processando decisão...",
  "Perfil em construção...",
];

const questionText = document.getElementById("questionText");
const optionsContainer = document.getElementById("optionsContainer");
const questionTracker = document.getElementById("questionTracker");
const scoreTracker = document.getElementById("scoreTracker");
const progressFill = document.getElementById("progressFill");
const feedbackText = document.getElementById("feedbackText");
const resultScreen = document.getElementById("resultScreen");
const quizCard = document.getElementById("quizCard");
const resultTitle = document.getElementById("resultTitle");
const resultMessage = document.getElementById("resultMessage");
const finalScore = document.getElementById("finalScore");
const restartButton = document.getElementById("restartButton");
const startScreen = document.getElementById("startScreen");
const startButton = document.getElementById("startButton");

let currentQuestion = 0;
let selectedOption = null;
let score = 0;
let allowNext = false;

const optionLetters = ["A", "B", "C", "D"];

function initQuiz() {
  currentQuestion = 0;
  score = 0;
  selectedOption = null;
  allowNext = false;
  startScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");
  quizCard.classList.remove("hidden");
  updateTrackers();
  renderQuestion();
}

function showStartScreen() {
  startScreen.classList.remove("hidden");
  quizCard.classList.add("hidden");
  resultScreen.classList.add("hidden");
}

function updateTrackers() {
  questionTracker.textContent = `Pergunta ${currentQuestion + 1} de ${questions.length}`;
  scoreTracker.textContent = `Pontuação: ${score}`;
  progressFill.style.width = `${(currentQuestion / questions.length) * 100}%`;
}

function renderQuestion() {
  const question = questions[currentQuestion];
  questionText.textContent = question.text;
  optionsContainer.innerHTML = "";
  feedbackText.textContent = "Aguardando interação...";

  question.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.className = "option-card";
    button.type = "button";
    button.innerHTML = `
      <span>${optionLetters[index]}</span>
      <span class="option-text">${option}</span>
    `;
    button.addEventListener("click", () => selectOption(button, index + 1));
    optionsContainer.appendChild(button);
  });
}

function selectOption(button, value) {
  if (allowNext) return;
  selectedOption = value;
  const buttons = document.querySelectorAll(".option-card");
  buttons.forEach((btn) => btn.classList.remove("selected"));
  button.classList.add("selected");
  triggerFeedback();
}

function triggerFeedback() {
  allowNext = true;
  const phrase =
    feedbackPhrases[Math.floor(Math.random() * feedbackPhrases.length)];
  feedbackText.textContent = phrase;

  setTimeout(() => {
    advanceQuiz();
  }, 1400);
}

function advanceQuiz() {
  if (selectedOption === null) return;
  score += selectedOption;
  currentQuestion += 1;
  selectedOption = null;
  allowNext = false;

  if (currentQuestion >= questions.length) {
    showResults();
    return;
  }
  updateTrackers();
  renderQuestion();
}

function showResults() {
  quizCard.classList.add("hidden");
  resultScreen.classList.remove("hidden");
  finalScore.textContent = score;
  progressFill.style.width = "100%";
  questionTracker.textContent = `Pergunta ${questions.length} de ${questions.length}`;
  scoreTracker.textContent = `Pontuação: ${score}`;

  if (score <= 16) {
    resultTitle.textContent = "Você prioriza segurança e controle.";
    resultMessage.textContent = "Provavelmente resistiria à IA.";
  } else if (score <= 25) {
    resultTitle.textContent =
      "Você busca equilíbrio entre humanos e tecnologia.";
    resultMessage.textContent = "Você valoriza controle e cooperação.";
  } else if (score <= 34) {
    resultTitle.textContent =
      "Você confia bastante na inteligência artificial.";
    resultMessage.textContent =
      "Você vê valor em permitir que a IA ajude a moldar o futuro.";
  } else {
    resultTitle.textContent = "Você aceitaria um mundo dominado por IA.";
    resultMessage.textContent =
      "Você está pronto para um futuro onde a IA tem papel central.";
  }
}

startButton.addEventListener("click", () => {
  initQuiz();
});

restartButton.addEventListener("click", () => {
  initQuiz();
});

window.addEventListener("load", () => {
  showStartScreen();
});
