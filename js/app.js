/* ===== לומדים אנגלית — לוגיקה ===== */

/* ---------- הקראה באנגלית (Web Speech API) ---------- */
function speak(text) {
  if (!("speechSynthesis" in window)) return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text.replace(/\(.*?\)/g, ""));
    u.lang = "en-US";
    u.rate = 0.85;
    window.speechSynthesis.speak(u);
  } catch (e) {
    /* בדפדפנים בלי קול — פשוט לא מקריאים */
  }
}

function speakBtn(text) {
  return `<button class="speak-btn" type="button" title="הקראה" aria-label="הקראת ${text}" onclick="speak('${text.replace(/'/g, "\\'")}')">🔊</button>`;
}

/* ---------- שמירת התקדמות ---------- */
const PROGRESS_KEY = "english-site-progress";

function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem(PROGRESS_KEY)) || { quizzes: [], bestScore: 0, cardsSeen: 0 };
  } catch (e) {
    return { quizzes: [], bestScore: 0, cardsSeen: 0 };
  }
}

function saveProgress(p) {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(p));
  } catch (e) { /* מצב פרטי — מוותרים על שמירה */ }
}

/* ---------- סימון קישור פעיל בניווט ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const page = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".topnav a.navlink").forEach(a => {
    if (a.getAttribute("href") === page) a.classList.add("active");
  });
});

/* ---------- ערבוב מערך ---------- */
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* ========== איחוד אוצר המילים מכל הרמות ========== */
function getAllVocab() {
  const merged = Object.assign({}, VOCAB);
  if (typeof VOCAB2 !== "undefined") Object.assign(merged, VOCAB2);
  return merged;
}

function getAllDecks() {
  const merged = Object.assign({}, FLASHCARD_DECKS);
  if (typeof FLASHCARD_DECKS2 !== "undefined") Object.assign(merged, FLASHCARD_DECKS2);
  return merged;
}

/* ========== עמוד אוצר מילים ========== */
function initVocabulary() {
  const tabsEl = document.getElementById("vocab-tabs");
  const contentEl = document.getElementById("vocab-content");
  if (!tabsEl || !contentEl) return;

  const ALL = getAllVocab();
  const keys = Object.keys(ALL);
  keys.forEach((key, i) => {
    const btn = document.createElement("button");
    btn.className = "tab-btn" + (i === 0 ? " active" : "");
    btn.type = "button";
    btn.textContent = `${ALL[key].icon} ${ALL[key].title}`;
    btn.addEventListener("click", () => {
      tabsEl.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderVocabCategory(key, contentEl);
    });
    tabsEl.appendChild(btn);
  });

  renderVocabCategory(keys[0], contentEl);
}

function renderVocabCategory(key, contentEl) {
  const cat = getAllVocab()[key];
  let rows = cat.words.map(w => `
    <tr>
      <td class="en-cell"><span class="en">${w.en}</span></td>
      <td>${w.t}</td>
      <td>${w.he}</td>
      <td>${speakBtn(w.en)}</td>
    </tr>`).join("");

  contentEl.innerHTML = `
    <div class="card">
      <h2>${cat.icon} ${cat.title} <small style="color:var(--ink-soft);font-weight:400">(${cat.words.length} מילים)</small></h2>
      <div class="table-wrap">
        <table class="study">
          <thead>
            <tr><th class="en-cell">באנגלית</th><th>איך מבטאים</th><th>בעברית</th><th>🔊</th></tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    </div>`;
}

/* ========== עמוד אלפבית ========== */
function initAlphabet() {
  const el = document.getElementById("alphabet-table");
  if (!el) return;

  const rows = ALPHABET.map(l => `
    <tr>
      <td class="en-cell"><span class="en" style="font-size:1.3rem">${l.letter}</span></td>
      <td>${l.name}</td>
      <td>${l.sound}</td>
      <td class="en-cell"><span class="en">${l.example}</span></td>
      <td>${l.exampleHe}</td>
      <td>${speakBtn(l.example)}</td>
    </tr>`).join("");

  el.innerHTML = `
    <div class="table-wrap">
      <table class="study">
        <thead>
          <tr><th class="en-cell">האות</th><th>שם האות</th><th>הצליל</th><th class="en-cell">מילה לדוגמה</th><th>פירוש</th><th>🔊</th></tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>`;
}

