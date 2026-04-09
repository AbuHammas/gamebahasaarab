let cards = [];
let questionIndex = 0;
let answerIndex = 0;
let score = 0;
let answered = false;

let mode = "latihan";
let totalSoal = 20;
let currentSoal = 0;
let correctOption = "";
let soalList = [];

fetch("data.json")
  .then(res => res.json())
  .then(data => {
    cards = data;
    newQuestion();
  });

function randomIndex() {
  return Math.floor(Math.random() * cards.length);
}

// ===== MODE =====
function setMode(m) {
  mode = m;
  score = 0;
  currentSoal = 0;


  // acak semua soal
  soalList = [...cards]
    .map((item, index) => ({ ...item, index }))
    .sort(() => Math.random() - 0.5);

  document.getElementById("score").innerText = score;

  // reset tampilan
  document.getElementById("kontrol").classList.add("hidden");
  document.getElementById("pilihan").classList.add("hidden");

  if (mode === "latihan") {
    document.getElementById("kontrol").classList.remove("hidden");
  }

  if (mode === "evaluasi") {
    document.getElementById("kontrol").classList.remove("hidden");
  }

  if (mode === "pg") {
    document.getElementById("pilihan").classList.remove("hidden");
  }

  document.body.style.opacity = 0;

setTimeout(() => {
  document.body.style.opacity = 1;
  newQuestion();
}, 200);

  newQuestion();
}

// ===== SOAL =====
function newQuestion() {
  answered = false;

   // ambil soal berdasarkan urutan (tanpa pengulangan)
  const current = soalList[currentSoal];
  questionIndex = current.index;
  const kategori = cards[questionIndex].kategori;

  const filtered = cards
    .map((card, index) => ({ ...card, index }))
    .filter(card => card.kategori === kategori);

  const randomItem = filtered[Math.floor(Math.random() * filtered.length)];
  answerIndex = randomItem.index;

  // reset feedback
  const feedback = document.getElementById("feedback");
  feedback.className = "feedback hidden";
  feedback.innerText = "";

  const card = document.querySelector(".card");
card.classList.remove("fade");

setTimeout(() => {
  card.classList.add("fade");
}, 50);

  // ===== LATIHAN =====
  if (mode === "latihan") {
  document.getElementById("image").src = cards[questionIndex].image;
  document.getElementById("arab").innerText = cards[questionIndex].arab;

  // langsung tampil
  document.getElementById("arti").innerText = cards[answerIndex].arti;
  document.getElementById("arti").classList.remove("hidden");
}

  // ===== EVALUASI =====
  else if (mode === "evaluasi") {
    document.getElementById("image").src = cards[questionIndex].image;
    document.getElementById("arab").innerText = cards[answerIndex].arab;
    document.getElementById("arti").classList.add("hidden");
  }

  // ===== PILIHAN GANDA =====
  else if (mode === "pg") {
    document.getElementById("image").src = cards[questionIndex].image;
    document.getElementById("arab").innerText = "";
    document.getElementById("arti").classList.add("hidden");

    let wrongItem;
    do {
      wrongItem = filtered[Math.floor(Math.random() * filtered.length)];
    } while (wrongItem.index === questionIndex);

    const btn = document.querySelectorAll("#pilihan button");

    if (Math.random() > 0.5) {
      btn[0].innerText = "🅰️ " + cards[questionIndex].arab;
      btn[1].innerText = "🅱️ " + wrongItem.arab;
      correctOption = "A";
    } else {
      btn[0].innerText = "🅰️ " + wrongItem.arab;
      btn[1].innerText = "🅱️ " + cards[questionIndex].arab;
      correctOption = "B";
    }
  }

  // sembunyikan tombol mata di evaluasi & pg
  //const tombolMata = document.querySelector("#kontrol button");
  //tombolMata.style.display = mode === "latihan" ? "inline-block" : "none";
}

// ===== LATIHAN & EVALUASI =====
function nextCard(userSaysCorrect) {
  if (answered) return;
  answered = true;

  const isActuallyCorrect = questionIndex === answerIndex;

  const isUserCorrect =
    (isActuallyCorrect && userSaysCorrect) ||
    (!isActuallyCorrect && !userSaysCorrect);

  if (isUserCorrect) score++;

  document.getElementById("score").innerText = score;

  // LATIHAN
  if (mode === "latihan") {
    const feedback = document.getElementById("feedback");
    const correctArti = cards[questionIndex].arti.toLowerCase();
    const correctArab = cards[questionIndex].arab;

    if (isUserCorrect) {
      feedback.innerText = "✅ Jawaban benar, ini adalah " + correctArab + " (" + correctArti + ")";
      feedback.className = "feedback success";
    } else {
      feedback.innerText = "❌ Jawabanmu kurang tepat, ini adalah " + correctArab + " (" + correctArti + ")";
      feedback.className = "feedback error";
    }

    feedback.classList.remove("hidden");

    
    // 🔥 TAMBAHKAN INI
    currentSoal++;

    setTimeout(newQuestion, 3000);
  }

  // EVALUASI
  else if (mode === "evaluasi") {
    currentSoal++;

    if (currentSoal >= totalSoal) {
      alert("Selesai! Skor kamu: " + score + " / " + totalSoal);
      return;
    }

    setTimeout(newQuestion, 300);
  }
}

// ===== PILIHAN GANDA =====
function jawabPG(pilihan) {
  if (answered) return;
  answered = true;

  if (pilihan === correctOption) score++;

  document.getElementById("score").innerText = score;

  currentSoal++;

  if (currentSoal >= totalSoal) {
    alert("Selesai! Skor kamu: " + score + " / " + totalSoal);
    return;
  }

  setTimeout(newQuestion, 300);
}

// ===== ABOUT =====
function showAbout() {
  document.getElementById("about").classList.remove("hidden");
}

function closeAbout() {
  document.getElementById("about").classList.add("hidden");
}
