function register(id, title, lane, laneLabel, blurb) {
  window.GAME_REGISTRY[id] = {
    id,
    title,
    lane,
    laneLabel,
    blurb,
    start: () => runQuiz({ items: poolForGame(id), label: title })
  };
}

register("word-twins", "Word Twins", "lexis", "Lexis", "Formal ↔ everyday twins.");
register("sentence-rescue", "Sentence Rescue", "lexis", "Flow", "Linking ideas.");
register("grammar-drill", "Grammar Drill", "grammar", "Grammar", "TOEFL-style drills.");
register("paragraph-desk", "Paragraph Desk", "discourse", "Structure", "Order a paragraph.");
register("evidence-hunter", "Evidence Hunter", "discourse", "Reading", "Find proof.");
register("survival-trip", "Survival Trip", "functional", "Situational", "Travel replies.");
register("form-lab", "Form Lab", "grammar", "Word Forms", "Pick right form.");
register("tense-lab", "Tense Lab", "grammar", "12 Tenses", "Fill the gap.");

/* Writing Studio uses active 3–5 part arrangement instead of flat MCQ */
window.GAME_REGISTRY["writing-studio"] = {
  id: "writing-studio",
  title: "Writing Studio",
  lane: "discourse",
  laneLabel: "Writing",
  blurb: "Fix weak sentences and arrange a 3–5 part paragraph.",
  start: () => runWritingStudio()
};