/* ========== חידון ========== */
const QUIZ_LENGTH = 10;
let quizState = null;

function buildVocabQuestions() {
  // בונים שאלות "מה הפירוש של..." מתוך אוצר המילים (כל הרמות)
  const all = [];
  Object.values(getAllVocab()).forEach(cat => cat.words.forEach(w => all.push(w)));
  const picked = shuffle(all).slice(0, 40);
  return picked.map(w => {
    const wrong = shuffle(all.filter(x => x.he !== w.he)).slice(0, 3).map(x => x.he);
    const choices = shuffle([w.he, ...wrong]);
    return {
      q: `מה הפירוש של: ${w.en}?`,
      speakText: w.en,
      choices,
      correct: choices.indexOf(w.he),
      explain: `${w.en} (${w.t}) = ${w.he}`
    };
  });
}

function startQuiz(kind) {
  let pool;
  let passageHtml = null;

  if (kind === "vocab") {
    pool = buildVocabQuestions();
  } else if (kind === "grammar2" && typeof GRAMMAR_QUESTIONS2 !== "undefined") {
    pool = shuffle(GRAMMAR_QUESTIONS2);
  } else if (kind === "completion" && typeof AMIRNET_COMPLETIONS !== "undefined") {
    pool = shuffle(AMIRNET_COMPLETIONS);
  } else if (kind === "restatement" && typeof AMIRNET_RESTATEMENTS !== "undefined") {
    pool = shuffle(AMIRNET_RESTATEMENTS);
  } else if (kind === "reading" && typeof AMIRNET_PASSAGES !== "undefined") {
    const passage = AMIRNET_PASSAGES[Math.floor(Math.random() * AMIRNET_PASSAGES.length)];
    pool = passage.questions.slice();
    passageHtml = `<div class="sim-passage" dir="ltr"><h3>${passage.title}</h3>${passage.text.split("\n\n").map(p => `<p>${p}</p>`).join("")}</div>`;
  } else {
    pool = shuffle(GRAMMAR_QUESTIONS);
  }

  quizState = {
    kind,
    questions: pool.slice(0, QUIZ_LENGTH),
    index: 0,
    score: 0,
    passageHtml
  };
  document.getElementById("quiz-menu").style.display = "none";
  document.getElementById("quiz-area").style.display = "block";
  renderQuizQuestion();
}

function renderQuizQuestion() {
  const area = document.getElementById("quiz-area");
  const s = quizState;

  if (s.index >= s.questions.length) {
    finishQuiz();
    return;
  }

  const q = s.questions[s.index];
  const options = q.choices.map((c, i) =>
    `<button class="quiz-option" type="button" dir="auto" data-i="${i}">${c}</button>`).join("");

  area.innerHTML = `
    <div class="card">
      <div class="quiz-progress">שאלה ${s.index + 1} מתוך ${s.questions.length} · ניקוד: ${s.score}</div>
      ${s.passageHtml || ""}
      <div class="quiz-question" dir="auto">${q.q} ${q.speakText ? speakBtn(q.speakText) : ""}</div>
      <div class="quiz-choice-row">${options}</div>
      <div class="quiz-feedback" id="quiz-feedback"></div>
      <button class="btn" id="quiz-next" type="button" style="display:none">לשאלה הבאה ←</button>
    </div>`;

  area.querySelectorAll(".quiz-option").forEach(btn => {
    btn.addEventListener("click", () => answerQuiz(parseInt(btn.dataset.i, 10)));
  });
}

