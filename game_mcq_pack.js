function poolSimple(key) { return filterLevel((window.GAME_DATA || {})[key] || []); }

registerMCQ({
  id: "word-twins", title: "Word Twins", lane: "lexis", laneLabel: "Lexis",
  target: "Formal ↔ Everyday Vocabulary",
  goal: "Match 10 formal words to their everyday twins",
  passRule: "Keep hearts above 0",
  blurb: "Formal ↔ everyday twins.",
  poolFn: () => {
    const pairs = (window.GAME_DATA || {}).wordTwins || [];
    const all = pairs.map(p => p[1]);
    return filterLevel(pairs.map(([hard, twin, why, level]) => ({ level,
      prompt: hard, sub: "Pick the everyday twin.", answer: twin,
      options: [twin, ...shuf([...new Set(all.filter(t => t !== twin))]).slice(0, 3)], why
    })));
  }
});

registerMCQ({
  id: "sentence-rescue", title: "Sentence Rescue", lane: "lexis", laneLabel: "Flow",
  target: "Linking Ideas & Connectors",
  goal: "Choose the right linker for 10 sentences",
  passRule: "Keep hearts above 0",
  blurb: "Linking ideas.",
  poolFn: () => poolSimple("sentenceRescue")
});

registerMCQ({
  id: "grammar-drill", title: "Grammar Drill", lane: "grammar", laneLabel: "Grammar",
  target: "Agreement, Tense & Error Spotting",
  goal: "Clear 10 TOEFL-style grammar items",
  passRule: "Keep hearts above 0",
  blurb: "TOEFL-style drills.",
  poolFn: () => poolSimple("grammarDrill")
});

registerMCQ({
  id: "survival-trip", title: "Survival Trip", lane: "functional", laneLabel: "Situational",
  target: "Travel & Service English",
  goal: "Pick the reply that works in 10 real situations",
  passRule: "Keep hearts above 0",
  blurb: "Travel replies.",
  poolFn: () => poolSimple("survivalTrip")
});

registerMCQ({
  id: "form-lab", title: "Form Lab", lane: "grammar", laneLabel: "Word Forms",
  target: "Word Forms (noun / verb / adjective)",
  goal: "Pick the correct form in 10 gaps",
  passRule: "Keep hearts above 0",
  blurb: "Pick right form.",
  poolFn: () => poolSimple("formLab")
});

registerMCQ({
  id: "tense-lab", title: "Tense Lab", lane: "grammar", laneLabel: "12 Tenses",
  target: "The 12 Core English Tenses",
  goal: "Identify and complete 10 tense items",
  passRule: "Keep hearts above 0",
  blurb: "Fill the gap.",
  poolFn: () => poolSimple("tenseLab")
});

registerMCQ({
  id: "paragraph-desk", title: "Paragraph Desk", lane: "discourse", laneLabel: "Structure",
  target: "Paragraph Coherence & Topic Focus",
  goal: "Spot the off-topic sentence in 10 paragraphs",
  passRule: "Keep hearts above 0",
  blurb: "Order a paragraph.",
  poolFn: () => filterLevel(((window.GAME_DATA || {}).paragraphDesk || []).map(t => ({
    prompt: t.task, sub: "Off-topic sentence?", answer: t.extra, level: t.level, options: [t.extra, ...t.order], why: t.why
  })))
});

registerMCQ({
  id: "evidence-hunter", title: "Evidence Hunter", lane: "discourse", laneLabel: "Reading",
  target: "Reading Inference & Finding Proof",
  goal: "Answer the question and find the proof line",
  passRule: "Keep hearts above 0",
  blurb: "Find proof.",
  poolFn: () => {
    const D = window.GAME_DATA || {};
    const old = (D.evidenceHunter || []).map(e => ({ prompt: e.q, sub: (e.lines || []).join(" "), answer: e.ans, level: e.level, lines: e.lines, proof: e.proof, options: e.opts, why: e.why }));
    const cat = (D.evidenceHunterCAT || []).map(c => ({ prompt: c.prompt, sub: (c.sentences || []).join(" "), answer: c.options[c.correctOptionIndex], options: c.options, why: c.receipt, level: c.level, lines: c.sentences, proof: c.proofIndex }));
    return filterLevel([...old, ...cat]);
  }
});