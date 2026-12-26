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

  if (id === "tense-lab") {
    const items = filterLevel(D.tenseLab || []);
    const allTenses = [...new Set(items.map(x => x.tense).filter(Boolean))];
    const drills = items.filter(x => x.tense).map(x => ({
      prompt: x.prompt.replace("___", `[${x.answer}]`) + ` (${x.tense})`,
      sub: "Which tense matches?",
      answer: x.tense,
      options: [x.tense, ...shuf(allTenses.filter(t => t !== x.tense)).slice(0, 3)],
      why: x.why
    }));
    return [...items, ...drills];
  }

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
      prompt: e.q,
      sub: (e.lines || []).join(" "),
      answer: e.ans,
      options: e.opts,
      why: e.why
    }));
    const cat = (D.evidenceHunterCAT || []).map(c => ({
      prompt: c.prompt,
      sub: (c.sentences || []).join(" "),
      answer: c.options[c.correctOptionIndex],
      options: c.options,
      why: `${c.receipt} Evidence: "${c.sentences?.[c.proofIndex] || ""}"`
    }));
    return filterLevel([...old, ...cat]);
  }

  if (id === "writing-studio") {
    return filterLevel((D.writingStudio || []).map(p => ({
      prompt: p[2],
      answer: `${p[0]}: ${p[1]}`,
      options: [`${p[0]}: ${p[1]}`],
      why: `Belongs to ${p[0]}: ${p[1]}`
    })));
  }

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

  const isAttack = activeMode === "attack";
  const isType = activeMode === "typeit" && activeGameId === "word-twins";
  const pool = shuf(items).slice(0, 10);

  let idx = 0, score = 0, hearts = heartsForDiff(), theta = 1.4;
  let timeLeft = attackSeconds();
  elapsedSecs = 0;

  const finish = reason => {
    clearTimers();
    sfx("stamp");
    stage.innerHTML = "";
    el("p", reason, "big", stage);
    el("p", `Score: ${score}${isAttack ? " pts" : " / " + pool.length} · Level ${ehCefr(theta)} · Time: ${fmtTime(elapsedSecs)}`, "", stage);
    btn("Play again", () => runQuiz({ items, label }), "primary", stage);
    btn("← Home", showHome, "", stage);
  };

  if (isAttack) {
    sessionTimer = setInterval(() => {
      timeLeft--;
      const t = stage.querySelector("[data-timer]");
      if (t) t.textContent = fmtTime(Math.max(0, timeLeft));
      if (timeLeft <= 5 && timeLeft > 0) sfx("tick");
      if (timeLeft <= 0) {
        hearts--;
        breakStreak();
        sfx("bad");
        if (hearts <= 0) return finish("Out of hearts!");
        idx++;
        next();
      }
    }, 1000);
  } else {
    elapsedTimer = setInterval(() => {
      elapsedSecs++;
      const t = stage.querySelector("[data-timer]");
      if (t) t.textContent = fmtTime(elapsedSecs);
    }, 1000);
  }

  const next = () => {
    if (hearts <= 0 || idx >= pool.length) {
      return finish(hearts <= 0 ? "Out of hearts!" : "Session complete!");
    }

    const q = pool[idx];
    if (isAttack) timeLeft = attackSeconds();
    stage.innerHTML = "";

    el("div", "", "stat", stage).innerHTML =
      `${label} · ⏱️ <span data-timer>${fmtTime(isAttack ? timeLeft : elapsedSecs)}</span> · ${"❤️".repeat(hearts)} · ⭐ ${score} · Level ${ehCefr(theta)}`;

    const prog = el("progress", "", "", stage);
    prog.max = pool.length || 1;
    prog.value = idx;

    el("p", q.prompt, "big", stage);
    if (q.sub) el("p", q.sub, "muted", stage);

    const answer = raw => {
      const ok = norm(raw) === norm(q.answer);
      theta = ehUpdateTheta(theta, estimateDifficulty(q), ok ? 1 : 0);

      if (isAttack) {
        if (ok) { score++; awardXP(); }
        else { hearts--; breakStreak(); sfx("bad"); }
        idx++;
        next();
        return;
      }

      stage.innerHTML = "";
      if (ok) { score++; awardXP(); }
      else { hearts--; breakStreak(); sfx("bad"); }

      el("p", ok ? "Correct!" : `Not quite — answer: ${q.answer}`, "big", stage);
      el("p", `Estimated level: ${ehCefr(theta)}`, "stat", stage);
      if (q.why) el("p", q.why, "muted", stage);

      btn(idx + 1 < pool.length && hearts > 0 ? "Next" : "See results", () => {
        idx++;
        next();
      }, "primary", stage);
    };

    if (isType) {
      const input = el("input", "", "", stage);
      input.type = "text";
      input.placeholder = "Type the answer, then press Enter…";
      const submit = btn("Check", () => {
        if (input.value.trim()) answer(input.value);
      }, "primary", stage);
      input.addEventListener("keydown", e => {
        if (e.key === "Enter") submit.click();
      });
      setTimeout(() => input.focus(), 50);
    } else {
      const grid = el("div", "", "opt-grid", stage);
      shuf(q.options).forEach((opt, i) => {
        const b = btn(opt, () => answer(opt), "", grid);
        b.dataset.key = i + 1;
      });

      const keyHandler = e => {
        if (!/^[1-4]$/.test(e.key)) return;
        const b = grid.querySelector(`button[data-key="${e.key}"]`);
        if (b) b.click();
      };
      document.addEventListener("keydown", keyHandler);

      const obs = new MutationObserver(() => {
        if (!document.body.contains(grid)) {
          document.removeEventListener("keydown", keyHandler);
          obs.disconnect();
        }
      });
      obs.observe(stage, { childList: true });
    }
  };

  next();
}

