/* =====================================================================
   Riefcourse Proficiency Corner — Post-Mistake Lesson Bank (lessons.js)
   Drop-in micro-lessons keyed by grammarRecord / lesson code.
   ===================================================================== */

window.LESSON_BANK = {
  "T-01": {
    code: "T-01",
    area: "Tenses",
    title: "Past Perfect vs. Simple Past",
    rule: "Use Past Perfect (had + V3) for the earlier finished action; use Simple Past for the later one.",
    mistakeCue: "You put 'had + V3' on the second event or used two Simple Past verbs when order matters.",
    payAttentionTo: [
      "Time markers like 'by the time', 'before', and 'after'.",
      "Ask: Which event finished first on a timeline?"
    ],
    example: {
      trap: "✗ After she finished the test, she had gone home.",
      fix: "✓ By the time she arrived, the train had left."
    }
  },
  "T-02": {
    code: "T-02",
    area: "Tenses",
    title: "Future Perfect for Deadlines",
    rule: "Use Future Perfect (will have + V3) for an action completed before a stated future time.",
    mistakeCue: "You used Simple Present or Simple Future after 'by' or 'by next June'.",
    payAttentionTo: [
      "Look for 'by + deadline' or 'by the time + present clause'.",
      "Check whether the focus is completion before that cutoff."
    ],
    example: {
      trap: "✗ By Friday, I finish the draft.",
      fix: "✓ By December, she will have finished all twelve tense modules."
    }
  },
  "T-03": {
    code: "T-03",
    area: "Tenses",
    title: "Present Perfect vs. Simple Past",
    rule: "Use Present Perfect for experience or unfinished periods up to now; use Simple Past for finished timestamps.",
    mistakeCue: "You paired 'have/has + V3' with a finished time like 'yesterday' or 'last night'.",
    payAttentionTo: [
      "Finished past markers (yesterday, in 2022, two days ago) lock in Simple Past.",
      "Open markers (so far, since April, ever) favor Present Perfect."
    ],
    example: {
      trap: "✗ I have seen that film last night.",
      fix: "✓ We published the rubric two days before the exam."
    }
  },
  "T-04": {
    code: "T-04",
    area: "Tenses",
    title: "Past Perfect Progressive",
    rule: "Use 'had been + -ing' to emphasise ongoing duration leading up to a past event or result.",
    mistakeCue: "You used Simple Past when the sentence highlights how long an effort continued before another past moment.",
    payAttentionTo: [
      "Look for 'for + duration' or 'all morning' tied to a past checkpoint.",
      "Contrast with Past Perfect when completion matters more than duration."
    ],
    example: {
      trap: "✗ She was tired because she studied all night.",
      fix: "✓ She had been revising for two hours before she took a break."
    }
  },
  "T-05": {
    code: "T-05",
    area: "Tenses",
    title: "Progressive vs. Stative Verbs",
    rule: "Avoid progressive forms with core stative verbs (know, belong, need, seem) in their state meanings.",
    mistakeCue: "You treated a mental state or possession as an active action in progress.",
    payAttentionTo: [
      "Check whether the verb describes a state or a shift in meaning.",
      "Remember 'think' is stative for opinions, active for deliberating."
    ],
    example: {
      trap: "✗ I am knowing the answer now.",
      fix: "✓ I know the answer now."
    }
  },
  "T-06": {
    code: "T-06",
    area: "Tenses",
    title: "Future Time Clauses",
    rule: "Use Simple Present (not 'will') inside time clauses starting with when, before, after, or as soon as.",
    mistakeCue: "You repeated 'will' inside the subordinate time clause.",
    payAttentionTo: [
      "Put 'will' in the main clause, not after 'by the time' or 'when'.",
      "Check whether the clause sets the boundary rather than the prediction."
    ],
    example: {
      trap: "✗ By the time the seminar will begin, we will be ready.",
      fix: "✓ By the time the seminar begins, the speakers will have finalised their slides."
    }
  },
  "A-01": {
    code: "A-01",
    area: "Agreement",
    title: "Intervention Phrases",
    rule: "Make the verb agree with the grammatical head noun, not a noun inside a prepositional phrase.",
    mistakeCue: "You matched the verb to the nearest plural noun after 'of', 'with', or 'along with'.",
    payAttentionTo: [
      "Mentally cross out phrases like 'of flashcards' or 'along with the charts'.",
      "Verify singular vs. plural on the true subject."
    ],
    example: {
      trap: "✗ The box of flashcards are missing.",
      fix: "✓ The dataset, along with the appendix charts, was verified twice."
    }
  },
  "A-02": {
    code: "A-02",
    area: "Agreement",
    title: "A Number vs. The Number",
    rule: "'A number of + plural noun' takes a plural verb; 'the number of + plural noun' takes a singular verb.",
    mistakeCue: "You swapped the two idioms because both contain a plural noun.",
    payAttentionTo: [
      "'A number of' means 'several' -> plural verb.",
      "'The number of' means 'the count/rate' -> singular verb."
    ],
    example: {
      trap: "✗ The number of applicants are rising.",
      fix: "✓ The number of retakes has declined steadily over the term."
    }
  },
  "A-03": {
    code: "A-03",
    area: "Agreement & Determiners",
    title: "Uncountables, 'Each', & Connectors",
    rule: "Treat uncountable nouns ('news', 'information', 'advice') and 'each/every' distributive subjects as singular; never pair 'although' with 'but'.",
    mistakeCue: "You matched the verb to a plural-looking noun ('news') or doubled up contrast markers.",
    payAttentionTo: [
      "Swap 'although' + 'but' into one contrast device.",
      "Use 'much/little' for mass nouns; 'many/few' for countables."
    ],
    example: {
      trap: "✗ Although he was tired, but he finished. / The news are surprising.",
      fix: "✓ Although he was tired, he finished. / The news is surprising."
    }
  },
  "F-01": {
    code: "F-01",
    area: "Word Forms",
    title: "Linking Verbs + Adjectives",
    rule: "Use an adjective—not an adverb—after linking verbs like sound, feel, smell, taste, and seem.",
    mistakeCue: "You added '-ly' because the verb looked like an action.",
    payAttentionTo: [
      "Test if you can substitute 'is/are' without losing the core meaning.",
      "Keep adverbs for how an action is performed (e.g., 'speak clearly')."
    ],
    example: {
      trap: "✗ The plan sounds differently now.",
      fix: "✓ The new policy sounds fair."
    }
  },
  "F-02": {
    code: "F-02",
    area: "Word Forms",
    title: "Word-Family Slot Clues",
    rule: "Match the suffix (-tion, -ity, -ise/-ize, -ive, -ly) to the grammatical slot around the blank.",
    mistakeCue: "You picked a familiar root word without checking articles, prepositions, or modals.",
    payAttentionTo: [
      "Articles (a, the) and prepositions (of) usually point to a noun.",
      "'To' or modals (will, must) usually point to a base verb."
    ],
    example: {
      trap: "✗ Lack of consistent slows down revision.",
      fix: "✓ Lack of consistency slows down revision."
    }
  },
  "M-01": {
    code: "M-01",
    area: "Modals & Mood",
    title: "Mandative Subjunctive",
    rule: "Use the base verb (or 'be + V3') after formal demand/recommendation clauses like 'essential that'.",
    mistakeCue: "You added '-s' in third-person singular or used 'was/is' in a passive recommendation.",
    payAttentionTo: [
      "Spot trigger verbs/adjectives: insist, demand, recommend, essential, vital.",
      "Keep the verb uninflected regardless of subject number."
    ],
    example: {
      trap: "✗ The tutor insists he arrives early.",
      fix: "✓ It is essential that every candidate arrive on time."
    }
  },
  "I-01": {
    code: "I-01",
    area: "Inversion",
    title: "Negative Fronting & Inversion",
    rule: "Invert auxiliary and subject when negative or restrictive adverbs open the sentence.",
    mistakeCue: "You kept normal statement order ('subject + verb') after fronting a negative opener.",
    payAttentionTo: [
      "Watch openers: rarely, never, hardly, scarcely, no sooner, not only, little.",
      "Use do-support (did/does) when there is no existing auxiliary."
    ],
    example: {
      trap: "✗ Never I have seen such a trick.",
      fix: "✓ Not only did she draft the essay, she also edited it twice."
    }
  },
  "C-01": {
    code: "C-01",
    area: "Conditionals",
    title: "Mixed Conditionals",
    rule: "Align unreal condition and result tenses across past and present timelines deliberately.",
    mistakeCue: "You mismatched the time reference between the 'if' clause and the result clause.",
    payAttentionTo: [
      "Check whether the condition is a past fact ('had + V3') or a present state ('were/had').",
      "Check whether the consequence is now ('would + V1') or earlier ('would have + V3')."
    ],
    example: {
      trap: "✗ If I studied harder, I would have passed.",
      fix: "✓ Had I seen the warning, I would have stayed home."
    }
  },
  "P-01": {
    code: "P-01",
    area: "Sentence Structure",
    title: "Parallelism in Lists & Pairs",
    rule: "Match grammatical forms across items joined by 'and', 'or', 'but', or correlative pairs ('not only... but also', 'both... and').",
    mistakeCue: "You mixed a noun, a gerund (-ing), or an infinitive (to + verb) in the same list.",
    payAttentionTo: [
      "Check the word right after each connector.",
      "Balance both sides of 'not only X, but also Y'."
    ],
    example: {
      trap: "✗ He enjoys reading, writing, and to paint landscapes.",
      fix: "✓ He enjoys reading, writing, and painting landscapes."
    }
  },
  "V-01": {
    code: "V-01",
    area: "Voice & Participles",
    title: "Active vs. Passive Participles",
    rule: "Use '-ing' for what causes a feeling/action; use '-ed' / V3 for what receives it or in passive clauses.",
    mistakeCue: "You wrote a base verb ('build', 'write') after 'was/were', or swapped '-ing' and '-ed' adjectives.",
    payAttentionTo: [
      "Ask: Does the subject do the action or receive it?",
      "After modals ('must', 'should'), passive takes 'be + V3'."
    ],
    example: {
      trap: "✗ The temple was build centuries ago. / The report was bored.",
      fix: "✓ The temple was built centuries ago. / The report was boring."
    }
  },
  "R-01": {
    code: "R-01",
    area: "Clauses",
    title: "Relative Pronouns & Double Subjects",
    rule: "Use 'whose' for possession, 'where' (or 'in which') for places, and never repeat the subject pronoun after 'who/which'.",
    mistakeCue: "You added 'she/he/it' right after a relative pronoun, or used 'which' for a location.",
    payAttentionTo: [
      "Delete any extra pronoun before the main verb.",
      "Use commas with non-defining clauses ('which', not 'that')."
    ],
    example: {
      trap: "✗ Marie Curie, who she won two prizes, ... / The city which I was born...",
      fix: "✓ Marie Curie, who won two prizes, ... / The city where I was born..."
    }
  },
  "Q-01": {
    code: "Q-01",
    area: "Word Order",
    title: "Embedded & Reported Questions",
    rule: "Keep normal statement order (subject + verb) inside indirect questions; do not invert to 'do/did/was + subject'.",
    mistakeCue: "You kept direct-question inversion after 'knows where', 'asked what', or 'can tell me'.",
    payAttentionTo: [
      "Spot lead-ins: 'No one knows...', 'She asked me...', 'Tell me...'.",
      "Drop auxiliary 'do/does/did' unless emphatic."
    ],
    example: {
      trap: "✗ She asked me what was I doing.",
      fix: "✓ She asked me what I was doing."
    }
  },
  "PRAG-01": {
    code: "PRAG-01",
    area: "Functional Grammar",
    title: "Softening Refusals & Delays",
    rule: "Pair brief acknowledgment with a concrete constraint and a low-friction next step.",
    mistakeCue: "You gave a blunt 'no' or an evasive brush-off without managing expectations.",
    payAttentionTo: [
      "Name the clash or limit plainly.",
      "Offer an alternative (async notes, another slot, or partial help)."
    ],
    example: {
      trap: "✗ Can't make it. Figure it out.",
      fix: "✓ I have a clash with client testing, so I cannot join live; I will leave notes in the doc."
    }
  },
  "PRAG-02": {
    code: "PRAG-02",
    area: "Functional Grammar",
    title: "Register Calibration",
    rule: "Match directness, hedging, and politeness markers to the stakes and relationship.",
    mistakeCue: "You picked a line that was grammatically valid but sounded demanding, robotic, or off-topic.",
    payAttentionTo: [
      "Use 'Not at all' to accept 'Would you mind...?'.",
      "State the exact issue and preferred fix in service or travel turns."
    ],
    example: {
      trap: "✗ Fix door. I am locked.",
      fix: "✓ Could you reactivate my room key for me, please?"
    }
  },
  "PRAG-03": {
    code: "PRAG-03",
    area: "Functional Grammar",
    title: "Clear, Polite Requests & Clarifications",
    rule: "Use 'Could you + base verb' or 'Would you mind + -ing' for requests, and state the concrete fix rather than a fragment.",
    mistakeCue: "You stacked two prepositions ('with by'), used '-ing' after 'could you', or gave an abrupt command.",
    payAttentionTo: [
      "'Would you mind opening...?' -> 'Not at all' means yes, I will.",
      "Pair a brief apology with one clear next step."
    ],
    example: {
      trap: "✗ Can I pay with by card? / Could you calling a doctor?",
      fix: "✓ Can I pay by card, please? / Could you call a doctor, please?"
    }
  },
  "SFL-ID-01": {
    code: "SFL-ID-01",
    area: "SFL · Ideational",
    title: "Transitivity: Processes, Participants & Circumstances",
    rule: "Analyze clauses by experiential role: Participants (actors/carriers), Process types (material, mental, relational, verbal, behavioural, existential), and Circumstances (time, place, manner).",
    mistakeCue: "You labeled a clause by traditional tense alone without identifying what kind of experience it construes.",
    payAttentionTo: [
      "Relational clauses link identity/attributes (be, become, seem); material clauses construe physical action/change.",
      "Mental clauses involve sensing/cognition (know, prefer, notice); verbal clauses project speech."
    ],
    example: {
      trap: "✗ Treating 'The results seem clear' as a material action.",
      fix: "✓ Relational attributive: Carrier ('The results') + Process ('seem') + Attribute ('clear')."
    }
  },
  "SFL-IP-01": {
    code: "SFL-IP-01",
    area: "SFL · Interpersonal",
    title: "Mood, Speech Roles & Modality",
    rule: "Calibrate interpersonal stance through Mood choices (declarative, interrogative, imperative) and modality (probability/usuality modalization; obligation/inclination modulation).",
    mistakeCue: "You picked a literal form that clashes with speaker/listener status or creates unnecessary friction.",
    payAttentionTo: [
      "Check whether the exchange is goods-and-services (offer/command) or information (statement/question).",
      "Soften directives with modalization/hedging when power distance is high."
    ],
    example: {
      trap: "✗ Send the revised deck now.",
      fix: "✓ Could you share the revised deck by noon if that works?"
    }
  },
  "SFL-TX-01": {
    code: "SFL-TX-01",
    area: "SFL · Textual",
    title: "Theme, Rheme & Method of Development",
    rule: "Track the departure point of each clause (Theme) and how it is developed (Rheme) so clauses stay cohesive across a paragraph.",
    mistakeCue: "You fronted an unrelated detail or broke topic continuity without a textual signpost.",
    payAttentionTo: [
      "Unmarked Theme matches default mood (subject in declaratives); marked Theme fronts adjuncts/complements for focus.",
      "Textual Themes (however, moreover, by contrast) signal logical transitions."
    ],
    example: {
      trap: "✗ Drifting from transit emissions into a clock's accuracy mid-paragraph.",
      fix: "✓ Keep topical Themes anchored to the thesis or explicitly mark contrast/shift."
    }
  }
};
/* =====================================================================
   Batch 2 SFL & Grammar Micro-Lessons (append to lessons.js)
   ===================================================================== */
