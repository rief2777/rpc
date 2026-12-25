/* ===== Merge legacy + CEFR banks, tag levels ===== */
(() => {
  const D = window.GAME_DATA;
  if (!D) return;

  // Legacy items from questions.js have no level. Mark them as "mixed".
  const tag = (arr) => (arr || []).map(q => ({ ...q, level: q.level || "mixed" }));

  ["wordTwins", "sentenceRescue", "grammarDrill", "survivalTrip",
   "formLab", "tenseLab", "paragraphDesk", "evidenceHunter",
   "evidenceHunterCAT", "writingStudio"].forEach(k => {
    if (Array.isArray(D[k])) D[k] = tag(D[k]);
  });
})();