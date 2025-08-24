// server.js
const express = require("express");
const path = require("path");
const app = express();
const PORT = 3000;

// Questions
const questions = [
  {
    type: "single",
    question: "Which data type is used to store true/false values in Java?",
    options: ["int", "boolean", "String", "char"],
    answer: ["boolean"]
  },
  {
    type: "single",
    question: "Which keyword is used to inherit a class in Java?",
    options: ["this", "super", "extends", "implements"],
    answer: ["extends"]
  },
  {
    type: "single",
    question: "Which one is NOT a programming language?",
    options: ["Python", "Java", "C++", "HTML"],
    answer: ["HTML"]
  },
  {
    type: "fillup",
    question: "Fill in the blank: In Java, _____ is used to define a class constructor.",
    answer: "constructor"
  },
  {
    type: "single",
    question: "Which of these is an example of an operating system?",
    options: ["Windows", "Oracle", "MySQL", "Eclipse"],
    answer: ["Windows"]
  }
];

// Middleware
app.use(express.json());

// Route to get questions
app.get("/questions", (req, res) => {
  res.json(questions);
});

// Route to check answers
app.post("/submit", (req, res) => {
  const userAnswers = req.body; // expecting array
  let score = 0;

  questions.forEach((q, idx) => {
    const correct = Array.isArray(q.answer)
      ? q.answer.map(a => a.toLowerCase())
      : [q.answer.toLowerCase()];

    const user = Array.isArray(userAnswers[idx])
      ? userAnswers[idx].map(a => a.toLowerCase())
      : [String(userAnswers[idx] || "").toLowerCase()];

    if (JSON.stringify(correct.sort()) === JSON.stringify(user.sort())) {
      score += 10; // ✅ 10 marks per question
    }
  });

  res.json({ score });
});

// Serve frontend from public folder
app.use(express.static(path.join(__dirname, "public")));

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