function runWritingStudio() {
  clearTimers();
  const stage = $("stage");
  if (!stage) return;
  stage.innerHTML = "";

  const TASKS = [
    {
      level: "A2",
      title: "Morning Routine",
      fix: {
        weak: "I am wake up at 6 and eat breakfast very fast.",
        better: "I wake up at 6 and have a quick breakfast.",
        wrong: "I am wake up at 6 and eat breakfast very fast.",
        why: "Use present simple without 'am' and a natural collocation ('have breakfast')."
      },
      intruder: "The moon is made of cheese.",
      parts: [
        "First, I wake up at 6:00 and stretch.",
        "Then, I have a quick breakfast and check my bag.",
        "After that, I walk to school before the bell rings."
      ],
      ask: "Arrange the 3 parts in time order."
    },
    {
      level: "B1",
      title: "Social Media Claim",
      fix: {
        weak: "Social media always ruins everyone's life completely.",
        better: "Excessive social media use can negatively affect some users' focus.",
        wrong: "Social media always ruins everyone's life completely.",
        why: "Replace absolute claims ('always/everyone') with precise, hedged academic language ('can affect some')."
      },
      intruder: "Bananas are yellow.",
      parts: [
        "Many students use social media every day.",
        "However, excessive use can reduce concentration during study sessions.",
        "Therefore, setting clear time limits helps learners stay focused."
      ],
      ask: "Arrange the 3 parts: context → problem → solution."
    },
    {
      level: "B1",
      title: "Travel Problem",
      fix: {
        weak: "Our train was totally gone because bad weather.",
        better: "Our train was cancelled due to bad weather.",
        wrong: "Our train was totally gone because bad weather.",
        why: "Use 'cancelled due to + noun' for a clear, formal reason."
      },
      intruder: "My cousin likes blue shoes.",
      parts: [
        "Last winter, our train to the coast was cancelled due to heavy snow.",
        "Because of this, we booked a bus and changed our schedule.",
        "In the end, we arrived only two hours later than planned."
      ],
      ask: "Arrange the 3 parts: situation → action → result."
    },
    {
      level: "B2",
      title: "Remote Work Balance",
      fix: {
        weak: "Working from home is perfect and terrible at same time.",
        better: "Working from home offers flexibility, but it can blur work-life boundaries.",
        wrong: "Working from home is perfect and terrible at same time.",
        why: "Use concrete, parallel contrast instead of vague extremes."
      },
      intruder: "Penguins cannot fly.",
      parts: [
        "Remote work gives employees more control over their schedule.",
        "On the other hand, it can make it harder to disconnect after hours.",
        "For example, setting a fixed finish time helps maintain a healthy boundary.",
        "Overall, clear routines make remote work more sustainable."
      ],
      ask: "Arrange the 4 parts: advantage → drawback → example → conclusion."
    },
    {
      level: "C1",
      title: "Rhetorical Precision",
      fix: {
        weak: "Everyone knows that phones destroy education completely.",
        better: "Frequent smartphone use may distract some students during class.",
        wrong: "Everyone knows that phones destroy education completely.",
        why: "Hedge strong claims with 'may' and narrow the subject ('some students')."
      },
      intruder: "The sky is blue.",
      parts: [
        "Exaggerated claims about technology often oversimplify classroom dynamics.",
        "Research suggests that frequent smartphone use may distract some students.",
        "To address this, teachers can design short, focused offline tasks.",
        "In most cases, balanced rules support both engagement and concentration."
      ],
      ask: "Arrange the 4 parts: critique → evidence → action → cautious conclusion."
    },
    {
      level: "B2",
      title: "City Transport",
      fix: {
        weak: "The city must build more roads right now.",
        better: "The city could invest in reliable public transport first.",
        wrong: "The city must build more roads right now.",
        why: "Replace an aggressive absolute with a measured proposal."
      },
      intruder: "I ate rice yesterday.",
      parts: [
        "Traffic congestion is increasing in many urban areas.",
        "Expanding public transport could reduce the number of private cars.",
        "In addition, safer bike lanes would encourage shorter trips without driving.",
        "As a result, air quality and commute times could improve together."
      ],
      ask: "Arrange the 4 parts: problem → solution 1 → solution 2 → outcome."
    },
    {
      level: "A2",
      title: "Weekend Plan",
      fix: {
        weak: "On Saturday I go to market for buy fruit.",
        better: "On Saturday, I go to the market to buy fruit.",
        wrong: "On Saturday I go to market for buy fruit.",
        why: "Use 'to + verb' for purpose and include 'the' before 'market'."
      },
      intruder: "Fish live in water.",
      parts: [
        "On Saturday morning, I go to the market to buy fresh fruit.",
        "In the afternoon, I meet my friend at the park.",
        "In the evening, we cook dinner together at home."
      ],
      ask: "Arrange the 3 parts in time order (morning → afternoon → evening)."
    },
    {
      level: "C1",
      title: "Academic Hedging",
      fix: {
        weak: "The data proves 100% that all teenagers are addicted.",
        better: "The data suggests that some teenagers may show addictive patterns.",
        wrong: "The data proves 100% that all teenagers are addicted.",
        why: "Use cautious reporting verbs ('suggests') and avoid universal quantifiers ('all/100%')."
      },
      intruder: "Cats have whiskers.",
      parts: [
        "The survey indicates a strong correlation between screen time and sleep loss.",
        "However, correlation does not necessarily establish direct causation.",
        "Consequently, further controlled studies are needed before drawing firm conclusions.",
        "Until then, policy recommendations should remain cautious and evidence-based."
      ],
      ask: "Arrange the 4 parts: finding → limitation → next step → recommendation."
    }
  ];

  const diffCfg = {
    easy:   { time: 180, hearts: 5 },
    normal: { time: 150, hearts: 4 },
    hard:   { time: 120, hearts: 3 }
  }[activeDiff] || { time: 150, hearts: 4 };

  let queue = shuf(TASKS);
  let taskIdx = 0, score = 0, hearts = diffCfg.hearts, timeLeft = diffCfg.time;
  let playing = true;

  const top = el("div", "", "stat", stage);

  const renderTop = () => {
    top.innerHTML = `Writing Studio · ⏱️ ${fmtTime(Math.max(0, timeLeft))} · ${"❤️".repeat(Math.max(0, hearts))} · ⭐ ${score} · ${taskIdx + 1}/${queue.length}`;
  };

  const endGame = (won, msg) => {
    playing = false;
    clearTimers();
    stage.innerHTML = "";
    el("p", msg, "big", stage);
    el("p", `Score: ${score} · Time: ${fmtTime(Math.max(0, timeLeft))}`, "muted", stage);
    btn("Play again", runWritingStudio, "primary", stage);
    btn("← Home", showHome, "", stage);
  };

  const renderTask = () => {
    if (!playing) return;
    if (taskIdx >= queue.length) {
      sfx("stamp");
      return endGame(true, "🎉 Writing Studio complete!");
    }

    const t = queue[taskIdx];
    let step = 1;
    let arranged = [];

    const draw = (msg = "", isBad = false) => {
      stage.innerHTML = "";
      stage.appendChild(top);
      renderTop();

      el("h2", `${t.level} · ${t.title}`, "", stage);

      /* STEP 1: Rewrite weak sentence */
      const s1 = el("div", "", "slot", stage);
      el("strong", `Step 1: Rewrite the weak sentence${step > 1 ? " ✓" : ""}`, "", s1);
      if (step === 1) {
        el("p", `Weak: "${t.fix.weak}"`, "bad", s1);
        el("p", "Pick the cleaner rewrite:", "muted", s1);
        const grid = el("div", "", "opt-grid", s1);
        shuf([t.fix.better, t.fix.wrong]).forEach(choice => {
          btn(choice, () => {
            if (choice === t.fix.better) {
              step = 2;
              sfx("good");
              draw(t.fix.why);
            } else {
              hearts--;
              sfx("bad");
              renderTop();
              if (hearts <= 0) return endGame(false, "Out of hearts!");
              draw("Not quite — " + t.fix.why, true);
            }
          }, "", grid);
        });
      } else {
        el("p", `✓ ${t.fix.better}`, "ref-fix", s1);
        el("p", t.fix.why, "muted", s1);
      }

      /* STEP 2: Remove intruder */
      if (step >= 2) {
        const s2 = el("div", "", "slot", stage);
        el("strong", `Step 2: Remove the off-topic sentence${step > 2 ? " ✓" : ""}`, "", s2);
        if (step === 2) {
          const options = shuf([t.intruder, t.parts[0], t.parts[1] || t.parts[0]]);
          const grid = el("div", "", "opt-grid", s2);
          options.forEach(line => {
            btn(line, () => {
              if (line === t.intruder) {
                step = 3;
                sfx("good");
                draw("Removed the off-topic sentence.");
              } else {
                hearts--;
                sfx("bad");
                renderTop();
                if (hearts <= 0) return endGame(false, "Out of hearts!");
                draw("That sentence belongs to the topic.", true);
              }
            }, "", grid);
          });
        } else {
          el("p", `Removed: "${t.intruder}"`, "muted", s2);
        }
      }

      /* STEP 3: Arrange 3–4 parts */
      if (step >= 3) {
        const s3 = el("div", "", "slot", stage);
        el("strong", "Step 3: Arrange the parts in order", "", s3);
        el("p", t.ask, "muted", s3);

        t.parts.forEach((_, i) => {
          const slot = el("div", "", "slot", s3);
          el("small", `${i + 1}.`, "muted", slot);
          if (arranged[i]) {
            btn(arranged[i], () => {
              arranged.splice(i, 1);
              draw();
            }, "", slot);
          } else {
            el("span", "___", "muted", slot);
          }
        });

        const remaining = t.parts.filter(p => !arranged.includes(p));
        if (remaining.length) {
          const grid = el("div", "", "opt-grid", s3);
          shuf(remaining).forEach(part => {
            btn(part, () => {
              arranged.push(part);
              draw();
            }, "", grid);
          });
        }

        if (arranged.length === t.parts.length) {
          btn("Check order", () => {
            const ok = arranged.every((p, i) => p === t.parts[i]);
            if (ok) {
              score++;
              awardXP(15, { silent: true });
              sfx("stamp");
              draw("✓ Perfect order!");
              btn("Next task →", () => {
                taskIdx++;
                renderTask();
              }, "primary", stage);
            } else {
              hearts--;
              sfx("bad");
              renderTop();
              arranged = [];
              if (hearts <= 0) return endGame(false, "Out of hearts!");
              draw("Wrong order — try again. -1 ❤️", true);
            }
          }, "primary", s3);
        }
      }

      if (msg) {
        const fb = el("p", msg, isBad ? "bad" : "", stage);
        fb.style.fontWeight = "700";
      }
    };

    draw();
  };

  sessionTimer = setInterval(() => {
    if (!playing) return;
    timeLeft--;
    renderTop();
    if (timeLeft <= 10 && timeLeft > 0) sfx("tick");
    if (timeLeft <= 0) {
      endGame(false, `⏰ Time's up! Score: ${score}`);
    }
  }, 1000);

  renderTask();
}

