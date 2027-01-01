/* Formula lessons. {p:} participant, {v:} process, {c:} circumstance. */
window.LESSON_BANK = { ...(window.LESSON_BANK || {}), ...{
  "GF-01": {
    "code": "GF-01",
    "area": "Formulas",
    "title": "Passive Voice",
    "rule": "Use it when the action or receiver matters more than the doer.",
    "form": [
      "Subject + be (in the required tense) + V3",
      "Subject + be (in the required tense) + not + V3",
      "Be (in the required tense) + subject + V3?"
    ],
    "uses": [
      ["Process", "{p:Rice} {v:is grown} {c:in many villages}."],
      ["Past event", "{p:The bridge} {v:was built} {c:in 1920}."],
      ["With a doer", "{p:The song} {v:was written} by {p:a student}."]
    ],
    "compare": "Active names the doer first: A student wrote the song.",
    "payAttentionTo": ["The form of be changes with the tense: is made, was made, will be made."],
    "example": {
      "trap": "The bridge built in 1920.",
      "fix": "The bridge was built in 1920.",
      "why": "The passive needs be before the past participle."
    }
  },
  "GF-02": {
    "code": "GF-02",
    "area": "Formulas",
    "title": "First Conditional",
    "rule": "Use it for a possible future condition and its result.",
    "form": [
      "If + subject + Present Simple, subject + will + V1",
      "If + subject + do/does not + V1, subject + will + V1",
      "Will + subject + V1 if + subject + Present Simple?"
    ],
    "uses": [
      ["Plan", "If {p:it} {v:rains}, {p:we} {v:will stay} {c:inside}."],
      ["Warning", "If {p:you} {v:run}, {p:you} {v:will fall}."]
    ],
    "compare": "Zero conditional states general facts: If you heat ice, it melts.",
    "payAttentionTo": ["In the usual future possibility pattern, use Present Simple rather than will in the if-clause."],
    "example": {
      "trap": "If it will rain, we will stay.",
      "fix": "If it rains, we will stay.",
      "why": "Use Present Simple in the if-clause for this common future pattern."
    }
  },
  "GF-03": {
    "code": "GF-03",
    "area": "Formulas",
    "title": "Second Conditional",
    "rule": "Use it for imagined or unlikely situations now or in the future.",
    "form": [
      "If + subject + V2, subject + would + V1",
      "If + subject + did not + V1, subject + would + V1",
      "Would + subject + V1 if + subject + V2?"
    ],
    "uses": [
      ["Dream", "If {p:I} {v:had} {p:a boat}, {p:I} {v:would sail} {c:to Lombok}."],
      ["Advice", "If {p:I} {v:were} {p:you}, {p:I} {v:would rest}."]
    ],
    "compare": "First conditional is used for a possible future situation; second conditional presents it as imagined or unlikely.",
    "payAttentionTo": ["Were is commonly used instead of was in formal or careful second conditional sentences: If I were you..."],
    "example": {
      "trap": "If I would have time, I would read.",
      "fix": "If I had time, I would read.",
      "why": "The if-clause takes a past form, while would + V1 appears in the result clause."
    }
  },
  "GF-04": {
    "code": "GF-04",
    "area": "Formulas",
    "title": "Third Conditional",
    "rule": "Use it for an unreal past condition and its imagined result.",
    "form": [
      "If + subject + had + V3, subject + would have + V3",
      "If + subject + had not + V3, subject + would have + V3",
      "Would + subject + have + V3 if + subject + had + V3?"
    ],
    "uses": [
      ["Regret", "If {p:I} {v:had studied}, {p:I} {v:would have passed}."],
      ["Avoided problem", "If {p:we} {v:had not left} {c:early}, {p:we} {v:would have missed} {p:the train}."]
    ],
    "compare": "Second conditional is about an imagined present or future; third conditional is about an unreal past.",
    "payAttentionTo": ["The condition uses had + V3. The imagined result uses would have + V3."],
    "example": {
      "trap": "If I would have known, I would have come.",
      "fix": "If I had known, I would have come.",
      "why": "Use had + V3 after if in the standard third conditional pattern."
    }
  },
  "GF-05": {
    "code": "GF-05",
    "area": "Formulas",
    "title": "Modal Verbs",
    "rule": "Modals show ability, permission, advice, necessity or possibility.",
    "form": [
      "Subject + modal + V1",
      "Subject + modal + not + V1",
      "Modal + subject + V1?"
    ],
    "uses": [
      ["Ability", "{p:She} {v:can speak} {p:three languages}."],
      ["Advice", "{p:You} {v:should drink} {p:more water}."],
      ["Possibility", "{p:He} {v:might be} {c:at home}."],
      ["Permission", "{p:May} {p:I} {v:come in}?"]
    ],
    "compare": "Must expresses obligation; don't have to means something is not necessary.",
    "payAttentionTo": ["A modal is followed by the base form of the verb. Do not add -s or to after it."],
    "example": {
      "trap": "He can to swim.",
      "fix": "He can swim.",
      "why": "A modal takes V1 without to."
    }
  },
  "GF-06": {
    "code": "GF-06",
    "area": "Formulas",
    "title": "Comparatives",
    "rule": "Use comparatives to describe differences between two people or things.",
    "form": [
      "A + be + adjective-er / more + adjective + than + B",
      "A + be + not as + adjective + as + B",
      "Be + A + comparative adjective + than + B?"
    ],
    "uses": [
      ["Short adjective", "{p:Bogor} {v:is} {p:cooler than Jakarta}."],
      ["Long adjective", "{p:This task} {v:is} {p:more difficult than the last one}."],
      ["Equal", "{p:Rina} {v:is} {p:as tall as her mother}."]
    ],
    "compare": "Superlatives compare one person or thing with a whole group: the tallest, the most difficult.",
    "payAttentionTo": ["Some adjectives are irregular: good → better, bad → worse, far → farther/further."],
    "example": {
      "trap": "She is more taller than me.",
      "fix": "She is taller than me.",
      "why": "Do not use more with an adjective that already has the -er ending."
    }
  },
  "GF-07": {
    "code": "GF-07",
    "area": "Formulas",
    "title": "Reported Questions",
    "rule": "Report a question using statement word order.",
    "form": [
      "Subject + asked + if / whether + subject + verb",
      "Subject + asked + if / whether + subject + auxiliary + not + verb",
      "Subject + asked + wh-word + subject + verb"
    ],
    "uses": [
      ["Yes or no", "{p:He} {v:asked} if {p:I} {v:was} {p:ready}."],
      ["Wh-question", "{p:She} {v:asked} where {p:I} {v:lived}."]
    ],
    "compare": "Direct: Where do you live? Reported: She asked where I lived.",
    "payAttentionTo": ["Do not use do, does or did to form a question inside a reported question. Keep statement word order."],
    "example": {
      "trap": "He asked where did I live.",
      "fix": "He asked where I lived.",
      "why": "The reported question uses statement word order: subject before verb."
    }
  },
  "GF-08": {
    "code": "GF-08",
    "area": "Formulas",
    "title": "Relative Clauses",
    "rule": "Add information about a noun by connecting it to another clause.",
    "form": [
      "Noun + who / that + clause (people)",
      "Noun + which / that + clause (things)",
      "Noun + where + clause (places)"
    ],
    "uses": [
      ["Person", "{p:The man who called} {v:is} {p:my uncle}."],
      ["Thing", "{p:The book which I borrowed} {v:was} {p:long}."],
      ["Place", "{p:This} {v:is} {p:the town where I grew up}."]
    ],
    "compare": "Commas mark extra information; no commas identify which person or thing you mean.",
    "payAttentionTo": ["Who and that can refer to people in defining clauses. Which and that can refer to things. In some defining clauses, an object relative pronoun can be left out."],
    "example": {
      "trap": "The girl which sings is my sister.",
      "fix": "The girl who sings is my sister.",
      "why": "Use who for people in this sentence. That is also possible in a defining relative clause."
    }
  },
  "GF-09": {
    "code": "GF-09",
    "area": "Formulas",
    "title": "Gerund or Infinitive",
    "rule": "Some verbs take V-ing and others take to + V1. Some verbs can take both, sometimes with a change in meaning.",
    "form": [
      "enjoy / avoid / finish + V-ing · want / decide / hope + to + V1",
      "do/does not + want + to + V1",
      "Do/Does + subject + enjoy + V-ing?"
    ],
    "uses": [
      ["Gerund", "{p:I} {v:enjoy reading} {c:at night}."],
      ["Infinitive", "{p:She} {v:decided to move} {c:last year}."]
    ],
    "compare": "Stop smoking means quit smoking. Stop to smoke means pause another activity in order to smoke.",
    "payAttentionTo": ["Learn which form follows each verb. The meaning can change: remember doing something and remember to do something are different."],
    "example": {
      "trap": "I enjoy to cook.",
      "fix": "I enjoy cooking.",
      "why": "Enjoy is followed by a gerund (V-ing), not an infinitive."
    }
  },
  "GF-10": {
    "code": "GF-10",
    "area": "Formulas",
    "title": "Causative",
    "rule": "Use it when someone arranges for another person to do a job or service.",
    "form": [
      "Subject + have / get + object + V3",
      "Subject + did not + have + object + V3",
      "Did + subject + have + object + V3?"
    ],
    "uses": [
      ["Service", "{p:I} {v:had} {p:my phone} {v:repaired} {c:yesterday}."],
      ["Informal", "{p:She} {v:got} {p:her hair} {v:cut}."]
    ],
    "compare": "I repaired it means I did the work myself. I had it repaired means someone else did it for me.",
    "payAttentionTo": ["The object comes between have/get and the past participle: have + object + V3."],
    "example": {
      "trap": "I had my phone repair at the shop.",
      "fix": "I had my phone repaired at the shop.",
      "why": "The causative pattern uses have + object + past participle (V3)."
    }
  }
} };

