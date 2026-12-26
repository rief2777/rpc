function estimateDifficulty(q) {
  if (q.level === "A1-A2") return 1.0;
  if (q.level === "B1-B2") return 1.7;
  if (q.level === "C1-C2") return 2.3;
  if (typeof q.difficulty === "number") return q.difficulty;
  return 1.3;
}
const ehCefr = v => v < 1.4 ? "A2" : v < 1.8 ? "B1" : v < 2.2 ? "B2" : "C1";
const ehUpdateTheta = (theta, b, score) => Math.max(0.5, Math.min(2.7, theta + 0.55 * (score - 1 / (1 + Math.exp(-(theta - b) * 1.4)))));

function poolForGame(id) {
  const D = window.GAME_DATA || {};
  if (id === "word-twins") {
    const pairs = D.wordTwins || [], all = pairs.map(p => p[1]);
    return pairs.map(([hard, twin, why]) => {
      const others = [...new Set(all.filter(t => t !== twin))];
      return { prompt: hard, sub: "Pick the everyday twin.", answer: twin, options: [twin, ...shuf(others).slice(0, 3)], why };
    });
  }
  if (id === "sentence-rescue") return filterLevel(D.sentenceRescue || []);
  if (id === "grammar-drill") return filterLevel(D.grammarDrill || []);
  if (id === "survival-trip") return filterLevel(D.survivalTrip || []);
  if (id === "form-lab") return filterLevel(D.formLab || []);
  if (id === "tense-lab") return filterLevel(D.tenseLab || []);
  if (id === "paragraph-desk") return filterLevel((D.paragraphDesk || []).map(t => ({ prompt: t.task, sub: "Off-topic sentence?", answer: t.extra, options: [t.extra, ...t.order], why: t.why })));
  if (id === "evidence-hunter") return filterLevel((D.evidenceHunter || []).map(e => ({ prompt: e.q, sub: (e.lines || []).join(" "), answer: e.ans, options: e.opts, why: e.why })));
  if (id === "writing-studio") return filterLevel((D.writingStudio || []).map(p => ({ prompt: p[2], answer: `${p[0]}: ${p[1]}`, options: [`${p[0]}: ${p[1]}`] })));
  return [];
}

function runQuiz({ items, label }) {
  clearTimers();
  const stage = $("stage");
  if (!stage) return;
  stage.innerHTML = "";
  if (!items || !items.length) {
    el("p", "No questions loaded for this game.", "bad", stage);
    btn("← Back", showHome, "primary", stage);
    return;
  }
  const pool = shuf(items).slice(0, 10);
  let idx = 0, score = 0, hearts = heartsForDiff(), theta = 1.4;
  elapsedSecs = 0;
  elapsedTimer = setInterval(() => { elapsedSecs++; const t = stage.querySelector("[data-timer]"); if (t) t.textContent = fmtTime(elapsedSecs); }, 1000);

  const next = () => {
    if (hearts <= 0 || idx >= pool.length) {
      clearTimers();
      stage.innerHTML = "";
      el("p", hearts <= 0 ? "Out of hearts!" : "Session complete!", "big", stage);
      el("p", `Score: ${score} / ${pool.length} · Level ${ehCefr(theta)}`, "", stage);
      btn("Play again", () => runQuiz({ items, label }), "primary", stage);
      btn("← Home", showHome, "", stage);
      return;
    }
    const q = pool[idx];
    stage.innerHTML = "";
    el("div", "", "stat", stage).innerHTML = `${label} · ⏱️ <span data-timer>${fmtTime(elapsedSecs)}</span> · ${"❤️".repeat(hearts)} · ⭐ ${score}`;
    el("p", q.prompt, "big", stage);
    if (q.sub) el("p", q.sub, "muted", stage);
    const grid = el("div", "", "opt-grid", stage);

    const answer = raw => {
      const ok = norm(raw) === norm(q.answer);
      theta = ehUpdateTheta(theta, estimateDifficulty(q), ok ? 1 : 0);
      stage.innerHTML = "";
      if (ok) { score++; awardXP(); } else { hearts--; breakStreak(); sfx("bad"); }
      el("p", ok ? "Correct!" : `Answer: ${q.answer}`, "big", stage);
      if (q.why) el("p", q.why, "muted", stage);
      btn(idx + 1 < pool.length && hearts > 0 ? "Next" : "See results", () => { idx++; next(); }, "primary", stage);
    };

    shuf(q.options).forEach(opt => btn(opt, () => answer(opt), "", grid));
  };
  next();
}

function startGame(id) {
  clearTimers();
  activeGameId = id; activeMode = "standard"; activeDiff = "normal";
  const g = window.GAME_REGISTRY[id];
  if (!g) return;
  if ($("homeView")) $("homeView").hidden = true;
  if ($("floatControls")) $("floatControls").hidden = true;
  if ($("playView")) $("playView").hidden = false;
  if ($("difficultyView")) $("difficultyView").hidden = true;
  if ($("stage")) $("stage").hidden = false;
  if ($("activeTitle")) $("activeTitle").textContent = g.title;
  if ($("xpToast")) $("xpToast").textContent = "";
  g.start();
}

function renderHomeList() {
  const list = $("gameList");
  if (!list) return;
  list.innerHTML = "";
  Object.values(window.GAME_REGISTRY).forEach(g => {
    const li = el("li", "", "", list);
    li.dataset.lane = g.lane;
    const b = el("button", "", "", li);
    b.type = "button";
    const top = el("div", "", "", b);
    el("small", g.laneLabel, "lane-pill", top);
    el("strong", g.title, "", top);
    el("span", g.blurb, "", top);
    const xp = (passport.games && passport.games[g.id]) || 0;
    el("em", xp >= 50 ? `✅ Stamped · ${xp} XP` : `${xp} / 50 XP`, "", b);
    b.onclick = () => startGame(g.id);
  });
}

window.quickPlay = function() {
  const mix = [];
  ["word-twins", "sentence-rescue", "grammar-drill", "form-lab", "survival-trip", "tense-lab"].forEach(id => {
    const p = poolForGame(id);
    if (p.length) shuf(p).slice(0, 2).forEach(q => mix.push(q));
  });
  if (!mix.length) { alert("No questions loaded."); return; }
  activeGameId = "quick-play";
  if ($("homeView")) $("homeView").hidden = true;
  if ($("playView")) $("playView").hidden = false;
  if ($("activeTitle")) $("activeTitle").textContent = "Quick Play";
  runQuiz({ items: mix, label: "Quick Play" });
};