function startGame(id) {
  clearTimers();
  activeGameId = id;
  activeMode = "standard";
  activeDiff = "normal";

  const g = window.GAME_REGISTRY[id];
  if (!g) return;

  if ($("homeView")) $("homeView").hidden = true;
  if ($("floatControls")) $("floatControls").hidden = true;
  if ($("playView")) $("playView").hidden = false;
  if ($("difficultyView")) $("difficultyView").hidden = true;
  if ($("stage")) $("stage").hidden = false;
  if ($("activeTitle")) $("activeTitle").textContent = g.title;
  if ($("xpToast")) $("xpToast").textContent = "";

  syncOptionButtons();
  g.start();
}

function syncOptionButtons() {
  const mp = $("modePicker");
  if (mp) {
    mp.querySelectorAll("[data-mode]").forEach(m => {
      m.classList.toggle("primary", m.dataset.mode === activeMode);
    });
    const typeBtn = mp.querySelector('[data-mode="typeit"]');
    if (typeBtn) {
      typeBtn.style.display = (activeGameId === "word-twins") ? "" : "none";
    }
  }

  const dv = $("difficultyView");
  if (dv) {
    dv.querySelectorAll("[data-diff]").forEach(b => {
      b.classList.toggle("primary", b.dataset.diff === activeDiff);
    });
  }
}

