window.GAME_REGISTRY["writing-studio"] = {
  id: "writing-studio",
  title: "Writing Studio",
  lane: "discourse",
  laneLabel: "Writing",
  target: "Paragraph Coherence & Academic Precision",
  goal: "Fix weak sentences and arrange 3–4 parts in order",
  passRule: "Clear 3 tasks before hearts run out",
  blurb: "Fix & arrange 3–4 part paragraphs.",
  start: () => runWritingStudio()
};

function runWritingStudio() {
  clearTimers();
  const stage = $("stage");
  if (!stage) return;
  stage.innerHTML = "";

  const meta = window.GAME_REGISTRY["writing-studio"];
  renderCompartmentHeader(meta);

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
      intruder: "The museum opens at 10 a.m. on weekdays.",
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
        why: "Replace absolute claims ('always/everyone') with precise, hedged language ('can affect some')."
      },
      intruder: "Bananas are a good source of potassium.",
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
      intruder: "Penguins live mostly in the Southern Hemisphere.",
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
      intruder: "The library has three floors.",
      parts: [
        "Exaggerated claims about technology often oversimplify classroom dynamics.",
        "Research suggests that frequent smartphone use may distract some students.",
        "To address this, teachers can design short, focused offline tasks.",
        "In most cases, balanced rules support both engagement and concentration."
      ],
      ask: "Arrange the 4 parts: critique → evidence → action → cautious conclusion."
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
    renderCompartmentHeader(meta);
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
    let solved = false;

    const draw = (msg = "", isBad = false) => {
      stage.innerHTML = "";
      renderCompartmentHeader(meta);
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
            }, "", slot).disabled = solved;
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

        if (arranged.length === t.parts.length && !solved) {
          btn("Check order", () => {
            const ok = arranged.every((p, i) => p === t.parts[i]);
            if (ok) {
              score++;
              awardXP(15, { silent: true });
              sfx("stamp");
              solved = true;
              draw("✓ Perfect order!");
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

      if (solved) {
        btn("Next task →", () => {
          taskIdx++;
          renderTask();
        }, "primary", stage);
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
