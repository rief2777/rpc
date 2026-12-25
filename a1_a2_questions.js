/* ===== A1–A2 Foundation Bank ===== */
(() => {
  const D = window.GAME_DATA;
  if (!D) return;

  const grammarDrill = [
    { prompt: "My brother and I ___ students.", answer: "are", options: ["are", "is", "am"], why: "Plural subject 'My brother and I' takes 'are'." },
    { prompt: "___ she like pizza?", answer: "Does", options: ["Does", "Do", "Is"], why: "Third person singular 'she' takes 'does'." },
    { prompt: "We have ___ apple in the fridge.", answer: "an", options: ["an", "a", "the"], why: "Use 'an' before a vowel sound." },
    { prompt: "I saw ___ elephant at the zoo.", answer: "an", options: ["an", "a", "some"], why: "Use 'an' before a vowel sound." },
    { prompt: "There aren't ___ chairs in the room.", answer: "any", options: ["any", "some", "a"], why: "Use 'any' in negative sentences." },
    { prompt: "He didn't ___ to the party.", answer: "go", options: ["go", "went", "going"], why: "'Didn't' takes the base verb." },
    { prompt: "The kids ___ playing in the park now.", answer: "are", options: ["are", "is", "am"], why: "Plural subject takes 'are'." },
    { prompt: "There is ___ orange on the table.", answer: "an", options: ["an", "a", "the"], why: "Use 'an' before a vowel sound." },
    { prompt: "My sister ___ a new laptop.", answer: "has", options: ["has", "have", "is"], why: "Third person singular takes 'has'." },
    { prompt: "___ you at home yesterday?", answer: "Were", options: ["Were", "Was", "Did"], why: "'You' takes 'were' in past simple." },
    { prompt: "I don't have ___ money in my pocket.", answer: "any", options: ["any", "some", "a"], why: "Use 'any' in negative sentences." },
    { prompt: "This book is ___ than that one.", answer: "cheaper", options: ["cheaper", "cheap", "cheapest"], why: "Comparative -er with 'than'." },
    { prompt: "___ you like a cup of tea?", answer: "Would", options: ["Would", "Are", "Do"], why: "'Would you like...' is a polite offer." },
    { prompt: "We ___ to the cinema last night.", answer: "went", options: ["went", "go", "have gone"], why: "'Last night' requires past simple." },
    { prompt: "The weather ___ very nice today.", answer: "is", options: ["is", "are", "was"], why: "Singular 'weather' takes 'is'." },
    { prompt: "Can you ___ the window, please?", answer: "open", options: ["open", "opened", "opening"], why: "Modal 'can' takes base verb." },
    { prompt: "She ___ coffee every morning.", answer: "drinks", options: ["drinks", "drink", "is drinking"], why: "Third person singular for habits." },
    { prompt: "There ___ some milk in the fridge.", answer: "is", options: ["is", "are", "has"], why: "'Milk' is uncountable, use 'is'." },
    { prompt: "I ___ a shower when the phone rang.", answer: "was taking", options: ["was taking", "take", "have taken"], why: "Past continuous for interrupted action." },
    { prompt: "They ___ a dog and two cats.", answer: "have", options: ["have", "has", "is"], why: "Plural subject 'They' takes 'have'." }
  ].map(q => ({ ...q, level: "A1-A2" }));

  const tenseLab = [
    { prompt: "I ___ in Jakarta every summer.", answer: "stay", options: ["stay", "am staying", "stayed"], tense: "Present simple", why: "A repeated routine." },
    { prompt: "She ___ a new bike right now.", answer: "is riding", options: ["is riding", "rides", "rode"], tense: "Present continuous", why: "Happening at this moment." },
    { prompt: "We ___ to the beach last weekend.", answer: "went", options: ["went", "go", "have gone"], tense: "Past simple", why: "Finished past time." },
    { prompt: "They ___ TV when I arrived.", answer: "were watching", options: ["were watching", "watch", "have watched"], tense: "Past continuous", why: "Interrupted action in the past." },
    { prompt: "I ___ that movie three times.", answer: "have seen", options: ["have seen", "saw", "see"], tense: "Present perfect", why: "Experience up to now." },
    { prompt: "He ___ his homework yet.", answer: "hasn't finished", options: ["hasn't finished", "didn't finish", "doesn't finish"], tense: "Present perfect", why: "Unfinished time marker 'yet'." },
    { prompt: "Look! The cat ___ the tree.", answer: "is climbing", options: ["is climbing", "climbs", "climbed"], tense: "Present continuous", why: "'Look!' signals happening now." },
    { prompt: "My parents ___ in a small town.", answer: "live", options: ["live", "lives", "are live"], tense: "Present simple", why: "Plural subject takes base verb." },
    { prompt: "She ___ breakfast at 7 a.m. every day.", answer: "has", options: ["has", "have", "is having"], tense: "Present simple", why: "Daily habit." },
    { prompt: "We ___ a movie last night.", answer: "watched", options: ["watched", "watch", "have watched"], tense: "Past simple", why: "'Last night' is a finished time." },
    { prompt: "The train ___ at 9:00 tomorrow.", answer: "leaves", options: ["leaves", "is leaving", "left"], tense: "Present simple", why: "Timetables use present simple." },
    { prompt: "I ___ my keys. Can you help me look?", answer: "have lost", options: ["have lost", "lost", "was losing"], tense: "Present perfect", why: "Past action with result now." }
  ].map(q => ({ ...q, level: "A1-A2" }));

  const sentenceRescue = [
    { prompt: "It was very cold. I wore a thick coat.", sub: "Pick the most logical way to join the sentences.", answer: "It was very cold, so I wore a thick coat.", options: ["It was very cold, so I wore a thick coat.", "It was very cold, but I wore a thick coat.", "Because it was very cold, I wore a thick coat."], why: "The cold causes the coat." },
    { prompt: "I wanted to buy the shoes. I didn't have enough money.", sub: "Pick the most logical way to join the sentences.", answer: "I wanted to buy the shoes, but I didn't have enough money.", options: ["I wanted to buy the shoes, but I didn't have enough money.", "I wanted to buy the shoes, so I didn't have enough money.", "I wanted to buy the shoes because I didn't have enough money."], why: "The ideas contrast." },
    { prompt: "She was tired. She went to bed early.", sub: "Pick the most logical way to join the sentences.", answer: "She was tired, so she went to bed early.", options: ["She was tired, so she went to bed early.", "She was tired, but she went to bed early.", "Although she was tired, she went to bed early."], why: "Tiredness causes the early sleep." },
    { prompt: "He didn't study. He failed the test.", sub: "Pick the most logical way to join the sentences.", answer: "He didn't study, so he failed the test.", options: ["He didn't study, so he failed the test.", "He didn't study, but he failed the test.", "He didn't study because he failed the test."], why: "Not studying causes the failure." },
    { prompt: "Do you want tea? Do you want coffee?", sub: "Pick the most logical way to join the sentences.", answer: "Do you want tea or coffee?", options: ["Do you want tea or coffee?", "Do you want tea and coffee?", "Do you want tea because coffee?"], why: "'Or' offers a choice." },
    { prompt: "The movie was long. It was interesting.", sub: "Pick the most logical way to join the sentences.", answer: "The movie was long, but it was interesting.", options: ["The movie was long, but it was interesting.", "The movie was long, so it was interesting.", "Because the movie was long, it was interesting."], why: "The ideas contrast." },
    { prompt: "I like fruit. I eat an apple every day.", sub: "Pick the most logical way to join the sentences.", answer: "I like fruit, so I eat an apple every day.", options: ["I like fruit, so I eat an apple every day.", "I like fruit, but I eat an apple every day.", "I like fruit or I eat an apple every day."], why: "Preference leads to the habit." },
    { prompt: "We missed the bus. We took a taxi.", sub: "Pick the most logical way to join the sentences.", answer: "We missed the bus, so we took a taxi.", options: ["We missed the bus, so we took a taxi.", "We missed the bus, but we took a taxi.", "Although we missed the bus, we took a taxi."], why: "Missed bus causes the taxi." },
    { prompt: "It was raining. We stayed inside.", sub: "Pick the most logical way to join the sentences.", answer: "It was raining, so we stayed inside.", options: ["It was raining, so we stayed inside.", "It was raining, but we stayed inside.", "Unless it was raining, we stayed inside."], why: "Rain causes staying inside." },
    { prompt: "My phone is old. It still works very well.", sub: "Pick the most logical way to join the sentences.", answer: "My phone is old, but it still works very well.", options: ["My phone is old, but it still works very well.", "My phone is old, so it still works very well.", "My phone is old because it still works very well."], why: "Unexpected contrast." }
  ].map(q => ({ ...q, level: "A1-A2" }));

  const formLab = [
    { prompt: "She is a ___ girl.", answer: "kind", options: ["kind", "kindly", "kindness"], why: "Adjective before the noun 'girl'." },
    { prompt: "He speaks ___ .", answer: "clearly", options: ["clearly", "clear", "clearness"], why: "Adverb for how he speaks." },
    { prompt: "They have a ___ house.", answer: "big", options: ["big", "bigly", "bigness"], why: "Adjective before the noun 'house'." },
    { prompt: "She runs ___ .", answer: "fast", options: ["fast", "fastly", "fastness"], why: "'Fast' works as both." },
    { prompt: "It is a ___ day today.", answer: "sunny", options: ["sunny", "sun", "sunshine"], why: "Adjective before 'day'." },
    { prompt: "He did the work ___ .", answer: "well", options: ["well", "good", "goodness"], why: "'Well' is the adverb of 'good'." },
    { prompt: "This is a ___ book.", answer: "boring", options: ["boring", "bored", "bore"], why: "The book causes the feeling → '-ing'." },
    { prompt: "I feel ___ today.", answer: "tired", options: ["tired", "tiring", "tire"], why: "The person experiences it → '-ed'." },
    { prompt: "Please be ___ with the glass.", answer: "careful", options: ["careful", "carefully", "care"], why: "Adjective after 'be'." },
    { prompt: "They arrived ___ .", answer: "late", options: ["late", "lately", "lateness"], why: "'Lately' = recently; here we need 'late'." }
  ].map(q => ({ ...q, level: "A1-A2" }));

  const survivalTrip = [
    { prompt: "Waiter: “What would you like to drink?”", answer: "A glass of water, please.", options: ["A glass of water, please.", "Yes, I am.", "Here you are."], why: "Choose a drink and add 'please'." },
    { prompt: "Shop assistant: “Can I help you?”", answer: "Yes, I'm looking for a jacket.", options: ["Yes, I'm looking for a jacket.", "No, you can't.", "I am a jacket."], why: "State what you want to buy." },
    { prompt: "Someone says “Thank you.”", answer: "You're welcome.", options: ["You're welcome.", "Thank you too.", "Goodbye."], why: "Standard polite response." },
    { prompt: "Receptionist: “What's your name?”", answer: "It's Sarah.", options: ["It's Sarah.", "Yes, please.", "I'm fine."], why: "Give your name clearly." },
    { prompt: "You need the restroom.", answer: "Excuse me, where is the restroom?", options: ["Excuse me, where is the restroom?", "Give me the restroom.", "Restroom now."], why: "Polite question with 'Excuse me'." },
    { prompt: "You are late for a meeting.", answer: "Sorry I'm late. The traffic was bad.", options: ["Sorry I'm late. The traffic was bad.", "I am not late.", "Why are you here?"], why: "Apologise and give a reason." },
    { prompt: "Server: “Here's your bill.”", answer: "Thank you. Can I pay by card?", options: ["Thank you. Can I pay by card?", "No bill.", "I don't have money."], why: "Ask about payment method politely." },
    { prompt: "You didn't hear what someone said.", answer: "Sorry, could you repeat that?", options: ["Sorry, could you repeat that?", "What? Speak up.", "Don't talk."], why: "Polite way to ask to repeat." }
  ].map(q => ({ ...q, level: "A1-A2" }));

  D.grammarDrill = (D.grammarDrill || []).concat(grammarDrill);
  D.tenseLab = (D.tenseLab || []).concat(tenseLab);
  D.sentenceRescue = (D.sentenceRescue || []).concat(sentenceRescue);
  D.formLab = (D.formLab || []).concat(formLab);
  D.survivalTrip = (D.survivalTrip || []).concat(survivalTrip);
})();