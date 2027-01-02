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
    },

    // Five shorter additions

    {
      level: "B1",
      title: "The Repair Café",
      readSec: 20,
      text: "Repair cafés bring volunteers and local residents together to fix broken household items. Visitors can bring lamps, clothes or bicycles and learn basic repair skills. The idea grew from concerns about useful objects being thrown away unnecessarily. Although not everything can be repaired, the project encourages people to reconsider how they use and dispose of their belongings.",
      questions: [
        {
          type: "Main idea",
          q: "What is the main purpose of the Repair Café?",
          options: [
            "To collect unwanted household objects.",
            "To help people repair items and learn practical skills.",
            "To sell replacement products at lower prices."
          ],
          answer: "To help people repair items and learn practical skills.",
          why: "Volunteers help visitors repair household objects while teaching them basic repair skills. The project combines practical assistance with learning."
        },
        {
          type: "Detail",
          q: "Why did the project begin?",
          options: [
            "People were throwing away items that could still be repaired.",
            "Community centres needed more activities.",
            "Repair shops had stopped accepting household objects."
          ],
          answer: "People were throwing away items that could still be repaired.",
          why: "The passage identifies unnecessary disposal of useful objects as the problem that motivated the initiative."
        },
        {
          type: "Inference",
          q: "What does the passage suggest about the project?",
          options: [
            "Every broken object should be repaired.",
            "Buying new products is always a mistake.",
            "Changing attitudes towards waste is important."
          ],
          answer: "Changing attitudes towards waste is important.",
          why: "The passage acknowledges that not everything can be repaired. Its broader message is about reconsidering how people use and dispose of possessions."
        }
      ]
    },
    {
      level: "B1-B2",
      title: "When Cities Get Too Hot",
      readSec: 22,
      text: "Some city streets remain hot long after sunset because concrete and asphalt release heat absorbed during the day. Trees help by providing shade and cooling the surrounding air. However, planting them is not always easy: some neighbourhoods lack space or water. Cities therefore need cooling strategies that reflect their local conditions.",
      questions: [
        {
          type: "Detail",
          q: "Why can some streets remain hot after sunset?",
          options: [
            "They receive more sunlight at night.",
            "Their surfaces release heat stored during the day.",
            "Trees produce additional heat after sunset."
          ],
          answer: "Their surfaces release heat stored during the day.",
          why: "Concrete and asphalt absorb heat during the day and release it gradually, keeping some streets warm after sunset."
        },
        {
          type: "Inference",
          q: "Why can planting more trees be difficult in some urban areas?",
          options: [
            "Trees cannot grow near buildings.",
            "Trees only provide shade during winter.",
            "Space and water may be limited."
          ],
          answer: "Space and water may be limited.",
          why: "The passage directly identifies limited space and water as practical constraints on planting trees."
        },
        {
          type: "Main idea",
          q: "What is the main argument of the passage?",
          options: [
            "Urban cooling requires planning based on local conditions.",
            "Planting trees is the only effective way to cool cities.",
            "All neighbourhoods experience heat in the same way."
          ],
          answer: "Urban cooling requires planning based on local conditions.",
          why: "The writer explains that cooling strategies must reflect local constraints. No single solution is suitable for every neighbourhood."
        }
      ]
    },
    {
      level: "B2",
      title: "The Hidden Cost of Convenience",
      readSec: 22,
      text: "Signing up for a digital service may take seconds, but cancelling it can require several menus and repeated confirmations. Providers may benefit when customers remain subscribed, although some complicated procedures serve legitimate security purposes. Convenience should therefore be judged from both sides: how easily people can enter a service and how easily they can leave it.",
      questions: [
        {
          type: "Main idea",
          q: "What contrast does the writer highlight?",
          options: [
            "Digital services are more expensive than traditional services.",
            "Starting a service can be easier than cancelling it.",
            "Online services require more technical knowledge than before."
          ],
          answer: "Starting a service can be easier than cancelling it.",
          why: "The passage contrasts quick registration with more complicated cancellation procedures."
        },
        {
          type: "Purpose",
          q: "Why does the writer mention security purposes?",
          options: [
            "To acknowledge that not every complicated process is manipulative.",
            "To argue that cancellation procedures should always be complicated.",
            "To suggest that customers rarely understand digital services."
          ],
          answer: "To acknowledge that not every complicated process is manipulative.",
          why: "The writer recognises that some procedures have legitimate reasons for being complex, rather than assuming all are designed to trap customers."
        },
        {
          type: "Inference",
          q: "What is the writer's position on convenience?",
          options: [
            "Convenience should only be measured by how quickly a service can be started.",
            "Customers should avoid all subscription-based services.",
            "User interests should be considered when evaluating it."
          ],
          answer: "User interests should be considered when evaluating it.",
          why: "The writer argues that convenience involves both entering and leaving a service, not just signing up."
        }
      ]
    },
    {
      level: "B2-C1",
      title: "Restoring a River, Not Just Its Banks",
      readSec: 23,
      text: "Concrete riverbanks can reduce local flooding, but they may also damage habitats and speed up water downstream. Modern restoration projects sometimes reconnect rivers with nearby floodplains and restore natural vegetation. However, these methods depend on geography and land use. Effective restoration requires understanding how a river currently functions rather than applying one solution everywhere.",
      questions: [
        {
          type: "Main idea",
          q: "What did earlier river projects mainly focus on?",
          options: [
            "Engineering solutions rather than the wider ecosystem.",
            "Increasing the number of natural habitats.",
            "Allowing rivers to change their course freely."
          ],
          answer: "Engineering solutions rather than the wider ecosystem.",
          why: "The passage contrasts concrete flood-control structures with broader restoration approaches that consider habitats and natural processes."
        },
        {
          type: "Detail",
          q: "What can happen when riverbanks are made of concrete?",
          options: [
            "Sediment movement always stops completely.",
            "Water may move more quickly downstream.",
            "Flooding becomes impossible in nearby settlements."
          ],
          answer: "Water may move more quickly downstream.",
          why: "The passage explains that concrete banks can affect the movement of water and speed it up downstream."
        },
        {
          type: "Inference",
          q: "What does effective river restoration require?",
          options: [
            "Removing all human structures from every river.",
            "Applying the same restoration method to every location.",
            "Realistic decisions based on present conditions."
          ],
          answer: "Realistic decisions based on present conditions.",
          why: "The passage says restoration methods depend on geography and land use. A solution must therefore reflect the conditions of each river."
        }
      ]
    },
    {
      level: "C1",
      title: "The Problem with Measuring Everything",
      readSec: 23,
      text: "Numerical targets help organisations monitor performance, but they do not always represent what matters most. When people focus too heavily on meeting targets, they may neglect the broader purpose behind them. This is not necessarily dishonesty; incentives influence behaviour. Measurement remains useful, but numerical results should be considered alongside other evidence.",
      questions: [
        {
          type: "Main idea",
          q: "What is the writer's main concern about performance measurement?",
          options: [
            "Organisations collect too little numerical information.",
            "People may prioritise measurable targets over underlying objectives.",
            "Numerical indicators are always inaccurate."
          ],
          answer: "People may prioritise measurable targets over underlying objectives.",
          why: "The passage explains that people can focus on improving the numbers instead of achieving the broader goals those numbers are meant to represent."
        },
        {
          type: "Inference",
          q: "Why does the writer say this behaviour is not necessarily dishonest?",
          options: [
            "People may simply be responding to the incentives they are given.",
            "Numerical targets have no influence on organisational behaviour.",
            "Organisations rarely use performance indicators to make decisions."
          ],
          answer: "People may simply be responding to the incentives they are given.",
          why: "The writer distinguishes deliberate dishonesty from behaviour shaped by incentives. People may prioritise targets because their organisations reward them for doing so."
        },
        {
          type: "Main idea",
          q: "When is measurement useful, according to the writer?",
          options: [
            "When all organisational decisions are based on numerical targets.",
            "When qualitative information is excluded from evaluation.",
            "When interpreted alongside other evidence."
          ],
          answer: "When interpreted alongside other evidence.",
          why: "The writer does not reject measurement. Instead, numerical results should be treated as partial evidence and considered alongside other information."
        }
      ]
    }
  ];

  const diffCfg = {
    easy:   { timeScale: 1.25, hearts: 5 },
    normal: { timeScale: 1.0, hearts: 4 },
    hard:   { timeScale: 0.8, hearts: 3 }
  }[activeDiff] || { timeScale: 1.0, hearts: 4 };

  // Select five different passages, then randomise their order.
  const queue = shuf([...PASSAGES]).slice(0, 5);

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