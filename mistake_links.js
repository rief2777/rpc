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
    ["GF-04", /third conditional/i],
    ["GF-03", /second conditional/i],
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

  window.lessonFor = (game, q) => {
    const bank = window.LESSON_BANK || {};
    let code;

    if (game === "tense-lab") {
      // "Past simple (unreal)" is not the ordinary past, so only exact names match.
      const name = String(q.tense || "").toLowerCase().trim();
      const i = TENSES.indexOf(name);

      if (name === "third conditional") {
        code = "GF-04";
      }

      if (i >= 0) {
        code = `TG-${String(i + 1).padStart(2, "0")}`;
      }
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