function poolSimple(key) {
  return filterLevel((window.GAME_DATA || {})[key] || []);
}

registerMCQ({
  id: "word-twins",
  title: "Word Twins",
  lane: "lexis",
  laneLabel: "Lexis",
  target: "Formal and Everyday Vocabulary",
  goal: "Match formal vocabulary with everyday alternatives",
  passRule: "Keep hearts above 0",
  blurb: "Explore differences in register and word choice.",
  poolFn: () => {
    const pairs = (window.GAME_DATA || {}).wordTwins || [];
    const all = pairs.map(p => p[1]);

    return filterLevel(pairs.map(([hard, twin, why, level]) => ({
      level,
      prompt: hard,
      sub: "Choose the everyday equivalent.",
      answer: twin,
      options: [
        twin,
        ...shuf([...new Set(all.filter(t => t !== twin && !window.sameMeaning?.(t, twin)))]).slice(0, 3)
      ],
      why
    })));
  }
});

registerMCQ({
  id: "sentence-rescue",
  title: "Sentence Rescue",
  lane: "lexis",
  laneLabel: "Flow",
  target: "Linking Ideas and Sentence Relationships",
  goal: "Choose a connector that matches the relationship between ideas",
  passRule: "Keep hearts above 0",
  blurb: "Connect ideas through cause, contrast, condition and sequence.",
  poolFn: () => poolSimple("sentenceRescue")
});

registerMCQ({
  id: "grammar-drill",
  title: "Grammar Drill",
  lane: "grammar",
  laneLabel: "Grammar",
  target: "Grammar in Context",
  goal: "Choose the grammatical form that completes each sentence",
  passRule: "Keep hearts above 0",
  blurb: "Practise agreement, verb forms and sentence patterns.",
  poolFn: () => poolSimple("grammarDrill")
});

registerMCQ({
  id: "survival-trip",
  title: "Survival Trip",
  lane: "functional",
  laneLabel: "Situational",
  target: "Functional English and Appropriate Responses",
  goal: "Choose a suitable response in everyday situations",
  passRule: "Keep hearts above 0",
  blurb: "Recognise polite and context-appropriate responses.",
  poolFn: () => poolSimple("survivalTrip")
});

registerMCQ({
  id: "form-lab",
  title: "Form Lab",
  lane: "grammar",
  laneLabel: "Word Forms",
  target: "Word Forms and Grammatical Patterns",
  goal: "Choose the word form or grammatical pattern that fits the sentence",
  passRule: "Keep hearts above 0",
  blurb: "Explore how words change form and function in sentences.",
  poolFn: () => poolSimple("formLab")
});

registerMCQ({
  id: "tense-lab",
  title: "Tense Lab",
  lane: "grammar",
  laneLabel: "Tenses",
  target: "Verb Tense and Aspect in Context",
  goal: "Choose the verb form that fits the time and context",
  passRule: "Keep hearts above 0",
  blurb: "Understand how verb forms express time and aspect.",
  poolFn: () => poolSimple("tenseLab")
});

registerMCQ({
  id: "paragraph-desk",
  title: "Paragraph Desk",
  lane: "discourse",
  laneLabel: "Structure",
  target: "Paragraph Focus and Relevance",
  goal: "Identify the sentence that does not support the paragraph's purpose",
  passRule: "Keep hearts above 0",
  blurb: "Find the sentence that does not belong.",
  poolFn: () => filterLevel(
    ((window.GAME_DATA || {}).paragraphDesk || []).map(t => ({
      prompt: t.task,
      sub: "Which sentence does not support the main idea?",
      answer: t.extra,
      level: t.level,
      options: [t.extra, ...t.order],
      why: t.why
    }))
  )
});

registerMCQ({
  id: "evidence-hunter",
  title: "Evidence Hunter",
  lane: "discourse",
  laneLabel: "Reading",
  target: "Reading Comprehension and Textual Evidence",
  goal: "Answer a question and identify the sentence that supports it",
  passRule: "Keep hearts above 0",
  blurb: "Find the answer and locate its textual evidence.",
  poolFn: () => {
    const D = window.GAME_DATA || {};

    const old = (D.evidenceHunter || []).map(e => ({
      prompt: e.q,
      sub: (e.lines || []).join(" "),
      answer: e.ans,
      level: e.level,
      lines: e.lines,
      proof: e.proof,
      options: e.opts,
      why: e.why
    }));

    const cat = (D.evidenceHunterCAT || []).map(c => ({
      prompt: c.prompt,
      sub: (c.sentences || []).join(" "),
      answer: c.options[c.correctOptionIndex],
      options: c.options,
      why: c.receipt,
      level: c.level,
      lines: c.sentences,
      proof: c.proofIndex
    }));

    return filterLevel([...old, ...cat]);
  }
});