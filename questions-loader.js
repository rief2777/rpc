/* ===== Merge legacy + CEFR banks, tag levels ===== */
(() => {
  const D = window.GAME_DATA;
  if (!D) return;

  // Apply drafted tags from level_tags.js to items that have no level.
  const T = window.LEVEL_TAGS || {};
  const fields = q => Array.isArray(q) ? [q[0], q[1]] : [
    q.prompt || q.q || q.task,
    q.answer || q.ans || q.extra || (q.options && q.options[q.correctOptionIndex])
  ];

  Object.keys(T).forEach(k => (D[k] || []).forEach(q => {
    if (!Array.isArray(q) && q.level && q.level !== "mixed") return;
    const level = T[k][fields(q).join("|")];
    if (!level) return;
    if (Array.isArray(q)) q[3] = level;
    else q.level = level;
  }));

  // Legacy items from questions.js have no level. Mark them as "mixed".
  // IMPORTANT: wordTwins items are arrays [word, twin, why], NOT objects.
  const tag = (arr) => (arr || []).map(q =>
    Array.isArray(q) ? q : { ...q, level: q.level || "mixed" }
  );

  [
    "sentenceRescue",
    "grammarDrill",
    "survivalTrip",
    "formLab",
    "tenseLab",
    "paragraphDesk",
    "evidenceHunter",
    "evidenceHunterCAT",
    "writingStudio"
  ].forEach(k => {
    if (Array.isArray(D[k])) D[k] = tag(D[k]);
  });

  // wordTwins: leave untouched (arrays, not objects).
})();

/* ===== Content fixes from review, applied after tagging ===== */
(() => {
  const D = window.GAME_DATA;
  if (!D) return;

  // Correct or broken sentences that were marked as errors.
  const bad = [
    "(A) Only she",
    "(A) Everyone (B) should bring",
    "(A) He said, 'I don't believe"
  ];

  D.grammarDrill = D.grammarDrill.filter(q =>
    !bad.some(b => q.prompt.startsWith(b))
  );

  // Distractors that were also correct English.
  const swap = [
    ["I ___ this film twice.", "saw", "am seeing"],
    ["I ___ that movie three times.", "saw", "am seeing"],
    ["The train ___ at 9:00 tomorrow.", "is leaving", "has left"],
    ["I ___ my keys. Can you help me look?", "lost", "lose"],
    ["He ___ his homework yet.", "didn't finish", "not finished"]
  ];

  D.tenseLab.forEach(q => swap.forEach(([p, from, to]) => {
    if (q.prompt === p) {
      q.options = q.options.map(o => o === from ? to : o);
    }
  }));

  // The passage never names the speaker "Emma".
  const fix = s => s.replace(/\bEmma\b/g, "the speaker");

  D.evidenceHunter.forEach(e => {
    if (!e.q.includes("Lily and Emma")) return;
    e.q = fix(e.q);
    e.ans = fix(e.ans);
    e.opts = e.opts.map(fix);
  });

  // Remove exact repeats (same prompt and answer).
  [
    "grammarDrill",
    "formLab",
    "sentenceRescue",
    "tenseLab",
    "survivalTrip"
  ].forEach(k => {
    const seen = new Set();

    D[k] = D[k].filter(q => {
      const key = `${q.prompt}|${q.answer}`.replace(/[’‘]/g, "'");
      return !seen.has(key) && seen.add(key);
    });
  });
})();

