/* Original grammar, modifier and sentence-sense items (B1-C2). */
(() => {
  const D = window.GAME_DATA;
  if (!D) return;
  D.grammarDrill.push(...[
 {
  "prompt": "(A) We booked the hotel, (B) however (C) the flight was (D) cancelled that night.",
  "sub": "Which part is wrong?",
  "answer": "however",
  "options": [
   "We booked the hotel,",
   "however",
   "the flight was",
   "cancelled that night."
  ],
  "why": "\"However\" cannot join two sentences with only commas.",
  "level": "B1-B2"
 },
 {
  "prompt": "The shop sells (A) pens, paper, (B) folders; and (C) glue (D) for school projects.",
  "sub": "Which part is wrong?",
  "answer": "folders; and",
  "options": [
   "pens, paper,",
   "folders; and",
   "glue",
   "for school projects."
  ],
  "why": "Simple lists take commas, not semicolons.",
  "level": "B1-B2"
 },
 {
  "prompt": "The award (A) went to (B) Dewi Lestari MA, (C) who finished her studies (D) on 3 June 2019.",
  "sub": "Which part is wrong?",
  "answer": "Dewi Lestari MA,",
  "options": [
   "went to",
   "Dewi Lestari MA,",
   "who finished her studies",
   "on 3 June 2019."
  ],
  "why": "Set off a degree after a name with commas.",
  "level": "B1-B2"
 },
 {
  "prompt": "The host asked, (A) “Would anyone (B) like another (C) slice of cake”? (D) No one moved.",
  "sub": "Which part is wrong?",
  "answer": "slice of cake”?",
  "options": [
   "“Would anyone",
   "like another",
   "slice of cake”?",
   "No one moved."
  ],
  "why": "The question mark belongs inside the quotation marks.",
  "level": "B1-B2"
 },
 {
  "prompt": "The road was flooded, (A) consequently (B) we took (C) the longer (D) route home.",
  "sub": "Which part is wrong?",
  "answer": "consequently",
  "options": [
   "consequently",
   "we took",
   "the longer",
   "route home."
  ],
  "why": "\"Consequently\" needs a semicolon or full stop before it.",
  "level": "B1-B2"
 },
 {
  "prompt": "(A) Who’s bicycle (B) is that (C) leaning (D) against the fence?",
  "sub": "Which part is wrong?",
  "answer": "Who’s bicycle",
  "options": [
   "Who’s bicycle",
   "is that",
   "leaning",
   "against the fence?"
  ],
  "why": "Use \"whose\" for possession.",
  "level": "B1-B2"
 },
 {
  "prompt": "On holiday we saw temples, (A) markets, and (B) to visit (C) a volcano (D) near the coast.",
  "sub": "Which part is wrong?",
  "answer": "to visit",
  "options": [
   "markets, and",
   "to visit",
   "a volcano",
   "near the coast."
  ],
  "why": "Keep list items in the same form.",
  "level": "B1-B2"
 },
 {
  "prompt": "Cycling home, (A) the rain (B) soaked (C) my books (D) completely.",
  "sub": "Which part is wrong?",
  "answer": "the rain",
  "options": [
   "the rain",
   "soaked",
   "my books",
   "completely."
  ],
  "why": "The rain was not cycling.",
  "level": "B1-B2"
 },
 {
  "prompt": "Wrapped in newspaper, (A) the man (B) carried the vase (C) to the car (D) carefully.",
  "sub": "Which part is wrong?",
  "answer": "the man",
  "options": [
   "the man",
   "carried the vase",
   "to the car",
   "carefully."
  ],
  "why": "The vase, not the man, was wrapped.",
  "level": "B1-B2"
 },
 {
  "prompt": "He delivered flowers (A) to the woman (B) in a plastic pot (C) who lived (D) next door.",
  "sub": "Which part is wrong?",
  "answer": "in a plastic pot",
  "options": [
   "to the woman",
   "in a plastic pot",
   "who lived",
   "next door."
  ],
  "why": "The pot describes the flowers, not the woman.",
  "level": "C1-C2"
 },
 {
  "prompt": "(A) She almost read (B) the report (C) for three hours (D) without a break.",
  "sub": "Which part is wrong?",
  "answer": "She almost read",
  "options": [
   "She almost read",
   "the report",
   "for three hours",
   "without a break."
  ],
  "why": "\"Almost\" belongs before \"three hours\".",
  "level": "C1-C2"
 },
 {
  "prompt": "My brother enjoys (A) cooking, (B) gardening, and (C) to paint (D) at weekends.",
  "sub": "Which part is wrong?",
  "answer": "to paint",
  "options": [
   "cooking,",
   "gardening, and",
   "to paint",
   "at weekends."
  ],
  "why": "Use \"painting\" to match.",
  "level": "B1-B2"
 },
 {
  "prompt": "A good nurse needs (A) calm, (B) empathy, and (C) being precise (D) with medicine.",
  "sub": "Which part is wrong?",
  "answer": "being precise",
  "options": [
   "calm,",
   "empathy, and",
   "being precise",
   "with medicine."
  ],
  "why": "Use the noun \"precision\".",
  "level": "B1-B2"
 },
 {
  "prompt": "Our new manager is (A) fair, (B) punctual, and (C) has patience (D) with beginners.",
  "sub": "Which part is wrong?",
  "answer": "has patience",
  "options": [
   "fair,",
   "punctual, and",
   "has patience",
   "with beginners."
  ],
  "why": "Use the adjective \"patient\".",
  "level": "B1-B2"
 },
 {
  "prompt": "The app will (A) track spending, (B) send alerts, and (C) suggesting (D) a budget.",
  "sub": "Which part is wrong?",
  "answer": "suggesting",
  "options": [
   "track spending,",
   "send alerts, and",
   "suggesting",
   "a budget."
  ],
  "why": "Use the base verb \"suggest\".",
  "level": "B1-B2"
 },
 {
  "prompt": "(A) Neither of the drivers (B) were (C) aware of (D) the detour.",
  "sub": "Which part is wrong?",
  "answer": "were",
  "options": [
   "Neither of the drivers",
   "were",
   "aware of",
   "the detour."
  ],
  "why": "\"Neither of\" takes a singular verb in formal English.",
  "level": "B1-B2"
 },
 {
  "prompt": "(A) Each of the rooms (B) have (C) a small (D) balcony.",
  "sub": "Which part is wrong?",
  "answer": "have",
  "options": [
   "Each of the rooms",
   "have",
   "a small",
   "balcony."
  ],
  "why": "\"Each\" is singular.",
  "level": "B1-B2"
 },
 {
  "prompt": "(A) The number of visitors (B) have (C) grown (D) steadily.",
  "sub": "Which part is wrong?",
  "answer": "have",
  "options": [
   "The number of visitors",
   "have",
   "grown",
   "steadily."
  ],
  "why": "\"The number of\" is singular.",
  "level": "B1-B2"
 },
 {
  "prompt": "(A) A number of shops (B) was (C) closed (D) yesterday.",
  "sub": "Which part is wrong?",
  "answer": "was",
  "options": [
   "A number of shops",
   "was",
   "closed",
   "yesterday."
  ],
  "why": "\"A number of\" is plural.",
  "level": "B1-B2"
 },
 {
  "prompt": "(A) The box of old letters (B) are (C) in the (D) attic.",
  "sub": "Which part is wrong?",
  "answer": "are",
  "options": [
   "The box of old letters",
   "are",
   "in the",
   "attic."
  ],
  "why": "The subject is \"box\".",
  "level": "B1-B2"
 },
 {
  "prompt": "Having packed the bags, (A) the taxi (B) arrived (C) before we could (D) sit down.",
  "sub": "Which part is wrong?",
  "answer": "the taxi",
  "options": [
   "the taxi",
   "arrived",
   "before we could",
   "sit down."
  ],
  "why": "The taxi did not pack the bags.",
  "level": "B1-B2"
 }
]);
  D.sentenceRescue.push(...[
 {
  "prompt": "I planned to study. I scrolled my phone all evening.",
  "sub": "Pick the cleanest way to join the sentences.",
  "answer": "I planned to study, but I scrolled my phone all evening.",
  "options": [
   "I planned to study, but I scrolled my phone all evening.",
   "I planned to study, I scrolled my phone all evening.",
   "I planned to study but, scrolling my phone all evening."
  ],
  "why": "Join clauses with correct punctuation and a fitting link.",
  "level": "B1-B2"
 },
 {
  "prompt": "The shop was closed. We bought food online.",
  "sub": "Pick the cleanest way to join the sentences.",
  "answer": "The shop was closed; therefore, we bought food online.",
  "options": [
   "The shop was closed; therefore, we bought food online.",
   "The shop was closed, therefore, we bought food online.",
   "The shop was closed therefore; we bought food online."
  ],
  "why": "Join clauses with correct punctuation and a fitting link.",
  "level": "B1-B2"
 },
 {
  "prompt": "The hill was steep. He cycled to the top.",
  "sub": "Pick the cleanest way to join the sentences.",
  "answer": "The hill was steep; nevertheless, he cycled to the top.",
  "options": [
   "The hill was steep; nevertheless, he cycled to the top.",
   "The hill was steep, nevertheless he cycled to the top.",
   "The hill was steep; because he cycled to the top."
  ],
  "why": "Join clauses with correct punctuation and a fitting link.",
  "level": "B1-B2"
 },
 {
  "prompt": "I packed three items. They were a map, a torch, and water.",
  "sub": "Pick the cleanest way to join the sentences.",
  "answer": "I packed three items: a map, a torch, and water.",
  "options": [
   "I packed three items: a map, a torch, and water.",
   "I packed three items; a map, a torch, and water.",
   "I packed: three items, a map, a torch, and water."
  ],
  "why": "Join clauses with correct punctuation and a fitting link.",
  "level": "B1-B2"
 },
 {
  "prompt": "The club has two rules. Arrive early and listen.",
  "sub": "Pick the cleanest way to join the sentences.",
  "answer": "The club has two rules: arrive early and listen.",
  "options": [
   "The club has two rules: arrive early and listen.",
   "The club has two rules, arrive early, and listen.",
   "The club has two rules; arrive early: and listen."
  ],
  "why": "Join clauses with correct punctuation and a fitting link.",
  "level": "B1-B2"
 },
 {
  "prompt": "Raka stood up. He said the room was too hot.",
  "sub": "Pick the cleanest way to punctuate the quote.",
  "answer": "“I’m stepping out,” Raka said, “because this room is too hot.”",
  "options": [
   "“I’m stepping out,” Raka said, “because this room is too hot.”",
   "“I’m stepping out”, Raka said “because this room is too hot”.",
   "“I’m stepping out, Raka said, because this room is too hot.”"
  ],
  "why": "Commas and end marks go inside the quotation marks.",
  "level": "C1-C2"
 },
 {
  "prompt": "Sinta wanted to know if the library was open.",
  "sub": "Pick the cleanest way to punctuate the quote.",
  "answer": "Sinta asked, “Is the library open?”",
  "options": [
   "Sinta asked, “Is the library open?”",
   "Sinta asked, “Is the library open”?",
   "Sinta asked “is the library open.”?"
  ],
  "why": "Commas and end marks go inside the quotation marks.",
  "level": "B1-B2"
 },
 {
  "prompt": "The dog was soaked in rain. It shook itself on the sofa.",
  "sub": "Pick the cleanest combination.",
  "answer": "Soaked in rain, the dog shook itself on the sofa.",
  "options": [
   "Soaked in rain, the dog shook itself on the sofa.",
   "Soaked in rain, the sofa was where the dog shook itself.",
   "The dog shook itself on the sofa soaked in rain."
  ],
  "why": "Keep modifiers beside what they describe and lists parallel.",
  "level": "B1-B2"
 },
 {
  "prompt": "The parcel was sent without a stamp. It never arrived.",
  "sub": "Pick the cleanest combination.",
  "answer": "Sent without a stamp, the parcel never arrived.",
  "options": [
   "Sent without a stamp, the parcel never arrived.",
   "Sent without a stamp, we never saw the parcel arrive.",
   "The parcel never arrived, sending without a stamp."
  ],
  "why": "Keep modifiers beside what they describe and lists parallel.",
  "level": "C1-C2"
 },
 {
  "prompt": "The workshop covers budgeting. It covers saving. It covers investing.",
  "sub": "Pick the cleanest combination.",
  "answer": "The workshop covers budgeting, saving, and investing.",
  "options": [
   "The workshop covers budgeting, saving, and investing.",
   "The workshop covers budgeting, saving, and how to invest.",
   "The workshop covers budget, saving, and to invest."
  ],
  "why": "Keep modifiers beside what they describe and lists parallel.",
  "level": "B1-B2"
 },
 {
  "prompt": "He is calm. He is honest. He is careful.",
  "sub": "Pick the cleanest combination.",
  "answer": "He is calm, honest, and careful.",
  "options": [
   "He is calm, honest, and careful.",
   "He is calm, honest, and has care.",
   "He is calm, is honest, careful."
  ],
  "why": "Keep modifiers beside what they describe and lists parallel.",
  "level": "B1-B2"
 }
]);
})();
