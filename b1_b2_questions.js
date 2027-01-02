
/* ===== B1–B2 Intermediate Bank ===== */
(() => {
  const D = window.GAME_DATA;
  if (!D) return;

  const grammarDrill = [
    {
      prompt: "The number of applicants ___ risen sharply.",
      answer: "has",
      options: ["has", "have", "are"],
      why: "'The number of' refers to one total, so it takes a singular verb: 'The number has risen.' Compare this with 'A number of applicants have...' where 'a number of' means several."
    },
    {
      prompt: "A number of students ___ absent today.",
      answer: "are",
      options: ["are", "is", "was"],
      why: "'A number of' means several, so the verb agrees with the plural noun 'students'. Compare: 'The number of absent students is increasing.'"
    },
    {
      prompt: "She suggested ___ the earlier train.",
      answer: "taking",
      options: ["taking", "to take", "take"],
      why: "'Suggest' is commonly followed by a gerund when the suggested action is named directly: 'She suggested taking the earlier train.' It is not normally followed by a to-infinitive in this pattern."
    },
    {
      prompt: "We decided ___ the meeting.",
      answer: "to postpone",
      options: ["to postpone", "postponing", "postpone"],
      why: "'Decide' is followed by a to-infinitive when introducing an action: 'We decided to postpone the meeting.' This is a verb-pattern choice; other verbs, such as 'suggest', use different patterns."
    },
    {
      prompt: "If it rains, we ___ inside.",
      answer: "will stay",
      options: ["will stay", "would stay", "stayed"],
      why: "This is a likely future condition. The first conditional commonly uses the Present Simple after 'if' and 'will' plus the base verb for the possible result: 'If it rains, we will stay inside.'"
    },
    {
      prompt: "The letter ___ yesterday.",
      answer: "was sent",
      options: ["was sent", "sent", "has sent"],
      why: "The letter receives the action, so a passive form is needed. 'Yesterday' identifies a finished past time, which calls for the Past Simple Passive: 'was sent'."
    },
    {
      prompt: "He is the man ___ car was stolen.",
      answer: "whose",
      options: ["whose", "who", "which"],
      why: "'Whose' is a possessive relative pronoun. It links the man to something that belongs to him: 'the man whose car was stolen'."
    },
    {
      prompt: "There is ___ information on the website.",
      answer: "a lot of",
      options: ["a lot of", "many", "a few"],
      why: "'Information' is uncountable, so it does not take 'many' or 'a few' directly. Use 'a lot of information', 'much information', or 'a little information'."
    },
    {
      prompt: "I look forward to ___ from you.",
      answer: "hearing",
      options: ["hearing", "hear", "heard"],
      why: "In 'look forward to', 'to' is a preposition, not an infinitive marker. A noun or gerund follows it: 'I look forward to hearing from you.' The same pattern appears in 'be used to doing something'."
    },
    {
      prompt: "Neither answer ___ correct.",
      answer: "is",
      options: ["is", "are", "were being"],
      why: "'Neither answer' is treated as singular in this construction, so it takes 'is'. The sentence means that not one of the two answers is correct."
    },
    {
      prompt: "By the time we arrived, the lecture ___.",
      answer: "had started",
      options: ["had started", "has started", "starts"],
      why: "The lecture started before another past event: our arrival. The Past Perfect marks the earlier event, while the Past Simple marks the later one."
    },
    {
      prompt: "The bridge ___ since 1990.",
      answer: "has been used",
      options: ["has been used", "used", "is using"],
      why: "The bridge receives the action, so the passive form is needed. 'Since 1990' connects the past with the present: 'has been used'. The sentence does not say who uses it."
    },
    {
      prompt: "Not until 1928 ___ discovered.",
      answer: "was penicillin",
      options: ["was penicillin", "penicillin was", "penicillin did"],
      why: "When a restrictive expression such as 'not until' begins the clause, the main clause uses subject–auxiliary inversion: 'Not until 1928 was penicillin discovered.' Compare the normal order: 'Penicillin was not discovered until 1928.'"
    },
    {
      prompt: "If I ___ more time, I would study abroad.",
      answer: "had",
      options: ["had", "have", "will have"],
      why: "The Second Conditional commonly uses 'if' + Past Simple and 'would' + base verb for a hypothetical present or future situation. The past form 'had' does not place the situation in the past."
    },
    {
      prompt: "He speaks English ___ than his brother.",
      answer: "more fluently",
      options: ["more fluently", "fluent", "most fluent"],
      why: "The blank describes how he speaks, so an adverb is needed to modify 'speaks'. 'More fluently' compares the manner of speaking. An adjective such as 'fluent' describes a person or their ability."
    },
    {
      prompt: "The report ___ by the committee last week.",
      answer: "was reviewed",
      options: ["was reviewed", "reviewed", "has reviewed"],
      why: "The report receives the action, so the passive voice is needed. 'Last week' is a finished past-time expression, so use the Past Simple Passive: 'was reviewed'."
    },
    {
      prompt: "She is used to ___ up early.",
      answer: "getting",
      options: ["getting", "get", "got"],
      why: "'Be used to' means to be accustomed to something. Here, 'to' is a preposition, so it is followed by a noun or gerund: 'She is used to getting up early.' Compare 'used to get up', which describes a past habit."
    },
    {
      prompt: "I'd rather you ___ smoke here.",
      answer: "didn't",
      options: ["didn't", "don't", "won't"],
      why: "'Would rather' followed by a different subject commonly uses a past form to express a present or future preference: 'I'd rather you didn't smoke here.' The past form signals distance or preference, not past time."
    },
    {
      prompt: "The more you practise, ___ you become.",
      answer: "the more fluent",
      options: ["the more fluent", "more fluent", "the most fluent"],
      why: "The pattern 'the more..., the more...' links two changing situations. Here, increased practice is associated with increased fluency. The second part needs 'the' before the comparative."
    },
    {
      prompt: "It's high time we ___ a decision.",
      answer: "made",
      options: ["made", "make", "will make"],
      why: "'It's high time' is commonly followed by a past form to say that something should happen now or soon: 'It's high time we made a decision.' The past form does not refer to past time."
    }
  ].map(q => ({ ...q, level: "B1-B2" }));

  const tenseLab = [
    {
      prompt: "By next June, she ___ here for ten years.",
      answer: "will have worked",
      options: ["will have worked", "works", "has worked"],
      tense: "Future perfect",
      why: "The Future Perfect looks back from a future reference point. By next June, the ten-year period of work will have been reached. This does not necessarily mean that her employment will end then."
    },
    {
      prompt: "She ___ for an hour before the bus came.",
      answer: "had been waiting",
      options: ["had been waiting", "has been waiting", "waits"],
      tense: "Past perfect continuous",
      why: "The Past Perfect Continuous emphasises how long an activity had been in progress before a later past event. She had already been waiting for an hour when the bus came."
    },
    {
      prompt: "This time next week I ___ on a beach.",
      answer: "will be lying",
      options: ["will be lying", "lay", "have lain"],
      tense: "Future continuous",
      why: "The Future Continuous describes an activity that will be in progress at a particular future time. 'This time next week' provides that future reference point."
    },
    {
      prompt: "I ___ when you called.",
      answer: "was sleeping",
      options: ["was sleeping", "slept", "sleep"],
      tense: "Past continuous",
      why: "The Past Continuous presents an activity as already in progress when another past event occurred. Sleeping was in progress; the call happened during it."
    },
    {
      prompt: "The train ___ before we arrived.",
      answer: "had left",
      options: ["had left", "has left", "leaves"],
      tense: "Past perfect",
      why: "The Past Perfect marks the earlier of two past events. The train left first; our arrival happened afterwards."
    },
    {
      prompt: "He ___ for two hours and is still going.",
      answer: "has been studying",
      options: ["has been studying", "studies", "studied"],
      tense: "Present perfect continuous",
      why: "The Present Perfect Continuous connects an activity that began earlier with the present. The phrase 'is still going' confirms that the studying continues now."
    },
    {
      prompt: "I think it ___ tomorrow.",
      answer: "will rain",
      options: ["will rain", "rained", "has rained"],
      tense: "Future simple",
      why: "'Will' is commonly used for predictions, including a prediction based on what the speaker thinks: 'I think it will rain tomorrow.'"
    },
    {
      prompt: "By May, I ___ here for a year.",
      answer: "will have been working",
      options: ["will have been working", "am working", "have worked"],
      tense: "Future perfect continuous",
      why: "The Future Perfect Continuous emphasises the duration of an activity up to a future reference point. By May, the period of working here will have lasted a year; the activity may continue afterwards."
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
      why: "'So' introduces the result. The icy road is the reason, and driving slowly is the response. 'Because' reverses that relationship in the third option."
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
      why: "'Although' signals that the second idea contrasts with an expectation created by the first. Wealth might lead a reader to expect an expensive lifestyle, but he chooses to live simply."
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
      why: "'If' introduces the condition for the possible result. 'Unless' means 'if not', so it changes the meaning rather than expressing the same relationship."
    },
    {
      prompt: "The task is difficult. ___, it is rewarding.",
      sub: "Choose the linking word that introduces a contrasting idea.",
      answer: "However",
      options: ["However", "Therefore", "For example"],
      why: "'However' introduces a contrast: the task is difficult, but it is also rewarding. 'Therefore' would suggest that being difficult causes it to be rewarding, which is not the intended relationship."
    },
    {
      prompt: "Water is scarce here. ___, farmers choose their crops carefully.",
      sub: "Choose the linking phrase that introduces a consequence.",
      answer: "As a result",
      options: ["As a result", "In contrast", "Similarly"],
      why: "'As a result' presents careful crop selection as a consequence of limited water. 'In contrast' would signal a difference, while 'similarly' would introduce a comparable idea."
    },
    {
      prompt: "Many animals migrate. Swallows, ___, fly south in autumn.",
      sub: "Choose the phrase that introduces a specific example.",
      answer: "for instance",
      options: ["for instance", "however", "otherwise"],
      why: "'For instance' introduces a specific example of the broader statement about migration. Swallows are one example of animals that migrate."
    },
    {
      prompt: "The city invested in cycling lanes. After they opened, monitoring showed a fall in traffic emissions. ___, air quality improved.",
      sub: "Choose the linking word that introduces a reported result.",
      answer: "Consequently",
      options: ["Consequently", "Nevertheless", "For example"],
      why: "'Consequently' presents improved air quality as a result in the sequence described. Notice the difference between an intended result and an observed result: the investment may aim to reduce emissions, but evidence is needed to establish what actually changed."
    },
    {
      prompt: "The proposal was rejected. ___, the team continued working on it.",
      sub: "Choose the linking word that introduces an unexpected continuation.",
      answer: "Nevertheless",
      options: ["Nevertheless", "Therefore", "For instance"],
      why: "'Nevertheless' signals that the second action happens despite the first situation. Rejection might normally discourage the team, but it continued working."
    }
  ].map(q => ({ ...q, level: "B1-B2" }));

  const formLab = [
    {
      prompt: "The ___ of the proposal took three weeks.",
      sub: "Choose the right form.",
      answer: "approval",
      options: ["approval", "approve", "approved"],
      why: "'Approval' is the noun needed after 'the'. It also forms a common pattern: 'approval of a proposal'. 'Approve' is a verb, while 'approved' is a past form or participle."
    },
    {
      prompt: "Clear ___ prevents costly misunderstandings.",
      sub: "Choose the right form.",
      answer: "communication",
      options: ["communication", "communicate", "communicative"],
      why: "'Communication' is a noun functioning as the subject. 'Clear' modifies that noun. The sentence expresses a useful idea: clear communication can prevent misunderstandings."
    },
    {
      prompt: "Her ___ to detail stood out in the audit.",
      sub: "Choose the right form.",
      answer: "attention",
      options: ["attention", "attend", "attentive"],
      why: "'Attention to detail' is a common collocation meaning careful notice of small details. The possessive 'her' is followed by the noun 'attention', not the verb 'attend' or adjective 'attentive'."
    },
    {
      prompt: "There is growing ___ for hybrid schedules.",
      sub: "Choose the right form.",
      answer: "demand",
      options: ["demand", "demanding", "demanded"],
      why: "'Demand' is a noun after the adjective 'growing'. The pattern 'demand for something' describes how strongly people want or need it."
    },
    {
      prompt: "The ___ of solar panels has dropped sharply.",
      answer: "cost",
      options: ["cost", "costly", "costing"],
      why: "'Cost' is the noun functioning as the subject of 'has dropped'. 'Costly' is an adjective meaning expensive, so it cannot fill this subject position."
    },
    {
      prompt: "We noticed a sharp ___ in retention.",
      sub: "Choose the right form.",
      answer: "decline",
      options: ["decline", "declining", "declined"],
      why: "'Decline' is a noun after the adjective 'sharp'. The pattern 'a decline in something' describes a decrease, while 'decline' can also be a verb in a different sentence structure."
    },
    {
      prompt: "Their ___ was not enough to cover the overrun.",
      sub: "Choose the right form.",
      answer: "budget",
      options: ["budget", "budgetary", "budgeted"],
      why: "'Budget' is the noun functioning as the subject. 'Budgetary' is an adjective, as in 'budgetary limits', and 'budgeted' usually describes something planned or allocated."
    },
    {
      prompt: "___ requires both patience and funding.",
      sub: "Choose the right form.",
      answer: "Innovation",
      options: ["Innovation", "Innovate", "Innovative"],
      why: "'Innovation' is a noun functioning as the subject of 'requires'. 'Innovate' is a verb, while 'innovative' is an adjective used to describe an idea, method, or product."
    },
    {
      prompt: "The delay was ___ for everyone on the call.",
      sub: "Choose the right form.",
      answer: "frustrating",
      options: ["frustrating", "frustrated", "frustrate"],
      why: "The delay causes frustration, so the '-ing' adjective describes the situation. The '-ed' adjective normally describes how a person feels: 'Everyone was frustrated by the delay.'"
    },
    {
      prompt: "The ___ passengers waited in the lounge.",
      sub: "Choose the right form.",
      answer: "stranded",
      options: ["stranded", "stranding", "strand"],
      why: "'Stranded' describes passengers who cannot continue their journey or reach their destination. The past participle functions as an adjective describing their situation."
    },
    {
      prompt: "We heard a very ___ rumour at lunch.",
      sub: "Choose the right form.",
      answer: "disturbing",
      options: ["disturbing", "disturbed", "disturb"],
      why: "The rumour causes concern, so 'disturbing' describes its effect. A person who feels concern may be described as 'disturbed': 'The rumour disturbed us.'"
    },
    {
      prompt: "The ___ draft still needs citations.",
      sub: "Choose the right form.",
      answer: "submitted",
      options: ["submitted", "submitting", "submit"],
      why: "'Submitted' describes a draft that someone has already handed in. The past participle functions as an adjective here; the sentence does not mean that the draft is submitting something."
    },
    {
      prompt: "I was ___ by how fast the queue moved.",
      sub: "Choose the right form.",
      answer: "amazed",
      options: ["amazed", "amazing", "amaze"],
      why: "The speaker experiences the feeling, so the '-ed' adjective is appropriate: 'I was amazed.' The '-ing' form describes the thing that causes the feeling: 'The speed was amazing.'"
    },
    {
      prompt: "Only ___ users can edit the master sheet.",
      sub: "Choose the right form.",
      answer: "authorised",
      options: ["authorised", "authorising", "authorisation"],
      why: "'Authorised' describes users who have been given permission. 'Authorisation' is the noun for the permission itself, as in 'They need authorisation to edit the sheet.'"
    },
    {
      prompt: "She insisted on ___ the contract first.",
      sub: "Choose the right form.",
      answer: "reviewing",
      options: ["reviewing", "review", "reviewed"],
      why: "'On' is a preposition in 'insist on', so it is followed by a noun or gerund: 'insisted on reviewing'. The same pattern appears in 'insist on an explanation'."
    },
    {
      prompt: "They postponed ___ the office until autumn.",
      sub: "Choose the right form.",
      answer: "renovating",
      options: ["renovating", "renovate", "renovated"],
      why: "'Postpone' is followed by a gerund when introducing an action: 'postponed renovating'. The activity is delayed, not the person who performs it."
    },
    {
      prompt: "He admitted ___ the attachment by mistake.",
      answer: "omitting",
      options: ["omitting", "omit", "omitted"],
      why: "'Admit' is followed by a gerund when acknowledging an action: 'admitted omitting the attachment'. This pattern also appears in 'admitted making a mistake'."
    },
    {
      prompt: "They are accustomed to ___ early shifts.",
      sub: "Choose the right form.",
      answer: "working",
      options: ["working", "work", "worked"],
      why: "'Accustomed to' means familiar with or used to something. Here, 'to' is a preposition followed by a noun or gerund: 'accustomed to working early shifts'."
    },
    {
      prompt: "Before ___ a claim, check the source.",
      sub: "Choose the right form.",
      answer: "citing",
      options: ["citing", "cite", "cited"],
      why: "'Before' is a preposition in this construction, so it can be followed by a noun or gerund: 'before citing a claim'. The instruction is to verify the source before referring to the claim."
    },
    {
      prompt: "We ended up ___ the train instead.",
      sub: "Choose the right form.",
      answer: "taking",
      options: ["taking", "take", "taken"],
      why: "'End up' is followed by a gerund when describing the eventual outcome: 'ended up taking the train'. It often introduces a result that differs from the original plan."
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
      why: "The first response is a polite and grammatical request for repetition. 'Could you...?' softens the request, while 'please' adds courtesy. The other options are either rude or grammatically incorrect."
    },
    {
      prompt: "You want to pay by card in a shop.",
      answer: "Can I pay by card, please?",
      options: [
        "Can I pay by card, please?",
        "Take my card. Now.",
        "Can I pay with by card?"
      ],
      why: "'Pay by card' is a standard expression for the payment method. 'Pay with a card' is also possible, but 'pay with by card' combines two patterns incorrectly. The first option is also appropriately polite."
    },
    {
      prompt: "You are lost and want the station.",
      answer: "Excuse me, how do I get to the station?",
      options: [
        "Excuse me, how do I get to the station?",
        "You. Station. Where?",
        "Excuse me, where the station is?"
      ],
      why: "The first response uses the correct word order for a direct question: auxiliary 'do' comes before the subject 'I'. It also uses 'Excuse me' to get the listener's attention politely."
    },
    {
      prompt: "Someone thanks you for your help.",
      answer: "You're welcome.",
      options: [
        "You're welcome.",
        "I know.",
        "You're welcoming."
      ],
      why: "'You're welcome' is a conventional response to thanks. It acknowledges the other person's gratitude; 'you're welcoming' has a different meaning and does not work as this reply."
    },
    {
      prompt: "You need a doctor at your hotel.",
      answer: "Could you call a doctor, please?",
      options: [
        "Could you call a doctor, please?",
        "Doctor. Fast. Do it.",
        "Could you calling a doctor?"
      ],
      why: "'Could' is a modal verb followed by the base form 'call', not 'calling'. The first response is also a clear and polite request for assistance."
    },
    {
      prompt: "A colleague offers coffee and you do not want it.",
      answer: "No, thank you. I'm fine.",
      options: [
        "No, thank you. I'm fine.",
        "No. Go away.",
        "No, I don't liking."
      ],
      why: "The first response politely declines the offer. 'No, thank you' is a common formula for refusing something, and 'I'm fine' makes the refusal sound natural and complete."
    }
  ].map(q => ({ ...q, level: "B1-B2" }));

  D.grammarDrill = (D.grammarDrill || []).concat(grammarDrill);
  D.tenseLab = (D.tenseLab || []).concat(tenseLab);
  D.sentenceRescue = (D.sentenceRescue || []).concat(sentenceRescue);
  D.formLab = (D.formLab || []).concat(formLab);
  D.survivalTrip = (D.survivalTrip || []).concat(survivalTrip);
})();
