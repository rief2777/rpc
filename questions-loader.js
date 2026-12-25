/* ===== Merge legacy + CEFR banks, tag levels ===== */
(() => {
  const D = window.GAME_DATA;
  if (!D) return;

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