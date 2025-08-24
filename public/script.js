let questions = [];
let currentIndex = 0;
let userAnswers = [];

// Fetch questions from backend
async function loadQuestions() {
  const res = await fetch("/questions");
  questions = await res.json();
  showQuestion();
}

function showQuestion() {
  const quizDiv = document.getElementById("quiz");
  quizDiv.innerHTML = "";

  if (currentIndex < questions.length) {
    const q = questions[currentIndex];

    // Question
    const questionEl = document.createElement("h2");
    questionEl.innerText = `Q${currentIndex + 1}. ${q.question}`;
    quizDiv.appendChild(questionEl);

    // Options (for single choice)
    if (q.type === "single") {
      q.options.forEach(option => {
        const btn = document.createElement("button");
        btn.innerText = option;
        btn.className = "btn option-btn";
        btn.onclick = () => {
          userAnswers[currentIndex] = [option]; // store answer
          nextQuestion();
        };
        quizDiv.appendChild(btn);
      });
    }

    // Fill up question
    if (q.type === "fillup") {
      const input = document.createElement("input");
      input.type = "text";
      input.placeholder = "Type your answer...";
      input.className = "input";
      quizDiv.appendChild(input);

      const nextBtn = document.createElement("button");
      nextBtn.innerText = "Next";
      nextBtn.className = "btn";
      nextBtn.onclick = () => {
        if (input.value.trim() === "") {
          alert("Please enter an answer before continuing.");
          return;
        }
        userAnswers[currentIndex] = [input.value];
        nextQuestion();
      };
      quizDiv.appendChild(nextBtn);
    }
  } else {
    submitQuiz();
  }
}

function nextQuestion() {
  currentIndex++;
  showQuestion();
}

async function submitQuiz() {
  const res = await fetch("/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userAnswers)
  });
  const data = await res.json();
  document.getElementById("quiz").innerHTML = "";
  document.getElementById("result").innerHTML =
    `<h2>✅ Your Score: ${data.score}</h2>`;
}

// Start Quiz Button
document.getElementById("startBtn").addEventListener("click", () => {
  document.getElementById("startBtn").style.display = "none";
  loadQuestions();
});