function bindOptionsUI() {
  if ($("optionsBtn")) {
    $("optionsBtn").onclick = () => {
      const dv = $("difficultyView"), st = $("stage");
      if (!dv || !st) return;
      dv.hidden = false;
      st.hidden = true;
      syncOptionButtons();
    };
  }

  if ($("closeOptionsBtn")) {
    $("closeOptionsBtn").onclick = () => {
      const dv = $("difficultyView"), st = $("stage");
      if (dv) dv.hidden = true;
      if (st) st.hidden = false;
    };
  }

  const mp = $("modePicker");
  if (mp) {
    mp.addEventListener("click", e => {
      const m = e.target.closest("[data-mode]");
      if (!m) return;
      activeMode = m.dataset.mode;
      syncOptionButtons();
    });
  }

  const dv = $("difficultyView");
  if (dv) {
    dv.addEventListener("click", e => {
      const b = e.target.closest("[data-diff]");
      if (!b) return;
      activeDiff = b.dataset.diff;
      if (activeMode === "typeit" && activeGameId !== "word-twins") {
        activeMode = "standard";
      }
      syncOptionButtons();
      dv.hidden = true;
      if ($("stage")) $("stage").hidden = false;
      const g = window.GAME_REGISTRY[activeGameId];
      if (g) g.start();
    });
  }

  if ($("diffRecordsBtn")) {
    $("diffRecordsBtn").onclick = () => {
      if ($("difficultyView")) $("difficultyView").hidden = true;
      if ($("stage")) $("stage").hidden = false;
      showGrammarRecords();
    };
  }
}

