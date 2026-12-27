function estimateDifficulty(q) {
  if (q.level === "A1-A2") return 1.0;
  if (q.level === "B1-B2") return 1.7;
  if (q.level === "C1-C2") return 2.3;
  if (typeof q.difficulty === "number") return q.difficulty;
  return 1.3;
}

const ehCefr = v => v < 1.4 ? "A2" : v < 1.8 ? "B1" : v < 2.2 ? "B2" : "C1";
const ehUpdateTheta = (theta, b, score) =>
  Math.max(0.5, Math.min(2.7, theta + 0.55 * (score - 1 / (1 + Math.exp(-(theta - b) * 1.4)))));

function poolForGame(id) {
  const D = window.GAME_DATA || {};
  if (id === "word-twins") {
    const pairs = D.wordTwins || [];
    const all = pairs.map(p => p[1]);
    return pairs.map(([hard, twin, why]) => {
      const others = [...new Set(all.filter(t => t !== twin))];
      return {
        prompt: hard,
        sub: "Pick the everyday twin.",
        answer: twin,
        options: [twin, ...shuf(others).slice(0, 3)],
        why
      };
    });
  }
  if (id === "sentence-rescue") return filterLevel(D.sentenceRescue || []);
  if (id === "grammar-drill") return filterLevel(D.grammarDrill || []);
  if (id === "survival-trip") return filterLevel(D.survivalTrip || []);
  if (id === "form-lab") return filterLevel(D.formLab || []);
  if (id === "tense-lab") return filterLevel(D.tenseLab || []);
  if (id === "paragraph-desk") {
    return filterLevel((D.paragraphDesk || []).map(t => ({
      prompt: t.task,
      sub: "Off-topic sentence?",
      answer: t.extra,
      options: [t.extra, ...t.order],
      why: t.why
    })));
  }
  if (id === "evidence-hunter") {
    const old = (D.evidenceHunter || []).map(e => ({
      prompt: e.q, sub: (e.lines || []).join(" "), answer: e.ans, options: e.opts, why: e.why
    }));
    const cat = (D.evidenceHunterCAT || []).map(c => ({
      prompt: c.prompt,
      sub: (c.sentences || []).join(" "),
      answer: c.options[c.correctOptionIndex],
      options: c.options,
      why: c.receipt
    }));
    return filterLevel([...old, ...cat]);
  }
  return [];
}

function runQuiz({ items, label, meta }) {
  clearTimers();
  const stage = $("stage");
  if (!stage) return;
  stage.innerHTML = "";

  if (!items || !items.length) {
    el("p", "No questions loaded for this game.", "bad", stage);
    btn("Back", showHome, "primary", stage);
    return;
  }

  const gameKey = activeGameId || label;
  const ordered = sortLeastRecentlySeen(gameKey, items);
  const pool = ordered.slice(0, 10);
  markQuestionsSeen(gameKey, pool);

  let idx = 0, score = 0, hearts = heartsForDiff(), theta = 1.4;

  const finish = reason => {
    clearTimers();
    sfx("stamp");
    stage.innerHTML = "";
    const card = el("div", "briefing-card", "", stage);
    el("h2", reason, "", card);
    el("p", `Score: ${score} / ${pool.length} · Estimated ${label} level: ${ehCefr(theta)}`, "muted", card);
    el("p", "Note: each game estimates a separate micro-skill (e.g. phrasal verbs vs. tenses), so levels can differ between games.", "muted", card);

    if (activeGameId && activeGameId !== "quick-play") {
      if (typeof recordLevelPerformance === "function") {
        recordLevelPerformance(activeLevel, activeGameId, score, pool.length);
      }
      if (typeof recordSkillDiagnostic === "function") {
        recordSkillDiagnostic(activeGameId, score, pool.length, ehCefr(theta), label);
      }
    }

    const row = el("div", "", "row", card);
    btn("Play again", () => runQuiz({ items, label, meta }), "primary", row);
    btn("Home", showHome, "", row);
  };

  const next = () => {
    if (hearts <= 0 || idx >= pool.length) {
      return finish(hearts <= 0 ? "Out of hearts" : "Session complete");
    }

    const q = pool[idx];
    stage.innerHTML = "";

    const hud = el("div", "", "hud-bar", stage);
    hud.innerHTML = `<span>${label}</span><span>${idx + 1}/${pool.length}</span><span>${"♥ ".repeat(hearts).trim()}</span><span>${score} pts</span>`;

    const qBox = el("div", "", "question-box", stage);
    if (q.sub) el("div", q.sub, "question-sub", qBox);
    el("div", q.prompt, "question-main", qBox);

    const grid = el("div", "", "opt-grid", stage);
    shuf(q.options).forEach((opt, i) => {
      btn(`${i + 1}. ${opt}`, () => {
        const ok = norm(opt) === norm(q.answer);
        theta = ehUpdateTheta(theta, estimateDifficulty(q), ok ? 1 : 0);

        stage.innerHTML = "";
        if (ok) { score++; awardXP(); } else { hearts--; breakStreak(); sfx("bad"); }

        const resBox = el("div", "", "question-box", stage);
        el("div", ok ? "Correct" : `Answer: ${q.answer}`, "question-main", resBox);
        if (q.why) el("div", q.why, "question-sub", resBox);

        const row = el("div", "", "row", stage);
        btn(idx + 1 < pool.length && hearts > 0 ? "Next" : "See results", () => {
          idx++;
          next();
        }, "primary", row);
      }, "", grid);
    });
  };

  next();
}

function registerMCQ({ id, title, lane, laneLabel, target, goal, passRule, blurb, poolFn }) {
  window.GAME_REGISTRY[id] = {
    id, title, lane, laneLabel, target, goal, passRule, blurb,
    start: meta => runQuiz({ items: poolFn(), label: title, meta })
  };
}

window.quickPlay = function() {
  const mix = [];
  ["word-twins", "sentence-rescue", "grammar-drill", "form-lab", "survival-trip", "tense-lab"].forEach(id => {
    const p = poolForGame(id);
    if (p.length) shuf(p).slice(0, 2).forEach(q => mix.push(q));
  });
  if (!mix.length) {
    alert("No questions loaded for Quick Play.");
    return;
  }
  activeGameId = "quick-play";
  if ($("homeView")) $("homeView").hidden = true;
  if ($("floatControls")) $("floatControls").hidden = true;
  if ($("playView")) $("playView").hidden = false;
  if ($("stage")) $("stage").hidden = false;
  if ($("activeTitle")) $("activeTitle").textContent = "Quick Play";
  runQuiz({
    items: mix,
    label: "Quick Play",
    meta: {
      target: "Mixed Skills Warm-up",
      goal: "Complete 10 adaptive mixed questions",
      passRule: "Keep hearts above 0"
    }
  });
};