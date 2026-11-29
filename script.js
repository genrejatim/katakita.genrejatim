// ==========================================
// KATA KITA — MAIN JAVASCRIPT
// ==========================================

const CONFIG = {
  // Isi URL backend setelah backend chatbot di-deploy.
  API_URL: "",

  // Ganti dengan URL akun resmi GenRe Jawa Timur.
  SOCIALS: {
    instagram: "",
    youtube: "",
    tiktok: ""
  }
};

// ==========================================
// MOBILE NAVIGATION
// ==========================================

const menuToggle = document.getElementById("menuToggle");
const mobileNav = document.getElementById("mobileNav");

menuToggle?.addEventListener("click", () => {
  mobileNav.classList.toggle("open");
  menuToggle.textContent = mobileNav.classList.contains("open") ? "×" : "☰";
});

mobileNav?.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mobileNav.classList.remove("open");
    menuToggle.textContent = "☰";
  });
});

// ==========================================
// FOOTER YEAR
// ==========================================

document.getElementById("year").textContent = new Date().getFullYear();

// ==========================================
// SOCIAL MEDIA LINKS
// ==========================================

document.querySelectorAll("[data-link]").forEach(link => {
  const platform = link.dataset.link;
  const url = CONFIG.SOCIALS[platform];

  if (url) {
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  } else {
    link.addEventListener("click", event => {
      event.preventDefault();
      alert("Tautan media sosial resmi belum ditambahkan.");
    });
  }
});

// ==========================================
// 12 MONTHLY THEMES
// ==========================================

const monthlyThemes = [
  ["JANUARI", "New Year, New Perspective", "Resolusi dan perencanaan masa depan"],
  ["FEBRUARI", "Love Yourself, Respect Others", "Relasi sehat dan menghargai diri"],
  ["MARET", "Digital Generation", "Literasi dan keamanan digital"],
  ["APRIL", "Mental Health Matters", "Kesehatan mental dan dukungan sosial"],
  ["MEI", "Speak Up!", "Berani menyampaikan pendapat"],
  ["JUNI", "Healthy Lifestyle", "Gaya hidup sehat remaja"],
  ["JULI", "Education & Future", "Pendidikan dan perencanaan karier"],
  ["AGUSTUS", "Youth Leadership", "Kepemimpinan dan kontribusi"],
  ["SEPTEMBER", "Say No to Drugs", "Pencegahan penyalahgunaan Napza"],
  ["OKTOBER", "Reproductive Health", "Kesehatan reproduksi remaja"],
  ["NOVEMBER", "Family Matters", "Delapan fungsi keluarga"],
  ["DESEMBER", "Reflect & Inspire", "Refleksi dan evaluasi perjalanan"]
];

const monthGrid = document.getElementById("monthGrid");

monthlyThemes.forEach((item, index) => {
  const card = document.createElement("article");
  card.className = "month-card";

  const number = String(index + 1).padStart(2, "0");

  card.innerHTML = `
    <span>${number} / 12 — ${item[0]}</span>
    <b>${item[1]}</b>
    <small>${item[2]}</small>
  `;

  monthGrid.appendChild(card);
});

// ==========================================
// KATA AI CHATBOT
// ==========================================

const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");
const chatMessages = document.getElementById("chatMessages");

function addMessage(message, type) {
  const bubble = document.createElement("div");

  bubble.className = `chat-bubble ${type}`;
  bubble.textContent = message;

  chatMessages.appendChild(bubble);
  chatMessages.scrollTop = chatMessages.scrollHeight;

  return bubble;
}