function answerQuiz(chosen) {
  const s = quizState;
  const q = s.questions[s.index];
  const feedback = document.getElementById("quiz-feedback");
  const buttons = document.querySelectorAll(".quiz-option");

  buttons.forEach(b => { b.disabled = true; });
  buttons[q.correct].classList.add("correct");

  if (chosen === q.correct) {
    s.score++;
    feedback.textContent = "✅ נכון! " + q.explain;
    feedback.className = "quiz-feedback good";
  } else {
    buttons[chosen].classList.add("wrong");
    feedback.textContent = "❌ לא מדויק. " + q.explain;
    feedback.className = "quiz-feedback bad";
  }

  const next = document.getElementById("quiz-next");
  next.style.display = "inline-block";
  next.textContent = s.index + 1 >= s.questions.length ? "לתוצאה הסופית 🏁" : "לשאלה הבאה ←";
  next.addEventListener("click", () => {
    s.index++;
    renderQuizQuestion();
  });
}

function finishQuiz() {
  const s = quizState;
  const area = document.getElementById("quiz-area");
  const pct = Math.round((s.score / s.questions.length) * 100);

  const progress = loadProgress();
  progress.quizzes.push({ kind: s.kind, score: s.score, total: s.questions.length });
  if (progress.quizzes.length > 50) progress.quizzes = progress.quizzes.slice(-50);
  progress.bestScore = Math.max(progress.bestScore, pct);
  saveProgress(progress);

  let msg;
  if (pct === 100) msg = "מושלם! כל הכבוד! 🏆";
  else if (pct >= 80) msg = "מצוין! אתם בדרך הנכונה 🎉";
  else if (pct >= 60) msg = "יפה מאוד! שווה לחזור על החומר ולנסות שוב 💪";
  else msg = "התחלה טובה! חזרו לשיעורים ונסו שוב — ככה לומדים 📖";

  area.innerHTML = `
    <div class="card" style="text-align:center">
      <h2>סיימתם את החידון!</h2>
      <div class="score-big">${s.score} / ${s.questions.length}</div>
      <p>${msg}</p>
      <button class="btn" type="button" onclick="startQuiz('${s.kind}')">עוד סיבוב 🔄</button>
      <button class="btn secondary" type="button" onclick="backToQuizMenu()">חזרה לבחירת חידון</button>
    </div>`;

  renderProgressStats();
}

function backToQuizMenu() {
  document.getElementById("quiz-area").style.display = "none";
  document.getElementById("quiz-area").innerHTML = "";
  document.getElementById("quiz-menu").style.display = "block";
}

/* ========== כרטיסיות (Flashcards) ========== */
let flashState = null;

function startFlashcards(deckKey) {
  const deck = getAllDecks()[deckKey];
  const ALL = getAllVocab();
  const words = [];
  deck.categories.forEach(k => ALL[k].words.forEach(w => words.push(w)));
  flashState = { words: shuffle(words), index: 0, flipped: false };

  document.getElementById("flash-menu").style.display = "none";
  document.getElementById("flash-area").style.display = "block";
  renderFlashcard();
}

function renderFlashcard() {
  const area = document.getElementById("flash-area");
  const s = flashState;
  const w = s.words[s.index];

  area.innerHTML = `
    <div class="card flashcard-zone">
      <div class="quiz-progress">כרטיס ${s.index + 1} מתוך ${s.words.length}</div>
      <button class="flashcard${s.flipped ? " flipped" : ""}" id="flashcard" type="button" aria-label="הפיכת הכרטיס">
        <div class="flashcard-inner">
          <div class="flashcard-face flashcard-front">
            <span class="en" style="color:#fff">${w.en}</span>
            <span class="small">לחצו כדי לראות את התרגום</span>
          </div>
          <div class="flashcard-face flashcard-back">
            <span>${w.he}</span>
            <span class="small">${w.t}</span>
          </div>
        </div>
      </button>
      <div class="flash-controls">
        <button class="btn secondary" type="button" id="flash-speak">🔊 שמיעה</button>
        <button class="btn" type="button" id="flash-next">הכרטיס הבא ←</button>
        <button class="btn secondary" type="button" onclick="backToFlashMenu()">סיום</button>
      </div>
    </div>`;

  document.getElementById("flashcard").addEventListener("click", () => {
    flashState.flipped = !flashState.flipped;
    document.getElementById("flashcard").classList.toggle("flipped", flashState.flipped);
  });

  document.getElementById("flash-speak").addEventListener("click", () => speak(w.en));

  document.getElementById("flash-next").addEventListener("click", () => {
    const progress = loadProgress();
    progress.cardsSeen = (progress.cardsSeen || 0) + 1;
    saveProgress(progress);

    flashState.index = (flashState.index + 1) % flashState.words.length;
    flashState.flipped = false;
    renderFlashcard();
  });
}

