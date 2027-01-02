
/* Longer wrong options, so the right answer can't be guessed from its length.
   Each row: [question, right answer, wrong option to replace, replacement].
   Loaded after the question files. */
(() => {
  const FIXES = [
    ["What shows that people ignore adverts?", "People scroll past them", "Buses carry adverts", "Buses carry large adverts"],
    ["What is Omar's job probably?", "Flight attendant", "Pilot", "Airport taxi driver"],
    ["How did Lena probably feel about the gift?", "She did not like it much", "She wanted another one", "She wanted another one just like it"],
    ["What does the writer believe?", "Students need more than study", "Students should only study", "Students should spend all their time studying"],
    ["What is Nina's university subject?", "Architecture", "Badminton", "Sports science"],
    ["Why does the writer like the study space?", "It is quiet and bright", "It has a big bed", "It has a very big bed"],
    ["In the second sentence, what does “them” mean?", "Early maps", "Printers", "The printers"],
    ["When must adults pay?", "Monday to Saturday", "Sunday only", "Only on Sundays and holidays"],
    ["Why did she contact the shop?", "The colour was wrong", "The price changed", "The price had changed"],
    ["What is the writer probably worried about?", "Sam working too much", "The coffee machine", "The broken coffee machine"],
    ["Why did the bread sell out so early?", "Many people came for the street market", "The shop closed at 8 a.m.", "The shop closed its doors early at 8 a.m."],
    ["Why does Mia take her umbrella?", "She does not want to get wet in the rain", "She likes the color blue", "She wants to show everyone her favorite color"],
    ["Why does the dog sit near the market?", "People give it food there", "The dog is afraid", "The dog is afraid to walk home"],
    ["What does Lena want to do?", "Join the school band", "Stop playing guitar", "Stop playing the guitar"],
    ["Why was Sam late for school?", "He went home to get his homework", "He missed the bus", "He missed the bus and had to walk"],
    ["Why does Amy buy the blue shirt?", "It is cheaper than the red shirt", "It is bigger", "It is much bigger than the red shirt"],
    ["Why does Nina pack a towel?", "She wants to swim at the beach", "It is going to rain", "It is going to rain all afternoon"],
    ["🚨 Your suitcase is missing! Clerk: “Can you describe it?”", "It’s a small black case with a red tag.", "I describe it was black and small.", "I will describing it was a black and small one."],
    ["Your flight is late today. You want to stay longer.", "Could I check out a bit later, please?", "Could I extend my check-in, please?", "Could I make my check-out go more late, please?"],
    ["🚿 There is no hot water! What do you say?", "There’s no hot water. Could you send someone, please?", "The hot water is no have. Please send someone.", "The hot water is no have in my room. Please send someone."],
    ["Waiter: “Are you ready to order?”", "Could I have a few more minutes?", "Can you give to me more time?", "Can you give to me some more times for choosing?"],
    ["You want the salt.", "Could you pass the salt, please?", "Would you mind pass the salt?", "Would you mind to pass for me the salt?"],
    ["Shop assistant: “Can I help you?”", "Yes, I'm looking for a jacket.", "Yes, I look for jacket now.", "Yes, I’m look for a jacket at the moment."],
    ["They ___ dinner right now.", "are having", "had", "were having"],
    ["He ___ for two hours and is still going.", "has been studying", "studied", "was going to study"],
    ["I ___ when you called.", "was sleeping", "slept", "have been sleeping"],
    ["Look! It ___.", "is snowing", "snowed", "has been snowed"],
    ["At eight last night, we ___ television.", "were watching", "watch", "have been watching"],
    ["She ___ a new bike right now.", "is riding", "rode", "has been ridden"],
    ["They ___ TV when I arrived.", "were watching", "watch", "have been watching"],
    ["I ___ that movie three times so far.", "have seen", "saw", "had been seeing"],
    ["He ___ his homework yet.", "hasn't finished", "not finished", "doesn't finished"],
    ["By next June, she ___ here for ten years.", "will have worked", "works", "has been working"]
  ];

  const plain = s => String(s).replace(/[’‘]/g, "'").trim();
  let applied = 0;

  Object.values(window.GAME_DATA || {}).filter(Array.isArray).forEach(bank => bank.forEach(q => {
    const options = q && (q.options || q.opts);
    if (!Array.isArray(options)) return;

    FIXES.forEach(([prompt, answer, from, to]) => {
      if (plain(q.prompt || q.q) !== plain(prompt) ||
          plain(q.answer ?? q.ans ?? options[q.correctOptionIndex]) !== plain(answer)) return;

      const i = options.findIndex(o => plain(o) === plain(from));
      if (i >= 0) {
        options[i] = to;
        applied++;
      }
    });
  }));

  window.CONTENT_FIXES = { rows: FIXES.length, applied };
})();

/* Advanced Survival Trip: the old wrong replies were also acceptable.
   Each new one has a clear fault. */
(() => {
  const WRONG = {
    "Your manager proposes a deadline": ["That date is impossible, and whoever chose it did not think.", "Yes, no problem at all, everything will certainly be finished."],
    "A colleague repeatedly interrupts": ["Can you be quiet until I have completely finished?", "Never mind, my point was probably not worth hearing."],
    "You want a professor to reconsider": ["You marked this wrongly, so please change it today.", "I need a higher grade, so could you just add some points?"],
    "A hotel guest is upset": ["You must have booked the wrong room yourself.", "That is the computer’s fault, so there is nothing I can do."],
    "decline an additional assignment": ["That is not my problem. Ask somebody else.", "Sure, I’ll have it all done today, on top of everything else."],
    "final stage of a technical explanation": ["You explained that badly. Start again.", "Yes, that is all completely clear, thank you."],
    "client requests a discount": ["No. If you cannot afford it, go somewhere else.", "Of course, I’ll take half off and check whether that’s allowed later."],
    "draft requires substantial revision": ["This is a mess. I can’t believe you sent it.", "It’s perfect, so let’s submit it exactly as it is."]
  };

  (window.GAME_DATA?.survivalTrip || []).forEach(q => {
    const key = Object.keys(WRONG).find(k => q.prompt.includes(k));
    if (key) q.options = [q.answer, ...WRONG[key]];
  });
})();

