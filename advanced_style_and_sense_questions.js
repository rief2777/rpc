/* Original grammar, modifier and sentence-sense items (B1-C2). */
(() => {
  const D = window.GAME_DATA;
  if (!D) return;
  D.grammarDrill.push(...[
 {
  "prompt": "To pass the interview, (A) confidence (B) is what (C) the coach advised (D) Rudi to build.",
  "sub": "Which part is wrong?",
  "answer": "confidence",
  "options": [
   "confidence",
   "is what",
   "the coach advised",
   "Rudi to build."
  ],
  "why": "Name the person trying to pass right after the phrase.",
  "level": "B1-B2"
 },
 {
  "prompt": "The guard gave (A) only (B) the manager (C) a key to open (D) to the safe.",
  "sub": "Which part is wrong?",
  "answer": "to the safe.",
  "options": [
   "only",
   "the manager",
   "a key to open",
   "to the safe."
  ],
  "why": "A key opens something: drop \"to\".",
  "level": "C1-C2"
 },
 {
  "prompt": "The storm (A) nearly damaged (B) half of (C) the houses (D) in the village.",
  "sub": "Which part is wrong?",
  "answer": "nearly damaged",
  "options": [
   "nearly damaged",
   "half of",
   "the houses",
   "in the village."
  ],
  "why": "\"Nearly\" belongs before \"half\".",
  "level": "C1-C2"
 },
 {
  "prompt": "Looking out the window, (A) the mountains (B) appeared (C) enormous (D) at sunrise.",
  "sub": "Which part is wrong?",
  "answer": "the mountains",
  "options": [
   "the mountains",
   "appeared",
   "enormous",
   "at sunrise."
  ],
  "why": "The mountains were not looking.",
  "level": "B1-B2"
 },
 {
  "prompt": "The cat (A) chased the mouse (B) in the kitchen (C) with a long tail (D) yesterday.",
  "sub": "Which part is wrong?",
  "answer": "with a long tail",
  "options": [
   "chased the mouse",
   "in the kitchen",
   "with a long tail",
   "yesterday."
  ],
  "why": "\"With a long tail\" should sit beside the animal it describes.",
  "level": "B1-B2"
 },
 {
  "prompt": "He bought (A) a jacket (B) from the man (C) with silver buttons (D) on Sunday.",
  "sub": "Which part is wrong?",
  "answer": "with silver buttons",
  "options": [
   "a jacket",
   "from the man",
   "with silver buttons",
   "on Sunday."
  ],
  "why": "The buttons are on the jacket, not the man.",
  "level": "B1-B2"
 },
 {
  "prompt": "The camp teaches three skills: (A) to swim, (B) to climb, and (C) reading maps (D) safely.",
  "sub": "Which part is wrong?",
  "answer": "reading maps",
  "options": [
   "to swim,",
   "to climb, and",
   "reading maps",
   "safely."
  ],
  "why": "Use \"to read maps\".",
  "level": "B1-B2"
 },
 {
  "prompt": "The witness said, (A) ‘I heard him (B) shout, “Stop!’” (C) and then (D) I ran’.",
  "sub": "Which part is wrong?",
  "answer": "I ran’.",
  "options": [
   "‘I heard him",
   "shout, “Stop!’”",
   "and then",
   "I ran’."
  ],
  "why": "The outer quotation mark should close after \"ran\", inside the full stop.",
  "level": "C1-C2"
 },
 {
  "prompt": "Please send the form (A) to Ms. Tan, (B) MBA (C) before 1 May 2027 (D) at the latest.",
  "sub": "Which part is wrong?",
  "answer": "MBA",
  "options": [
   "to Ms. Tan,",
   "MBA",
   "before 1 May 2027",
   "at the latest."
  ],
  "why": "Close the degree with a comma: \"MBA,\".",
  "level": "C1-C2"
 },
 {
  "prompt": "The course is (A) not only cheap (B) but also (C) saves time (D) for workers.",
  "sub": "Which part is wrong?",
  "answer": "saves time",
  "options": [
   "not only cheap",
   "but also",
   "saves time",
   "for workers."
  ],
  "why": "Use an adjective to match \"cheap\".",
  "level": "B1-B2"
 },
 {
  "prompt": "The charity hopes (A) to both (B) feed families (C) and educating (D) children.",
  "sub": "Which part is wrong?",
  "answer": "and educating",
  "options": [
   "to both",
   "feed families",
   "and educating",
   "children."
  ],
  "why": "Use \"educate\" to match \"feed\".",
  "level": "B1-B2"
 },
 {
  "prompt": "The judge asked (A) whether the witness (B) had arrived, (C) had sworn the oath, (D) and to sit down.",
  "sub": "Which part is wrong?",
  "answer": "and to sit down.",
  "options": [
   "whether the witness",
   "had arrived,",
   "had sworn the oath,",
   "and to sit down."
  ],
  "why": "Keep every part a \"had\" clause.",
  "level": "C1-C2"
 },
 {
  "prompt": "(A) Owing to the fact that (B) the lift (C) was broken, (D) we used the stairs.",
  "sub": "Which part is wrong?",
  "answer": "Owing to the fact that",
  "options": [
   "Owing to the fact that",
   "the lift",
   "was broken,",
   "we used the stairs."
  ],
  "why": "\"Because\" says this in one word.",
  "level": "B1-B2"
 },
 {
  "prompt": "(A) In my own view, (B) I think (C) the schedule (D) is realistic.",
  "sub": "Which part is wrong?",
  "answer": "In my own view,",
  "options": [
   "In my own view,",
   "I think",
   "the schedule",
   "is realistic."
  ],
  "why": "\"In my own view\" repeats \"I think\".",
  "level": "B1-B2"
 },
 {
  "prompt": "(A) The reason why (B) sales fell (C) is because (D) prices rose.",
  "sub": "Which part is wrong?",
  "answer": "is because",
  "options": [
   "The reason why",
   "sales fell",
   "is because",
   "prices rose."
  ],
  "why": "Write \"is that\".",
  "level": "C1-C2"
 },
 {
  "prompt": "(A) At the present moment in time, (B) the library (C) is not (D) lending laptops.",
  "sub": "Which part is wrong?",
  "answer": "At the present moment in time,",
  "options": [
   "At the present moment in time,",
   "the library",
   "is not",
   "lending laptops."
  ],
  "why": "\"Currently\" or \"now\" is enough.",
  "level": "B1-B2"
 },
 {
  "prompt": "(A) In spite of the fact that (B) the queue (C) was long, (D) we waited.",
  "sub": "Which part is wrong?",
  "answer": "In spite of the fact that",
  "options": [
   "In spite of the fact that",
   "the queue",
   "was long,",
   "we waited."
  ],
  "why": "\"Although\" is enough.",
  "level": "B1-B2"
 },
 {
  "prompt": "When the coach met (A) the captain, (B) he said (C) that he (D) would resign.",
  "sub": "Which part is wrong?",
  "answer": "that he",
  "options": [
   "the captain,",
   "he said",
   "that he",
   "would resign."
  ],
  "why": "It is unclear who \"he\" is.",
  "level": "C1-C2"
 },
 {
  "prompt": "(A) The school (B) has updated (C) their (D) timetable.",
  "sub": "Which part is wrong?",
  "answer": "their",
  "options": [
   "The school",
   "has updated",
   "their",
   "timetable."
  ],
  "why": "In formal English, one institution takes \"its\".",
  "level": "B1-B2"
 },
 {
  "prompt": "Every member (A) of the two teams (B) is required (C) to bring (D) theirs own badge.",
  "sub": "Which part is wrong?",
  "answer": "theirs own badge.",
  "options": [
   "of the two teams",
   "is required",
   "to bring",
   "theirs own badge."
  ],
  "why": "\"Their own owns\" is not a noun phrase.",
  "level": "C1-C2"
 }
]);
  D.sentenceRescue.push(...[
 {
  "prompt": "The ticket was costly. ___, every seat was sold.",
  "sub": "Choose the best linking word.",
  "answer": "Nevertheless",
  "options": [
   "Nevertheless",
   "Consequently",
   "Similarly"
  ],
  "why": "The linker must match how the two ideas relate.",
  "level": "B1-B2"
 },
 {
  "prompt": "Our team rehearsed for weeks. ___, the show ran smoothly.",
  "sub": "Choose the best linking word.",
  "answer": "As a result",
  "options": [
   "As a result",
   "On the other hand",
   "Instead"
  ],
  "why": "The linker must match how the two ideas relate.",
  "level": "B1-B2"
 },
 {
  "prompt": "The hostel offers free breakfast. ___, it lends bicycles.",
  "sub": "Choose the best linking word.",
  "answer": "In addition",
  "options": [
   "In addition",
   "However",
   "Otherwise"
  ],
  "why": "The linker must match how the two ideas relate.",
  "level": "B1-B2"
 },
 {
  "prompt": "The phone is light. ___, its battery drains quickly.",
  "sub": "Choose the best linking word.",
  "answer": "However",
  "options": [
   "However",
   "Therefore",
   "Moreover"
  ],
  "why": "The linker must match how the two ideas relate.",
  "level": "B1-B2"
 },
 {
  "prompt": "The bridge is under repair. ___, drivers must use the ferry.",
  "sub": "Choose the best linking word.",
  "answer": "Therefore",
  "options": [
   "Therefore",
   "Nevertheless",
   "For instance"
  ],
  "why": "The linker must match how the two ideas relate.",
  "level": "B1-B2"
 },
 {
  "prompt": "Owing to the fact that the power went out. We ended class.",
  "sub": "Pick the cleanest way to join the sentences.",
  "answer": "Because the power went out, we ended class.",
  "options": [
   "Because the power went out, we ended class.",
   "Because the power went out. We ended class.",
   "Due to the power went out, we ended class."
  ],
  "why": "Join clauses with correct punctuation and a fitting link.",
  "level": "B1-B2"
 },
 {
  "prompt": "The reason she resigned was because of the fact that she moved.",
  "sub": "Pick the clearest version.",
  "answer": "She resigned because she moved.",
  "options": [
   "She resigned because she moved.",
   "The reason she resigned was because she moved.",
   "She resigned, the reason being because she moved."
  ],
  "why": "Say it once and make clear who is meant.",
  "level": "B1-B2"
 },
 {
  "prompt": "Personally, I myself feel that the rule is unfair.",
  "sub": "Pick the clearest version.",
  "answer": "I think the rule is unfair.",
  "options": [
   "I think the rule is unfair.",
   "Personally, I feel the rule is unfair to me myself.",
   "I myself personally think the rule is unfair."
  ],
  "why": "Say it once and make clear who is meant.",
  "level": "B1-B2"
 },
 {
  "prompt": "The baby was wrapped in a blanket. She slept soundly.",
  "sub": "Pick the cleanest combination.",
  "answer": "Wrapped in a blanket, the baby slept soundly.",
  "options": [
   "Wrapped in a blanket, the baby slept soundly.",
   "Wrapped in a blanket, sleep came soundly to the baby.",
   "The baby slept soundly wrapping in a blanket."
  ],
  "why": "Keep modifiers beside what they describe and lists parallel.",
  "level": "B1-B2"
 },
 {
  "prompt": "The bird sang loudly. It was perched on the roof.",
  "sub": "Pick the cleanest combination.",
  "answer": "Perched on the roof, the bird sang loudly.",
  "options": [
   "Perched on the roof, the bird sang loudly.",
   "The bird sang loudly on perched the roof.",
   "Perched on the roof, loud singing came from the bird."
  ],
  "why": "Keep modifiers beside what they describe and lists parallel.",
  "level": "B1-B2"
 },
 {
  "prompt": "When Dina phoned her aunt, she said she was ill.",
  "sub": "Pick the clearest version.",
  "answer": "When Dina phoned her aunt, Dina said that she herself was ill.",
  "options": [
   "When Dina phoned her aunt, Dina said that she herself was ill.",
   "When phoning her aunt, she said that she was ill.",
   "Dina phoned her aunt when she said she was ill."
  ],
  "why": "Say it once and make clear who is meant.",
  "level": "C1-C2"
 },
 {
  "prompt": "He likes hiking. He likes fishing. He likes to camp.",
  "sub": "Pick the cleanest combination.",
  "answer": "He likes hiking, fishing, and camping.",
  "options": [
   "He likes hiking, fishing, and camping.",
   "He likes hiking, fishing, and to camp.",
   "He likes to hike, fishing, and camping."
  ],
  "why": "Keep modifiers beside what they describe and lists parallel.",
  "level": "B1-B2"
 },
 {
  "prompt": "The system will cut costs. It will save time. It will reduce errors.",
  "sub": "Pick the cleanest combination.",
  "answer": "The system will cut costs, save time, and reduce errors.",
  "options": [
   "The system will cut costs, save time, and reduce errors.",
   "The system will cut costs, saving time, and reduce errors.",
   "The system will cut costs, save time, and fewer errors."
  ],
  "why": "Keep modifiers beside what they describe and lists parallel.",
  "level": "B1-B2"
 }
]);
})();
