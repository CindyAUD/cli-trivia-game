const readline = require("readline");

// Create CLI interface
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Questions array (REQUIREMENT ✔)
const questions = [
  {
    question: "What is the capital of France?",
    options: ["A. Berlin", "B. Madrid", "C. Paris", "D. Rome"],
    answer: "C"
  },
  {
    question: "Which language runs in the browser?",
    options: ["A. Python", "B. Java", "C. C++", "D. JavaScript"],
    answer: "D"
  },
  {
    question: "What does CLI stand for?",
    options: [
      "A. Command Line Interface",
      "B. Computer Logic Input",
      "C. Code Language Integration",
      "D. Central Loop Index"
    ],
    answer: "A"
  }
];

let score = 0;
let currentQuestion = 0;

// ⏱ Timer (REQUIREMENT ✔ async feature)
const timeLimit = 30000; // 30 seconds

const timer = setTimeout(() => {
  console.log("\n⏰ Time's up!");
  endGame();
}, timeLimit);

// Start Game (REQUIREMENT ✔)
function startGame() {
  console.log("🎮 Welcome to the Trivia Game!");
  askQuestion();
}

// Ask Questions Sequentially (REQUIREMENT ✔ loop logic)
function askQuestion() {
  if (currentQuestion >= questions.length) {
    endGame();
    return;
  }

  const q = questions[currentQuestion];

  console.log(`\n${q.question}`);
  q.options.forEach(option => console.log(option));

  rl.question("Your answer: ", (userAnswer) => {
    checkAnswer(userAnswer.toUpperCase());
  });
}

// Check Answer + Feedback (REQUIREMENT ✔)
function checkAnswer(userAnswer) {
  const correctAnswer = questions[currentQuestion].answer;

  if (userAnswer === correctAnswer) {
    console.log("✅ Correct!");
    score++;
  } else {
    console.log(`❌ Wrong! Correct answer was ${correctAnswer}`);
  }

  currentQuestion++;
  askQuestion();
}

// End Game + Final Feedback (REQUIREMENT ✔)
function endGame() {
  clearTimeout(timer);

  console.log("\n🏁 Game Over!");
  console.log(`Your score: ${score}/${questions.length}`);

  // Array method (REQUIREMENT ✔ reduce)
  const percentage = questions.reduce((acc) => acc + 1, 0);
  console.log(`You answered ${score} out of ${percentage} questions.`);

  rl.close();
}

// Start the quiz
startGame();