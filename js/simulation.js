/* ===== מנוע סימולציית אמירנ"ט ===== */
/* מבנה כמו המבחן האמיתי: 3 פרקי השלמת משפטים (4 שאלות / 4 דק'),
   2 פרקי ניסוח מחדש (3 שאלות / 6 דק'), פרק הבנת הנקרא (5 שאלות / 15 דק').
   אדפטיביות קלה: רמת הפרק הבא נקבעת לפי ההצלחה עד כה. */

const SIM_SECTIONS = [
  { type: "completion", count: 4, seconds: 240, label: "השלמת משפטים" },
  { type: "completion", count: 4, seconds: 240, label: "השלמת משפטים" },
  { type: "restatement", count: 3, seconds: 360, label: "ניסוח מחדש" },
  { type: "completion", count: 4, seconds: 240, label: "השלמת משפטים" },
  { type: "restatement", count: 3, seconds: 360, label: "ניסוח מחדש" },
  { type: "reading", count: 5, seconds: 900, label: "הבנת הנקרא" }
];

let sim = null;

/* בחירה אקראית בלי חזרות מתוך מאגר לפי רמת קושי מועדפת */
function drawQuestions(pool, used, count, preferredDifficulty) {
  const byPref = [];
  const rest = [];
  shuffle(pool).forEach((q, idx) => {
    const key = pool.indexOf(q);
    if (used.has(q)) return;
    if (q.difficulty === preferredDifficulty) byPref.push(q);
    else rest.push(q);
  });
  // קודם מהרמה המועדפת, משלימים מהקרובות
  rest.sort((a, b) => Math.abs(a.difficulty - preferredDifficulty) - Math.abs(b.difficulty - preferredDifficulty));
  const picked = byPref.concat(rest).slice(0, count);
  picked.forEach(q => used.add(q));
  return picked;
}

function simTestMode() {
  return new URLSearchParams(location.search).has("testmode");
}

function startSimulation() {
  const used = new Set();
  sim = {
    sections: [],
    current: 0,
    answers: [],     // לכל פרק: מערך אינדקסים שנבחרו (או null)
    correctSoFar: 0,
    answeredSoFar: 0,
    level: 2,        // מתחילים ברמה בינונית, כמו במבחן האמיתי
    timerId: null,
    timeLeft: 0,
    passage: null,
    used
  };

  document.getElementById("sim-intro").style.display = "none";
  document.getElementById("sim-area").style.display = "block";
  buildSection(0);
  renderSimSection();
}

/* בונה את שאלות הפרק לפי הרמה האדפטיבית הנוכחית */
function buildSection(index) {
  const spec = SIM_SECTIONS[index];
  let questions;

  if (spec.type === "completion") {
    questions = drawQuestions(AMIRNET_COMPLETIONS, sim.used, spec.count, sim.level);
  } else if (spec.type === "restatement") {
    questions = drawQuestions(AMIRNET_RESTATEMENTS, sim.used, spec.count, sim.level);
  } else {
    // הבנת הנקרא: קטע שלם אחד, לפי הרמה
    const sorted = AMIRNET_PASSAGES.slice().sort((a, b) =>
      Math.abs(a.difficulty - sim.level) - Math.abs(b.difficulty - sim.level));
    sim.passage = sorted[Math.floor(Math.random() * Math.min(2, sorted.length))];
    questions = sim.passage.questions;
  }

  sim.sections[index] = { spec, questions, qIndex: 0 };
  sim.answers[index] = new Array(questions.length).fill(null);
  sim.timeLeft = simTestMode() ? 6 : spec.seconds;
}

/* עדכון הרמה האדפטיבית אחרי כל פרק */
function updateAdaptiveLevel(sectionIndex) {
  const sec = sim.sections[sectionIndex];
  const ans = sim.answers[sectionIndex];
  let correct = 0;
  sec.questions.forEach((q, i) => { if (ans[i] === q.correct) correct++; });
  sim.correctSoFar += correct;
  sim.answeredSoFar += sec.questions.length;

  const rate = correct / sec.questions.length;
  if (rate >= 0.75 && sim.level < 3) sim.level++;
  else if (rate < 0.5 && sim.level > 1) sim.level--;
}

function fmtTime(s) {
  const m = Math.floor(s / 60);
  const ss = s % 60;
  return `${m}:${ss < 10 ? "0" : ""}${ss}`;
}

function startSectionTimer() {
  clearInterval(sim.timerId);
  sim.timerId = setInterval(() => {
    sim.timeLeft--;
    const el = document.getElementById("sim-timer");
    if (el) {
      el.textContent = fmtTime(Math.max(0, sim.timeLeft));
      el.classList.toggle("low", sim.timeLeft <= 30);
    }
    if (sim.timeLeft <= 0) {
      clearInterval(sim.timerId);
      endSection(true);
    }
  }, 1000);
}

