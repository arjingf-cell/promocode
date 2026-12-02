// =============================================================================
// PROMOSYON KODLARI (codes.js içindeki window.PROMO_CODES dizisinden okunur)
// Downloads\promotion_codes.csv dosyasındaki 10.000 kod codes.js içine aktarıldı.
// Yeni kod eklemek için codes.js dosyasındaki window.PROMO_CODES dizisini güncelleyebilirsin.
// =============================================================================
const PROMO_CODES =
  Array.isArray(window.PROMO_CODES) && window.PROMO_CODES.length > 0
    ? window.PROMO_CODES
    : ["ORNEK-KOD-1", "ORNEK-KOD-2"];

const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.arjin.mewenglish";
const STORAGE_CODE_KEY = "mewenglish_qr_promo_code_v1";
const STORAGE_RESULT_KEY = "mewenglish_qr_result_v3";
const AUTO_ADVANCE_MS = 400;
const MILESTONE_MS = 1050;

const QUESTIONS = [
  {
    level: "A1 • Kolay",
    weight: 6,
    prompt: "I ___ a student.",
    options: ["am", "is", "are", "be"],
    correctIndex: 0,
  },
  {
    level: "A2 • Kolay",
    weight: 8,
    prompt: "She ___ to school every day.",
    options: ["go", "goes", "going", "gone"],
    correctIndex: 1,
  },
  {
    level: "B1 • Kolay",
    weight: 10,
    prompt: "I have lived here ___ five years.",
    options: ["since", "for", "from", "at"],
    correctIndex: 1,
  },
  {
    level: "B1 • Orta",
    weight: 12,
    prompt: "If it ___ tomorrow, we will stay home.",
    options: ["will rain", "rains", "rained", "raining"],
    correctIndex: 1,
  },
  {
    level: "B2 • Zor",
    weight: 15,
    prompt:
      "By the time the rescue team arrived, the hikers ___ in the cave for three days.",
    options: [
      "were trapped",
      "have been trapped",
      "had been trapped",
      "would be trapped",
    ],
    correctIndex: 2,
  },
  {
    level: "B2 • Zor",
    weight: 15,
    prompt: "I'd rather you ___ anyone about the contract until Monday.",
    options: ["don't tell", "didn't tell", "haven't told", "won't tell"],
    correctIndex: 1,
  },
  {
    level: "C1 • Zor",
    weight: 17,
    prompt:
      "Scarcely ___ the announcement when the stock prices plummeted.",
    options: [
      "the CEO made",
      "did the CEO make",
      "had the CEO made",
      "has the CEO made",
    ],
    correctIndex: 2,
  },
  {
    level: "C1 • Zor",
    weight: 17,
    prompt:
      "The committee insisted that the final draft ___ before the press release.",
    options: ["is revised", "was revised", "be revised", "has been revised"],
    correctIndex: 2,
  },
];

const MILESTONES = {
  2: {
    title: "Harika gidiyorsun!",
    sub: "İlk 2 soru tamam, şimdi B1 başlıyor.",
  },
  4: {
    title: "Yarısına geldin, süpersin!",
    sub: "Şimdi gerçek B2 seviyesi başlıyor.",
  },
  6: {
    title: "Muhteşem tempo!",
    sub: "Son 2 soru: C1 finaline hazırsın.",
  },
};

