/* After a wrong answer, offer the matching rule. A link appears only when the match is clear. */
(() => {
  const TENSES = [
    "present simple", "present continuous", "present perfect",
    "present perfect continuous", "past simple", "past continuous",
    "past perfect", "past perfect continuous", "future simple",
    "future continuous", "future perfect", "future perfect continuous"
  ];

  // [lesson code, test on the question's explanation]
  const RULES = [
    ["C-02", /third conditional/i],
    ["I-05X", /second conditional/i],
    ["I-01", /inversion/i],
    ["A-02", /a number of|the number of/i],
    ["M-02", /dangl|misplaced modifier/i],
    ["P-05", /quotation mark/i],
    ["P-02", /comma splice|cannot join two sentences/i],
    ["P-01", /parallel|list items in the same form/i],
    ["I-04X", /relative (pronoun|clause)/i],
    ["I-02X", /passive (voice|clause|form)|the passive/i],
    ["I-01X", /takes? a gerund|requires a gerund|followed by the -ing|takes -ing/i],
    ["B-08", /comparative/i],
    ["X-10", /is the adverb|use (the|an) adverb/i]
  ];

  // Add focused support lessons without overwriting existing lesson definitions.
  window.LESSON_BANK = window.LESSON_BANK || {};

  Object.assign(window.LESSON_BANK, {
    "C-02": window.LESSON_BANK["C-02"] || {
      code: "C-02",
      area: "Conditionals",
      title: "Third Conditional",
      rule: "Use if + had + past participle for an unreal past condition, and would have + past participle for its imagined result.",
      mistakeCue: "You used a form that does not place both the condition and its imagined result in the past.",
      payAttentionTo: [
        "If-clause: had + past participle.",
        "Result clause: would have + past participle.",
        "Do not put would have in the if-clause."
      ],
      example: {
        trap: "✗ If I would have studied harder, I would have passed the exam.",
        fix: "✓ If I had studied harder, I would have passed the exam.",
        why: "The unreal condition and its imagined result both refer to the past."
      }
    },

    "A1-CONN-01": window.LESSON_BANK["A1-CONN-01"] || {
      code: "A1-CONN-01",
      area: "Discourse",
      title: "Basic Connectors: and, but, because, so, or",
      rule: "Choose a connector by the relationship between the ideas: and adds information, but shows contrast, because gives a reason, so introduces a result, and or offers a choice.",
      mistakeCue: "You chose a connector that changes the relationship between the two ideas.",
      payAttentionTo: [
        "Reason: We stayed inside because it was raining.",
        "Result: It was raining, so we stayed inside.",
        "Contrast: I was tired, but I finished the work.",
        "Choice: Would you like tea or coffee?"
      ],
      example: {
        trap: "✗ It was raining because we stayed inside.",
        fix: "✓ It was raining, so we stayed inside.",
        why: "Staying inside is the result of the rain, not its cause."
      }
    },

    "A1-FUNC-01": window.LESSON_BANK["A1-FUNC-01"] || {
      code: "A1-FUNC-01",
      area: "Functional English",
      title: "Everyday Responses and Politeness",
      rule: "Choose a response that fits what the other person is doing and the situation: asking, offering, thanking, apologising, or giving information.",
      mistakeCue: "Your response was grammatically possible but did not perform the right social function in the conversation.",
      payAttentionTo: [
        "After Thank you, a common response is You're welcome.",
        "When someone offers help, explain what you need or politely decline.",
        "When asking for something, use a clear request and a polite marker such as please.",
        "When you make a mistake or arrive late, acknowledge it with an apology."
      ],
      example: {
        trap: "✗ Someone says, 'Thank you.' You answer, 'Goodbye.'",
        fix: "✓ Someone says, 'Thank you.' You answer, 'You're welcome.'",
        why: "The response should match the speech act: thanks calls for an acknowledgment."
      }
    }
  });

  window.lessonFor = (game, q) => {
    const bank = window.LESSON_BANK || {};
    let code;

    if (game === "tense-lab") {
      // "Past simple (unreal)" is not the ordinary past, so only exact names match.
      const name = String(q.tense || "").toLowerCase().trim();
      const i = TENSES.indexOf(name);

      if (name === "third conditional") {
        code = "C-02";
      }

      if (i >= 0) {
        code = `TG-${String(i + 1).padStart(2, "0")}`;
      }
    } else if (game === "sentence-rescue") {
      code = "A1-CONN-01";
    } else if (game === "survival-trip") {
      code = "A1-FUNC-01";
    } else if (game === "grammar-drill" || game === "form-lab") {
      if (
        Array.isArray(q.options) &&
        q.options.every(o => /^(a|an|the|—|no article)$/i.test(o.trim()))
      ) {
        code = "B-03";
      } else {
        code = (RULES.find(([, test]) => test.test(q.why || "")) || [])[0];
      }
    }

    return bank[code] || null;
  };

  window.showLessonFor = (game, q, parent) => {
    const lesson = window.lessonFor(game, q);

    if (!lesson || !parent) return;

    const box = document.createElement("details");
    box.style.cssText = "margin-top:10px;";

    el("summary", `Learn this: ${lesson.title}`, "", box)
      .style.cssText = "cursor:pointer;font-weight:700;";

    el("p", lesson.rule, "", box);

    // Tense lessons use their first target example.
    // Other lessons use their corrected example.
    const example = lesson.area === "Tenses"
      ? lesson.uses?.[0]?.[1] || lesson.example?.fix
      : lesson.example?.fix;

    if (example) {
      el(
        "p",
        `Example: ${String(example).replace(/^[✗✓]\s*/, "")}`,
        "muted",
        box
      );
    }

    parent.append(box);
  };
})();