window.LESSON_PRACTICE = { ...(window.LESSON_PRACTICE || {}), ...{
  "GF-01": [
    ["The room ___ every day.", "is cleaned", "cleans", "is clean"],
    ["The letters ___ yesterday.", "were sent", "sent", "are send"]
  ],
  "GF-02": [
    ["If she ___, call me.", "arrives", "will arrive", "arrived"],
    ["I ___ you if I have time.", "will help", "help", "helped"]
  ],
  "GF-03": [
    ["If he ___ rich, he would travel.", "were", "is", "will be"],
    ["I would call if I ___ her number.", "knew", "know", "will know"]
  ],
  "GF-04": [
    ["If they had asked, I ___.", "would have helped", "would help", "helped"],
    ["If she ___ earlier, she would have seen him.", "had come", "would come", "came"]
  ],
  "GF-05": [
    ["You should ___ more.", "sleep", "to sleep", "sleeping"],
    ["___ I borrow your pen?", "May", "Do", "Am"]
  ],
  "GF-06": [
    ["This bag is ___ than that one.", "cheaper", "more cheap", "cheapest"],
    ["He is not as fast ___ me.", "as", "than", "like"]
  ],
  "GF-07": [
    ["She asked if I ___ tired.", "was", "am I", "did"],
    ["They asked what ___.", "I wanted", "did I want", "do I want"]
  ],
  "GF-08": [
    ["The house ___ I was born is gone.", "where", "which", "who"],
    ["I know a man ___ repairs radios.", "who", "which", "where"]
  ],
  "GF-09": [
    ["He wants ___ abroad.", "to study", "studying", "study"],
    ["Please finish ___ first.", "eating", "to eat", "eat"]
  ],
  "GF-10": [
    ["We had the roof ___.", "fixed", "fix", "fixing"],
    ["Where did you get your shoes ___?", "cleaned", "clean", "to clean"]
  ]
} };