function evaluatePlacement(answers) {
  let correctCount = 0;
  let weightedScore = 0;
  let baseCorrect = 0;
  let b2Correct = 0;
  let c1Correct = 0;

  QUESTIONS.forEach((q, idx) => {
    if (answers[idx]) {
      correctCount += 1;
      weightedScore += q.weight;
      if (idx <= 3) baseCorrect += 1;
      else if (idx <= 5) b2Correct += 1;
      else c1Correct += 1;
    }
  });

  if (
    correctCount === 8 ||
    (weightedScore >= 86 && c1Correct === 2 && baseCorrect >= 3)
  ) {
    return {
      code: "C1",
      badge: "Tahmini Düzey: C1",
      ladderIndex: 4,
      nextGoal: "C1+ Akıcılık — Seviyeni MewEnglish ile her gün keskin tut.",
      message:
        "Tebrikler, C1 seviyesindesin! Seviyeni korumak ve akıcılığını artırmak için 1 haftalık Premium hediyen hazır.",
      correctCount,
      weightedScore,
    };
  }

  if (
    (weightedScore >= 60 && baseCorrect >= 3 && b2Correct >= 1) ||
    correctCount >= 6
  ) {
    return {
      code: "B2",
      badge: "Tahmini Düzey: B2",
      ladderIndex: 3,
      nextGoal: "Sonraki hedef: C1 — İnce yapıları 1 haftalık Premium ile kapat.",
      message:
        "Çok iyisin ama C1 düzeyindeki ince yapılar seni zorladı. Zirveye çıkmak için 1 haftalık Premium'un seni bekliyor.",
      correctCount,
      weightedScore,
    };
  }

  if (weightedScore >= 46 && baseCorrect >= 3) {
    return {
      code: "B1+",
      badge: "Tahmini Düzey: B1+",
      ladderIndex: 2,
      nextGoal: "Sonraki hedef: B2 — B2 kilidini açmaya sadece bir adım kaldı.",
      message:
        "Günlük İngilizcen sağlam ama ileri gramer tuzaklarında takıldın! B2–C1 bariyerini aşmak için 1 haftalık Premium'unu hemen aktif et.",
      correctCount,
      weightedScore,
    };
  }

  if ((weightedScore >= 30 && baseCorrect >= 3) || correctCount >= 4) {
    return {
      code: "B1",
      badge: "Tahmini Düzey: B1",
      ladderIndex: 2,
      nextGoal: "Sonraki hedef: B2 — Günlük 10 dakikalık pratikle hızla seviye atla.",
      message:
        "Günlük İngilizcen sağlam ama ileri gramer tuzaklarında takıldın! B2–C1 bariyerini aşmak için 1 haftalık Premium'unu hemen aktif et.",
      correctCount,
      weightedScore,
    };
  }

  if (weightedScore >= 14 && correctCount >= 2) {
    return {
      code: "A2",
      badge: "Tahmini Düzey: A2",
      ladderIndex: 1,
      nextGoal: "Sonraki hedef: B1 — Temel kalıpları pekiştirmek için planın hazır.",
      message:
        "Temelin oluşuyor! Günlük kısa pratiklerle hızlıca B1'e çıkabilirsin. 1 haftalık Premium'un hazır.",
      correctCount,
      weightedScore,
    };
  }

  return {
    code: "A1",
    badge: "Tahmini Düzey: A1",
    ladderIndex: 0,
    nextGoal: "Sonraki hedef: A2 — Sıfırdan düzenli pratikle hızlı ilerle.",
    message:
      "Temelin oluşuyor! Günlük kısa pratiklerle hızlıca B1'e çıkabilirsin. 1 haftalık Premium'un hazır.",
    correctCount,
    weightedScore,
  };
}

const OPTION_KEYS = ["A", "B", "C", "D"];

const SVG_CHECK =
  '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><polyline points="20 6 9 17 4 12" /></svg>';
const SVG_CROSS =
  '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>';

const screenIntro = document.getElementById("screen-intro");
const screenQuiz = document.getElementById("screen-quiz");
const screenResult = document.getElementById("screen-result");

const btnStart = document.getElementById("btn-start");
const btnRetake = document.getElementById("btn-retake");

const quizCounter = document.getElementById("quiz-counter");
const quizLevelTag = document.getElementById("quiz-level-tag");
const progressTrack = document.querySelector(".progress-track");
const quizProgressFill = document.getElementById("quiz-progress-fill");
const quizQuestion = document.getElementById("quiz-question");
const quizOptions = document.getElementById("quiz-options");
const quizMilestone = document.getElementById("quiz-milestone");
const milestoneTitle = document.getElementById("milestone-title");
const milestoneSub = document.getElementById("milestone-sub");

