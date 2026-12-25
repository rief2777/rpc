/* =====================================================================
   Advanced Style, Modifiers & Sentence Sense Bank (Batch 4)
   Based on "English to the Max" (Ch 1, 3, 4, 7)
   Auto-merges into grammarDrill & sentenceRescue with CEFR tags.
   ===================================================================== */
(() => {
  const D = window.GAME_DATA;
  if (!D) return;

  /* =========================================================
     1. GRAMMAR DRILL — Error spotting & sentence completion
     ========================================================= */
  const grammarDrill = [
    // --- Modifiers: Dangling & Misplaced ---
    { prompt: "(A) Having finished the report, (B) the printer (C) jammed (D) unexpectedly.", sub: "Which part is wrong?", answer: "the printer", options: ["Having finished the report,", "the printer", "unexpectedly"], why: "Dangling modifier: the printer didn't finish the report. Name the person who did.", level: "B1-B2" },
    { prompt: "(A) To improve her writing, (B) the teacher (C) suggested a daily journal (D) for Maya.", sub: "Which part is wrong?", answer: "the teacher", options: ["To improve her writing,", "the teacher", "for Maya"], why: "Dangling modifier: the teacher isn't improving her writing — Maya is. Put Maya at the start of the main clause.", level: "B1-B2" },
    { prompt: "(A) Only she (B) was given (C) the password (D) to the vault.", sub: "Which part is wrong?", answer: "Only she", options: ["Only she", "was given", "to the vault"], why: "Misplaced modifier: 'only' should sit right before the word it limits. As written it's ambiguous.", level: "C1-C2" },
    { prompt: "(A) The teacher (B) almost failed (C) half of the class (D) for cheating.", sub: "Which part is wrong?", answer: "almost failed", options: ["The teacher", "almost failed", "for cheating"], why: "Misplaced modifier: 'almost' should modify 'half of the class' (almost half) — not 'failed'. Move it: 'failed almost half of the class'.", level: "C1-C2" },
    { prompt: "(A) Walking through the park, (B) the flowers (C) smelled wonderful (D) after the rain.", sub: "Which part is wrong?", answer: "the flowers", options: ["Walking through the park,", "the flowers", "after the rain"], why: "Dangling modifier: the flowers weren't walking. Rewrite so a person is the subject: 'Walking through the park, I smelled the flowers.'", level: "B1-B2" },
    { prompt: "(A) The dog (B) barked at the man (C) in the yard (D) with a loud voice.", sub: "Which part is wrong?", answer: "with a loud voice", options: ["The dog", "in the yard", "with a loud voice"], why: "Misplaced modifier: 'with a loud voice' dangles at the end after 'the man'. Move it next to 'barked'.", level: "B1-B2" },
    { prompt: "(A) She bought (B) a dress (C) in the shop window (D) that was red.", sub: "Which part is wrong?", answer: "in the shop window", options: ["She bought", "a dress", "in the shop window"], why: "Misplaced modifier: 'that was red' ends up describing the shop window, not the dress. Move the phrase: 'She bought a red dress in the shop window.'", level: "B1-B2" },

    // --- Punctuation deep cuts ---
    { prompt: "She listed three goals: (A) to graduate, (B) to find a job, and (C) traveling abroad (D).", sub: "Which part is wrong?", answer: "traveling abroad", options: ["to graduate,", "to find a job,", "traveling abroad"], why: "Parallelism: the list uses infinitives (to graduate, to find a job), so use 'to travel abroad'.", level: "B1-B2" },
    { prompt: "(A) He said, 'I don't believe (B) she said, “I'm leaving”.' (C) Then he left (D).", sub: "Which part is wrong?", answer: "she said, “I'm leaving”.'", options: ["He said, 'I don't believe", "she said, “I'm leaving”.'", "Then he left"], why: "Nested quotation: use single quotes for the outer quote and double for the inner (or vice versa), and keep the period inside the inner quote.", level: "C1-C2" },
    { prompt: "(A) The letter was mailed (B) to Mr. Smith, (C) PhD, (D) on May 14, 2007.", sub: "Which part is wrong?", answer: "Mr. Smith,", options: ["The letter was mailed", "Mr. Smith,", "on May 14, 2007"], why: "Titles like PhD don't take a comma before the name; the comma follows the name: 'to Mr. Smith PhD, on May 14, 2007.'", level: "C1-C2" },

    // --- Correlative & Parallelism ---
    { prompt: "She is (A) not only talented (B) but also (C) works hard (D) in the studio.", sub: "Which part is wrong?", answer: "works hard", options: ["not only talented", "but also", "works hard"], why: "Faulty parallelism: match 'talented' (adjective) with an adjective, e.g. 'hardworking'.", level: "B1-B2" },
    { prompt: "(A) The new policy (B) aims to both (C) reduce costs (D) and improving morale.", sub: "Which part is wrong?", answer: "improving morale", options: ["aims to both", "reduce costs", "improving morale"], why: "Faulty parallelism: after 'both … and', match 'reduce' with 'improve' (base verb), not 'improving'.", level: "B1-B2" },
    { prompt: "The coach asked (A) whether the players (B) were ready, (C) had trained, (D) and to stay focused.", sub: "Which part is wrong?", answer: "and to stay focused", options: ["whether the players", "had trained", "and to stay focused"], why: "Faulty parallelism in the indirect-question list: 'had trained' and 'to stay focused' don't match — use 'were focused'.", level: "C1-C2" },

    // --- Conciseness & Wordiness ---
    { prompt: "Due to the fact that (A) she arrived late, (B) she missed (C) the opening scene (D).", sub: "Which part is wrong?", answer: "Due to the fact that", options: ["Due to the fact that", "she missed", "the opening scene"], why: "Wordiness: 'due to the fact that' is 5 words for 'because'. Use 'Because she arrived late'.", level: "B1-B2" },
    { prompt: "(A) In my personal opinion, (B) I believe (C) that the plan (D) will work.", sub: "Which part is wrong?", answer: "In my personal opinion,", options: ["In my personal opinion,", "I believe", "will work"], why: "Redundancy: 'in my personal opinion' + 'I believe' say the same thing. Use one.", level: "B1-B2" },
    { prompt: "(A) The reason why (B) the experiment failed (C) was because the (D) sensor was broken.", sub: "Which part is wrong?", answer: "was because", options: ["The reason why", "the experiment failed", "was because"], why: "Redundancy: 'the reason why … was because' is doubled. Use 'The reason the experiment failed was that the sensor was broken.'", level: "C1-C2" },
    { prompt: "(A) At this point in time, (B) the company (C) is not (D) hiring new staff.", sub: "Which part is wrong?", answer: "At this point in time,", options: ["At this point in time,", "the company", "hiring new staff"], why: "Wordiness: 'at this point in time' = 'now'. Cut to one word.", level: "B1-B2" },
    { prompt: "(A) Despite the fact that (B) the weather was terrible, (C) the match (D) continued anyway.", sub: "Which part is wrong?", answer: "Despite the fact that", options: ["Despite the fact that", "the weather was terrible", "the match"], why: "Wordiness: use 'Although' or 'Despite' — 'despite the fact that' is bloated.", level: "B1-B2" },

    // --- Pronoun reference & clarity ---
    { prompt: "(A) When Maria spoke to (B) her sister, (C) she said (D) she was tired.", sub: "Which part is wrong?", answer: "she said", options: ["When Maria spoke to", "her sister,", "she said"], why: "Ambiguous pronoun: 'she' could refer to Maria or her sister. Rewrite: 'Maria said she was tired.'", level: "C1-C2" },
    { prompt: "(A) The museum (B) announced (C) their new hours (D) yesterday.", sub: "Which part is wrong?", answer: "their new hours", options: ["The museum", "announced", "their new hours"], why: "Pronoun agreement: 'the museum' is singular, so 'its new hours' — not 'their'.", level: "B1-B2" },
    { prompt: "(A) Everyone (B) should bring (C) their own (D) notebook to class.", sub: "Which part is wrong?", answer: "their own", options: ["Everyone", "should bring", "their own"], why: "Formal agreement: 'everyone' is singular, so 'his or her own notebook'. (Informal 'their' is accepted in modern usage, but standardized tests often want the singular.)", level: "C1-C2" }
  ];

  /* =========================================================
     2. SENTENCE RESCUE — Transition logic & combining
     ========================================================= */
  const sentenceRescue = [
    // --- Transition choice ---
    { prompt: "The proposal was expensive. ___, the committee approved it.", sub: "Choose the best linking word.", answer: "Nevertheless", options: ["Nevertheless", "Therefore", "For instance"], why: "The second idea contrasts with the first: despite the cost, it was approved.", level: "B1-B2" },
    { prompt: "The team practised every day. ___, they won the championship.", sub: "Choose the best linking word.", answer: "As a result", options: ["As a result", "In contrast", "For example"], why: "Cause and effect: practice caused the win.", level: "B1-B2" },
    { prompt: "Many cities are planting trees. ___, they are creating green roofs.", sub: "Choose the best linking word.", answer: "In addition", options: ["In addition", "However", "Otherwise"], why: "The second action adds to the first.", level: "B1-B2" },
    { prompt: "The software is free. ___, it offers limited support.", sub: "Choose the best linking word.", answer: "However", options: ["However", "Therefore", "In other words"], why: "It adds a limitation to the benefit.", level: "B1-B2" },
    { prompt: "The museum closes early in winter. ___, visitors should arrive before 3 p.m.", sub: "Choose the best linking word.", answer: "Therefore", options: ["Therefore", "Nevertheless", "For example"], why: "The first idea causes the practical advice.", level: "B1-B2" },

    // --- Wordiness fix via rescue ---
    { prompt: "Due to the fact that it was raining. We stayed home.", sub: "Pick the cleanest way to join the sentences.", answer: "Because it was raining, we stayed home.", options: ["Because it was raining, we stayed home.", "Due to the fact that it was raining, we stayed home.", "It was raining, due to the fact that we stayed home."], why: "Replace 'due to the fact that' with 'because' — one word instead of five.", level: "B1-B2" },
    { prompt: "The reason why he was late was because his car broke down.", sub: "Pick the cleanest version.", answer: "He was late because his car broke down.", options: ["He was late because his car broke down.", "The reason why he was late was because his car broke down.", "His car broke down, the reason why he was late."], why: "Cut the redundant 'the reason why … was because'.", level: "B1-B2" },
    { prompt: "In my opinion, I think the plan will work.", sub: "Pick the cleanest version.", answer: "I think the plan will work.", options: ["I think the plan will work.", "In my opinion, I think the plan will work.", "In my opinion, the plan will work, I think."], why: "Pick one framing phrase — not both 'in my opinion' and 'I think'.", level: "B1-B2" },

    // --- Modifier placement rescue ---
    { prompt: "The child was covered in mud. She ran across the yard.", sub: "Pick the cleanest way to combine with a modifier.", answer: "Covered in mud, the child ran across the yard.", options: ["Covered in mud, the child ran across the yard.", "Running across the yard, the child was covered in mud.", "The child was covered in mud running across the yard."], why: "The modifier must sit next to the noun it describes.", level: "B1-B2" },
    { prompt: "The dog barked loudly. It was sitting in the yard.", sub: "Pick the cleanest combination.", answer: "Sitting in the yard, the dog barked loudly.", options: ["Sitting in the yard, the dog barked loudly.", "The dog barked loudly sitting in the yard.", "Barking loudly, the yard held the dog."], why: "Opening modifier 'sitting in the yard' must describe the dog — the next noun must be the dog.", level: "B1-B2" },

    // --- Pronoun reference rescue ---
    { prompt: "When Maria met her sister, she said she was tired.", sub: "Pick the clearest version.", answer: "When Maria met her sister, Maria said she was tired.", options: ["When Maria met her sister, Maria said she was tired.", "When Maria met her sister, she said she was tired.", "Maria said she was tired when she met her sister."], why: "Replace the ambiguous 'she' with the specific name so the reader knows who spoke.", level: "C1-C2" },

    // --- Parallelism rescue ---
    { prompt: "She enjoys reading. She enjoys writing. She enjoys to paint.", sub: "Pick the cleanest parallel combination.", answer: "She enjoys reading, writing, and painting.", options: ["She enjoys reading, writing, and painting.", "She enjoys reading, writing, and to paint.", "She enjoys to read, writing, and painting."], why: "All three items should be -ing forms.", level: "B1-B2" },
    { prompt: "The plan will save money. It will reduce waste. It will improve services.", sub: "Pick the cleanest parallel combination.", answer: "The plan will save money, reduce waste, and improve services.", options: ["The plan will save money, reduce waste, and improve services.", "The plan will save money, reduce waste, and improving services.", "The plan will save money, to reduce waste, and improve services."], why: "All three list items should be base verbs after 'will'.", level: "B1-B2" }
  ];

  /* Merge into GAME_DATA */
  D.grammarDrill = (D.grammarDrill || []).concat(grammarDrill);
  D.sentenceRescue = (D.sentenceRescue || []).concat(sentenceRescue);
})();