Object.assign(window.LESSON_BANK, {
  "SFL-ID-04": {
    code: "SFL-ID-04",
    area: "SFL · Ideational (Grammatical Metaphor)",
    title: "Ideational Grammatical Metaphor & Nominalization",
    rule: "Unpack dense noun phrases into congruent clause roles (Actor + Process) when checking logic, and re-pack them deliberately for academic conciseness.",
    mistakeCue: "You kept a nominalized headline ('budget reduction') as a vague noun instead of verifying who cut what or whether the verb still agrees.",
    payAttentionTo: [
      "Check whether nominalization hides causality ('the implementation of X' omits who implemented X).",
      "Watch verb agreement when a gerund or deverbal noun heads the clause."
    ],
    example: {
      trap: "✗ The rapid expansion of urban campuses have caused parking shortages.",
      fix: "✓ The rapid expansion of urban campuses has caused parking shortages. (Or: Expanding urban campuses strained parking.)"
    }
  },
  "SFL-ID-05": {
    code: "SFL-ID-05",
    area: "SFL · Ideational (Agency & Voice)",
    title: "Agentless Passives & Rhetorical Responsibility",
    rule: "Distinguish foregrounded Medium/Goal clauses (passive without 'by') from explicit Agentive clauses when evaluating scientific or policy claims.",
    mistakeCue: "You treated an agentless passive ('errors were observed') as proof of a neutral, faultless process when responsibility was actually omitted.",
    payAttentionTo: [
      "Use agentless passive when the process or result is New information.",
      "Restore the Agent ('by + NP') when accountability or method contrast matters."
    ],
    example: {
      trap: "✗ Mistakes were made in the dataset. (Leaves methodology unexamined.)",
      fix: "✓ Two annotators misclassified edge cases under the unrevised rubric."
    }
  },
  "SFL-IP-03": {
    code: "SFL-IP-03",
    area: "SFL · Interpersonal (Speech Functions)",
    title: "Offers, Commands, Statements & Questions",
    rule: "Match grammatical Mood to the speech function—and use polite congruence shifts (interrogative/modalized declaratives) rather than bare imperatives in high-stakes turns.",
    mistakeCue: "You gave a blunt imperative to a supervisor or client, or answered a confirmation check with a mismatching auxiliary.",
    payAttentionTo: [
      "Goods-and-services (offer/command) often shifts to 'Could you...' or 'Would you mind...'.",
      "Information exchanges (statement/question) match polarity tags and auxiliaries ('Did you...?' → 'Yes, I did.')."
    ],
    example: {
      trap: "✗ Send me the revised invoice before noon.",
      fix: "✓ Could you send over the revised invoice before noon if that's feasible?"
    }
  },
  "SFL-IP-04": {
    code: "SFL-IP-04",
    area: "SFL · Interpersonal (Polarity & Tags)",
    title: "Modal Polarity, Negation Scope & Tag Questions",
    rule: "Place negation on the clause/modal that carries the scope—and invert polarity cleanly in tag questions and negative replies.",
    mistakeCue: "You stacked double negatives or misread 'Do you mind...?' / 'Isn't it...?' in short answers.",
    payAttentionTo: [
      "With 'think/believe/expect', English normally negates the matrix verb ('I don't think it will rain').",
      "Negative/restrictive openers ('hardly', 'rarely') take positive tags."
    ],
    example: {
      trap: "✗ I think it won't not work.",
      fix: "✓ I don't think the patch will hold under peak load."
    }
  },
  "SFL-TX-03": {
    code: "SFL-TX-03",
    area: "SFL · Textual (Cohesion)",
    title: "Substitution, Ellipsis & Lexical Chains",
    rule: "Use 'one/ones', 'do so', or clean ellipsis to avoid repetition—only when the omitted element is unambiguously recoverable from the prior clause.",
    mistakeCue: "You dropped the head noun or verb auxiliary when two different antecedents were active.",
    payAttentionTo: [
      "Use 'so/not' after 'hope/suppose/think' for clausal substitution.",
      "Keep lexical chains consistent (synonyms, meronyms, superordinates) across sentences."
    ],
    example: {
      trap: "✗ I ordered the blue mug and the green, and they said no.",
      fix: "✓ I ordered the blue mug and the green one, and the shop was out of both."
    }
  },
  "SFL-TX-04": {
    code: "SFL-TX-04",
    area: "SFL · Textual (Thematic Progression)",
    title: "Zig-Zag, Constant & Split Theme Patterns",
    rule: "Build paragraph flow by chaining Rheme → Theme (zig-zag), repeating a stable Theme (constant), or unpacking a plural Rheme into separate Themes (split).",
    mistakeCue: "Every sentence started with a brand-new, unanchored noun phrase, forcing the reader to rebuild the link.",
    payAttentionTo: [
      "Zig-zag works best for cause-and-effect explanations.",
      "Constant Theme works well for profiles, specs, or side-by-side comparisons."
    ],
    example: {
      trap: "✗ Spaced reviews aid recall. Cafés sell espresso. Flashcards have backs.",
      fix: "✓ Spaced reviews aid recall. Such intervals catch forgetting right before the curve flattens."
    }
  },
  "G-01": {
    code: "G-01",
    area: "Sentence Boundaries",
    title: "Comma Splices & Run-On Clauses",
    rule: "Join two independent clauses with a semicolon, a period, or a coordinating conjunction + comma—never a comma alone.",
    mistakeCue: "You stitched two full sentences together with only a comma or 'however' between commas.",
    payAttentionTo: [
      "Conjunctive adverbs ('however', 'therefore') need a semicolon/period before them or a new sentence.",
      "Subordinators ('although', 'because') turn one clause into a dependent opener."
    ],
    example: {
      trap: "✗ The server timed out, we retried the upload.",
      fix: "✓ The server timed out; therefore, we retried the upload."
    }
  },
  "T-07": {
    code: "T-07",
    area: "Tenses & Reported Speech",
    title: "Backshift & Still-True Exceptions",
    rule: "Backshift tenses after a past reporting verb ('said', 'asked') in indirect speech—unless reporting a general truth or an unchanged current fact.",
    mistakeCue: "You kept direct-speech 'will/can/have' after a past reporting verb without a valid 'still-true' reason.",
    payAttentionTo: [
      "Direct 'will' → 'would'; 'can' → 'could'; 'Present Perfect' → 'Past Perfect'.",
      "Keep embedded word order (subject before verb) after backshifting."
    ],
    example: {
      trap: "✗ He told me he has finished the draft yesterday.",
      fix: "✓ He told me he had finished the draft the previous afternoon."
    }
  }
});