const resultLevelBadge = document.getElementById("result-level-badge");
const resultScore = document.getElementById("result-score");
const resultNextGoal = document.getElementById("result-next-goal");
const resultMessage = document.getElementById("result-message");
const cefrSteps = Array.from(document.querySelectorAll(".cefr-step"));

const promoCodeText = document.getElementById("promo-code-text");
const btnCopyCode = document.getElementById("btn-copy-code");
const copyIconCopy = document.getElementById("copy-icon-copy");
const copyIconCheck = document.getElementById("copy-icon-check");
const copyLabel = document.getElementById("copy-label");
const btnRedeem = document.getElementById("btn-redeem");
const btnDownload = document.getElementById("btn-download");

let currentIndex = 0;
let answers = [];
let isLocked = false;
let advanceTimer = null;
let milestoneTimer = null;
let copyResetTimer = null;

function showScreen(target) {
  [screenIntro, screenQuiz, screenResult].forEach((el) => {
    const active = el === target;
    el.hidden = !active;
    el.classList.toggle("is-active", active);
  });
}

function getValidCodes() {
  const cleaned = PROMO_CODES.map((c) => String(c).trim()).filter(Boolean);
  return cleaned.length > 0 ? cleaned : ["ORNEK-KOD-1"];
}

function getOrAssignPromoCode() {
  const validCodes = getValidCodes();
  try {
    const saved = localStorage.getItem(STORAGE_CODE_KEY);
    if (saved && validCodes.includes(saved)) {
      return saved;
    }
    const randomIndex = Math.floor(Math.random() * validCodes.length);
    const chosen = validCodes[randomIndex];
    localStorage.setItem(STORAGE_CODE_KEY, chosen);
    return chosen;
  } catch {
    return validCodes[0];
  }
}

function renderQuestion() {
  const item = QUESTIONS[currentIndex];
  const stepNumber = currentIndex + 1;
  const pct = (stepNumber / QUESTIONS.length) * 100;

  isLocked = false;
  quizCounter.textContent = `${stepNumber} / ${QUESTIONS.length}`;
  quizLevelTag.textContent = item.level;
  quizProgressFill.style.width = `${pct}%`;
  progressTrack.setAttribute("aria-valuenow", String(stepNumber));
  quizQuestion.textContent = item.prompt;

  quizOptions.innerHTML = "";
  item.options.forEach((optText, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";

    const keySpan = document.createElement("span");
    keySpan.className = "option-key";
    keySpan.textContent = OPTION_KEYS[idx];

    const textSpan = document.createElement("span");
    textSpan.className = "option-text";
    textSpan.textContent = optText;

    const statusSpan = document.createElement("span");
    statusSpan.className = "option-status";
    statusSpan.setAttribute("aria-hidden", "true");

    btn.append(keySpan, textSpan, statusSpan);
    btn.addEventListener("click", () => handleAnswer(idx, btn));
    quizOptions.appendChild(btn);
  });
}

function handleAnswer(selectedIndex, selectedBtn) {
  if (isLocked) return;
  isLocked = true;

  const item = QUESTIONS[currentIndex];
  const allButtons = Array.from(quizOptions.querySelectorAll(".option-btn"));
  allButtons.forEach((b) => {
    b.disabled = true;
  });

  const isCorrect = selectedIndex === item.correctIndex;
  answers[currentIndex] = isCorrect;
  if (isCorrect) {
    selectedBtn.classList.add("is-correct");
    selectedBtn.querySelector(".option-status").innerHTML = SVG_CHECK;
  } else {
    selectedBtn.classList.add("is-wrong");
    selectedBtn.querySelector(".option-status").innerHTML = SVG_CROSS;
    const rightBtn = allButtons[item.correctIndex];
    if (rightBtn) {
      rightBtn.classList.add("is-reveal");
    }
  }

  window.clearTimeout(advanceTimer);
  advanceTimer = window.setTimeout(() => {
    const completedCount = currentIndex + 1;
    if (completedCount < QUESTIONS.length) {
      currentIndex += 1;
      const milestone = MILESTONES[completedCount];
      if (milestone) {
        showMilestoneThenAdvance(milestone);
      } else {
        renderQuestion();
      }
    } else {
      finishQuiz();
    }
  }, AUTO_ADVANCE_MS);
}

