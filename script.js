const questions = [
  {
    question: "¿Cuál es la capital de México?",
    answers: ["Guadalajara", "CDMX", "Monterrey", "Puebla"],
    correct: 1,
    category: "geo"
  },
  {
    question: "¿Cuánto es 5 x 6?",
    answers: ["30", "25", "20", "35"],
    correct: 0,
    category: "math"
  },
  {
    question: "¿Quién descubrió América?",
    answers: ["Colón", "Newton", "Tesla", "Darwin"],
    correct: 0,
    category: "history"
  },
  {
    question: "¿Qué planeta es rojo?",
    answers: ["Venus", "Marte", "Júpiter", "Saturno"],
    correct: 1,
    category: "science"
  }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const nextBtn = document.getElementById("nextBtn");
const progressEl = document.getElementById("progress");
const progressFill = document.getElementById("progress-fill");

function loadQuestion() {
  const q = questions[currentQuestion];

  questionEl.innerText = q.question;
  answersEl.innerHTML = "";

  // progreso
  progressEl.innerText = `${currentQuestion + 1}/${questions.length}`;
  progressFill.style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;

  q.answers.forEach((answer, index) => {
    const btn = document.createElement("div");
    btn.innerText = answer;
    btn.classList.add("answer-btn", `cat-${q.category}`);

    btn.onclick = () => selectAnswer(btn, index, q.correct);

    answersEl.appendChild(btn);
  });
}

function selectAnswer(btn, index, correct) {
  const buttons = document.querySelectorAll(".answer-btn");

  // bloquear clicks
  buttons.forEach(b => b.onclick = null);

  if (index === correct) {
    btn.classList.add("correct");
    score++;
  } else {
    btn.classList.add("wrong");
    buttons[correct].classList.add("correct");
  }
}

nextBtn.onclick = () => {
  currentQuestion++;

  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
};

function showResult() {
  document.querySelector(".card").innerHTML = `
    <h2>🎉 Resultado</h2>
    <p>Obtuviste ${score} de ${questions.length}</p>
    <button onclick="location.reload()">Reintentar</button>
  `;
  nextBtn.style.display = "none";

  localStorage.setItem("score", score);
}

// iniciar
loadQuestion();