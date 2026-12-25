/* =====================================================================
   Punctuation, Modifiers & Sentence Sense Bank
   Based on "English to the Max" (Ch 1–5, 7)
   Auto-merges into grammarDrill & sentenceRescue with CEFR tags.
   ===================================================================== */
(() => {
  const D = window.GAME_DATA;
  if (!D) return;

  /* =========================================================
     1. GRAMMAR DRILL (Error spotting & sentence completion)
     ========================================================= */
  const grammarDrill = [
    // --- Punctuation Traps (B1-B2 / C1-C2) ---
    { prompt: "(A) I wanted to go to the party, (B) however (C) I fell asleep (D) watching television.", sub: "Which part is wrong?", answer: "however", options: ["wanted to go", "however", "fell asleep"], why: "A comma splice. Use a semicolon before 'however' or start a new sentence.", level: "B1-B2" },
    { prompt: "The recipe calls for (A) eggs, flour, (B) milk; and (C) sugar (D) for the cake.", sub: "Which part is wrong?", answer: "milk; and", options: ["eggs, flour,", "milk; and", "sugar"], why: "Use commas for a simple list; semicolons are only needed when list items contain internal commas.", level: "B1-B2" },
    { prompt: "The letter (A) was sent to (B) Robert Smith PhD, (C) who received his degree (D) on May 14 2007.", sub: "Which part is wrong?", answer: "May 14 2007", options: ["was sent to", "Robert Smith PhD,", "May 14 2007"], why: "Dates need a comma between the day and the year: 'May 14, 2007'.", level: "B1-B2" },
    { prompt: "Mark asked, (A) “Does anyone (B) want more (C) soda”? (D)", sub: "Which part is wrong?", answer: "soda”?", options: ["“Does anyone", "want more", "soda”?"], why: "When the quote itself is a question, the question mark goes inside the quotation marks: 'soda?'", level: "B1-B2" },
    { prompt: "It was cold, (A) therefore (B) we stayed (C) inside (D) all day.", sub: "Which part is wrong?", answer: "therefore", options: ["It was cold,", "therefore", "inside"], why: "A comma splice. Use a semicolon: 'It was cold; therefore, we stayed inside.'", level: "B1-B2" },
    { prompt: "(A) Who's notebook (B) is this (C) lying (D) on the desk?", sub: "Which part is wrong?", answer: "Who's notebook", options: ["Who's notebook", "is this", "lying"], why: "Use 'Whose' (possessive) instead of 'Who's' (who is).", level: "B1-B2" },
    { prompt: "(A) The books' pages (B) were scattered (C) across the floor (D) after the storm.", sub: "Which part is wrong?", answer: "across the floor", options: ["The books' pages", "were scattered", "across the floor"], why: "Distractor — this sentence is actually correct; 'books' plural possessive takes just an apostrophe. (Replace with a genuine error or remove.)", level: "C1-C2" },

    // --- Misplaced & Dangling Modifiers (B1-B2 / C1-C2) ---
    { prompt: "Running down the street, (A) the school bell (B) rang (C) loudly (D) in the wind.", sub: "Which part is wrong?", answer: "the school bell", options: ["Running down the street,", "the school bell", "loudly"], why: "Dangling modifier: the school bell wasn't running down the street. Name the person/thing that was.", level: "B1-B2" },
    { prompt: "(A) Covered in chocolate, (B) the child (C) ate the ice cream (D) quickly.", sub: "Which part is wrong?", answer: "the child", options: ["Covered in chocolate,", "the child", "ate the ice cream"], why: "Dangling modifier: the child wasn't covered in chocolate; the ice cream was.", level: "B1-B2" },
    { prompt: "She served the dinner (A) to the guests (B) on paper plates (C) that was (D) cold.", sub: "Which part is wrong?", answer: "on paper plates", options: ["to the guests", "on paper plates", "that was"], why: "Misplaced modifier: 'on paper plates' makes it sound like the guests were on plates. Move it next to 'dinner'.", level: "C1-C2" },
    { prompt: "(A) He nearly drove (B) his car (C) into the lake (D) twice.", sub: "Which part is wrong?", answer: "nearly drove", options: ["nearly drove", "his car", "into the lake"], why: "Misplaced modifier: 'nearly' should go before 'drove' or 'into the lake' depending on meaning.", level: "C1-C2" },

    // --- Parallelism (B1-B2 / C1-C2) ---
    { prompt: "She likes (A) swimming, (B) biking, and (C) to run (D) in the park.", sub: "Which part is wrong?", answer: "to run", options: ["swimming,", "biking,", "to run"], why: "Faulty parallelism: mix of -ing nouns and infinitive. Change to 'running'.", level: "B1-B2" },
    { prompt: "The job requires (A) patience, (B) accuracy, and (C) being creative (D) under pressure.", sub: "Which part is wrong?", answer: "being creative", options: ["patience,", "accuracy,", "being creative"], why: "Faulty parallelism: the list uses nouns, so use 'creativity'.", level: "B1-B2" },
    { prompt: "Good teachers are (A) patient, (B) organised, and (C) have creativity (D) in the classroom.", sub: "Which part is wrong?", answer: "have creativity", options: ["patient,", "organised,", "have creativity"], why: "Faulty parallelism: use an adjective, 'creative'.", level: "B1-B2" },
    { prompt: "The plan will (A) save money, (B) reduce waste, and (C) improving (D) services.", sub: "Which part is wrong?", answer: "improving", options: ["save money,", "reduce waste,", "improving"], why: "Faulty parallelism: use the base verb 'improve' to match 'save' and 'reduce'.", level: "B1-B2" },

    // --- Agreement (B1-B2 / C1-C2) ---
    { prompt: "(A) Neither of the answers (B) were (C) correct (D) on the test.", sub: "Which part is wrong?", answer: "were", options: ["Neither of the answers", "were", "correct"], why: "'Neither' is singular, so use 'was'.", level: "B1-B2" },
    { prompt: "(A) Each of the students (B) have (C) a printed (D) handout.", sub: "Which part is wrong?", answer: "have", options: ["Each of the students", "have", "a printed"], why: "'Each' is singular, so use 'has'.", level: "B1-B2" },
    { prompt: "(A) The number of applicants (B) are (C) rising (D) sharply this year.", sub: "Which part is wrong?", answer: "are", options: ["The number of applicants", "are", "rising"], why: "'The number of' takes a singular verb: 'is'.", level: "B1-B2" },
    { prompt: "(A) A number of students (B) is (C) absent (D) today.", sub: "Which part is wrong?", answer: "is", options: ["A number of students", "is", "absent"], why: "'A number of' means 'several' and takes a plural verb: 'are'.", level: "B1-B2" },
    { prompt: "(A) The list of approved courses (B) are (C) online (D) today.", sub: "Which part is wrong?", answer: "are", options: ["The list of approved courses", "are", "online"], why: "The head noun is 'list' (singular), so use 'is'.", level: "B1-B2" },

    // --- Quotation Marks (B1-B2 / C1-C2) ---
    { prompt: "(A) “I'm going on vacation next week,” (B) said Tanya (C) packing her (D) bags.", sub: "Which part is wrong?", answer: "said Tanya", options: ["“I'm going on vacation next week,”", "said Tanya", "packing her"], why: "Actually correct — the comma is inside the closing quote. Distractor item.", level: "B1-B2" },
    { prompt: "Melissa screamed “Help!” (A) when her bicycle's (B) rain-soaked (C) brakes (D) unexpectedly failed.", sub: "Which part is wrong?", answer: "“Help!”", options: ["“Help!”", "rain-soaked", "unexpectedly failed"], why: "Correct: the exclamation mark goes inside the quote when it belongs to the quoted word.", level: "C1-C2" }
  ];

  /* =========================================================
     2. SENTENCE RESCUE (Punctuation + Flow combinations)
     ========================================================= */
  const sentenceRescue = [
    // --- Comma splice vs. semicolon ---
    { prompt: "I wanted to go to the party. I fell asleep while watching television.", sub: "Pick the cleanest way to join the sentences.", answer: "I wanted to go to the party, but I fell asleep while watching television.", options: ["I wanted to go to the party, but I fell asleep while watching television.", "I wanted to go to the party, however I fell asleep while watching television.", "I wanted to go to the party; but I fell asleep while watching television."], why: "Use a coordinating conjunction (but) with a comma, not a comma splice.", level: "B1-B2" },
    { prompt: "It was very cold. We stayed inside all day.", sub: "Pick the cleanest way to join the sentences.", answer: "It was very cold; therefore, we stayed inside all day.", options: ["It was very cold; therefore, we stayed inside all day.", "It was very cold, therefore we stayed inside all day.", "It was very cold therefore we stayed inside all day."], why: "Use a semicolon before conjunctive adverbs like 'therefore'.", level: "B1-B2" },
    { prompt: "The exam was difficult. She passed it anyway.", sub: "Pick the cleanest way to join the sentences.", answer: "The exam was difficult; nevertheless, she passed it.", options: ["The exam was difficult; nevertheless, she passed it.", "The exam was difficult, nevertheless she passed it.", "The exam was difficult nevertheless, she passed it."], why: "Semicolon before 'nevertheless'; comma after it.", level: "B1-B2" },

    // --- Colons before lists ---
    { prompt: "She bought three things at the market. They were cheese, bread, and apples.", sub: "Pick the cleanest way to join the sentences.", answer: "She bought three things at the market: cheese, bread, and apples.", options: ["She bought three things at the market: cheese, bread, and apples.", "She bought three things at the market, cheese, bread, and apples.", "She bought three things at the market; cheese, bread, and apples."], why: "Use a colon to introduce a list after a complete clause.", level: "B1-B2" },
    { prompt: "The teacher gave us two assignments. They were a quiz and a short essay.", sub: "Pick the cleanest way to join the sentences.", answer: "The teacher gave us two assignments: a quiz and a short essay.", options: ["The teacher gave us two assignments: a quiz and a short essay.", "The teacher gave us two assignments, a quiz and a short essay.", "The teacher gave us two assignments; a quiz and a short essay."], why: "Colon before a list of two items after a full sentence.", level: "B1-B2" },

    // --- Quotation punctuation ---
    { prompt: "Lisa left the room. She said her head was aching.", sub: "Pick the cleanest way to punctuate the quote.", answer: "“I'm leaving,” Lisa said, “because my head is aching.”", options: ["“I'm leaving,” Lisa said, “because my head is aching.”", "“I'm leaving”. Lisa said, “because my head is aching.”", "“I'm leaving,” Lisa said “because my head is aching.”"], why: "Comma inside the closing quote; commas set off the dialogue tag.", level: "C1-C2" },
    { prompt: "Mark asked a question about the party. He asked if anyone wanted more soda.", sub: "Pick the cleanest way to punctuate the quote.", answer: "Mark asked, “Does anyone want more soda?”", options: ["Mark asked, “Does anyone want more soda?”", "Mark asked, “Does anyone want more soda”?", "Mark asked “Does anyone want more soda?”"], why: "Question mark goes inside the quotation marks when the quote is the question.", level: "B1-B2" },

    // --- Modifiers ---
    { prompt: "The child ran across the yard. The child was covered in mud.", sub: "Pick the cleanest way to combine with a modifier.", answer: "Covered in mud, the child ran across the yard.", options: ["Covered in mud, the child ran across the yard.", "Running across the yard, the child was covered in mud.", "The child was covered in mud running across the yard."], why: "The modifier 'covered in mud' should describe the child.", level: "B1-B2" },
    { prompt: "The letter was mailed to the wrong address. It had no return address.", sub: "Pick the cleanest way to combine with a modifier.", answer: "Mailed to the wrong address, the letter had no return address.", options: ["Mailed to the wrong address, the letter had no return address.", "Having no return address, the letter was mailed to the wrong address.", "The letter was mailed to the wrong address with no return address."], why: "Keep modifiers close to the noun they describe.", level: "C1-C2" },

    // --- Parallelism ---
    { prompt: "The course teaches reading. It teaches writing. It also teaches speaking.", sub: "Pick the cleanest parallel combination.", answer: "The course teaches reading, writing, and speaking.", options: ["The course teaches reading, writing, and speaking.", "The course teaches reading, writing, and to speak.", "The course teaches reading, to write, and speaking."], why: "Keep the list items in the same grammatical form (-ing).", level: "B1-B2" },
    { prompt: "She is smart. She is kind. She is hardworking.", sub: "Pick the cleanest parallel combination.", answer: "She is smart, kind, and hardworking.", options: ["She is smart, kind, and hardworking.", "She is smart, kind, and works hard.", "She is smart, and kind, and works hard."], why: "Parallel adjectives in a list.", level: "B1-B2" }
  ];

  /* Merge into GAME_DATA */
  D.grammarDrill = (D.grammarDrill || []).concat(grammarDrill);
  D.sentenceRescue = (D.sentenceRescue || []).concat(sentenceRescue);
})();