/* Word Twins: never offer a near-synonym of the answer as a wrong option. */
(() => {
  const GROUPS = [
    ["cut back on", "bring down", "cut down", "slow down"], ["hold up", "put off"], ["give up on", "give up"],
    ["turn down", "throw out", "brush aside"], ["find out", "figure out", "work out", "sort out", "look into", "look over", "read through", "deal with"],
    ["pick out", "pick up"], ["bring up", "point out"], ["stick up for", "back up"], ["pay back", "pay for"],
    ["set off", "get away", "take off"], ["come out", "turn up", "crop up", "bring out", "spring up"],
    ["clear up", "spell out", "get across"], ["help out", "chip in", "team up", "join in"],
    ["put together", "set up", "line up"], ["make up", "come up with"], ["wrap up", "sum up"]
  ];

  window.sameMeaning = (a, b) => GROUPS.some(g => g.includes(a) && g.includes(b));

  // “Look after” means care for, which is not quite “supervise”.
  (window.GAME_DATA?.wordTwins || []).forEach(pair => {
    if (pair[0] === "supervise") pair[1] = "watch over";
  });
})();

/* Evidence Hunter: targeted revisions from the question audit. */
(() => {
  const bank = window.GAME_DATA?.evidenceHunterCAT;
  if (!Array.isArray(bank)) return;

  const revisions = {
    "EH-06": {
      languageNote: "B1 · Interpreting performance metrics.",
      sentences: [
        "The median time needed to close customer-support tickets fell by 30% after a new message system launched.",
        "During the same month, several billing complaints were marked as resolved without a reply to the customer.",
        "The help page also fixed two spelling mistakes."
      ],
      prompt: "Why should managers examine the reported 30% reduction before calling it an improvement?",
      options: [
        "Some tickets may have been closed without actually resolving the complaints",
        "The spelling corrections made the message system slower",
        "A reduction in ticket-closure time always proves customers are happier"
      ],
      correctOptionIndex: 0,
      proofIndex: 1,
      receipt: "The metric records when a ticket is marked closed, not whether the customer's issue was actually resolved. Closing complaints without replies can make the average look better."
    },

    "EH-08": {
      languageNote: "B2 · Sampling bias and missing evidence.",
      sentences: [
        "An opinion piece claims that remote work weakens workplace culture across industries.",
        "Its evidence is an anonymous poll of 40 executives, all of whom manage on-site factory teams; no remote employees were surveyed.",
        "The piece also provides no employee-retention data or direct accounts of workers' experiences."
      ],
      prompt: "Which limitation most directly weakens the claim about remote-work culture?",
      options: [
        "The sample represents on-site managers rather than remote workers, and the piece lacks employee-level evidence",
        "Anonymous polls cannot be used in opinion pieces",
        "Forty respondents is too large a sample for workplace research"
      ],
      correctOptionIndex: 0,
      proofIndex: 1,
      receipt: "The poll represents managers of on-site factory teams, not remote workers. The article also lacks employee-level evidence, such as workers' accounts or retention data, to support its broad claim."
    },

    "EH-10": {
      languageNote: "B2 · Correlation, causation and confounding variables.",
      sentences: [
        "A beach town records more ice-cream sales on days when more swimming accidents are reported.",
        "Those same days are usually hotter, and more people spend time at the beach and in the water.",
        "A report concludes that buying ice cream causes swimming accidents."
      ],
      prompt: "Which missing factor most clearly weakens the report's conclusion?",
      options: [
        "Hot weather may increase both ice-cream sales and the number of people swimming, creating a misleading association",
        "Ice cream is usually sold in different flavours during summer",
        "Swimming accidents are never recorded on hot days"
      ],
      correctOptionIndex: 0,
      proofIndex: 1,
      receipt: "Hot weather is a plausible confounding factor: it can increase ice-cream purchases and the number of people swimming. The association alone does not show that buying ice cream causes accidents."
    },

    "EH-11": {
      languageNote: "C1 · Confounding variables in observational research.",
      sentences: [
        "An observational study found lower one-year hospital readmission rates among adults who owned dogs.",
        "Before the study period, dog owners were on average twelve years younger and more physically active than non-owners.",
        "The researchers did not adjust for these baseline differences in their analysis."
      ],
      prompt: "Why can't the study attribute the lower readmission rate to dog ownership alone?",
      options: [
        "Age and pre-existing activity levels may explain some or all of the difference",
        "The hospital used identical discharge instructions for both groups",
        "Readmission rates cannot be compared over a one-year period"
      ],
      correctOptionIndex: 0,
      proofIndex: 1,
      receipt: "Age and activity differences existed before the study period and were not adjusted for. These factors could partly account for the association, so the result does not establish that dog ownership caused fewer readmissions."
    }
  };

  let applied = 0;

  bank.forEach(q => {
    const revision = revisions[q.id];
    if (!revision) return;

    Object.assign(q, revision);
    applied++;
  });

  window.EVIDENCE_HUNTER_REPAIRS = {
    expected: Object.keys(revisions).length,
    applied
  };
})();
