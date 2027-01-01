/* ===== B1–B2 Intermediate Bank ===== */
(() => {
  const D = window.GAME_DATA;
  if (!D) return;

  const grammarDrill = [
    {
      prompt: "The number of applicants ___ risen sharply.",
      answer: "has",
      options: ["has", "have", "are"],
      why: "'The number of' refers to one total, so it takes a singular verb."
    },
    {
      prompt: "A number of students ___ absent today.",
      answer: "are",
      options: ["are", "is", "was"],
      why: "'A number of' means several, so it takes a plural verb."
    },
    {
      prompt: "She suggested ___ the earlier train.",
      answer: "taking",
      options: ["taking", "to take", "take"],
      why: "'Suggest' is commonly followed by a gerund (-ing form) when the suggested action is expressed directly."
    },
    {
      prompt: "We decided ___ the meeting.",
      answer: "to postpone",
      options: ["to postpone", "postponing", "postpone"],
      why: "'Decide' is followed by a to-infinitive when introducing an action."
    },
    {
      prompt: "If it rains, we ___ inside.",
      answer: "will stay",
      options: ["will stay", "would stay", "stayed"],
      why: "The first conditional commonly uses if + Present Simple and will + base verb for a possible future situation."
    },
    {
      prompt: "The letter ___ yesterday.",
      answer: "was sent",
      options: ["was sent", "sent", "has sent"],
      why: "The letter receives the action, so a passive form is needed. 'Yesterday' refers to a finished past time."
    },
    {
      prompt: "He is the man ___ car was stolen.",
      answer: "whose",
      options: ["whose", "who", "which"],
      why: "'Whose' is a possessive relative pronoun. It shows that the car belongs to the man."
    },
    {
      prompt: "There is ___ information on the website.",
      answer: "a lot of",
      options: ["a lot of", "many", "a few"],
      why: "'Information' is uncountable, so it cannot be used directly with 'many' or 'a few'."
    },
    {
      prompt: "I look forward to ___ from you.",
      answer: "hearing",
      options: ["hearing", "hear", "heard"],
      why: "In 'look forward to', 'to' is a preposition, not an infinitive marker. A noun or gerund can follow it."
    },
    {
      prompt: "Neither answer ___ correct.",
      answer: "is",
      options: ["is", "are", "were being"],
      why: "'Neither answer' is singular in this construction, so it takes a singular verb."
    },
    {
      prompt: "By the time we arrived, the lecture ___.",
      answer: "had started",
      options: ["had started", "has started", "starts"],
      why: "The Past Perfect shows that the lecture started before another point in the past."
    },
    {
      prompt: "The bridge ___ since 1990.",
      answer: "has been used",
      options: ["has been used", "used", "is using"],
      why: "The Present Perfect Passive describes an action that began in the past and remains relevant now. The bridge receives the action."
    },
    {
      prompt: "Not until 1928 ___ discovered.",
      answer: "was penicillin",
      options: ["was penicillin", "penicillin was", "penicillin did"],
      why: "When a negative or restrictive expression such as 'not until' begins a clause, subject-auxiliary inversion is used in the main clause."
    },
    {
      prompt: "If I ___ more time, I would study abroad.",
      answer: "had",
      options: ["had", "have", "will have"],
      why: "The Second Conditional commonly uses if + Past Simple and would + base verb to describe an unreal or hypothetical present or future situation."
    },
    {
      prompt: "He speaks English ___ than his brother.",
      answer: "more fluently",
      options: ["more fluently", "fluent", "most fluent"],
      why: "The sentence compares how two people speak. An adverb is needed to modify the verb 'speaks'."
    },
    {
      prompt: "The report ___ by the committee last week.",
      answer: "was reviewed",
      options: ["was reviewed", "reviewed", "has reviewed"],
      why: "The report receives the action, so the passive voice is needed. 'Last week' refers to a finished past time."
    },
    {
      prompt: "She is used to ___ up early.",
      answer: "getting",
      options: ["getting", "get", "got"],
      why: "'Be used to' means to be accustomed to something. Here, 'to' is a preposition, so it is followed by a noun or gerund."
    },
    {
      prompt: "I'd rather you ___ smoke here.",
      answer: "didn't",
      options: ["didn't", "don't", "won't"],
      why: "'Would rather' followed by a different subject commonly uses a past form to express a present or future preference. The past form does not refer to past time here."
    },
    {
      prompt: "The more you practise, ___ you become.",
      answer: "the more fluent",
      options: ["the more fluent", "more fluent", "the most fluent"],
      why: "The comparative correlative pattern 'the more..., the more...' expresses how one change relates to another."
    },
    {
      prompt: "It's high time we ___ a decision.",
      answer: "made",
      options: ["made", "make", "will make"],
      why: "'It's high time' is commonly followed by a past form to express that something should happen now or soon."
    }
  ].map(q => ({ ...q, level: "B1-B2" }));

  const tenseLab = [
    {
      prompt: "By next June, she ___ here for ten years.",
      answer: "will have worked",
      options: ["will have worked", "works", "has worked"],
      tense: "Future perfect",
      why: "The Future Perfect describes an action or period of work completed by a specified point in the future."
    },
    {
      prompt: "She ___ for an hour before the bus came.",
      answer: "had been waiting",
      options: ["had been waiting", "has been waiting", "waits"],
      tense: "Past perfect continuous",
      why: "The Past Perfect Continuous emphasises the duration of an activity before a particular point or event in the past."
    },
    {
      prompt: "This time next week I ___ on a beach.",
      answer: "will be lying",
      options: ["will be lying", "lay", "have lain"],
      tense: "Future continuous",
      why: "The Future Continuous describes an activity that will be in progress at a particular time in the future."
    },
    {
      prompt: "I ___ when you called.",
      answer: "was sleeping",
      options: ["was sleeping", "slept", "sleep"],
      tense: "Past continuous",
      why: "The Past Continuous presents an activity as being in progress when another past event occurred."
    },
    {
      prompt: "The train ___ before we arrived.",
      answer: "had left",
      options: ["had left", "has left", "leaves"],
      tense: "Past perfect",
      why: "The Past Perfect identifies an event that happened before another event or point in the past."
    },
    {
      prompt: "He ___ for two hours and is still going.",
      answer: "has been studying",
      options: ["has been studying", "studies", "studied"],
      tense: "Present perfect continuous",
      why: "The Present Perfect Continuous describes an activity that started earlier and is still continuing."
    },
    {
      prompt: "I think it ___ tomorrow.",
      answer: "will rain",
      options: ["will rain", "rained", "has rained"],
      tense: "Future simple",
      why: "'Will' is commonly used to express predictions about the future, including predictions based on what the speaker thinks."
    },
    {
      prompt: "By May, I ___ here for a year.",
      answer: "will have been working",
      options: ["will have been working", "am working", "have worked"],
      tense: "Future perfect continuous",
      why: "The Future Perfect Continuous emphasises the duration of an activity up to a particular point in the future."
    }
  ].map(q => ({ ...q, level: "B1-B2" }));

  const sentenceRescue = [
    {
      prompt: "The road was icy. She drove slowly.",
      sub: "Join the sentences using 'so' to show a result.",
      answer: "The road was icy, so she drove slowly.",
      options: [
        "The road was icy, so she drove slowly.",
        "The road was icy, so she drive slowly.",
        "The road was icy because she drove slowly."
      ],
      why: "'So' introduces a result. The icy road explains why she drove slowly."
    },
    {
      prompt: "He is rich. He lives simply.",
      sub: "Join the sentences using 'although' to show a contrast.",
      answer: "Although he is rich, he lives simply.",
      options: [
        "Although he is rich, he lives simply.",
        "Because he is rich, he lives simply.",
        "He is rich, so he lives simply."
      ],
      why: "'Although' introduces a contrast between his wealth and his simple lifestyle."
    },
    {
      prompt: "You study regularly. You will improve.",
      sub: "Join the sentences using 'if' to express a condition.",
      answer: "If you study regularly, you will improve.",
      options: [
        "If you study regularly, you will improve.",
        "Although you study regularly, you will improve.",
        "Unless you study regularly, you will improve."
      ],
      why: "'If' introduces a condition. Regular study is presented as a condition for improvement."
    },
    {
      prompt: "The task is difficult. ___, it is rewarding.",
      sub: "Choose the linking word that introduces a contrasting idea.",
      answer: "However",
      options: ["However", "Therefore", "For example"],
      why: "'However' introduces a contrasting idea. The task is difficult, but it is rewarding."
    },
    {
      prompt: "Water is scarce here. ___, farmers choose their crops carefully.",
      sub: "Choose the linking phrase that introduces a consequence.",
      answer: "As a result",
      options: ["As a result", "In contrast", "Similarly"],
      why: "'As a result' introduces a consequence. Limited water influences which crops farmers choose."
    },
    {
      prompt: "Many animals migrate. Swallows, ___, fly south in autumn.",
      sub: "Choose the phrase that introduces a specific example.",
      answer: "for instance",
      options: ["for instance", "however", "otherwise"],
      why: "'For instance' introduces a specific example of the broader statement."
    },
    {
      prompt: "The city invested in cycling lanes to reduce traffic emissions. ___, air quality improved.",
      sub: "Choose the linking word that introduces the intended result.",
      answer: "Consequently",
      options: ["Consequently", "Nevertheless", "For example"],
      why: "'Consequently' introduces a result. The sentence presents improved air quality as the intended consequence of the investment."
    },
    {
      prompt: "The proposal was rejected. ___, the team continued working on it.",
      sub: "Choose the linking word that introduces an unexpected continuation.",
      answer: "Nevertheless",
      options: ["Nevertheless", "Therefore", "For instance"],
      why: "'Nevertheless' introduces an outcome that contrasts with what the reader might expect after the rejection."
    }
  ].map(q => ({ ...q, level: "B1-B2" }));

  const formLab = [
    {
      prompt: "The ___ of the proposal took three weeks.",
      sub: "Choose the right form.",
      answer: "approval",
      options: ["approval", "approve", "approved"],
      why: "A noun is needed after 'the' and before the prepositional phrase 'of the proposal'."
    },
    {
      prompt: "Clear ___ prevents costly misunderstandings.",
      sub: "Choose the right form.",
      answer: "communication",
      options: ["communication", "communicate", "communicative"],
      why: "'Communication' is a noun functioning as the subject. 'Clear' is an adjective modifying it."
    },
    {
      prompt: "Her ___ to detail stood out in the audit.",
      sub: "Choose the right form.",
      answer: "attention",
      options: ["attention", "attend", "attentive"],
      why: "A noun is needed after the possessive determiner 'her'."
    },
    {
      prompt: "There is growing ___ for hybrid schedules.",
      sub: "Choose the right form.",
      answer: "demand",
      options: ["demand", "demanding", "demanded"],
      why: "'Demand' is a noun here, following the adjective 'growing'."
    },
    {
      prompt: "The ___ of solar panels has dropped sharply.",
      answer: "cost",
      options: ["cost", "costly", "costing"],
      why: "'Cost' is a noun functioning as the subject of 'has dropped'."
    },
    {
      prompt: "We noticed a sharp ___ in retention.",
      sub: "Choose the right form.",
      answer: "decline",
      options: ["decline", "declining", "declined"],
      why: "A noun is needed after the adjective 'sharp'."
    },
    {
      prompt: "Their ___ was not enough to cover the overrun.",
      sub: "Choose the right form.",
      answer: "budget",
      options: ["budget", "budgetary", "budgeted"],
      why: "'Budget' is a noun functioning as the subject of the sentence."
    },
    {
      prompt: "___ requires both patience and funding.",
      sub: "Choose the right form.",
      answer: "Innovation",
      options: ["Innovation", "Innovate", "Innovative"],
      why: "A noun is needed as the subject of the sentence."
    },
    {
      prompt: "The delay was ___ for everyone on the call.",
      sub: "Choose the right form.",
      answer: "frustrating",
      options: ["frustrating", "frustrated", "frustrate"],
      why: "The delay causes frustration, so the '-ing' adjective is appropriate."
    },
    {
      prompt: "The ___ passengers waited in the lounge.",
      sub: "Choose the right form.",
      answer: "stranded",
      options: ["stranded", "stranding", "strand"],
      why: "'Stranded' is a past participle used as an adjective to describe passengers who have been left unable to continue their journey."
    },
    {
      prompt: "We heard a very ___ rumour at lunch.",
      sub: "Choose the right form.",
      answer: "disturbing",
      options: ["disturbing", "disturbed", "disturb"],
      why: "The rumour causes concern, so the '-ing' adjective describes its effect."
    },
    {
      prompt: "The ___ draft still needs citations.",
      sub: "Choose the right form.",
      answer: "submitted",
      options: ["submitted", "submitting", "submit"],
      why: "'Submitted' is a past participle used as an adjective to describe the draft."
    },
    {
      prompt: "I was ___ by how fast the queue moved.",
      sub: "Choose the right form.",
      answer: "amazed",
      options: ["amazed", "amazing", "amaze"],
      why: "The speaker experiences the feeling, so the '-ed' adjective is appropriate."
    },
    {
      prompt: "Only ___ users can edit the master sheet.",
      sub: "Choose the right form.",
      answer: "authorised",
      options: ["authorised", "authorising", "authorisation"],
      why: "'Authorised' is a past participle used as an adjective to describe users who have permission."
    },
    {
      prompt: "She insisted on ___ the contract first.",
      sub: "Choose the right form.",
      answer: "reviewing",
      options: ["reviewing", "review", "reviewed"],
      why: "'On' is a preposition here, so it is followed by a noun or gerund."
    },
    {
      prompt: "They postponed ___ the office until autumn.",
      sub: "Choose the right form.",
      answer: "renovating",
      options: ["renovating", "renovate", "renovated"],
      why: "'Postpone' is followed by a gerund when introducing an action."
    },
    {
      prompt: "He admitted ___ the attachment by mistake.",
      sub: "Choose the right form.",
      answer: "omitting",
      options: ["omitting", "omit", "omitted"],
      why: "'Admit' is followed by a gerund when acknowledging an action."
    },
    {
      prompt: "They are accustomed to ___ early shifts.",
      sub: "Choose the right form.",
      answer: "working",
      options: ["working", "work", "worked"],
      why: "'Accustomed to' means familiar with something. Here, 'to' is a preposition followed by a noun or gerund."
    },
    {
      prompt: "Before ___ a claim, check the source.",
      sub: "Choose the right form.",
      answer: "citing",
      options: ["citing", "cite", "cited"],
      why: "'Before' is a preposition in this construction, so it is followed by a noun or gerund."
    },
    {
      prompt: "We ended up ___ the train instead.",
      sub: "Choose the right form.",
      answer: "taking",
      options: ["taking", "take", "taken"],
      why: "'End up' is followed by a gerund when describing the eventual outcome of an action."
    }
  ].map(q => ({ ...q, level: "B1-B2" }));

  const survivalTrip = [
    {
      prompt: "You did not hear the clerk. What do you say?",
      answer: "Sorry, could you say that again, please?",
      options: [
        "Sorry, could you say that again, please?",
        "What? Speak properly.",
        "Can you again speaking?"
      ],
      why: "The first response is a polite and grammatical way to ask someone to repeat information."
    },
    {
      prompt: "You want to pay by card in a shop.",
      answer: "Can I pay by card, please?",
      options: [
        "Can I pay by card, please?",
        "Take my card. Now.",
        "Can I pay with by card?"
      ],
      why: "'Pay by card' is a standard expression. The other options are either unnecessarily rude or grammatically incorrect."
    },
    {
      prompt: "You are lost and want the station.",
      answer: "Excuse me, how do I get to the station?",
      options: [
        "Excuse me, how do I get to the station?",
        "You. Station. Where?",
        "Excuse me, where the station is?"
      ],
      why: "The first response uses the correct word order for a direct question and includes a polite opening."
    },
    {
      prompt: "Someone thanks you for your help.",
      answer: "You're welcome.",
      options: [
        "You're welcome.",
        "I know.",
        "You're welcoming."
      ],
      why: "'You're welcome' is a conventional response to someone expressing thanks."
    },
    {
      prompt: "You need a doctor at your hotel.",
      answer: "Could you call a doctor, please?",
      options: [
        "Could you call a doctor, please?",
        "Doctor. Fast. Do it.",
        "Could you calling a doctor?"
      ],
      why: "The modal verb 'could' is followed by the base form of the verb. The first response is also appropriately polite."
    },
    {
      prompt: "A colleague offers coffee and you do not want it.",
      answer: "No, thank you. I'm fine.",
      options: [
        "No, thank you. I'm fine.",
        "No. Go away.",
        "No, I don't liking."
      ],
      why: "The first response politely declines the offer. It is brief and natural in this context."
    }
  ].map(q => ({ ...q, level: "B1-B2" }));

  D.grammarDrill = (D.grammarDrill || []).concat(grammarDrill);
  D.tenseLab = (D.tenseLab || []).concat(tenseLab);
  D.sentenceRescue = (D.sentenceRescue || []).concat(sentenceRescue);
  D.formLab = (D.formLab || []).concat(formLab);
  D.survivalTrip = (D.survivalTrip || []).concat(survivalTrip);
})();