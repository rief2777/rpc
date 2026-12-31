/* Speed Reading: timed passage → hide → comprehension check. */
window.GAME_REGISTRY["speed-lab"] = {
  id: "speed-lab",
  title: "Speed Lab",
  lane: "discourse",
  laneLabel: "Speed Reading",
  target: "Read faster without losing the point",
  goal: "Read a short passage, then answer two questions",
  passRule: "Keep accuracy above 50%",
  blurb: "Timed passage, hidden after reading, then 2 checks.",
  start: () => runSpeedReading()
};

function runSpeedReading() {
  clearTimers();
  const stage = $("stage");
  if (!stage) return;
  stage.innerHTML = "";

  const meta = window.GAME_REGISTRY["speed-lab"];
  renderCompartmentHeader(meta);

  const PASSAGES = [
    {
      level: "B1",
      title: "Spaced Review",
      readSec: 20,
      text: "Spaced review helps learners remember material for longer than cramming. Each review arrives just before forgetting sets in. Because the gap between sessions widens gradually, the memory trace strengthens with less total effort. In practice, three short reviews across a week often outperform one long study block.",
      questions: [
        {
          q: "What is the main idea?",
          options: [
            "Spaced review strengthens memory with less total effort.",
            "Cramming is always more effective.",
            "Long study blocks are never useful."
          ],
          answer: "Spaced review strengthens memory with less total effort."
        },
        {
          q: "What happens as the gap between sessions widens?",
          options: [
            "The memory trace strengthens.",
            "The material becomes harder to recall.",
            "Total effort increases."
          ],
          answer: "The memory trace strengthens."
        }
      ]
    },
    {
      level: "B2",
      title: "Agentless Passives",
      readSec: 22,
      text: "Reports often use agentless passives such as 'errors were observed' to foreground results rather than responsibility. While this can keep the focus on the process, it also hides who acted. In accountability-sensitive contexts, restoring the agent — for example, 'two annotators misclassified edge cases' — makes the claim easier to evaluate and reduces the risk of vague attribution.",
      questions: [
        {
          q: "Why do writers use agentless passives?",
          options: [
            "To foreground results rather than responsibility.",
            "To make sentences longer.",
            "To avoid using verbs."
          ],
          answer: "To foreground results rather than responsibility."
        },
        {
          q: "What is the risk of agentless passives?",
          options: [
            "They can hide who acted.",
            "They always cause grammatical errors.",
            "They remove the need for evidence."
          ],
          answer: "They can hide who acted."
        }
      ]
    },
    {
      level: "B2",
      title: "Nominalization",
      readSec: 20,
      text: "Nominalization turns actions into nouns, packing more meaning into fewer clauses. 'Prices rose' becomes 'the rise in prices'. This compression suits formal writing, but it can obscure agency: a sentence like 'the decision was made' does not say who decided. Writers therefore balance concision with clarity, unpacking nouns when responsibility matters.",
      questions: [
        {
          q: "What is one benefit of nominalization?",
          options: [
            "It packs more meaning into fewer clauses.",
            "It always makes writing clearer.",
            "It removes the need for verbs."
          ],
          answer: "It packs more meaning into fewer clauses."
        },
        {
          q: "What can nominalization obscure?",
          options: [
            "Agency — who did what.",
            "The tense of the sentence.",
            "The number of paragraphs."
          ],
          answer: "Agency — who did what."
        }
      ]
    },
    {
      level: "C1",
      title: "Hedging and Evidence",
      readSec: 22,
      text: "Hedging aligns a claim with the strength of its evidence. 'This suggests some teenagers may sleep poorly' is more defensible than 'this proves all teenagers sleep badly'. Hedges such as may, suggests, and tends to do not weaken an argument; they signal that the writer has weighed uncertainty. Over-hedging, however, can blur the point, so precise modality matters as much as caution.",
      questions: [
        {
          q: "What is the main function of hedging?",
          options: [
            "To align a claim with the strength of its evidence.",
            "To make every sentence sound uncertain.",
            "To replace evidence with opinion."
          ],
          answer: "To align a claim with the strength of its evidence."
        },
        {
          q: "What is the risk of over-hedging?",
          options: [
            "It can blur the point.",
            "It proves too much.",
            "It removes modality."
          ],
          answer: "It can blur the point."
        }
      ]
    },
    {
      level: "C1",
      title: "Theme and Rheme Chains",
      readSec: 24,
      text: "Coherent paragraphs often link each sentence's Theme to the previous sentence's Rheme. In a zig-zag pattern, the new information at the end of one clause becomes the starting point of the next. This keeps the reader oriented without repeating the same subject. When a new topic appears, a textual Theme such as 'however' or 'by contrast' signals the shift explicitly.",
      questions: [
        {
          q: "What does a zig-zag thematic pattern do?",
          options: [
            "Links the next Theme to the previous Rheme.",
            "Repeats the same Theme in every sentence.",
            "Removes the need for transitions."
          ],
          answer: "Links the next Theme to the previous Rheme."
        },
        {
          q: "What signals a new topic?",
          options: [
            "A textual Theme such as 'however'.",
            "A longer sentence.",
            "A passive verb."
          ],
          answer: "A textual Theme such as 'however'."
        }
      ]
    }
  ];

  const diffCfg = {
    easy:   { timeScale: 1.25, hearts: 5 },
    normal: { timeScale: 1.0,  hearts: 4 },
    hard:   { timeScale: 0.8,  hearts: 3 }
  }[activeDiff] || { timeScale: 1.0, hearts: 4 };

  let queue = shuf(PASSAGES);
  let pIdx = 0, score = 0, hearts = diffCfg.hearts;
  let playing = true;

  const top = el("div", "", "stat", stage);
  const renderTop = () => {
    top.innerHTML = `Speed Lab · ${"❤️".repeat(Math.max(0, hearts))} · ⭐ ${score} · ${pIdx + 1}/${queue.length}`;
  };

  const endGame = (won, msg) => {
    playing = false;
    clearTimers();
    stage.innerHTML = "";
    renderCompartmentHeader(meta);
    el("p", msg, "big", stage);
    el("p", `Score: ${score} · Passages: ${pIdx}/${queue.length}`, "muted", stage);
    btn("Play again", runSpeedReading, "primary", stage);
    btn("← Home", showHome, "", stage);
  };

  const renderPassage = () => {
    if (!playing) return;
    if (pIdx >= queue.length) {
      sfx("stamp");
      return endGame(true, "🎉 Speed Lab complete!");
    }

    const p = queue[pIdx];
    const readSec = Math.max(8, Math.round(p.readSec * diffCfg.timeScale));
    let sec = readSec;
    let timer = null;

    stage.innerHTML = "";
    renderCompartmentHeader(meta);
    stage.appendChild(top);
    renderTop();

    el("h2", `${p.level} · ${p.title}`, "", stage);
    el("p", "Read once. The passage hides when the timer ends.", "muted", stage);

    const bar = el("progress", "", "", stage);
    bar.max = readSec; bar.value = readSec;
    const countdown = el("p", `${sec}s`, "muted", stage);

    const box = el("div", "", "question-box", stage);
    el("div", p.text, "question-main", box).style.fontSize = "1rem";
    el("div", p.text, "question-main", box).style.display = "none"; // ensure only one visible
    box.innerHTML = "";
    el("div", p.text, "question-main", box).style.fontSize = "1rem";

    timer = setInterval(() => {
      sec--;
      bar.value = sec;
      countdown.textContent = `${sec}s`;
      if (sec <= 0) {
        clearInterval(timer);
        box.innerHTML = "";
        el("p", "Passage hidden. Answer from memory.", "muted", box);
        askQuestions(p);
      }
    }, 1000);

    const skip = btn("I'm done reading →", () => {
      clearInterval(timer);
      box.innerHTML = "";
      el("p", "Passage hidden. Answer from memory.", "muted", box);
      askQuestions(p);
    }, "primary", stage);
    skip.style.marginTop = "10px";
  };

  const askQuestions = p => {
    stage.innerHTML = "";
    renderCompartmentHeader(meta);
    stage.appendChild(top);
    renderTop();
    el("h2", `${p.level} · ${p.title} — check`, "", stage);

    let qIdx = 0;
    const nextQ = () => {
      if (qIdx >= p.questions.length) {
        pIdx++;
        renderPassage();
        return;
      }
      const q = p.questions[qIdx];
      stage.innerHTML = "";
      renderCompartmentHeader(meta);
      stage.appendChild(top);
      renderTop();
      el("h2", `${p.level} · ${p.title}`, "", stage);
      el("p", q.q, "big", stage);

      const grid = el("div", "", "opt-grid", stage);
      shuf(q.options).forEach(opt => {
        btn(opt, () => {
          const ok = opt === q.answer;
          if (ok) {
            score++;
            awardXP(10, { silent: true });
            sfx("good");
          } else {
            hearts--;
            sfx("bad");
            if (hearts <= 0) return endGame(false, "Out of hearts!");
          }
          renderTop();
          const fb = el("p", ok ? "✓ Correct." : `Not quite — ${q.answer}`, ok ? "" : "bad", stage);
          fb.style.fontWeight = "700";
          const nextBtn = btn(qIdx + 1 < p.questions.length ? "Next question →" : "Next passage →", () => {
            qIdx++;
            nextQ();
          }, "primary", stage);
          nextBtn.style.marginTop = "10px";
          grid.querySelectorAll("button").forEach(b => b.disabled = true);
        }, "", grid);
      });
    };

    nextQ();
  };

  renderPassage();
}