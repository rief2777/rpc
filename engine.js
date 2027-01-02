function estimateDifficulty(q) {
  // Explicit calibrated values take priority over broad CEFR-band defaults.
  if (Number.isFinite(q?.difficulty)) return q.difficulty;
  if (q?.level === "A1-A2") return 1.0;
  if (q?.level === "B1-B2") return 1.7;
  if (q?.level === "C1-C2") return 2.3;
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

    return filterLevel(pairs.map(([hard, twin, why, level]) => {
      const others = [...new Set(all.filter(t => t !== twin && !window.sameMeaning?.(t, twin)))];

      return {
        prompt: hard,
        sub: "Pick the everyday twin.",
        answer: twin,
        options: [twin, ...shuf(others).slice(0, 3)],
        why,
        level
      };
    }));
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
      level: t.level,
      options: [t.extra, ...t.order],
      why: t.why
    })));
  }

  if (id === "evidence-hunter") {
    const old = (D.evidenceHunter || []).map(e => ({
      prompt: e.q,
      sub: (e.lines || []).join(" "),
      answer: e.ans,
      level: e.level,
      lines: e.lines,
      proof: e.proof,
      options: e.opts,
      why: e.why
    }));

    const cat = (D.evidenceHunterCAT || []).map(c => ({
      prompt: c.prompt,
      sub: (c.sentences || []).join(" "),
      answer: c.options[c.correctOptionIndex],
      options: c.options,
      why: c.receipt,
      level: c.level,
      difficulty: c.difficulty,
      lines: c.sentences,
      proof: c.proofIndex
    }));

    return filterLevel([...old, ...cat]);
  }

  return [];
}

const LOG_KEY = "riefcourse-responses";

const readLog = () => {
  try {
    return JSON.parse(localStorage.getItem(LOG_KEY)) || [];
  } catch (e) {
    return [];
  }
};

function logResponse(game, q, ok) {
  const log = readLog();

  log.push([
    new Date().toISOString(),
    game,
    `${q.sub ? q.sub + " | " : ""}${q.prompt}`,
    q.level || "",
    ok ? 1 : 0
  ]);

  try {
    localStorage.setItem(LOG_KEY, JSON.stringify(log.slice(-3000)));
  } catch (e) {}
}

