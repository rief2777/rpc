/* Speed Lab: timed reading, comprehension, inference and contextual vocabulary. */

window.GAME_REGISTRY["speed-lab"] = {
  id: "speed-lab",
  title: "Speed Lab",
  lane: "discourse",
  laneLabel: "Speed Reading",
  target: "Read efficiently without losing meaning",
  goal: "Read short passages and answer comprehension questions",
  passRule: "Complete all five passages with no more than three mistakes",
  blurb: "Timed reading followed by comprehension, inference and vocabulary checks.",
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
          type: "Main idea",
          q: "What is the main idea?",
          options: [
            "Spaced review strengthens memory with less total effort.",
            "Cramming is always more effective.",
            "Long study blocks are never useful."
          ],
          answer: "Spaced review strengthens memory with less total effort.",
          why: "The whole passage explains why distributing reviews over time can improve retention."
        },
        {
          type: "Inference",
          q: "Which study plan best follows the passage's advice?",
          options: [
            "Review a topic briefly on Monday, Wednesday and Friday.",
            "Study everything for three hours on Sunday.",
            "Read the material once and avoid reviewing it."
          ],
          answer: "Review a topic briefly on Monday, Wednesday and Friday.",
          why: "The passage recommends several short sessions distributed across a week."
        },
        {
          type: "Vocabulary",
          q: "What does 'outperform' mean in this passage?",
          options: [
            "Produce better results than",
            "Require more physical effort than",
            "Take exactly the same amount of time as"
          ],
          answer: "Produce better results than",
          why: "The sentence compares two study methods and says that one produces better results."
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
          type: "Main idea",
          q: "Why do writers use agentless passives?",
          options: [
            "To foreground results rather than responsibility.",
            "To make sentences longer.",
            "To avoid using verbs."
          ],
          answer: "To foreground results rather than responsibility.",
          why: "The passage explains that agentless passives shift attention towards results or processes."
        },
        {
          type: "Inference",
          q: "A report says, 'Several records were deleted.' What information is missing?",
          options: [
            "Who deleted the records.",
            "Whether records existed.",
            "Whether the sentence contains a verb."
          ],
          answer: "Who deleted the records.",
          why: "The passive construction does not identify the person or group responsible."
        },
        {
          type: "Application",
          q: "Which revision makes responsibility clearest?",
          options: [
            "The research team deleted several records.",
            "Several records were deleted during the process.",
            "The deletion of several records was observed."
          ],
          answer: "The research team deleted several records.",
          why: "The active construction explicitly identifies the agent responsible for the action."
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
          type: "Main idea",
          q: "What is one benefit of nominalization?",
          options: [
            "It packs more meaning into fewer clauses.",
            "It always makes writing clearer.",
            "It removes the need for verbs."
          ],
          answer: "It packs more meaning into fewer clauses.",
          why: "Nominalization allows an action or process to be expressed as a noun."
        },
        {
          type: "Inference",
          q: "Why might a writer avoid nominalization in a report about responsibility?",
          options: [
            "It may hide who performed an action.",
            "It always makes the report informal.",
            "It prevents the writer from using past tense."
          ],
          answer: "It may hide who performed an action.",
          why: "The passage warns that nominalized and passive constructions can obscure agency."
        },
        {
          type: "Application",
          q: "Which sentence makes the agent most explicit?",
          options: [
            "The committee rejected the proposal.",
            "The rejection of the proposal was recorded.",
            "A rejection occurred during the meeting."
          ],
          answer: "The committee rejected the proposal.",
          why: "The subject 'the committee' clearly identifies who performed the action."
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
          type: "Main idea",
          q: "What is the main function of hedging?",
          options: [
            "To align a claim with the strength of its evidence.",
            "To make every sentence sound uncertain.",
            "To replace evidence with opinion."
          ],
          answer: "To align a claim with the strength of its evidence.",
          why: "The passage presents hedging as a way to express an appropriate degree of certainty."
        },
        {
          type: "Inference",
          q: "A small survey finds that some students prefer online lessons. Which conclusion is most defensible?",
          options: [
            "The findings suggest that some students may prefer online lessons.",
            "The findings prove that all students prefer online lessons.",
            "The findings establish that classroom learning is ineffective."
          ],
          answer: "The findings suggest that some students may prefer online lessons.",
          why: "The cautious conclusion matches the limited scope of the evidence."
        },
        {
          type: "Vocabulary",
          q: "What does 'over-hedging' refer to?",
          options: [
            "Using so much cautious language that the point becomes unclear.",
            "Making a claim without any supporting evidence.",
            "Presenting a claim with absolute certainty."
          ],
          answer: "Using so much cautious language that the point becomes unclear.",
          why: "The passage explains that excessive caution can blur the writer's intended argument."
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
          type: "Main idea",
          q: "What does a zig-zag thematic pattern do?",
          options: [
            "Links the next Theme to the previous Rheme.",
            "Repeats the same Theme in every sentence.",
            "Removes the need for transitions."
          ],
          answer: "Links the next Theme to the previous Rheme.",
          why: "The passage describes how new information becomes the starting point of the following clause."
        },
        {
          type: "Inference",
          q: "Why can repeating the same subject in every sentence make a paragraph less engaging?",
          options: [
            "It may prevent information from developing naturally between sentences.",
            "It automatically makes every sentence grammatically incorrect.",
            "It removes all verbs from the paragraph."
          ],
          answer: "It may prevent information from developing naturally between sentences.",
          why: "The passage describes thematic progression as a way to connect information rather than repeatedly restarting with the same subject."
        },
        {
          type: "Application",
          q: "Which transition most clearly signals a contrast with the previous point?",
          options: [
            "However",
            "Furthermore",
            "For example"
          ],
          answer: "However",
          why: "'However' signals contrast, while 'furthermore' adds information and 'for example' introduces an illustration."
        }
      ]
    }
  ];

  const diffCfg = {
    easy:   { timeScale: 1.25, hearts: 5 },
    normal: { timeScale: 1.0, hearts: 4 },
    hard:   { timeScale: 0.8, hearts: 3 }
  }[activeDiff] || { timeScale: 1.0, hearts: 4 };

  const queue = shuf([...PASSAGES]);

  let pIdx = 0;
  let qIdx = 0;
  let score = 0;
  let attempted = 0;
  let mistakes = 0;
  let hearts = diffCfg.hearts;
  let playing = true;
  let readingStartedAt = 0;
  let totalReadingSeconds = 0;

  const top = el("div", "", "stat", stage);

  const totalQuestions = queue.reduce(
    (sum, passage) => sum + passage.questions.length,
    0
  );

  const renderTop = () => {
    top.textContent =
      `Speed Lab · ${"❤️".repeat(Math.max(0, hearts))} · ` +
      `⭐ ${score}/${attempted} · ${pIdx + 1}/${queue.length}`;
  };

  const accuracy = () => {
    return attempted ? Math.round((score / attempted) * 100) : 0;
  };

  const endGame = (won, msg) => {
    playing = false;
    clearTimers();

    stage.innerHTML = "";
    renderCompartmentHeader(meta);

    const pct = accuracy();
    const passed = won && mistakes <= 3;
    const resultTitle = won
      ? (passed ? "Speed Lab passed!" : "Speed Lab completed")
      : msg;

    el("h2", resultTitle, "big", stage);

    el(
      "p",
      `Correct answers: ${score}/${attempted}`,
      "",
      stage
    );

    el(
      "p",
      `Accuracy: ${pct}% · Mistakes: ${mistakes}/${totalQuestions}`,
      "muted",
      stage
    );

    el(
      "p",
      `Passages completed: ${pIdx}/${queue.length}`,
      "muted",
      stage
    );

    if (totalReadingSeconds > 0) {
      el(
        "p",
        `Total reading time: ${totalReadingSeconds} seconds`,
        "muted",
        stage
      );
    }

    if (won && !passed) {
      el(
        "p",
        "You completed the passages, but made more than three mistakes. Review the explanations and try again.",
        "muted",
        stage
      );
    } else if (passed) {
      el(
        "p",
        "You completed all five passages with no more than three mistakes.",
        "muted",
        stage
      );
    }

    btn("Play again", runSpeedReading, "primary", stage);
    btn("← Home", showHome, "", stage);
  };

  const renderPassage = () => {
    if (!playing) return;

    if (pIdx >= queue.length) {
      sfx("stamp");
      return endGame(true, "Speed Lab complete!");
    }

    const p = queue[pIdx];
    const readSec = Math.max(
      8,
      Math.round(p.readSec * diffCfg.timeScale)
    );

    let sec = readSec;
    let finishedReading = false;

    stage.innerHTML = "";
    renderCompartmentHeader(meta);
    stage.appendChild(top);
    renderTop();

    el("h2", `${p.level} · ${p.title}`, "", stage);

    el(
      "p",
      "Read the passage. It will disappear when the timer ends.",
      "muted",
      stage
    );

    const bar = el("progress", "", "", stage);
    bar.max = readSec;
    bar.value = readSec;

    const countdown = el("p", `${sec}s`, "muted", stage);

    const box = el("div", "", "question-box", stage);
    const passageText = el("div", p.text, "question-main", box);
    passageText.style.fontSize = "1rem";

    readingStartedAt = Date.now();

    const finishReading = () => {
      if (finishedReading || !playing) return;

      finishedReading = true;

      clearInterval(sessionTimer);
      sessionTimer = null;

      const elapsed = Math.max(
        1,
        Math.round((Date.now() - readingStartedAt) / 1000)
      );

      totalReadingSeconds += elapsed;

      box.innerHTML = "";
      el(
        "p",
        `Passage hidden. You spent approximately ${elapsed} seconds reading.`,
        "muted",
        box
      );

      askQuestions(p);
    };

    sessionTimer = setInterval(() => {
      if (!playing || finishedReading) {
        clearInterval(sessionTimer);
        sessionTimer = null;
        return;
      }

      sec--;
      bar.value = Math.max(0, sec);
      countdown.textContent = `${Math.max(0, sec)}s`;

      if (sec <= 0) {
        finishReading();
      }
    }, 1000);

    const skip = btn(
      "I'm done reading →",
      finishReading,
      "primary",
      stage
    );

    skip.style.marginTop = "10px";
  };

  const askQuestions = passage => {
    if (!playing) return;

    qIdx = 0;

    const nextQuestion = () => {
      if (!playing) return;

      if (qIdx >= passage.questions.length) {
        pIdx++;
        renderPassage();
        return;
      }

      const q = passage.questions[qIdx];

      stage.innerHTML = "";
      renderCompartmentHeader(meta);
      stage.appendChild(top);
      renderTop();

      el(
        "h2",
        `${passage.level} · ${passage.title}`,
        "",
        stage
      );

      el(
        "small",
        `${q.type} · Question ${qIdx + 1}/${passage.questions.length}`,
        "muted",
        stage
      );

      el("p", q.q, "big", stage);

      const grid = el("div", "", "opt-grid", stage);
      const buttons = [];

      shuf(q.options).forEach(option => {
        const b = btn(
          option,
          () => {
            if (!playing || b.disabled) return;

            attempted++;

            const correct = option === q.answer;

            if (correct) {
              score++;
              awardXP(10, { silent: true });
              sfx("good");
            } else {
              mistakes++;
              hearts--;
              sfx("bad");
            }

            renderTop();

            buttons.forEach(button => {
              button.disabled = true;
            });

            const feedback = el(
              "div",
              "",
              "slot",
              stage
            );

            el(
              "p",
              correct ? "✓ Correct." : `Not quite. Correct answer: ${q.answer}`,
              correct ? "" : "bad",
              feedback
            ).style.fontWeight = "700";

            el(
              "p",
              q.why,
              "muted",
              feedback
            );

            if (hearts <= 0) {
              btn(
                "View results",
                () => endGame(false, "Out of hearts!"),
                "primary",
                stage
              );
              return;
            }

            btn(
              qIdx + 1 < passage.questions.length
                ? "Next question →"
                : "Next passage →",
              () => {
                qIdx++;
                nextQuestion();
              },
              "primary",
              stage
            );
          },
          "",
          grid
        );

        buttons.push(b);
      });
    };

    nextQuestion();
  };

  renderPassage();
}