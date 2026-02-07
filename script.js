let cards = [];
let questionIndex = 0;
let answerIndex = 0;
let score = 0;
let answered = false;

fetch("data.json")
  .then(res => res.json())
  .then(data => {
    cards = data;
    newQuestion();
  });

function randomIndex() {
  return Math.floor(Math.random() * cards.length);
}

function newQuestion() {
  answered = false;

  questionIndex = randomIndex();
  answerIndex = randomIndex();

  document.getElementById("arab").innerText = cards[questionIndex].arab;
  document.getElementById("image").src = cards[questionIndex].image;

  document.getElementById("arti").innerText = cards[answerIndex].arti;
  document.getElementById("arti").classList.add("hidden");

  const feedback = document.getElementById("feedback");
  feedback.className = "feedback hidden";
  feedback.innerText = "";
}

function showAnswer() {
  document.getElementById("arti").classList.remove("hidden");
}

function nextCard(userSaysCorrect) {
  if (answered) return;
  answered = true;

  const isActuallyCorrect = questionIndex === answerIndex;
  const feedback = document.getElementById("feedback");
  const correctAnswer = cards[questionIndex].arti.toLowerCase();

  // LOGIKA BENAR
  if (
    (isActuallyCorrect && userSaysCorrect) ||
    (!isActuallyCorrect && !userSaysCorrect)
  ) {
    score++;
    feedback.innerText =
      "✅ Jawaban benar, ini adalah " + correctAnswer;
    feedback.className = "feedback success";
  }
  // LOGIKA SALAH
  else {
    feedback.innerText =
      "❌ Jawabanmu kurang tepat, ini adalah " + correctAnswer;
    feedback.className = "feedback error";
  }

  document.getElementById("score").innerText = score;
  feedback.classList.remove("hidden");

  setTimeout(() => {
    newQuestion();
  }, 1800);
}

function showAbout() {
  document.getElementById("about").classList.remove("hidden");
}

function closeAbout() {
  document.getElementById("about").classList.add("hidden");
}