function renderSimSection() {
  const area = document.getElementById("sim-area");
  const sec = sim.sections[sim.current];
  const spec = sec.spec;
  const q = sec.questions[sec.qIndex];
  const chosen = sim.answers[sim.current][sec.qIndex];

  const dots = sec.questions.map((_, i) => {
    const answered = sim.answers[sim.current][i] !== null;
    const cls = "q-dot" + (i === sec.qIndex ? " current" : "") + (answered ? " answered" : "");
    return `<button type="button" class="${cls}" data-q="${i}" aria-label="שאלה ${i + 1}">${i + 1}</button>`;
  }).join("");

  const passageHtml = spec.type === "reading" ? `
    <div class="sim-passage" dir="ltr">
      <h3>${sim.passage.title}</h3>
      ${sim.passage.text.split("\n\n").map(p => `<p>${p}</p>`).join("")}
    </div>` : "";

  const choices = q.choices.map((c, i) => `
    <button type="button" class="quiz-option sim-choice${chosen === i ? " chosen" : ""}" data-i="${i}" dir="ltr">${c}</button>`).join("");

  area.innerHTML = `
    <div class="card">
      <div class="sim-header">
        <div>
          <strong>פרק ${sim.current + 1} מתוך ${SIM_SECTIONS.length}</strong> · ${spec.label}
          <span class="quiz-progress">(שאלה ${sec.qIndex + 1} מתוך ${sec.questions.length})</span>
        </div>
        <div class="sim-timer" id="sim-timer">${fmtTime(sim.timeLeft)}</div>
      </div>
      <div class="q-dots">${dots}</div>
      ${passageHtml}
      <div class="quiz-question" dir="${spec.type === "completion" || spec.type === "restatement" ? "ltr" : "ltr"}" style="text-align:left">${q.q}</div>
      <div class="sim-choices">${choices}</div>
      <div class="sim-nav">
        <button class="btn secondary" type="button" id="sim-prev" ${sec.qIndex === 0 ? "disabled" : ""}>→ שאלה קודמת</button>
        <button class="btn secondary" type="button" id="sim-next-q" ${sec.qIndex === sec.questions.length - 1 ? "disabled" : ""}>שאלה הבאה ←</button>
        <button class="btn" type="button" id="sim-end-section">סיום פרק ✔</button>
      </div>
      <p class="quiz-progress" style="margin-bottom:0">אפשר לנווט בין שאלות ולשנות תשובות — עד שהפרק מסתיים. כשנגמר הזמן, הפרק נסגר אוטומטית (כמו במבחן האמיתי).</p>
    </div>`;

  area.querySelectorAll(".sim-choice").forEach(btn => {
    btn.addEventListener("click", () => {
      sim.answers[sim.current][sec.qIndex] = parseInt(btn.dataset.i, 10);
      // עוברים אוטומטית לשאלה הבאה שלא נענתה, אם יש
      if (sec.qIndex < sec.questions.length - 1) sec.qIndex++;
      renderSimSection();
    });
  });

  area.querySelectorAll(".q-dot").forEach(btn => {
    btn.addEventListener("click", () => { sec.qIndex = parseInt(btn.dataset.q, 10); renderSimSection(); });
  });

  document.getElementById("sim-prev").addEventListener("click", () => { sec.qIndex--; renderSimSection(); });
  document.getElementById("sim-next-q").addEventListener("click", () => { sec.qIndex++; renderSimSection(); });
  document.getElementById("sim-end-section").addEventListener("click", () => {
    clearInterval(sim.timerId);
    endSection(false);
  });

  if (!sim.timerRunningFor || sim.timerRunningFor !== sim.current) {
    sim.timerRunningFor = sim.current;
    startSectionTimer();
  }
}

function endSection(timedOut) {
  updateAdaptiveLevel(sim.current);

  if (sim.current + 1 < SIM_SECTIONS.length) {
    sim.current++;
    buildSection(sim.current);
    const area = document.getElementById("sim-area");
    area.innerHTML = `
      <div class="card" style="text-align:center">
        <h2>${timedOut ? "⏰ נגמר הזמן — הפרק נסגר" : "✔ הפרק הושלם"}</h2>
        <p>הפרק הבא: <strong>${SIM_SECTIONS[sim.current].label}</strong> (${SIM_SECTIONS[sim.current].count} שאלות, ${Math.round(SIM_SECTIONS[sim.current].seconds / 60)} דקות)</p>
        <button class="btn" type="button" id="sim-continue">להתחלת הפרק ←</button>
      </div>`;
    document.getElementById("sim-continue").addEventListener("click", renderSimSection);
  } else {
    finishSimulation();
  }
}