/* ===== Level tags made consistent ===== */
(() => {
  const levels = {
    "I ___ this film twice.": "A1-A2",
    "I ___ my keys. I can't get in.": "A1-A2",
    "At eight last night, we ___ television.": "A1-A2",
    "He ___ his homework yet.": "B1-B2"
  };

  ((window.GAME_DATA || {}).tenseLab || []).forEach(q => {
    const level = levels[String(q.prompt).replace(/’/g, "'");
    if (level) q.level = level;
  });
})();

/* ===== B1-B2 Survival Trip calibration ===== */
(() => {
  const D = window.GAME_DATA;
  if (!D) return;

  // Remove the elementary items previously carrying a B1-B2 label.
  const oldPrompts = new Set([
    "You did not hear the clerk. What do you say?",
    "You want to pay by card in a shop.",
    "You are lost and want the station.",
    "Someone thanks you for your help.",
    "You need a doctor at your hotel.",
    "A colleague offers coffee and you do not want it."
  ]);

  D.survivalTrip = (D.survivalTrip || []).filter(q =>
    !oldPrompts.has(q.prompt)
  );

  // Replace them with situations requiring more precise pragmatic choices.
  const revised = [
    {
      prompt: "A station clerk has just announced a platform number, but you did not hear it. You need to confirm the information.",
      answer: "Sorry, I didn't catch the platform number. Could you repeat it, please?",
      options: [
        "Sorry, I didn't catch the platform number. Could you repeat it, please?",
        "Could you explain the whole announcement again? I wasn't listening.",
        "I heard the destination, but I assume the platform is the usual one."
      ],
      why: "The first response identifies exactly what was missed and asks for the missing information. The second requests more repetition than necessary, while the third relies on an assumption.",
      level: "B1-B2"
    },
    {
      prompt: "A shop usually accepts cash only, but you have no cash with you. You want to check whether another payment method is possible.",
      answer: "Is there any way to pay by card, or is cash the only option?",
      options: [
        "Is there any way to pay by card, or is cash the only option?",
        "I only have a card, so you will have to accept it.",
        "Could you keep the goods for me until I find an ATM?"
      ],
      why: "The first response checks whether an alternative is available without assuming the shop must make an exception. The second is unnecessarily demanding, while the third introduces a different arrangement without first checking the payment options.",
      level: "B1-B2"
    },
    {
      prompt: "You are staying at a hotel and need directions to the nearest train station. You also want to know whether it is within walking distance.",
      answer: "Could you point me towards the station and tell me roughly how long it takes to walk there?",
      options: [
        "Could you point me towards the station and tell me roughly how long it takes to walk there?",
        "Where is the station? I need to go there now.",
        "Would you mind arranging transport to the station without checking how far away it is?"
      ],
      why: "The first response requests both directions and practical travel information. The second is understandable but less considerate, while the third assumes transport is necessary before establishing the distance.",
      level: "B1-B2"
    },
    {
      prompt: "A colleague thanks you for covering their shift. You were happy to help once, but cannot make this a regular arrangement.",
      answer: "I'm glad I could help this time, but I won't be able to cover shifts regularly.",
      options: [
        "I'm glad I could help this time, but I won't be able to cover shifts regularly.",
        "No problem. You can always ask me whenever you need someone.",
        "I only did it because nobody else was available."
      ],
      why: "The first response acknowledges the colleague's thanks while setting a clear boundary about future requests. The second creates an expectation of continued availability, while the third sounds resentful.",
      level: "B1-B2"
    },
    {
      prompt: "A hotel guest asks you to find medical help for a non-emergency problem. You cannot provide medical advice yourself.",
      answer: "I can help you find a nearby clinic or arrange transport. Would either be useful?",
      options: [
        "I can help you find a nearby clinic or arrange transport. Would either be useful?",
        "You should probably wait until tomorrow and see whether it gets better.",
        "We aren't responsible for medical problems, but you can search online."
      ],
      why: "The first response stays within the speaker's role and offers practical assistance without attempting to diagnose the guest. The other responses either give inappropriate advice or avoid helping.",
      level: "B1-B2"
    },
    {
      prompt: "A colleague invites you to a meeting that overlaps with another commitment. You still want to contribute to the discussion.",
      answer: "I have another meeting at that time. Could you send me the agenda so I can share my comments beforehand?",
      options: [
        "I have another meeting at that time. Could you send me the agenda so I can share my comments beforehand?",
        "I can't come, so please make the decision without me.",
        "Move the meeting to another time because I already have plans."
      ],
      why: "The first response explains the conflict and proposes a way to contribute despite being unavailable. The second withdraws from the discussion, while the third makes a demand without considering other participants' schedules.",
      level: "B1-B2"
    }
  ];

  D.survivalTrip.push(...revised);
})();