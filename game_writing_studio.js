window.GAME_REGISTRY["writing-studio"] = {
  id: "writing-studio",
  title: "Writing Studio",
  lane: "discourse",
  laneLabel: "Writing",
  target: "Paragraph Coherence & Academic Precision",
  goal: "Fix weak sentences, cut drift, and arrange coherent paragraphs",
  passRule: "Clear 3 tasks before hearts run out",
  blurb: "Fix, cut, and arrange 3–4 part paragraphs.",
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
    /* ===== Existing tasks ===== */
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
    },

    /* ===== Argument & Coherence tasks ===== */
    {
      level: "B2",
      title: "Claim vs. Evidence",
      fix: {
        weak: "Online classes are bad because I said so.",
        better: "Online classes may reduce peer interaction, as several studies report.",
        wrong: "Online classes are bad because I said so.",
        why: "Replace personal assertion with a hedged claim + external support."
      },
      intruder: "My laptop battery lasts six hours.",
      parts: [
        "Online instruction has grown rapidly in recent years.",
        "However, some students report fewer informal peer interactions.",
        "For example, small breakout rooms can restore structured discussion."
      ],
      ask: "Arrange the 3 parts: context → claim → concrete move."
    },
    {
      level: "C1",
      title: "Thematic Progression (Zig-Zag)",
      fix: {
        weak: "The policy failed. People didn't like it. The government changed it.",
        better: "The policy failed after public criticism, so the government revised it.",
        wrong: "The policy failed. People didn't like it. The government changed it.",
        why: "Chain the Rheme into the next Theme instead of restarting with new subjects."
      },
      intruder: "The office has a new coffee machine.",
      parts: [
        "The policy failed after public criticism.",
        "That criticism prompted the government to revise the rules.",
        "The revised rules now include a public consultation stage."
      ],
      ask: "Arrange the 3 parts so each Theme picks up the previous Rheme."
    },
    {
      level: "C1",
      title: "Given → New End-Focus",
      fix: {
        weak: "A new study on sleep was published in Nature yesterday.",
        better: "Yesterday, Nature published a new study on sleep.",
        wrong: "A new study on sleep was published in Nature yesterday.",
        why: "Put Given/time first and let the New/heavy element land at the end."
      },
      intruder: "The cafeteria serves soup on Fridays.",
      parts: [
        "Researchers have long debated how sleep affects memory.",
        "In a recent experiment, participants who slept eight hours recalled more items.",
        "These results suggest that sleep timing, not just duration, matters."
      ],
      ask: "Arrange the 3 parts so the New information lands at the end of each clause."
    },
    {
      level: "C1",
      title: "Nominalization for Concision",
      fix: {
        weak: "Prices rose and this worried people, so the company changed the plan.",
        better: "The rise in prices caused concern and prompted a plan revision.",
        wrong: "Prices rose and this worried people, so the company changed the plan.",
        why: "Pack the cause into a noun phrase ('the rise in prices') and keep one main verb."
      },
      intruder: "The factory is located near a river.",
      parts: [
        "The rise in prices caused concern among customers.",
        "That concern prompted the company to revise its plan.",
        "The revised plan now caps annual increases."
      ],
      ask: "Arrange the 3 parts so each clause has one clear process and one clear link."
    },
    {
      level: "C1",
      title: "Hedging Without Losing the Claim",
      fix: {
        weak: "This proves that all teenagers sleep badly.",
        better: "This suggests that some teenagers may sleep poorly.",
        wrong: "This proves that all teenagers sleep badly.",
        why: "Match modality to evidence: 'suggests', 'some', 'may'."
      },
      intruder: "Teenagers enjoy music.",
      parts: [
        "A survey of thirty teenagers found irregular sleep patterns.",
        "These patterns suggest that some students may struggle with morning classes.",
        "Further studies with larger samples would help confirm the trend."
      ],
      ask: "Arrange the 3 parts: evidence → cautious interpretation → limitation."
    },
    {
      level: "C1",
      title: "Concession and Rebuttal",
      fix: {
        weak: "Although remote work is convenient, but it is isolating.",
        better: "Although remote work is convenient, it can feel isolating.",
        wrong: "Although remote work is convenient, but it is isolating.",
        why: "Use one contrast marker, then follow with a qualified rebuttal."
      },
      intruder: "The office moved to a new building.",
      parts: [
        "Remote work offers clear convenience.",
        "However, it can reduce informal mentoring.",
        "Pairing remote days with structured check-ins can preserve both benefits."
      ],
      ask: "Arrange the 3 parts: concession → rebuttal → practical resolution."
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