/* הערכת ציון גסה בסולם 50-150, משוקללת לפי קושי */
function estimateScore() {
  let weighted = 0, weightedMax = 0;
  const diffWeight = { 1: 0.8, 2: 1.0, 3: 1.3 };

  sim.sections.forEach((sec, si) => {
    sec.questions.forEach((q, qi) => {
      const w = diffWeight[q.difficulty || sim.passage.difficulty] || 1;
      weightedMax += w;
      if (sim.answers[si][qi] === q.correct) weighted += w;
    });
  });

  const pct = weightedMax ? weighted / weightedMax : 0;
  return Math.max(50, Math.min(150, Math.round(50 + pct * 100)));
}

function finishSimulation() {
  clearInterval(sim.timerId);
  const area = document.getElementById("sim-area");

  let totalCorrect = 0, total = 0;
  const reviews = sim.sections.map((sec, si) => {
    const items = sec.questions.map((q, qi) => {
      const chosen = sim.answers[si][qi];
      const ok = chosen === q.correct;
      if (ok) totalCorrect++;
      total++;
      return `
        <div class="example">
          <div dir="ltr" style="text-align:left"><strong>${ok ? "✅" : "❌"}</strong> <span class="en" style="font-weight:400">${q.q}</span></div>
          <div dir="ltr" style="text-align:left">התשובה הנכונה: <span class="en">${q.choices[q.correct]}</span>${chosen !== null && !ok ? ` · סימנתם: <span class="en" style="color:var(--red)">${q.choices[chosen]}</span>` : ""}${chosen === null ? " · <em>לא נענתה</em>" : ""}</div>
          <div class="he-trans">${q.explain}</div>
        </div>`;
    }).join("");
    return `<details class="sim-review"><summary>פרק ${si + 1} — ${sec.spec.label}</summary>${items}</details>`;
  }).join("");

  const score = estimateScore();
  let levelText;
  if (score >= 134) levelText = "טווח פטור 🏆";
  else if (score >= 120) levelText = "טווח מתקדמים ב'";
  else if (score >= 100) levelText = "טווח מתקדמים א'";
  else if (score >= 85) levelText = "טווח בסיסי";
  else levelText = "טווח טרום בסיסי — יש עוד עבודה, ואתם בדרך!";

  const progress = loadProgress();
  progress.simulations = progress.simulations || [];
  progress.simulations.push({ score, correct: totalCorrect, total });
  if (progress.simulations.length > 30) progress.simulations = progress.simulations.slice(-30);
  saveProgress(progress);

  area.innerHTML = `
    <div class="card" style="text-align:center">
      <h2>הסימולציה הושלמה! 🏁</h2>
      <div class="score-big">${totalCorrect} / ${total}</div>
      <p>הערכת ציון (גסה!): <strong style="font-size:1.4rem">${Math.max(50, score - 7)}–${Math.min(150, score + 7)}</strong> · ${levelText}</p>
      <p style="color:var(--ink-soft);font-size:0.9rem">ההערכה משוקללת לפי רמת הקושי של השאלות שקיבלתם, אבל היא אינדיקציה בלבד — המבחן האמיתי מדויק יותר.</p>
      <button class="btn" type="button" onclick="location.reload()">סימולציה חדשה 🔄</button>
      <a class="btn secondary" href="amirnet.html">חזרה לאסטרטגיות</a>
    </div>
    <div class="card">
      <h2>📋 פירוט מלא — כל שאלה עם הסבר</h2>
      <p>עברו על כל הטעויות. כל טעות שאתם מבינים עכשיו = נקודות במבחן האמיתי.</p>
      ${reviews}
    </div>`;
}

document.addEventListener("DOMContentLoaded", () => {
  const startBtn = document.getElementById("sim-start");
  if (startBtn) startBtn.addEventListener("click", startSimulation);

  // סטטיסטיקת סימולציות קודמות במסך הפתיחה
  const prev = document.getElementById("sim-history");
  if (prev) {
    const p = loadProgress();
    const sims = p.simulations || [];
    if (sims.length) {
      const best = Math.max(...sims.map(s => s.score));
      const last = sims[sims.length - 1];
      prev.innerHTML = `
        <div class="stats-row">
          <div class="stat"><div class="stat-num">${sims.length}</div><div class="stat-label">סימולציות שהושלמו</div></div>
          <div class="stat"><div class="stat-num">~${best}</div><div class="stat-label">הערכת השיא</div></div>
          <div class="stat"><div class="stat-num">${last.correct}/${last.total}</div><div class="stat-label">הסימולציה האחרונה</div></div>
        </div>`;
    }
  }
});