function downloadLog() {
  const cell = v => `"${String(v).replace(/"/g, '""')}"`;
  const rows = [
    ["time", "game", "item", "level", "correct"],
    ...readLog()
  ];

  const url = URL.createObjectURL(
    new Blob(
      ["\ufeff" + rows.map(r => r.map(cell).join(",")).join("\n")],
      { type: "text/csv" }
    )
  );

  const a = el("a", "", "", document.body);
  a.href = url;
  a.download = "riefcourse-answers.csv";
  a.click();
  a.remove();

  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// Return a starting estimate from the learner's existing skill record.
function startingTheta(skill) {
  if (!skill || typeof skillEstimate !== "function") return 1.4;

  const previous = skillEstimate(skill);

  if (!previous || !previous.enough) return 1.4;

  if (previous.band === "A1-A2") return 1.0;
  if (previous.band === "B1-B2") return 1.7;
  if (previous.band === "C1-C2") return 2.3;

  return 1.4;
}

// Select an unused question closest to the relevant skill estimate.
// A function can be supplied so mixed sessions use separate estimates.
function pickAdaptive(candidates, theta, seen) {
  let best = 0;
  let bestCost = Infinity;

  candidates.forEach((q, i) => {
    const target = typeof theta === "function" ? theta(q) : theta;

    const cost =
      Math.abs(estimateDifficulty(q) - target) +
      (seen.has(questionFingerprint(q)) ? 1 : 0) +
      Math.random() * 0.4;

    if (cost < bestCost) {
      best = i;
      bestCost = cost;
    }
  });

  return candidates.splice(best, 1)[0];
}

// Ability estimate using a guessing-aware response model.
// The prior is centred on the learner's previous estimate for that skill.
function estimateAbility(responses, prior = 1.6) {
  const grid = Array.from(
    { length: 45 },
    (_, i) => 0.5 + i * 0.05
  );

  const logs = grid.map(t =>
    responses.reduce((sum, { b, c, ok }) => {
      const p = c + (1 - c) / (1 + Math.exp(-2.5 * (t - b)));

      return sum + Math.log(ok ? p : 1 - p);
    }, -((t - prior) ** 2) / (2 * 0.7 ** 2))
  );

  const max = Math.max(...logs);
  const weights = logs.map(l => Math.exp(l - max));

  return grid.reduce(
    (sum, t, i) => sum + t * weights[i],
    0
  ) / weights.reduce((sum, w) => sum + w, 0);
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
  const seen = new Set(recentSeen[gameKey] || []);
  const candidates = [...items];
  const total = Math.min(10, items.length);
  const pool = [];

  let idx = 0;
  let score = 0;
  let hearts = heartsForDiff();

  // Responses are separated by skill.
  const responsesBySkill = {};

  const getQuestionSkill = q =>
    skillOfGame(q.game || gameKey) || skillOfGame(gameKey) || "general";

  const getQuestionTheta = q => {
    const skill = getQuestionSkill(q);
    const responses = responsesBySkill[skill] || [];

    return estimateAbility(
      responses,
      startingTheta(skill)
    );
  };

  const finish = reason => {
    clearTimers();
    sfx("stamp");
    stage.innerHTML = "";

    const card = el("div", "", "briefing-card", stage);
    card.classList.add("rpc-enter");

    el("h2", reason, "", card);
    el("p", `This round: ${score} / ${total}`, "muted", card);

    const own = skillOfGame(activeGameId);

    SKILL_META
      .filter(skill => (
        own
          ? skill.key === own
          : skillEstimate(skill.key)
      ))
      .forEach(skill => {
        el(
          "p",
          `${skill.label}, all sessions: ${describeEstimate(skill.key)}`,
          "muted",
          card
        );
      });

    el(
      "p",
      "A practice estimate from these questions, not an official CEFR level.",
      "muted",
      card
    );

    if (activeGameId && activeGameId !== "quick-play") {
      // Only fully level-tagged sessions count toward practice mastery.
      if (
        typeof recordLevelPerformance === "function" &&
        total >= 5 &&
        pool.every(q => q.level === activeLevel)
      ) {
        recordLevelPerformance(
          activeLevel,
          activeGameId,
          score,
          total
        );
      }
    }

    const row = el("div", "", "row", card);

    btn(
      "Play again",
      () => runQuiz({ items, label, meta }),
      "primary",
      row
    );

    btn("Home", showHome, "", row);
    btn("Download my answers", downloadLog, "", row);
  };

  const next = () => {
    if (hearts <= 0 || idx >= total) {
      return finish(
        hearts <= 0 ? "Out of hearts" : "Session complete"
      );
    }

    const q = pickAdaptive(
      candidates,
      getQuestionTheta,
      seen
    );

    pool.push(q);
    markQuestionsSeen(gameKey, [q]);

    stage.innerHTML = "";

    const hud = el("div", "", "hud-bar", stage);

    hud.innerHTML = `
      <span>${label}</span>
      <span>${idx + 1}/${total}</span>
      <span>${"♥ ".repeat(hearts).trim()}</span>
      <span>${score} pts</span>
    `;

    const qBox = el("div", "", "question-box", stage);
    qBox.classList.add("rpc-enter");

    if (q.sub) {
      el("div", q.sub, "question-sub", qBox);
    }

    el("div", q.prompt, "question-main", qBox);

    const grid = el("div", "", "opt-grid", stage);
    grid.classList.add("rpc-enter");

    shuf(q.options).forEach((opt, i) => {
      const settle = ok => {
        const proofChoices =
          q.lines && Number.isInteger(q.proof)
            ? q.lines.length
            : 1;

        const chance =
          1 / (q.options.length * proofChoices);

        const skill = getQuestionSkill(q);

        if (!responsesBySkill[skill]) {
          responsesBySkill[skill] = [];
        }

        responsesBySkill[skill].push({
          b: estimateDifficulty(q),
          c: chance,
          ok
        });

        // Keep the long-term skill record and the session estimate separate.
        recordEvidence(gameKey, q, chance, ok);

        logResponse(gameKey, q, ok);

        stage.innerHTML = "";

        if (ok) {
          score++;
          awardXP();
          markVaultClean(q);
        } else {
          hearts--;
          breakStreak();
          sfx("bad");
          addToVault(q);
        }

        const resBox = el("div", "", "question-box", stage);
        resBox.classList.add(ok ? "rpc-feedback-in" : "rpc-feedback-wrong");

        el(
          "div",
          ok ? "Correct" : `Answer: ${q.answer}`,
          "question-main",
          resBox
        );

        if (q.why) {
          el("div", q.why, "question-sub", resBox);
        }

        // Preserve the original game ID in Quick Play.
        if (!ok) {
          window.showLessonFor?.(
            q.game || gameKey,
            q,
            resBox
          );
        }

        const row = el("div", "", "row", stage);

        btn(
          idx + 1 < total && hearts > 0
            ? "Next"
            : "See results",
          () => {
            idx++;
            next();
          },
          "primary",
          row
        );
      };

      // Reading questions require both a correct answer and its evidence.
      btn(`${i + 1}. ${opt}`, () => {
        const right = norm(opt) === norm(q.answer);

        if (!right || !q.lines || !Number.isInteger(q.proof)) {
          return settle(right);
        }

        sfx("stamp");

        qBox.innerHTML = "";
        qBox.classList.remove("rpc-enter");
        void qBox.offsetWidth;
        qBox.classList.add("rpc-enter");

        el(
          "div",
          `Your answer: ${opt}`,
          "question-sub",
          qBox
        );

        el(
          "div",
          "Which sentence proves it?",
          "question-main",
          qBox
        );

        grid.innerHTML = "";
        grid.classList.remove("rpc-enter");
        void grid.offsetWidth;
        grid.classList.add("rpc-enter");

        q.lines.forEach((line, n) => {
          btn(
            line,
            () => {
              settle(n === q.proof);

              if (n !== q.proof) {
                el(
                  "p",
                  `Your answer was right. The proof is: “${q.lines[q.proof]}”`,
                  "muted",
                  stage
                );
              }
            },
            "",
            grid
          );
        });
      }, "", grid);
    });
  };

  next();
}

function registerMCQ({
  id,
  title,
  lane,
  laneLabel,
  target,
  goal,
  passRule,
  blurb,
  poolFn
}) {
  window.GAME_REGISTRY[id] = {
    id,
    title,
    lane,
    laneLabel,
    target,
    goal,
    passRule,
    blurb,
    start: meta => runQuiz({
      items: poolFn(),
      label: title,
      meta
    })
  };
}

window.quickPlay = function() {
  // Ten-question blueprint: grammar 3, lexis 2, discourse 3, functional English 2.
  // Each source contributes at most two items so one activity cannot dominate.
  const blueprint = [
    { key: "grammar", target: 3, games: ["grammar-drill", "tense-lab", "form-lab"] },
    { key: "lexis", target: 2, games: ["word-twins"] },
    { key: "discourse", target: 3, games: ["sentence-rescue", "paragraph-desk", "evidence-hunter"] },
    { key: "functional", target: 2, games: ["survival-trip"] }
  ];

  const groups = blueprint.map(group => ({
    ...group,
    selected: 0,
    cursor: 0,
    sources: group.games.map(id => ({
      id,
      items: shuf(poolForGame(id)).map(q => ({ ...q, game: id })),
      taken: 0
    })).filter(source => source.items.length)
  }));

  const mix = [];

  function drawOne(group) {
    const count = group.sources.length;
    if (!count) return false;

    for (let offset = 0; offset < count; offset++) {
      const sourceIndex = (group.cursor + offset) % count;
      const source = group.sources[sourceIndex];

      if (source.items.length && source.taken < 2) {
        mix.push(source.items.pop());
        source.taken++;
        group.selected++;
        group.cursor = (sourceIndex + 1) % count;
        return true;
      }
    }

    return false;
  }

  function drawFromGroup(group, amount) {
    let drawn = 0;
    while (drawn < amount && drawOne(group)) drawn++;
    return drawn;
  }

  // Fill the intended skill distribution first.
  groups.forEach(group => drawFromGroup(group, group.target));

  // If a level has a thin question bank in one area, redistribute its unused
  // slots across the other available skills instead of shortening the round.
  let madeProgress = true;
  while (mix.length < 10 && madeProgress) {
    madeProgress = false;

    const balancedOrder = [...groups].sort((a, b) =>
      (a.selected / a.target) - (b.selected / b.target)
    );

    balancedOrder.forEach(group => {
      if (mix.length < 10 && drawOne(group)) madeProgress = true;
    });
  }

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
    items: shuf(mix),
    label: "Quick Play",
    meta: {
      target: "Balanced mixed-skill practice",
      goal: "Complete up to 10 adaptive questions across grammar, vocabulary, reading and situational English",
      passRule: "Keep hearts above 0"
    }
  });
};