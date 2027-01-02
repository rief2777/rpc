/* Longer wrong options, so the right answer can't be guessed from its length.
   Each row: [question, right answer, wrong option to replace, replacement]. Loaded after the question files. */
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
    // Some banks use prompt/answer/options, older ones q/ans/opts.
    const options = q && (q.options || q.opts);
    if (!Array.isArray(options)) return;
    FIXES.forEach(([prompt, answer, from, to]) => {
      if (plain(q.prompt || q.q) !== plain(prompt) || plain(q.answer ?? q.ans ?? options[q.correctOptionIndex]) !== plain(answer)) return;
      const i = options.findIndex(o => plain(o) === plain(from));
      if (i >= 0) { options[i] = to; applied++; }
    });
  }));
  window.CONTENT_FIXES = { rows: FIXES.length, applied };
})();

/* Advanced Survival Trip: the old wrong replies were also acceptable. Each new one has a clear fault. */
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
  (window.GAME_DATA?.wordTwins || []).forEach(pair => { if (pair[0] === "supervise") pair[1] = "watch over"; });
})();