function hideMilestone() {
  window.clearTimeout(milestoneTimer);
  quizMilestone.hidden = true;
  quizMilestone.classList.remove("is-showing");
}

function showMilestoneThenAdvance(milestone) {
  milestoneTitle.textContent = milestone.title;
  milestoneSub.textContent = milestone.sub;
  quizMilestone.classList.remove("is-showing");
  quizMilestone.hidden = false;
  void quizMilestone.offsetWidth;
  quizMilestone.classList.add("is-showing");

  window.clearTimeout(milestoneTimer);
  milestoneTimer = window.setTimeout(() => {
    hideMilestone();
    renderQuestion();
  }, MILESTONE_MS);
}

function showResultScreen(finalAnswers) {
  const result = evaluatePlacement(finalAnswers);
  const selectedCode = getOrAssignPromoCode();

  resultLevelBadge.textContent = result.badge;
  resultScore.textContent = `${result.correctCount} / ${QUESTIONS.length} doğru • ${result.weightedScore} / 100 puan`;
  resultNextGoal.textContent = result.nextGoal;
  resultMessage.textContent = result.message;

  cefrSteps.forEach((stepEl, idx) => {
    stepEl.classList.toggle("is-passed", idx < result.ladderIndex);
    stepEl.classList.toggle("is-current", idx === result.ladderIndex);
  });

  promoCodeText.textContent = selectedCode;
  btnRedeem.href = `https://play.google.com/redeem?code=${encodeURIComponent(selectedCode)}`;
  btnDownload.href = PLAY_STORE_URL;

  resetCopyButton();
  showScreen(screenResult);
}

function finishQuiz() {
  try {
    localStorage.setItem(STORAGE_RESULT_KEY, JSON.stringify({ answers }));
  } catch {
    // Storage disabled or full; safe to ignore
  }
  showResultScreen(answers);
}

function startQuiz() {
  window.clearTimeout(advanceTimer);
  hideMilestone();
  currentIndex = 0;
  answers = [];
  showScreen(screenQuiz);
  renderQuestion();
}

function resetCopyButton() {
  window.clearTimeout(copyResetTimer);
  btnCopyCode.classList.remove("is-copied");
  copyIconCopy.hidden = false;
  copyIconCheck.hidden = true;
  copyLabel.textContent = "Kodu Kopyala";
}

async function copyPromoCode() {
  const code = promoCodeText.textContent.trim();
  if (!code) return;

  let copied = false;
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(code);
      copied = true;
    } catch {
      copied = false;
    }
  }

  if (!copied) {
    const temp = document.createElement("textarea");
    temp.value = code;
    temp.setAttribute("readonly", "");
    temp.style.position = "fixed";
    temp.style.opacity = "0";
    document.body.appendChild(temp);
    temp.select();
    try {
      copied = document.execCommand("copy");
    } catch {
      copied = false;
    }
    document.body.removeChild(temp);
  }

  if (copied) {
    btnCopyCode.classList.add("is-copied");
    copyIconCopy.hidden = true;
    copyIconCheck.hidden = false;
    copyLabel.textContent = "Kopyalandı!";

    window.clearTimeout(copyResetTimer);
    copyResetTimer = window.setTimeout(resetCopyButton, 2200);
  }
}

function hydrateSavedResultIfAny() {
  try {
    const rawResult = localStorage.getItem(STORAGE_RESULT_KEY);
    if (!rawResult) return;
    const parsed = JSON.parse(rawResult);
    if (Array.isArray(parsed?.answers) && parsed.answers.length === QUESTIONS.length) {
      showResultScreen(parsed.answers);
    }
  } catch {
    // Ignore malformed saved state
  }
}

btnStart.addEventListener("click", startQuiz);
btnRetake.addEventListener("click", startQuiz);
btnCopyCode.addEventListener("click", copyPromoCode);

hydrateSavedResultIfAny();