function showGrammarRecords() {
  clearTimers();
  const stage = $("stage");
  if (!stage) return;
  stage.innerHTML = "";

  el("h2", "📘 Grammar Records & Quick Examples", "", stage);
  const entries = Object.values(window.LESSON_BANK || {});

  if (!entries.length) {
    el("p", "No lesson records loaded.", "muted", stage);
  } else {
    entries.forEach(entry => {
      const card = el("div", "", "ref-card", stage);
      const meta = el("div", "", "ref-meta", card);
      el("strong", `${entry.code} · ${entry.title}`, "", meta);
      el("small", entry.area || "General", "lane-pill", meta);
      el("p", entry.rule, "", card);
      if (entry.example) {
        const pair = el("div", "", "ref-pair", card);
        el("span", entry.example.trap, "ref-trap", pair);
        el("span", entry.example.fix, "ref-fix", pair);
        if (entry.example.why) el("small", entry.example.why, "muted", pair);
      }
    });
  }

  const row = el("div", "", "row", stage);
  btn("Back to game", () => {
    const g = window.GAME_REGISTRY[activeGameId];
    if (g) {
      $("difficultyView").hidden = true;
      stage.hidden = false;
      g.start();
    } else {
      showHome();
    }
  }, "primary", row);
  btn("← All games", showHome, "", row);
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

  if (!mix.length) {
    alert("No questions loaded.");
    return;
  }

  activeGameId = "quick-play";
  activeMode = "standard";
  activeDiff = "normal";

  if ($("homeView")) $("homeView").hidden = true;
  if ($("floatControls")) $("floatControls").hidden = true;
  if ($("playView")) $("playView").hidden = false;
  if ($("difficultyView")) $("difficultyView").hidden = true;
  if ($("stage")) $("stage").hidden = false;
  if ($("activeTitle")) $("activeTitle").textContent = "Quick Play";

  runQuiz({ items: mix, label: "Quick Play" });
};

window.addEventListener("DOMContentLoaded", () => {
  bindOptionsUI();
  syncOptionButtons();
});