function backToFlashMenu() {
  document.getElementById("flash-area").style.display = "none";
  document.getElementById("flash-area").innerHTML = "";
  document.getElementById("flash-menu").style.display = "block";
  renderProgressStats();
}

/* ========== סטטיסטיקות התקדמות ========== */
function renderProgressStats() {
  const el = document.getElementById("progress-stats");
  if (!el) return;

  const p = loadProgress();
  const quizCount = p.quizzes.length;
  const last = quizCount ? p.quizzes[quizCount - 1] : null;

  el.innerHTML = `
    <div class="stats-row">
      <div class="stat"><div class="stat-num">${quizCount}</div><div class="stat-label">חידונים שהושלמו</div></div>
      <div class="stat"><div class="stat-num">${p.bestScore}%</div><div class="stat-label">הציון הטוב ביותר</div></div>
      <div class="stat"><div class="stat-num">${p.cardsSeen || 0}</div><div class="stat-label">כרטיסיות שנצפו</div></div>
      <div class="stat"><div class="stat-num">${last ? last.score + "/" + last.total : "—"}</div><div class="stat-label">החידון האחרון</div></div>
    </div>`;
}

/* ========== עמוד תרגול — תפריטים ========== */
function initPractice() {
  const flashMenu = document.getElementById("flash-deck-buttons");
  if (flashMenu) {
    Object.entries(getAllDecks()).forEach(([key, deck]) => {
      const btn = document.createElement("button");
      btn.className = "btn secondary";
      btn.type = "button";
      btn.textContent = deck.title;
      btn.addEventListener("click", () => startFlashcards(key));
      flashMenu.appendChild(btn);
    });
  }
  renderProgressStats();
}

/* ========== תוכנית 30 יום — צ'קבוקסים ופס התקדמות ========== */
function initStudyPlan() {
  const checks = document.querySelectorAll(".plan-check");
  if (!checks.length) return;

  const progress = loadProgress();
  progress.planDays = progress.planDays || {};

  function refreshBar() {
    const done = Object.values(progress.planDays).filter(Boolean).length;
    const pct = Math.round((done / checks.length) * 100);
    const bar = document.getElementById("plan-bar");
    const label = document.getElementById("plan-bar-label");
    if (bar) bar.style.width = pct + "%";
    if (label) {
      label.textContent = done === 0
        ? "עוד לא סימנתם ימים — יום 1 מחכה לכם!"
        : `הושלמו ${done} מתוך ${checks.length} ימים (${pct}%)` + (done === checks.length ? " — סיימתם את כל התוכנית! בהצלחה במבחן! 🍀" : "");
    }
  }

  checks.forEach(chk => {
    const day = chk.dataset.day;
    chk.checked = !!progress.planDays[day];
    chk.addEventListener("change", () => {
      progress.planDays[day] = chk.checked;
      saveProgress(progress);
      refreshBar();
    });
  });

  refreshBar();
}

/* ---------- אתחול לפי עמוד ---------- */
document.addEventListener("DOMContentLoaded", () => {
  initVocabulary();
  initAlphabet();
  initPractice();
  initStudyPlan();
});
