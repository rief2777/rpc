/* ===== A1–A2 Foundation Bank ===== */
(() => {
  const D = window.GAME_DATA;
  if (!D) return;

  const grammarDrill = [
    { prompt: "My brother and I ___ students.", answer: "are", options: ["are", "is", "am"], why: "The subject 'My brother and I' refers to two people, so use 'are'." },
    { prompt: "___ she like pizza?", answer: "Does", options: ["Does", "Do", "Is"], why: "Use 'does' in present simple questions with he, she, or it. The main verb stays in its base form." },
    { prompt: "We have ___ apple in the fridge.", answer: "an", options: ["an", "a", "the"], why: "Use 'an' before a vowel sound when referring to one non-specific countable noun." },
    { prompt: "I saw ___ elephant at the zoo.", answer: "an", options: ["an", "a", "some"], why: "Use 'an' before the vowel sound at the beginning of 'elephant'." },
    { prompt: "There aren't ___ chairs in the room.", answer: "any", options: ["any", "some", "a"], why: "'Any' is commonly used with plural countable nouns in negative sentences." },
    { prompt: "He didn't ___ to the party.", answer: "go", options: ["go", "went", "going"], why: "After 'didn't', use the base form of the verb, not its past form." },
    { prompt: "The kids ___ playing in the park now.", answer: "are", options: ["are", "is", "am"], why: "Use 'are' with the plural subject 'the kids' in the present continuous." },
    { prompt: "There is ___ orange on the table.", answer: "an", options: ["an", "a", "the"], why: "Use 'an' before the vowel sound in 'orange'." },
    { prompt: "My sister ___ a new laptop.", answer: "has", options: ["has", "have", "is"], why: "Use 'has' with third-person singular subjects in the present simple." },
    { prompt: "___ you at home yesterday?", answer: "Were", options: ["Were", "Was", "Did"], why: "The past form of 'be' used with 'you' is 'were'." },
    { prompt: "I don't have ___ money in my pocket.", answer: "any", options: ["any", "some", "a"], why: "'Money' is uncountable. 'Any' is commonly used in negative sentences." },
    { prompt: "This book is ___ than that one.", answer: "cheaper", options: ["cheaper", "cheap", "cheapest"], why: "Use the comparative form 'cheaper' when comparing two things with 'than'." },
    { prompt: "___ you like a cup of tea?", answer: "Would", options: ["Would", "Are", "Do"], why: "'Would you like...?' is a polite way to offer something." },
    { prompt: "We ___ to the cinema last night.", answer: "went", options: ["went", "go", "have gone"], why: "'Last night' refers to a finished time in the past, so use the past simple." },
    { prompt: "The weather ___ very nice today.", answer: "is", options: ["is", "are", "was"], why: "'Weather' is an uncountable singular noun, so use 'is'." },
    { prompt: "Can you ___ the window, please?", answer: "open", options: ["open", "opened", "opening"], why: "Modal verbs such as 'can' are followed by the base form of the verb." },
    { prompt: "She ___ coffee every morning.", answer: "drinks", options: ["drinks", "drink", "is drinking"], why: "Use the present simple for habits. Add '-s' to the verb with a third-person singular subject." },
    { prompt: "There ___ some milk in the fridge.", answer: "is", options: ["is", "are", "has"], why: "'Milk' is uncountable, so use the singular form 'is'." },
    { prompt: "I ___ a shower when the phone rang.", answer: "was taking", options: ["was taking", "take", "have taken"], why: "The past continuous describes an action in progress when another past event occurred." },
    { prompt: "They ___ a dog and two cats.", answer: "have", options: ["have", "has", "is"], why: "Use 'have' with the plural subject 'they'." }
  ].map(q => ({ ...q, level: "A1-A2" }));

  const tenseLab = [
    { prompt: "I ___ in Jakarta every summer.", answer: "stay", options: ["stay", "am staying", "stayed"], tense: "Present simple", why: "'Every summer' describes a repeated activity, so use the present simple." },
    { prompt: "She ___ a new bike right now.", answer: "is riding", options: ["is riding", "rides", "rode"], tense: "Present continuous", why: "'Right now' indicates an action happening at the moment of speaking." },
    { prompt: "We ___ to the beach last weekend.", answer: "went", options: ["went", "go", "have gone"], tense: "Past simple", why: "'Last weekend' is a finished time in the past." },
    { prompt: "They ___ TV when I arrived.", answer: "were watching", options: ["were watching", "watch", "have watched"], tense: "Past continuous", why: "The past continuous describes an activity that was in progress when another event happened." },
    { prompt: "I ___ that movie three times so far.", answer: "have seen", options: ["have seen", "saw", "see"], tense: "Present perfect", why: "'So far' connects past experiences to the present." },
    { prompt: "He ___ his homework yet.", answer: "hasn't finished", options: ["hasn't finished", "didn't finish", "doesn't finish"], tense: "Present perfect", why: "'Yet' commonly appears in negative present perfect sentences about something expected but not completed." },
    { prompt: "Look! The cat ___ the tree.", answer: "is climbing", options: ["is climbing", "climbs", "climbed"], tense: "Present continuous", why: "'Look!' directs attention to an action happening now." },
    { prompt: "My parents ___ in a small town.", answer: "live", options: ["live", "lives", "are live"], tense: "Present simple", why: "Use the present simple for a relatively permanent situation. 'Parents' is plural." },
    { prompt: "She ___ breakfast at 7 a.m. every day.", answer: "has", options: ["has", "have", "is having"], tense: "Present simple", why: "'Every day' indicates a routine. Use 'has' with 'she'." },
    { prompt: "We ___ a movie last night.", answer: "watched", options: ["watched", "watch", "have watched"], tense: "Past simple", why: "'Last night' refers to a completed past time." },
    { prompt: "According to the timetable, the train ___ at 9:00 tomorrow.", answer: "leaves", options: ["leaves", "left", "has left"], tense: "Present simple", why: "Present simple is commonly used for fixed schedules and timetables." },
    { prompt: "I ___ my keys. Can you help me look for them?", answer: "have lost", options: ["have lost", "was losing", "lose"], tense: "Present perfect", why: "The loss happened in the past and has a result now: the speaker cannot find the keys." }
  ].map(q => ({ ...q, level: "A1-A2" }));

  const sentenceRescue = [
    {
      prompt: "It was very cold. I wore a thick coat.",
      sub: "Join the sentences using 'so' to show a result.",
      answer: "It was very cold, so I wore a thick coat.",
      options: [
        "It was very cold, so I wore a thick coat.",
        "It was very cold, so I wear a thick coat.",
        "So it was very cold, I wore a thick coat."
      ],
      why: "'So' introduces the result. The past tense is maintained in both clauses."
    },
    {
      prompt: "I wanted to buy the shoes. I didn't have enough money.",
      sub: "Join the sentences using 'but' to show a contrast.",
      answer: "I wanted to buy the shoes, but I didn't have enough money.",
      options: [
        "I wanted to buy the shoes, but I didn't have enough money.",
        "I wanted to buy the shoes, but I don't had enough money.",
        "I wanted to buy the shoes because I didn't have enough money."
      ],
      why: "'But' connects contrasting ideas. The second clause gives an obstacle to the first."
    },
    {
      prompt: "She was tired. She went to bed early.",
      sub: "Join the sentences using 'so' to show a result.",
      answer: "She was tired, so she went to bed early.",
      options: [
        "She was tired, so she went to bed early.",
        "She was tired, so she go to bed early.",
        "She was tired because she went to bed early."
      ],
      why: "'So' introduces the result of being tired. Both verbs use the past simple."
    },
    {
      prompt: "He didn't study. He failed the test.",
      sub: "Join the sentences using 'so' to show a result.",
      answer: "He didn't study, so he failed the test.",
      options: [
        "He didn't study, so he failed the test.",
        "He didn't study, so he fail the test.",
        "He didn't study because he failed the test."
      ],
      why: "'So' introduces the result. The past simple is used for both completed events."
    },
    {
      prompt: "Do you want tea? Do you want coffee?",
      sub: "Join the questions using 'or' to offer a choice.",
      answer: "Do you want tea or coffee?",
      options: [
        "Do you want tea or coffee?",
        "Do you want tea and coffee?",
        "Do you want tea because coffee?"
      ],
      why: "'Or' connects alternatives when offering a choice."
    },
    {
      prompt: "The movie was long. It was interesting.",
      sub: "Join the sentences using 'but' to show a contrast.",
      answer: "The movie was long, but it was interesting.",
      options: [
        "The movie was long, but it was interesting.",
        "The movie was long, but it interesting.",
        "The movie was long because it was interesting."
      ],
      why: "'But' introduces an unexpected contrast: despite its length, the movie was interesting."
    },
    {
      prompt: "I like fruit. I don't like apples.",
      sub: "Join the sentences using 'but' to show a contrast.",
      answer: "I like fruit, but I don't like apples.",
      options: [
        "I like fruit, but I don't like apples.",
        "I like fruit, so I don't like apples.",
        "I like fruit because I don't like apples."
      ],
      why: "'But' connects the general preference for fruit with the contrasting dislike of apples."
    },
    {
      prompt: "We missed the bus. We took a taxi.",
      sub: "Join the sentences using 'so' to show a result.",
      answer: "We missed the bus, so we took a taxi.",
      options: [
        "We missed the bus, so we took a taxi.",
        "We missed the bus, so we take a taxi.",
        "We missed the bus because we took a taxi."
      ],
      why: "'So' introduces the action taken as a result of missing the bus."
    },
    {
      prompt: "It was raining. We stayed inside.",
      sub: "Join the sentences using 'because' to give a reason.",
      answer: "Because it was raining, we stayed inside.",
      options: [
        "Because it was raining, we stayed inside.",
        "Because it was raining, but we stayed inside.",
        "We stayed inside because it were raining."
      ],
      why: "'Because' introduces the reason. The clause after it needs a subject and a correctly formed verb."
    },
    {
      prompt: "My phone is old. It still works very well.",
      sub: "Join the sentences using 'but' to show a contrast.",
      answer: "My phone is old, but it still works very well.",
      options: [
        "My phone is old, but it still works very well.",
        "My phone is old, but it still work very well.",
        "My phone is old because it still works very well."
      ],
      why: "'But' connects two contrasting facts. The singular subject 'it' takes 'works'."
    }
  ].map(q => ({ ...q, level: "A1-A2" }));

  const formLab = [
    { prompt: "She is a ___ girl.", answer: "kind", options: ["kind", "kindly", "kindness"], why: "An adjective describes the noun 'girl'. 'Kindness' is a noun, while 'kindly' is usually an adverb." },
    { prompt: "He speaks ___ .", answer: "clearly", options: ["clearly", "clear", "clearness"], why: "An adverb describes how someone performs an action. 'Clearly' describes the verb 'speaks'." },
    { prompt: "They have a ___ house.", answer: "big", options: ["big", "bigly", "bigness"], why: "An adjective describes the noun 'house'." },
    { prompt: "She runs ___ .", answer: "fast", options: ["fast", "fastly", "fastness"], why: "'Fast' can function as both an adjective and an adverb. 'Fastly' is not the standard form." },
    { prompt: "It is a ___ day today.", answer: "sunny", options: ["sunny", "sun", "sunshine"], why: "The sentence needs an adjective to describe 'day'." },
    { prompt: "He did the work ___ .", answer: "well", options: ["well", "good", "goodness"], why: "The sentence needs an adverb to describe how he did the work. 'Well' is the adverb corresponding to 'good'." },
    { prompt: "This is a ___ book.", answer: "boring", options: ["boring", "bored", "bore"], why: "'Boring' describes something that causes boredom. 'Bored' describes how a person feels." },
    { prompt: "I feel ___ today.", answer: "tired", options: ["tired", "tiring", "tire"], why: "'Tired' describes how the person feels. 'Tiring' describes something that causes tiredness." },
    { prompt: "Please be ___ with the glass.", answer: "careful", options: ["careful", "carefully", "care"], why: "Use an adjective after the linking verb 'be' to describe the person." },
    { prompt: "They arrived ___ .", answer: "late", options: ["late", "lately", "lateness"], why: "'Late' describes when they arrived. 'Lately' means recently." }
  ].map(q => ({ ...q, level: "A1-A2" }));

  const survivalTrip = [
    { prompt: "Waiter: “What would you like to drink?”", answer: "A glass of water, please.", options: ["A glass of water, please.", "Yes, I am.", "Here you are."], why: "Name the drink you want. 'Please' makes the request polite." },
    { prompt: "Shop assistant: “Can I help you?”", answer: "Yes, I'm looking for a jacket.", options: ["Yes, I'm looking for a jacket.", "No, you can't.", "I am a jacket."], why: "Explain what you are looking for when shopping." },
    { prompt: "Someone says “Thank you.”", answer: "You're welcome.", options: ["You're welcome.", "Thank you too.", "Goodbye."], why: "'You're welcome' is a common response to an expression of thanks." },
    { prompt: "Receptionist: “What's your name?”", answer: "It's Sarah.", options: ["It's Sarah.", "Yes, please.", "I'm fine."], why: "Give your name when someone asks for it." },
    { prompt: "You need the restroom.", answer: "Excuse me, where is the restroom?", options: ["Excuse me, where is the restroom?", "Give me the restroom.", "Restroom now."], why: "Use a polite question to ask for directions." },
    { prompt: "You are late for a meeting.", answer: "Sorry I'm late. The traffic was bad.", options: ["Sorry I'm late. The traffic was bad.", "I am not late.", "Why are you here?"], why: "Apologise and briefly explain why you are late." },
    { prompt: "Server: “Here's your bill.”", answer: "Thank you. Can I pay by card?", options: ["Thank you. Can I pay by card?", "No bill.", "I don't have money."], why: "Ask politely whether card payment is accepted." },
    { prompt: "You didn't hear what someone said.", answer: "Sorry, could you repeat that?", options: ["Sorry, could you repeat that?", "What? Speak up.", "Don't talk."], why: "This is a polite way to ask someone to say something again." }
  ].map(q => ({ ...q, level: "A1-A2" }));

  D.grammarDrill = (D.grammarDrill || []).concat(grammarDrill);
  D.tenseLab = (D.tenseLab || []).concat(tenseLab);
  D.sentenceRescue = (D.sentenceRescue || []).concat(sentenceRescue);
  D.formLab = (D.formLab || []).concat(formLab);
  D.survivalTrip = (D.survivalTrip || []).concat(survivalTrip);
})();