function getLocalAnswer(question) {
  const q = question.toLowerCase();

  const knowledge = [
    {
      keywords: ["triad", "krr"],
      answer:
        "Triad KRR adalah tiga risiko yang perlu dipahami remaja: seksualitas, HIV/AIDS, dan Napza. Pemahaman ini membantu remaja membuat keputusan yang bertanggung jawab."
    },
    {
      keywords: ["8 fungsi", "delapan fungsi", "fungsi keluarga"],
      answer:
        "Delapan fungsi keluarga meliputi: fungsi agama, sosial budaya, cinta kasih, perlindungan, reproduksi, sosialisasi dan pendidikan, ekonomi, serta pembinaan lingkungan."
    },
    {
      keywords: ["pik-r", "pik r"],
      answer:
        "PIK-R atau Pusat Informasi dan Konseling Remaja merupakan wadah kegiatan program GenRe yang dikelola dari, oleh, dan untuk remaja, dengan dukungan pendampingan dan pembinaan."
    },
    {
      keywords: ["genre", "gen re"],
      answer:
        "GenRe merupakan singkatan dari Generasi Berencana. Program ini mendorong remaja merencanakan kehidupan berkeluarga dan mempersiapkan masa depan dengan lebih matang."
    },
    {
      keywords: ["pendewasaan usia perkawinan", "pup"],
      answer:
        "Pendewasaan Usia Perkawinan (PUP) merupakan upaya untuk meningkatkan kesadaran tentang pentingnya perencanaan kehidupan berkeluarga secara matang."
    },
    {
      keywords: ["napza", "narkoba"],
      answer:
        "NAPZA merupakan singkatan dari narkotika, psikotropika, dan zat adiktif lainnya. Remaja perlu memahami risikonya dan membangun lingkungan pergaulan yang sehat."
    },
    {
      keywords: ["hiv", "aids"],
      answer:
        "HIV adalah virus yang menyerang sistem kekebalan tubuh, sedangkan AIDS merupakan kondisi lanjutan akibat infeksi HIV yang tidak ditangani. Informasi yang benar membantu mengurangi stigma dan diskriminasi."
    },
    {
      keywords: ["kesehatan reproduksi", "kespro"],
      answer:
        "Kesehatan reproduksi mencakup kondisi sehat secara fisik, mental, dan sosial terkait sistem, fungsi, serta proses reproduksi. Remaja perlu memperoleh informasi yang akurat dan sesuai usia."
    }
  ];

  for (const item of knowledge) {
    if (item.keywords.some(word => q.includes(word))) {
      return item.answer;
    }
  }

  return "Terima kasih atas pertanyaanmu! Aku belum memiliki informasi khusus untuk pertanyaan tersebut. Coba tanyakan tentang GenRe, Triad KRR, PIK-R, kesehatan reproduksi, atau delapan fungsi keluarga. Untuk informasi lebih lanjut, kamu bisa merujuk pada sumber resmi BKKBN.";
}

