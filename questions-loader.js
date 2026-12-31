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
    if (Array.isArray(q)) q[3] = level; else q.level = level;
  }));

  // Legacy items from questions.js have no level. Mark them as "mixed".
  // IMPORTANT: wordTwins items are arrays [word, twin, why], NOT objects —
  // spreading them into objects would break destructuring in poolForGame.
  const tag = (arr) => (arr || []).map(q =>
    Array.isArray(q) ? q : { ...q, level: q.level || "mixed" }
  );

  ["sentenceRescue", "grammarDrill", "survivalTrip", "formLab",
   "tenseLab", "paragraphDesk", "evidenceHunter", "evidenceHunterCAT",
   "writingStudio"].forEach(k => {
    if (Array.isArray(D[k])) D[k] = tag(D[k]);
  });
  // wordTwins: leave untouched (arrays, not objects)
})();

/* ===== Content fixes from review, applied after tagging ===== */
(() => {
  const D = window.GAME_DATA;
  if (!D) return;

  // Correct or broken sentences that were marked as errors.
  const bad = ["(A) Only she", "(A) Everyone (B) should bring", "(A) He said, 'I don't believe"];
  D.grammarDrill = D.grammarDrill.filter(q => !bad.some(b => q.prompt.startsWith(b)));

  // Distractors that were also correct English.
  const swap = [
    ["I ___ this film twice.", "saw", "am seeing"],
    ["I ___ that movie three times.", "saw", "am seeing"],
    ["The train ___ at 9:00 tomorrow.", "is leaving", "has left"],
    ["I ___ my keys. Can you help me look?", "lost", "lose"],
    ["He ___ his homework yet.", "didn't finish", "not finished"]
  ];
  D.tenseLab.forEach(q => swap.forEach(([p, from, to]) => {
    if (q.prompt === p) q.options = q.options.map(o => o === from ? to : o);
  }));

  // The passage never names the speaker "Emma".
  const fix = s => s.replace(/\bEmma\b/g, "the speaker");
  D.evidenceHunter.forEach(e => {
    if (!e.q.includes("Lily and Emma")) return;
    e.q = fix(e.q); e.ans = fix(e.ans); e.opts = e.opts.map(fix);
  });

  // Remove exact repeats (same prompt and answer).
  ["grammarDrill", "formLab", "sentenceRescue", "tenseLab", "survivalTrip"].forEach(k => {
    const seen = new Set();
    D[k] = D[k].filter(q => {
      const key = `${q.prompt}|${q.answer}`.replace(/[’‘]/g, "'");
      return !seen.has(key) && seen.add(key);
    });
  });
})();

/* ===== Level tags made consistent (CEFR-J grammar profile review) ===== */
(() => {
  const levels = {
    "I ___ this film twice.": "A1-A2",
    "I ___ my keys. I can't get in.": "A1-A2",
    "At eight last night, we ___ television.": "A1-A2",
    "He ___ his homework yet.": "B1-B2"
  };
  ((window.GAME_DATA || {}).tenseLab || []).forEach(q => {
    const level = levels[String(q.prompt).replace(/’/g, "'")];
    if (level) q.level = level;
  });
})();