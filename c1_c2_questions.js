/* ===== C1–C2 Advanced Bank ===== */
(() => {
  const D = window.GAME_DATA;
  if (!D) return;

  const grammarDrill = [
    {
      prompt: "Rarely ___ such a clear explanation.",
      answer: "have I heard",
      options: ["have I heard", "I have heard", "I heard have"],
      why: "When a negative or restrictive adverb such as 'rarely' begins a clause, subject-auxiliary inversion is normally required."
    },
    {
      prompt: "No one knows where ___.",
      answer: "the key is",
      options: ["the key is", "is the key", "does the key"],
      why: "An embedded question uses statement word order, not the inversion used in a direct question."
    },
    {
      prompt: "Were it ___ for your help, we would fail.",
      answer: "not",
      options: ["not", "no", "none"],
      why: "'Were it not for' is a formal inverted conditional meaning 'if it were not for'."
    },
    {
      prompt: "___ the river rose, the village was evacuated.",
      answer: "As",
      options: ["As", "Due", "Despite"],
      why: "'As' can introduce a clause. 'Due' normally requires 'to' before a noun phrase, while 'despite' does not introduce a finite clause directly."
    },
    {
      prompt: "___ in 1903, the flight lasted only seconds.",
      answer: "Made",
      options: ["Made", "Making", "It made"],
      why: "'Made in 1903' is a reduced passive clause describing the flight."
    },
    {
      prompt: "She is not only a researcher but also ___.",
      answer: "a teacher",
      options: ["a teacher", "teaches", "teaching well"],
      why: "The paired structure 'not only ... but also' works best when the coordinated elements have parallel grammatical forms."
    },
    {
      prompt: "Venus, ___ is often visible at dawn, is very hot.",
      answer: "which",
      options: ["which", "that", "what"],
      why: "A non-defining relative clause is separated by commas and uses 'which' for things. 'That' is not normally used in this construction."
    },
    {
      prompt: "The findings were ___ surprising.",
      answer: "somewhat",
      options: ["somewhat", "quite a", "some of"],
      why: "'Somewhat' is an adverb of degree that can modify an adjective."
    },
    {
      prompt: "Honey has been valued for its ___ properties.",
      answer: "medicinal",
      options: ["medicinal", "medicine", "medically"],
      why: "An adjective is needed to modify the noun 'properties'."
    },
    {
      prompt: "The report was so ___ that nobody finished it.",
      answer: "boring",
      options: ["boring", "bored", "bore"],
      why: "The report causes the feeling, so the adjective ending in '-ing' is appropriate. '-Ed' usually describes the person experiencing the feeling."
    },
    {
      prompt: "___ most other birds, penguins cannot fly.",
      answer: "Unlike",
      options: ["Unlike", "Alike", "Unless"],
      why: "'Unlike' introduces a noun phrase to show contrast."
    },
    {
      prompt: "The new law had a ___ impact on trade.",
      answer: "profound",
      options: ["profound", "deep-down", "heavy-set"],
      why: "'Profound impact' is an established collocation meaning a very significant effect."
    },
    {
      prompt: "The evidence ___ doubt on his story.",
      answer: "casts",
      options: ["casts", "throws up", "drops"],
      why: "'Cast doubt on' is the established expression used to suggest that something may not be true."
    },
    {
      prompt: "Good teachers are (A) patient, (B) organised, and (C) have (D) creativity.",
      sub: "Which part is wrong?",
      answer: "have",
      options: ["patient", "organised", "have"],
      why: "The list begins with adjectives, so the third item should also be an adjective: 'creative'."
    },
    {
      prompt: "(A) Despite the road (B) was closed, (C) several drivers (D) tried to use it.",
      sub: "Which part is wrong?",
      answer: "Despite",
      options: ["Despite", "was", "several"],
      why: "'Despite' introduces a noun phrase or gerund. Use 'although' before a finite clause."
    },
    {
      prompt: "Marie Curie, (A) who she (B) won two Nobel Prizes, (C) was born (D) in Warsaw.",
      sub: "Which part is wrong?",
      answer: "who she",
      options: ["who she", "won", "was born"],
      why: "The relative pronoun 'who' already functions as the subject of the relative clause. Do not add another subject pronoun."
    },
    {
      prompt: "The temple (A) was (B) build (C) more than a thousand years (D) ago.",
      sub: "Which part is wrong?",
      answer: "build",
      options: ["was", "build", "more than"],
      why: "A passive construction requires the past participle. The correct form is 'was built'."
    },
    {
      prompt: "Scientists (A) have (B) discover (C) many species (D) in this forest.",
      sub: "Which part is wrong?",
      answer: "discover",
      options: ["have", "discover", "many"],
      why: "The present perfect uses 'have' or 'has' followed by a past participle: 'have discovered'."
    },
    {
      prompt: "(A) Only after the test (B) the students (C) realised (D) their mistake.",
      sub: "Which part is wrong?",
      answer: "the students",
      options: ["Only after", "the students", "realised"],
      why: "When 'only after' introduces the sentence, the main clause requires subject-auxiliary inversion: 'Only after the test did the students realise...'."
    },
    {
      prompt: "The museum has (A) a (B) collection of (C) pottery ancient (D) from China.",
      sub: "Which part is wrong?",
      answer: "pottery ancient",
      options: ["a", "collection", "pottery ancient"],
      why: "In this noun phrase, the adjective normally precedes the noun: 'ancient pottery'."
    }
  ].map(q => ({ ...q, level: "C1-C2" }));

  const sentenceRescue = [
    {
      prompt: "Main idea: Sleep supports memory.",
      sub: "Tap the sentence that does not develop the main idea.",
      answer: "Beds come in several sizes.",
      options: [
        "Beds come in several sizes.",
        "The brain sorts information at night.",
        "Tired students recall less."
      ],
      why: "The first sentence describes bed sizes. It does not explain how sleep affects memory."
    },
    {
      prompt: "Main idea: Vocabulary grows through reading.",
      sub: "Tap the sentence that does not develop the main idea.",
      answer: "Some books are printed in Italy.",
      options: [
        "Some books are printed in Italy.",
        "Readers meet words repeatedly.",
        "Context helps them guess meaning."
      ],
      why: "The country where a book is printed does not explain how reading helps vocabulary development."
    },
    {
      prompt: "Main idea: Cities should support cycling.",
      sub: "Tap the sentence that does not develop the main idea.",
      answer: "The bicycle shop closes at six.",
      options: [
        "The bicycle shop closes at six.",
        "Bikes reduce traffic jams.",
        "Riding keeps people fit."
      ],
      why: "The shop's closing time provides no reason for cities to support cycling. The other sentences give potential benefits."
    },
    {
      prompt: "Main idea: A gap year builds independence.",
      sub: "Tap the sentence that does not develop the main idea.",
      answer: "Some years have 366 days.",
      options: [
        "Some years have 366 days.",
        "Travellers manage their own money.",
        "They solve problems alone."
      ],
      why: "The number of days in a calendar year does not explain how a gap year develops independence."
    },
    {
      prompt: "1) For example, some students feel isolated. 2) However, there are drawbacks. 3) Online learning is flexible.",
      sub: "Choose the most logical order.",
      answer: "3, 2, 1",
      options: ["3, 2, 1", "2, 3, 1", "1, 3, 2"],
      why: "The sequence introduces a benefit, signals a contrast, and then gives an example of a drawback."
    },
    {
      prompt: "1) This causes glaciers to melt. 2) Global temperatures are rising. 3) As a result, sea levels increase.",
      sub: "Choose the most logical order.",
      answer: "2, 1, 3",
      options: ["2, 1, 3", "1, 2, 3", "3, 2, 1"],
      why: "The sequence presents a cause, its effect, and a further consequence."
    },
    {
      prompt: "1) Finally, they reported the results. 2) First, they asked a question. 3) Next, they collected data.",
      sub: "Choose the most logical order.",
      answer: "2, 3, 1",
      options: ["2, 3, 1", "3, 1, 2", "1, 3, 2"],
      why: "The sequence follows the chronological order signalled by 'First', 'Next', and 'Finally'."
    }
  ].map(q => ({ ...q, level: "C1-C2" }));

  const formLab = [
    {
      prompt: "This edition is ___ than the first print.",
      sub: "Choose the right form.",
      answer: "clearer",
      options: ["clearer", "clearest", "clearly"],
      why: "A comparative adjective is needed before 'than'."
    },
    {
      prompt: "That was the ___ answer in the set.",
      sub: "Choose the right form.",
      answer: "most concise",
      options: ["most concise", "more concise", "concisely"],
      why: "A superlative adjective is needed when comparing one answer with the whole set."
    },
    {
      prompt: "We have ___ time left before boarding.",
      sub: "Choose the right form.",
      answer: "little",
      options: ["little", "few", "fewer"],
      why: "'Time' is uncountable. 'Little' describes a small amount."
    },
    {
      prompt: "___ applicants met the language cutoff.",
      sub: "Choose the right form.",
      answer: "Fewer",
      options: ["Fewer", "Less", "Little"],
      why: "'Applicants' is a countable plural noun, so 'fewer' is appropriate."
    },
    {
      prompt: "Each ___ received a printed handout.",
      sub: "Choose the right form.",
      answer: "attendee",
      options: ["attendee", "attendees", "attending"],
      why: "'Each' is followed by a singular countable noun."
    },
    {
      prompt: "Neither ___ was available for the call.",
      sub: "Choose the right form.",
      answer: "option",
      options: ["option", "options", "opting"],
      why: "'Neither' is followed by a singular noun in this construction."
    },
    {
      prompt: "___ of the two candidates was suitable.",
      sub: "Choose the right form.",
      answer: "Neither",
      options: ["Neither", "Both", "All"],
      why: "'Neither' means not one and not the other of two people or things."
    },
    {
      prompt: "___ employee must sign the form.",
      sub: "Choose the right form.",
      answer: "Every",
      options: ["Every", "All", "Each of"],
      why: "'Every' is followed directly by a singular countable noun."
    },
    {
      prompt: "The ___ of the new system will take a month.",
      sub: "Choose the right form.",
      answer: "installation",
      options: ["installation", "install", "installed"],
      why: "A noun is needed as the head of the subject phrase."
    },
    {
      prompt: "Her ___ of the data was thorough.",
      sub: "Choose the right form.",
      answer: "analysis",
      options: ["analysis", "analyse", "analytical"],
      why: "A noun is needed after the possessive determiner 'her'."
    },
    {
      prompt: "The ___ between the two offers is small.",
      sub: "Choose the right form.",
      answer: "difference",
      options: ["difference", "differ", "different"],
      why: "A noun is needed after 'the' and before the prepositional phrase."
    },
    {
      prompt: "We need a clear ___ of the risks.",
      sub: "Choose the right form.",
      answer: "assessment",
      options: ["assessment", "assess", "assessed"],
      why: "The article and adjective are followed by a noun."
    },
    {
      prompt: "The ___ of the building was completed in May.",
      sub: "Choose the right form.",
      answer: "construction",
      options: ["construction", "construct", "constructive"],
      why: "A noun is needed as the subject of 'was completed'."
    },
    {
      prompt: "His ___ to the team was obvious.",
      sub: "Choose the right form.",
      answer: "contribution",
      options: ["contribution", "contribute", "contributory"],
      why: "A noun is needed after the possessive determiner 'his'."
    },
    {
      prompt: "She might ___ the meeting if she finishes early.",
      sub: "Choose the right form.",
      answer: "attend",
      options: ["attend", "attendance", "attended"],
      why: "A modal verb such as 'might' is followed by the base form of the verb."
    },
    {
      prompt: "We must ___ the deadline seriously.",
      sub: "Choose the right form.",
      answer: "take",
      options: ["take", "taking", "taken"],
      why: "A modal verb such as 'must' is followed by the base form of the verb."
    },
    {
      prompt: "They plan to ___ the office next year.",
      sub: "Choose the right form.",
      answer: "expand",
      options: ["expand", "expansion", "expansive"],
      why: "The infinitive marker 'to' is followed by the base form of the verb."
    },
    {
      prompt: "Could you ___ the report by Friday?",
      sub: "Choose the right form.",
      answer: "finalise",
      options: ["finalise", "final", "finally"],
      why: "The modal verb 'could' is followed by the base form of the verb."
    },
    {
      prompt: "He refused to ___ the offer.",
      sub: "Choose the right form.",
      answer: "accept",
      options: ["accept", "acceptance", "acceptable"],
      why: "The infinitive marker 'to' is followed by the base form of the verb."
    },
    {
      prompt: "The team will ___ the results next week.",
      sub: "Choose the right form.",
      answer: "publish",
      options: ["publish", "publication", "public"],
      why: "The modal verb 'will' is followed by the base form of the verb."
    }
  ].map(q => ({ ...q, level: "C1-C2" }));

  const survivalTrip = [
    {
      prompt: "A client is being unusually demanding on a call. You need to push back politely.",
      answer: "I want to make sure we get this right, so may I suggest a short pause to check the numbers first?",
      options: [
        "I want to make sure we get this right, so may I suggest a short pause to check the numbers first?",
        "No, that's impossible.",
        "You are wrong about that."
      ],
      why: "The response softens disagreement and proposes a practical next step."
    },
    {
      prompt: "You must deliver bad news about a delayed project to a stakeholder.",
      answer: "Unfortunately, the timeline has slipped by a week; here is what we're doing to recover it.",
      options: [
        "Unfortunately, the timeline has slipped by a week; here is what we're doing to recover it.",
        "The project is late, that's life.",
        "We have a problem, not my fault."
      ],
      why: "The response communicates the problem clearly and follows it with a recovery plan."
    },
    {
      prompt: "You disagree with a senior colleague's proposal in a meeting.",
      answer: "I see the case for that approach, though I wonder whether the cost estimate is optimistic.",
      options: [
        "I see the case for that approach, though I wonder whether the cost estimate is optimistic.",
        "That idea is wrong.",
        "No one would agree with you."
      ],
      why: "The response acknowledges the other person's position before introducing a specific concern."
    },
    {
      prompt: "A customer is angry about a fee. You want to de-escalate.",
      answer: "I understand why this is frustrating. Let me look into the charge and see what we can waive.",
      options: [
        "I understand why this is frustrating. Let me look into the charge and see what we can waive.",
        "That's the policy. Nothing I can do.",
        "Calm down."
      ],
      why: "The response acknowledges the customer's frustration and offers a concrete action."
    }
  ].map(q => ({ ...q, level: "C1-C2" }));

  D.grammarDrill = (D.grammarDrill || []).concat(grammarDrill);
  D.sentenceRescue = (D.sentenceRescue || []).concat(sentenceRescue);
  D.formLab = (D.formLab || []).concat(formLab);
  D.survivalTrip = (D.survivalTrip || []).concat(survivalTrip);
})();