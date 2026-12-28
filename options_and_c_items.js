/* Harder options and extra C1-C2 items (draft). */
(() => {
  const D = window.GAME_DATA;
  const wrong = {
 "Window or aisle": [
  "Yes, an aisle seat I want.",
  "By the aisle I came, please."
 ],
 "pack your bags yourself": [
  "Yes, I packed it by myself bag.",
  "Yes, I have packed them tomorrow."
 ],
 "purpose of your visit": [
  "I’m here since a conference.",
  "I visit for attending of conference."
 ],
 "How long are you staying": [
  "Since five days.",
  "Five days ago."
 ],
 "opening your bag": [
  "Yes, of course I would mind.",
  "No, I don’t open. Here you are."
 ],
 "Chicken or fish": [
  "Yes, please, I would.",
  "I’m liking the fish, please."
 ],
 "describe it": [
  "It’s a black small case with red tag.",
  "I describe it was black and small."
 ],
 "have a reservation": [
  "Yes, I have reserved by the name Riefky.",
  "Yes, my reservation name is under Riefky."
 ],
 "How will you be paying": [
  "I pay with credit card yesterday.",
  "By the credit card, if you like it."
 ],
 "need a taxi": [
  "Could you call to me a cab, please?",
  "Would you mind to get me a cab?"
 ],
 "stay longer": [
  "Could I check out more late, please?",
  "Could I extend my check-in, please?"
 ],
 "room is too noisy": [
  "Sorry to trouble you, but could I change the room’s?",
  "Sorry for trouble, can you exchange me a room?"
 ],
 "Enjoy your stay": [
  "Thank you, same to you stay.",
  "You’re welcome very much."
 ],
 "no hot water": [
  "There’s not hot water. Could you send someone?",
  "The hot water is no have. Please send someone."
 ],
 "ready to order": [
  "Could I have few more minute?",
  "Can you give to me more time?"
 ],
 "like your steak": [
  "I’d like it very much, thanks.",
  "Medium cooking, if you like."
 ],
 "want the salt": [
  "Could you pass me to the salt?",
  "Would you mind pass the salt?"
 ],
 "like some more": [
  "No, thanks you. It was delicious.",
  "No, I’m not. It was delicious."
 ],
 "ready to pay": [
  "Could we have the receipt to pay it?",
  "Could we paying the check, please?"
 ],
 "Thanks for coming": [
  "Thank you for invite me.",
  "You’re welcome to invite me."
 ],
 "spill juice": [
  "I’m so sorry. Can I help to cleaning it?",
  "Excuse me, the juice has spilled itself."
 ],
 "hear the clerk": [
  "Sorry, could you say me that again?",
  "Pardon, can you repeating it, please?"
 ],
 "pay by card in a shop": [
  "Can I pay with a card’s, please?",
  "May I to pay by card?"
 ],
 "lost and want the station": [
  "Excuse me, how I can get to the station?",
  "Excuse me, where does the station?"
 ],
 "thanks you for your help": [
  "You’re welcomed.",
  "Yes, please."
 ],
 "doctor at your hotel": [
  "Could you call to a doctor, please?",
  "Would you mind to call a doctor?"
 ],
 "colleague offers coffee": [
  "No, thank you. I’m find.",
  "No, thanks you. I’m not wanting."
 ],
 "like to drink": [
  "I like a glass of water every day.",
  "A glass of water, if you like."
 ],
 "Can I help you": [
  "Yes, I’m looking a jacket.",
  "Yes, I look for jacket now."
 ],
 "Someone says": [
  "You’re welcoming.",
  "Yes, thank you too much."
 ],
 "your name": [
  "My name’s called Sarah.",
  "I call Sarah."
 ],
 "need the restroom": [
  "Excuse me, where the restroom is?",
  "Excuse me, where can I to find the restroom?"
 ],
 "late for a meeting": [
  "Sorry I’m lately. The traffic was bad.",
  "Sorry to be late. The traffic is bad yesterday."
 ],
 "your bill": [
  "Thank you. Can I pay with card’s?",
  "Thank you. May I paying by card?"
 ],
 "didn’t hear what": [
  "Sorry, could you repeat me?",
  "Sorry, can you say it one time more?"
 ]
};
  const plain = s => s.replace(/[’‘]/g, "'");
  D.survivalTrip.forEach(q => {
    const key = Object.keys(wrong).find(k => plain(q.prompt).includes(plain(k)));
    if (key) q.options = [q.answer, ...wrong[key]];
  });
  // Replace the muddled umbrella reasoning item.
  D.evidenceHunterCAT.forEach(c => {
    if (!c.sentences[0].startsWith("Whenever Mara")) return;
    Object.assign(c, {
      sentences: ["Students who attend the optional revision class score higher on average.", "The class is held after school and nobody is required to go.", "Those who attend already had higher marks the previous term."],
      prompt: "Why can't the higher scores be credited to the class alone?",
      options: ["Stronger students may be choosing to attend", "Optional classes always lower motivation", "The class is held after school"],
      correctOptionIndex: 0,
      receipt: "Those who attend were already ahead, so self-selection may explain the gap."
    });
  });
  D.sentenceRescue.push(
    {"prompt": "Much as I admire her work, ___.", "answer": "I can't endorse this conclusion", "options": ["I can't endorse this conclusion", "so I endorse this conclusion", "I therefore endorse every part of it"], "why": "'Much as' introduces a concession.", "level": "C1-C2"},
    {"prompt": "The policy reduced traffic, ___ at the cost of local trade.", "answer": "albeit", "options": ["albeit", "despite", "whereas"], "why": "'Albeit' can introduce a phrase without a verb.", "level": "C1-C2"},
    {"prompt": "___ the evidence, the committee deferred its decision.", "answer": "In the absence of", "options": ["In the absence of", "In spite", "Owing"], "why": "'In the absence of' means without.", "level": "C1-C2"},
    {"prompt": "The data are suggestive; ___, they fall short of proof.", "answer": "even so", "options": ["even so", "hence", "likewise"], "why": "The second clause limits the first.", "level": "C1-C2"},
    {"prompt": "She will sign, ___ the terms remain unchanged.", "answer": "provided that", "options": ["provided that", "lest", "whereby"], "why": "'Provided that' states a condition.", "level": "C1-C2"},
    {"prompt": "He spoke quietly ___ he should wake the baby.", "answer": "lest", "options": ["lest", "unless", "whereas"], "why": "'Lest' means for fear that.", "level": "C1-C2"},
    {"prompt": "The firm cut costs, ___ it could survive the downturn.", "answer": "thereby ensuring that", "options": ["thereby ensuring that", "notwithstanding", "whereby ensured"], "why": "A participle clause shows the result.", "level": "C1-C2"},
    {"prompt": "___ the merits of the plan, it cannot be funded this year.", "answer": "Whatever", "options": ["Whatever", "However", "Despite of"], "why": "'Whatever' plus a noun means regardless of.", "level": "C1-C2"}
  );
  D.survivalTrip.push(
    {"prompt": "A reviewer praised your report but missed its main point. You reply.", "answer": "Thank you. I may not have made the central argument clear enough.", "options": ["Thank you. I may not have made the central argument clear enough.", "Thank you. You seem to have missed the central argument entirely.", "Thank you. I am glad the central argument came across so clearly."], "why": "It corrects without blaming.", "level": "C1-C2"},
    {"prompt": "You want to raise a risk after your team has already celebrated a plan.", "answer": "Before we commit, could we stress-test one assumption?", "options": ["Before we commit, could we stress-test one assumption?", "I hate to say it, but this plan was never going to work.", "No concerns from me, although someone else may have some."], "why": "Constructive and timely.", "level": "C1-C2"},
    {"prompt": "A client's request falls outside the agreed contract.", "answer": "We can certainly do that; shall I send a revised quote?", "options": ["We can certainly do that; shall I send a revised quote?", "We can certainly do that at no charge, whatever it takes.", "That is not in the contract, as you ought to know."], "why": "Agrees while protecting the terms.", "level": "C1-C2"},
    {"prompt": "A colleague takes credit for your idea in a meeting.", "answer": "I'm glad that resonated. To build on what I proposed earlier…", "options": ["I'm glad that resonated. To build on what I proposed earlier…", "I'm glad you liked your idea. Do carry on without me.", "That was mine, and everyone here knows what you're doing."], "why": "Reclaims ownership without a fight.", "level": "C1-C2"}
  );
})();

// No proof step where the answer needs two sentences or the stored line is weak.
(() => {
  const D = window.GAME_DATA;
  [10, 13, 20, 23, 30, 37].forEach(i => { if (D.evidenceHunter[i]) delete D.evidenceHunter[i].proof; });
  [4, 12, 14, 19, 21].forEach(i => { if (D.evidenceHunterCAT[i]) delete D.evidenceHunterCAT[i].proofIndex; });
})();