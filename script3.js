const questions = [
  {
    type: "single",
    question: "Which language is used for web apps?",
    options: ["Python", "Java", "JavaScript", "C++"],
    answer: "JavaScript"
  },
  {
    type: "multi",
    question: "Select the programming languages:",
    options: ["HTML", "Python", "CSS", "Java"],
    answer: ["Python", "Java"]
  },
  {
    type: "fill",
    question: "Fill in the blank: ___ is the capital of France.",
    answer: "Paris"
  }
];

let currentQuestion = 0;
let score = 0;

const quizContainer = document.getElementById("quiz");
const nextBtn = document.getElementById("next-btn");
const resultDiv = document.getElementById("result");

function loadQuestion() {
  quizContainer.innerHTML = "";
  resultDiv.innerHTML = "";

  const q = questions[currentQuestion];
  const questionElem = document.createElement("h2");
  questionElem.textContent = q.question;
  quizContainer.appendChild(questionElem);

  if (q.type === "single") {
    q.options.forEach(opt => {
      const btn = document.createElement("div");
      btn.classList.add("option");
      btn.textContent = opt;
      btn.onclick = () => {
        if (opt === q.answer) score++;
        nextQuestion();
      };
      quizContainer.appendChild(btn);
    });
  } else if (q.type === "multi") {
    q.options.forEach(opt => {
      const cb = document.createElement("input");
      cb.type = "checkbox";
      cb.value = opt;
      cb.classList.add("multi-option");

      const label = document.createElement("label");
      label.textContent = opt;
      label.style.marginLeft = "8px";

      const div = document.createElement("div");
      div.classList.add("option");
      div.appendChild(cb);
      div.appendChild(label);

      quizContainer.appendChild(div);
    });
  } else if (q.type === "fill") {
    const input = document.createElement("input");
    input.type = "text";
    input.placeholder = "Type your answer...";
    input.classList.add("option");
    quizContainer.appendChild(input);
  }
}

function nextQuestion() {
  const q = questions[currentQuestion];

  if (q.type === "multi") {
    const selected = Array.from(document.querySelectorAll(".multi-option:checked")).map(cb => cb.value);
    if (JSON.stringify(selected.sort()) === JSON.stringify(q.answer.sort())) {
      score++;
    }
  } else if (q.type === "fill") {
    const input = document.querySelector("input").value.trim();
    if (input.toLowerCase() === q.answer.toLowerCase()) {
      score++;
    }
  }

  currentQuestion++;
  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  quizContainer.innerHTML = "";
  resultDiv.innerHTML = `🎉 Your Score: ${score}/${questions.length}`;
  nextBtn.style.display = "none";
}

nextBtn.onclick = nextQuestion;
loadQuestion();