async function askKataAI(question) {
  addMessage(question, "user");

  const loading = addMessage("KATA AI sedang menyiapkan jawaban...", "bot");

  try {
    if (CONFIG.API_URL) {
      const response = await fetch(`${CONFIG.API_URL}/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ message: question })
      });

      if (!response.ok) {
        throw new Error("Server AI tidak merespons.");
      }

      const data = await response.json();

      loading.textContent =
        data.reply || "Maaf, belum ada jawaban yang tersedia.";

    } else {
      await new Promise(resolve => setTimeout(resolve, 600));
      loading.textContent = getLocalAnswer(question);
    }

  } catch (error) {
    loading.textContent =
      "Maaf, KATA AI sedang mengalami kendala. Silakan coba kembali nanti.";
  }

  chatMessages.scrollTop = chatMessages.scrollHeight;
}

chatForm.addEventListener("submit", event => {
  event.preventDefault();

  const question = chatInput.value.trim();

  if (!question) return;

  if (question.length > 1000) {
    alert("Pertanyaan terlalu panjang.");
    return;
  }

  chatInput.value = "";
  askKataAI(question);
});

// Quick prompts

document.querySelectorAll("[data-prompt]").forEach(button => {
  button.addEventListener("click", () => {
    const question = button.dataset.prompt;
    askKataAI(question);
  });
});

// ==========================================
// VOICE BOX
// ==========================================

const voiceForm = document.getElementById("voiceForm");

voiceForm.addEventListener("submit", event => {
  event.preventDefault();

  const type = document.getElementById("voiceType").value;
  const message = document.getElementById("voiceMessage").value.trim();
  const privacy = document.getElementById("privacyCheck").checked;
  const status = document.getElementById("voiceStatus");

  if (!message || !privacy) {
    status.textContent = "Lengkapi pesan dan persetujuan privasi.";
    return;
  }

  // Demo lokal: tidak menyimpan atau mengirim data.
  status.textContent =
    "Terima kasih! Ini masih demo lokal. Pesan belum dikirim atau disimpan.";

  console.log("Demo Voice Box:", {
    type,
    message
  });

  voiceForm.reset();
});

// ==========================================
// INTERACTIVE GAMES
// ==========================================

const games = {
  quiz: {
    title: "Kuis GenRe",
    questions: [
      {
        question: "Apa kepanjangan dari GenRe?",
        options: [
          "Generasi Remaja",
          "Generasi Berencana",
          "Gerakan Remaja",
          "Generasi Berkarya"
        ],
        answer: 1,
        explanation: "GenRe adalah singkatan dari Generasi Berencana."
      },
      {
        question: "Apa kepanjangan PIK-R?",
        options: [
          "Pusat Informasi dan Konseling Remaja",
          "Pusat Inovasi Keluarga Remaja",
          "Program Informasi Kesehatan Remaja",
          "Pusat Inspirasi Kreatif Remaja"
        ],
        answer: 0,
        explanation: "PIK-R adalah Pusat Informasi dan Konseling Remaja."
      },
      {
        question: "Berapa jumlah fungsi keluarga?",
        options: ["5", "6", "7", "8"],
        answer: 3,
        explanation: "Terdapat delapan fungsi keluarga."
      },
      {
        question: "Apa saja bagian dari Triad KRR?",
        options: [
          "Pendidikan, ekonomi, dan budaya",
          "Seksualitas, HIV/AIDS, dan Napza",
          "Kesehatan, olahraga, dan pendidikan",
          "Keluarga, sekolah, dan masyarakat"
        ],
        answer: 1,
        explanation: "Triad KRR terdiri dari seksualitas, HIV/AIDS, dan Napza."
      }
    ]
  },

  fact: {
    title: "Fact or Myth",
    questions: [
      {
        question: "Keluarga memiliki delapan fungsi.",
        options: ["FAKTA", "MITOS"],
        answer: 0,
        explanation: "Benar! Terdapat delapan fungsi keluarga."
      },
      {
        question: "Semua informasi di media sosial pasti benar.",
        options: ["FAKTA", "MITOS"],
        answer: 1,
        explanation: "Informasi perlu diperiksa melalui sumber tepercaya."
      },
      {
        question: "Remaja berhak mendapatkan informasi kesehatan yang benar.",
        options: ["FAKTA", "MITOS"],
        answer: 0,
        explanation: "Informasi kesehatan yang benar penting bagi remaja."
      },
      {
        question: "PIK-R hanya boleh diikuti oleh orang dewasa.",
        options: ["FAKTA", "MITOS"],
        answer: 1,
        explanation: "PIK-R merupakan wadah yang ditujukan untuk remaja."
      }
    ]
  },

  scenario: {
    title: "What Would You Do?",
    questions: [
      {
        question: "Temanmu membagikan berita yang belum jelas kebenarannya. Apa yang kamu lakukan?",
        options: [
          "Langsung ikut membagikan",
          "Memeriksa sumber dan faktanya",
          "Menyebarkannya ke grup lain",
          "Membuat berita tambahan"
        ],
        answer: 1,
        explanation: "Memeriksa fakta sebelum membagikan informasi adalah sikap literasi digital."
      },
      {
        question: "Temanmu sedang kesulitan memahami materi sekolah. Apa respons terbaik?",
        options: [
          "Mengabaikannya",
          "Mengejeknya",
          "Membantu atau mengarahkannya ke sumber belajar",
          "Menyalahkannya"
        ],
        answer: 2,
        explanation: "Saling mendukung dapat membangun lingkungan belajar yang positif."
      },
      {
        question: "Kamu menerima informasi kesehatan dari akun yang tidak jelas. Apa langkahmu?",
        options: [
          "Langsung percaya",
          "Memeriksa sumber resmi dan tepercaya",
          "Menyebarkan dahulu",
          "Mengubah informasinya"
        ],
        answer: 1,
        explanation: "Informasi kesehatan sebaiknya diperiksa melalui sumber resmi."
      }
    ]
  },

  word: {
    title: "Word Challenge",
    questions: [
      {
        question: "Aku merupakan wadah informasi dan konseling untuk remaja. Siapakah aku?",
        options: ["PIK-R", "PKK", "OSIS", "BEM"],
        answer: 0,
        explanation: "PIK-R adalah Pusat Informasi dan Konseling Remaja."
      },
      {
        question: "Aku terdiri dari delapan peran penting dalam kehidupan keluarga. Apakah aku?",
        options: ["Triad KRR", "Fungsi Keluarga", "PUP", "Napza"],
        answer: 1,
        explanation: "Jawabannya adalah delapan fungsi keluarga."
      },
      {
        question: "Aku merupakan program yang mengajak remaja merencanakan masa depan. Apakah aku?",
        options: ["GenRe", "KIR", "PMR", "Pramuka"],
        answer: 0,
        explanation: "GenRe adalah Generasi Berencana."
      }
    ]
  }
};

const gameModal = document.getElementById("gameModal");
const gameContent = document.getElementById("gameContent");
const modalClose = document.getElementById("modalClose");

let currentGame = null;
let currentQuestion = 0;
let currentScore = 0;
let answered = false;

function openGame(gameName) {
  currentGame = games[gameName];
  currentQuestion = 0;
  currentScore = 0;

  if (!currentGame) return;

  gameModal.classList.add("active");
  gameModal.setAttribute("aria-hidden", "false");

  document.body.style.overflow = "hidden";

  renderQuestion();
}

function closeGame() {
  gameModal.classList.remove("active");
  gameModal.setAttribute("aria-hidden", "true");

  document.body.style.overflow = "";
}

modalClose.addEventListener("click", closeGame);

gameModal.addEventListener("click", event => {
  if (event.target === gameModal) {
    closeGame();
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeGame();
  }
});

document.querySelectorAll(".game-launch").forEach(button => {
  button.addEventListener("click", () => {
    openGame(button.dataset.game);
  });
});

function renderQuestion() {
  const questionData = currentGame.questions[currentQuestion];

  answered = false;

  gameContent.innerHTML = `
    <div class="eyebrow">${currentGame.title}</div>

    <h2>${currentGame.title}</h2>

    <p>
      Pertanyaan ${currentQuestion + 1}
      dari ${currentGame.questions.length}
    </p>

    <div class="score-text">
      Skor: ${currentScore}
    </div>

    <p class="game-question">
      ${questionData.question}
    </p>

    <div class="answer-list">
      ${questionData.options.map((option, index) => `
        <button
          class="answer-option"
          data-answer="${index}">
          ${String.fromCharCode(65 + index)}. ${option}
        </button>
      `).join("")}
    </div>

    <div id="answerFeedback"></div>
  `;

  document.querySelectorAll("[data-answer]").forEach(button => {
    button.addEventListener("click", () => {
      selectAnswer(Number(button.dataset.answer));
    });
  });
}

function selectAnswer(selectedIndex) {
  if (answered) return;

  answered = true;

  const questionData = currentGame.questions[currentQuestion];
  const isCorrect = selectedIndex === questionData.answer;

  const buttons = document.querySelectorAll("[data-answer]");

  buttons.forEach((button, index) => {
    button.disabled = true;

    if (index === questionData.answer) {
      button.classList.add("correct");
    }

    if (index === selectedIndex && !isCorrect) {
      button.classList.add("wrong");
    }
  });

  if (isCorrect) {
    currentScore += 10;
  }

  const feedback = document.getElementById("answerFeedback");

  feedback.innerHTML = `
    <div class="feedback">
      <b>${isCorrect ? "✓ Jawaban benar!" : "Belum tepat!"}</b>
      <p>${questionData.explanation}</p>
    </div>

    <button class="btn btn-primary" id="nextQuestion">
      ${currentQuestion + 1 === currentGame.questions.length
        ? "Lihat hasil"
        : "Pertanyaan berikutnya"}
      →
    </button>
  `;

  document.getElementById("nextQuestion").addEventListener("click", () => {
    currentQuestion++;

    if (currentQuestion < currentGame.questions.length) {
      renderQuestion();
    } else {
      showFinalScore();
    }
  });
}

function showFinalScore() {
  const total = currentGame.questions.length * 10;
  const percentage = Math.round((currentScore / total) * 100);

  let message = "Tetap semangat belajar!";

  if (percentage >= 80) {
    message = "Hebat! Pengetahuanmu sudah sangat baik.";
  } else if (percentage >= 50) {
    message = "Bagus! Terus tingkatkan pemahamanmu.";
  }

  gameContent.innerHTML = `
    <div class="eyebrow">GAME COMPLETED</div>

    <h2>Permainan selesai!</h2>

    <p>${message}</p>

    <div class="score-text">
      ${currentScore} / ${total}
    </div>

    <p>
      Kamu menyelesaikan ${currentGame.questions.length}
      pertanyaan.
    </p>

    <button class="btn btn-primary" id="playAgain">
      Main lagi ↻
    </button>

    <button class="btn btn-outline" id="finishGame">
      Tutup
    </button>
  `;

  document.getElementById("playAgain").addEventListener("click", () => {
    currentQuestion = 0;
    currentScore = 0;
    renderQuestion();
  });

  document.getElementById("finishGame").addEventListener("click", closeGame);
}

console.log("KATA KITA website berhasil dimuat.");
