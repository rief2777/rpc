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

function runQuiz({ items, label, meta }) {
  clearTimers();
  const stage = $("stage");
  if (!stage) return;
  stage.innerHTML = "";

  renderCompartmentHeader(meta || { target: label, goal: "Complete the round.", passRule: "Keep hearts above 0." });

  if (!items || !items.length) {
    el("p", "No questions loaded for this game.", "bad", stage);
    btn("← Back", showHome, "primary", stage);
    return;
  }

  const pool = shuf(items).slice(0, 10);
  let idx = 0, score = 0, hearts = heartsForDiff(), theta = 1.4;

  const finish = reason => {
    clearTimers();
    sfx("stamp");
    stage.innerHTML = "";
    renderCompartmentHeader(meta || { target: label, goal: "Complete the round.", passRule: "Keep hearts above 0." });
    el("p", reason, "big", stage);
    el("p", `Score: ${score} / ${pool.length} · Level ${ehCefr(theta)}`, "", stage);
    btn("Play again", () => runQuiz({ items, label, meta }), "primary", stage);
    btn("← Home", showHome, "", stage);
  };

  const next = () => {
    if (hearts <= 0 || idx >= pool.length) {
      return finish(hearts <= 0 ? "Out of hearts!" : "Session complete!");
    }

    const q = pool[idx];
    stage.innerHTML = "";
    renderCompartmentHeader(meta || { target: label, goal: "Complete the round.", passRule: "Keep hearts above 0." });

    /* Dimmed HUD separated from the question */
    const hud = el("div", "", "hud-bar", stage);
    hud.innerHTML = `<span>${label}</span><span>${"❤️".repeat(hearts)}</span><span>⭐ ${score}</span><span>Level ${ehCefr(theta)}</span>`;

    const prog = el("progress", "", "", stage);
    prog.max = pool.length || 1;
    prog.value = idx;

    /* Distinct Question Box */
    const qBox = el("div", "", "question-box", stage);
    if (q.sub) el("div", q.sub, "question-sub", qBox);
    el("div", q.prompt, "question-main", qBox);

    const grid = el("div", "", "opt-grid", stage);
    shuf(q.options).forEach((opt, i) => {
      const b = btn(`${i + 1}. ${opt}`, () => {
        const ok = norm(opt) === norm(q.answer);
        theta = ehUpdateTheta(theta, estimateDifficulty(q), ok ? 1 : 0);

        stage.innerHTML = "";
        renderCompartmentHeader(meta || { target: label, goal: "Complete the round.", passRule: "Keep hearts above 0." });

        if (ok) { score++; awardXP(); } else { hearts--; breakStreak(); sfx("bad"); }

        const resBox = el("div", "", "question-box", stage);
        el("div", ok ? "✓ Correct!" : `✗ Answer: ${q.answer}`, "question-main", resBox);
        if (q.why) el("div", q.why, "question-sub", resBox);

        btn(idx + 1 < pool.length && hearts > 0 ? "Next →" : "See results", () => {
          idx++;
          next();
        }, "primary", stage);
      }, "", grid);
      b.style.fontWeight = "700";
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
