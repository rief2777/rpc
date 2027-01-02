
/* =====================================================================
   A1–A2 Evidence Hunter Bank
   Simple 2–3 sentence readings with obvious proof lines.
   ===================================================================== */
(() => {
  const D = window.GAME_DATA;
  if (!D) return;

  const easy = [
    {
      id: "EH-A1-01",
      topic: "Daily Life",
      difficulty: 0.65,
      level: "A1-A2",
      languageNote: "A1 · Present simple · Basic place & action.",
      sentences: [
        "Tom is a baker.",
        "He starts work at 4 a.m. every day.",
        "He makes bread for the town."
      ],
      prompt: "Why does Tom wake up very early?",
      options: [
        "Because he makes bread for the town",
        "Because he likes to watch the sunrise",
        "Because he is a teacher"
      ],
      correctOptionIndex: 0,
      proofIndex: 1,
      receipt: "He starts work at 4 a.m. every day, and he makes bread for the town."
    },
    {
      id: "EH-A1-02",
      topic: "School",
      difficulty: 0.70,
      level: "A1-A2",
      languageNote: "A1 · Present simple · School routine.",
      sentences: [
        "Anna's class starts at 8:00.",
        "She leaves home at 7:30.",
        "She walks to school with her brother."
      ],
      prompt: "How does Anna get to school?",
      options: [
        "She walks with her brother",
        "She takes the bus",
        "She rides a bicycle"
      ],
      correctOptionIndex: 0,
      proofIndex: 2,
      receipt: "The passage says that Anna walks to school with her brother."
    },
    {
      id: "EH-A1-03",
      topic: "Weather",
      difficulty: 0.75,
      level: "A1-A2",
      languageNote: "A1 · Present simple · Weather.",
      sentences: [
        "It is raining outside.",
        "Mia takes her umbrella to work.",
        "She does not want to get wet."
      ],
      prompt: "Why does Mia take her umbrella?",
      options: [
        "She does not want to get wet in the rain",
        "It is sunny outside",
        "She likes the color blue"
      ],
      correctOptionIndex: 0,
      proofIndex: 0,
      receipt: "It is raining outside."
    },
    {
      id: "EH-A1-04",
      topic: "Food",
      difficulty: 0.80,
      level: "A1-A2",
      languageNote: "A2 · Simple past · Cause and choice.",
      sentences: [
        "The soup was too hot.",
        "Ben waited five minutes before he ate it.",
        "He added a little salt."
      ],
      prompt: "Why did Ben wait five minutes?",
      options: [
        "Because the soup was too hot",
        "Because he was not hungry",
        "Because the soup was too cold"
      ],
      correctOptionIndex: 0,
      proofIndex: 0,
      receipt: "The soup was too hot."
    },
    {
      id: "EH-A1-05",
      topic: "Animal",
      difficulty: 0.85,
      level: "A1-A2",
      languageNote: "A2 · Present simple · Basic inference.",
      sentences: [
        "A stray dog sits near the market every morning.",
        "People give it bread and water.",
        "The dog is very friendly."
      ],
      prompt: "Why does the dog sit near the market?",
      options: [
        "People give it food there",
        "The dog is lost",
        "The dog is afraid"
      ],
      correctOptionIndex: 0,
      proofIndex: 1,
      receipt: "People give it bread and water."
    },
    {
      id: "EH-A1-06",
      topic: "Hobbies",
      difficulty: 0.90,
      level: "A1-A2",
      languageNote: "A2 · Present simple · Preference + reason.",
      sentences: [
        "Lena plays the guitar after school.",
        "She likes music more than TV.",
        "She wants to join the school band."
      ],
      prompt: "What does Lena want to do?",
      options: [
        "Join the school band",
        "Stop playing guitar",
        "Watch more TV"
      ],
      correctOptionIndex: 0,
      proofIndex: 2,
      receipt: "She wants to join the school band."
    },
    {
      id: "EH-A1-07",
      topic: "Time",
      difficulty: 0.95,
      level: "A1-A2",
      languageNote: "A2 · Past simple · Sequence.",
      sentences: [
        "Sam forgot his homework at home.",
        "He ran back to get it.",
        "He arrived at school late."
      ],
      prompt: "Why was Sam late for school?",
      options: [
        "He went home to get his homework",
        "He missed the bus",
        "He did not want to go to school"
      ],
      correctOptionIndex: 0,
      proofIndex: 1,
      receipt: "He ran back to get it."
    },
    {
      id: "EH-A1-08",
      topic: "Shopping",
      difficulty: 1.00,
      level: "A1-A2",
      languageNote: "A2 · Present simple · Price reasoning.",
      sentences: [
        "The red shirt costs 20 dollars.",
        "The blue shirt costs 15 dollars.",
        "Amy buys the blue shirt."
      ],
      prompt: "Why does Amy buy the blue shirt?",
      options: [
        "It is cheaper than the red shirt",
        "It is red",
        "It is bigger"
      ],
      correctOptionIndex: 0,
      proofIndex: 1,
      receipt: "The blue shirt costs 15 dollars — cheaper than 20."
    },
    {
      id: "EH-A1-09",
      topic: "Travel",
      difficulty: 1.05,
      level: "A1-A2",
      languageNote: "A2 · Future/present · Travel plan.",
      sentences: [
        "Nina is going to the beach tomorrow.",
        "She packs a towel and a hat.",
        "She wants to swim and rest."
      ],
      prompt: "Why does Nina pack a towel?",
      options: [
        "She wants to swim at the beach",
        "She is going to school",
        "It is going to rain"
      ],
      correctOptionIndex: 0,
      proofIndex: 2,
      receipt: "She wants to swim and rest."
    },
    {
      id: "EH-A1-10",
      topic: "Work",
      difficulty: 1.10,
      level: "A1-A2",
      languageNote: "A2 · Present simple · Time and routine.",
      sentences: [
        "The cafe closes at 6 p.m.",
        "It is 5:55 p.m. now.",
        "The cafe stops serving coffee five minutes before closing."
      ],
      prompt: "Why does the cafe stop serving coffee at 5:55 p.m.?",
      options: [
        "It stops serving coffee five minutes before closing",
        "Coffee is too expensive",
        "The customers do not like coffee"
      ],
      correctOptionIndex: 0,
      proofIndex: 2,
      receipt: "The cafe stops serving coffee five minutes before it closes. It is now 5:55 p.m."
    }
  ];

  D.evidenceHunterCAT = (D.evidenceHunterCAT || []).concat(easy);
})();
