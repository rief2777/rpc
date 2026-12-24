/* =====================================================================
   Riefcourse Proficiency Corner — Expanded Question Banks (questions.js)
   Edit or add items here without touching index.html!
   ===================================================================== */

window.GAME_DATA = {
  // 1. Word Twins: [formalWord, everydayPhrasalVerb, explanation]
  wordTwins: [
    ["postpone", "put off", "Moved to a later time."],
    ["tolerate", "put up with", "Accept something unpleasant."],
    ["investigate", "look into", "Try to find out the facts."],
    ["establish", "set up", "Start an organisation or business."],
    ["eliminate", "get rid of", "Remove completely."],
    ["encounter", "come across", "Meet or find by chance."],
    ["submit", "hand in", "Give work to a teacher or office."],
    ["omit", "leave out", "Not include something."],
    ["extinguish", "put out", "Stop a fire from burning."],
    ["depart", "set off", "Leave on a journey."],
    ["delay", "hold up", "Make someone or something late."],
    ["clarify", "clear up", "Make something easier to understand."],
    ["decrease", "go down", "Become lower in amount or level."],
    ["maintain", "keep up", "Continue at the same pace or standard."],
    ["constitute", "account for", "Form a part of a whole."],
    ["relinquish", "give up", "Stop holding, doing, or having."],
    ["recover from", "get over", "Become well again after illness or shock."],
    ["review", "go over", "Check or study material again."],
    ["deplete", "use up", "Consume until little or none remains."],
    ["discard", "throw away", "Put in the rubbish."],
    ["emit", "give off", "Release gas, heat, or light."],
    ["accumulate", "build up", "Gather more of over time."],
    ["repay", "pay back", "Return borrowed money."],
    ["economise", "cut down", "Spend or use less."],
    ["compensate", "make up for", "Balance out a loss or mistake."],
    ["reconcile", "make up", "Become friendly again after an argument."],
    ["invent", "make up", "Create a story or excuse."],
    ["assemble", "put together", "Join parts into a whole."],
    ["endure", "go through", "Experience a difficult period."],
    ["examine", "look over", "Inspect something quickly."],
    ["resemble", "take after", "Look or act like a family member."],
    ["admire", "look up to", "Respect someone as a role model."],
    ["despise", "look down on", "Treat someone as inferior."],
    ["distribute", "hand out", "Give items to everyone in a group."],
    ["refuse", "turn down", "Reject an offer or request."],
    ["arrive unexpectedly", "turn up", "Appear without prior notice."],
    ["cancel", "call off", "Decide an event will not happen."],
    ["continue", "carry on", "Keep doing something."],
    ["discover", "find out", "Learn information for the first time."],
    ["raise", "bring up", "Care for a child until adulthood."]
  ],

  // 2. Sentence Rescue
  sentenceRescue: [
    { prompt: "The museum is small. It draws huge crowds.", sub: "Pick the most logical join.", answer: "Although the museum is small, it draws huge crowds.", options: ["Although the museum is small, it draws huge crowds.", "Because the museum is small, it draws huge crowds.", "The museum is small, so it draws huge crowds."], why: "The two ideas contrast." },
    { prompt: "The bridge was unsafe. The city closed it.", sub: "Pick the most logical join.", answer: "The bridge was unsafe, so the city closed it.", options: ["The bridge was unsafe, so the city closed it.", "The bridge was unsafe, yet the city closed it.", "Unless the bridge was unsafe, the city closed it."], why: "The first idea causes the second." },
    { prompt: "It was raining heavily. We kept playing.", sub: "Pick the most logical join.", answer: "Although it was raining heavily, we kept playing.", options: ["Although it was raining heavily, we kept playing.", "Because it was raining heavily, we kept playing.", "It was raining heavily, so we kept playing."], why: "Continuing in heavy rain is a contrast." },
    { prompt: "The recipe is cheap. ___, it takes only ten minutes.", sub: "Choose the linking word.", answer: "Moreover", options: ["Moreover", "However", "Otherwise"], why: "It adds another advantage." },
    { prompt: "He forgot to set an alarm. ___, he overslept.", sub: "Choose the linking word.", answer: "Consequently", options: ["Consequently", "Nevertheless", "Similarly"], why: "This is cause and effect." },
    { prompt: "Wear a helmet. ___, you could get badly hurt.", sub: "Choose the linking word.", answer: "Otherwise", options: ["Otherwise", "Moreover", "Similarly"], why: "It states the negative consequence." },
    { prompt: "The hotel was expensive. ___, the service was poor.", sub: "Choose the linking word.", answer: "Furthermore", options: ["Furthermore", "Therefore", "For instance"], why: "It adds a second complaint." },
    { prompt: "Main idea: Cycling improves health.", sub: "Tap the sentence that does NOT belong.", answer: "Bicycles come in many colours.", options: ["Bicycles come in many colours.", "It strengthens the heart.", "It builds leg muscles."], why: "Colour has nothing to do with health." },
    { prompt: "Main idea: Libraries help communities.", sub: "Tap the sentence that does NOT belong.", answer: "Some books have blue covers.", options: ["Some books have blue covers.", "They offer free internet.", "They host study groups."], why: "Cover colour does not show community value." },
    { prompt: "1) Then it grows roots. 2) First, a seed absorbs water. 3) Finally, a shoot reaches the light.", sub: "Choose the logical order.", answer: "2, 1, 3", options: ["2, 1, 3", "1, 2, 3", "3, 2, 1"], why: "Follow First, Then, Finally." },
    { prompt: "1) As a result, he missed the train. 2) Andi woke up late. 3) He waited an hour for the next one.", sub: "Choose the logical order.", answer: "2, 1, 3", options: ["2, 1, 3", "1, 2, 3", "3, 2, 1"], why: "Cause, result, then what happened next." },
    { prompt: "The data was incomplete. ___, the team delayed publication.", sub: "Choose the linking word.", answer: "Accordingly", options: ["Accordingly", "Conversely", "Meanwhile"], why: "A direct response to incomplete data." },
    { prompt: "Solar panels cost more upfront. ___, they lower bills later.", sub: "Choose the linking word.", answer: "On the other hand", options: ["On the other hand", "In addition", "As a result"], why: "Balances a cost against a long-term benefit." },
    { prompt: "Main idea: Sleep sharpens memory.", sub: "Tap the sentence that does NOT belong.", answer: "Mattresses are sold in department stores.", options: ["Mattresses are sold in department stores.", "Deep rest helps consolidate facts.", "Lack of sleep slows recall."], why: "Retail stores do not explain memory effects." },
    { prompt: "The train was packed. We still found seats.", sub: "Pick the most logical join.", answer: "Even though the train was packed, we still found seats.", options: ["Even though the train was packed, we still found seats.", "Since the train was packed, we still found seats.", "The train was packed, therefore we still found seats."], why: "Finding seats on a packed train is surprising." },
    { prompt: "1) Finally, the dough is baked. 2) First, mix flour and yeast. 3) Next, let it rise for an hour.", sub: "Choose the logical order.", answer: "2, 3, 1", options: ["2, 3, 1", "1, 2, 3", "3, 1, 2"], why: "Recipe steps run from mixing to rising to baking." },
    { prompt: "You must submit the form by noon. ___, your spot cannot be held.", sub: "Choose the linking word.", answer: "Failing that", options: ["Failing that", "Likewise", "For example"], why: "Introduces the penalty for missing the deadline." },
    { prompt: "Main idea: Remote work cuts commuting.", sub: "Tap the sentence that does NOT belong.", answer: "Coffee shops serve iced lattes.", options: ["Coffee shops serve iced lattes.", "Workers save fuel and train fares.", "Daily rush-hour stress drops."], why: "Drink menus are off-topic." }
  ],

  // 3. Grammar Drill
  grammarDrill: [
    { prompt: "The list of approved courses ___ online.", answer: "is", options: ["is", "are", "were", "have been"], why: "The subject is singular: list." },
    { prompt: "Neither the teacher nor the students ___ ready.", answer: "were", options: ["were", "was", "is", "has been"], why: "The verb agrees with the nearer subject: students." },
    { prompt: "Each of the applicants ___ a written test.", answer: "takes", options: ["takes", "take", "are taking", "have taken"], why: "'Each' takes a singular verb." },
    { prompt: "The job requires patience, accuracy, and ___.", answer: "creativity", options: ["creativity", "creative", "being creative", "to create"], why: "Parallel structure: a list of nouns needs a noun." },
    { prompt: "The more you practise, ___ you become.", answer: "the more fluent", options: ["the more fluent", "more fluent", "the most fluent", "fluently"], why: "Use the comparative correlative 'the more..., the more...'." },
    { prompt: "By next June, she ___ here for ten years.", answer: "will have worked", options: ["will have worked", "works", "has worked", "will work"], why: "Use future perfect with 'by'." },
    { prompt: "The bridge ___ since 1990.", answer: "has been used", options: ["has been used", "used", "is using", "was use"], why: "Present perfect passive for an ongoing state from the past." },
    { prompt: "If I ___ more time, I would study abroad.", answer: "had", options: ["had", "have", "will have", "am having"], why: "Second conditional uses past simple in the if-clause." },
    { prompt: "Rarely ___ such a clear explanation.", answer: "have I heard", options: ["have I heard", "I have heard", "I heard have", "heard I"], why: "Negative adverbs at the start trigger inversion." },
    { prompt: "No one knows where ___.", answer: "the key is", options: ["the key is", "is the key", "is key the", "does the key"], why: "Embedded questions use statement word order." },
    { prompt: "The results were ___ different from last year's.", answer: "significantly", options: ["significantly", "significant", "significance", "signify"], why: "An adverb modifies the adjective 'different'." },
    { prompt: "Honey has been valued for its ___ properties.", answer: "medicinal", options: ["medicinal", "medicine", "medically", "medicate"], why: "An adjective modifies 'properties'." },
    { prompt: "Not only ___ the essay, she also edited it twice.", answer: "did she draft", options: ["did she draft", "she drafted", "drafted she", "she did draft"], why: "'Not only' at the start triggers auxiliary inversion." },
    { prompt: "The committee ___ divided on the final budget.", answer: "was", options: ["was", "were being", "have", "are been"], why: "Singular agreement with a collective unit." },
    { prompt: "Had I ___ the warning, I would have stayed home.", answer: "seen", options: ["seen", "saw", "see", "seeing"], why: "Inverted third conditional uses past participle." },
    { prompt: "The students ___ submitted their drafts early received feedback.", answer: "who", options: ["who", "whom", "which", "whose"], why: "Subject relative pronoun referring to people." },
    { prompt: "She suggested ___ the meeting until Tuesday.", answer: "rescheduling", options: ["rescheduling", "to reschedule", "reschedule", "rescheduled"], why: "'Suggest' takes a gerund (-ing) in active clauses." },
    { prompt: "Scarcely ___ the station when it began to pour.", answer: "had we reached", options: ["had we reached", "we had reached", "reached we", "we reached"], why: "Negative/restrictive adverb front-loading requires inversion." }
 ,
    { prompt: "By the time the seminar begins, the speakers ___ their slides.", answer: "will have finalised", options: ["will have finalised", "finalise", "are finalising", "had finalised"], why: "Future perfect marks completion before a future reference point." },
    { prompt: "She ___ in Surabaya for six years before she moved to Jakarta.", answer: "had been living", options: ["had been living", "has lived", "is living", "will live"], why: "Past perfect continuous highlights duration up to an earlier past event." },
    { prompt: "At 8 p.m. last night, we ___ the recording for the listening mock.", answer: "were reviewing", options: ["were reviewing", "reviewed", "have reviewed", "had review"], why: "Past continuous frames an action in progress at a specific past moment." },
    { prompt: "This time next month, I ___ my final oral defence.", answer: "will be taking", options: ["will be taking", "take", "took", "have taken"], why: "Future continuous describes an event already underway at a set future time." },
    { prompt: "He acts as though he ___ every grammar rule in the book.", answer: "knew", options: ["knew", "knows", "has known", "will know"], why: "Subjunctive/unreal past after 'as though' for a counter-to-fact claim." },
    { prompt: "It is essential that every candidate ___ on time.", answer: "arrive", options: ["arrive", "arrives", "arrived", "is arriving"], why: "Mandative subjunctive uses the bare infinitive after 'essential that'." },
    { prompt: "The dataset, along with the appendix charts, ___ verified twice.", answer: "was", options: ["was", "were", "are", "have been"], why: "Parenthetical phrases like 'along with' do not change the singular head noun." },
    { prompt: "A number of students ___ asked for extra tense worksheets.", answer: "have", options: ["have", "has", "is", "was being"], why: "'A number of + plural noun' takes a plural verb." },
    { prompt: "The number of retakes ___ steadily over the term.", answer: "has declined", options: ["has declined", "have declined", "are declining", "were decline"], why: "'The number of + plural noun' takes a singular verb." },
    { prompt: "___ to the rubric, the draft scored highest on coherence.", answer: "Having adhered", options: ["Having adhered", "Adhere", "Adheres", "To adhere"], why: "Perfect participle clause shows an action completed before the main clause." },
    { prompt: "Were the committee ___ the appeal, we would resubmit.", answer: "to reconsider", options: ["to reconsider", "reconsidered", "reconsidering", "reconsiders"], why: "Inverted future/hypothetical conditional uses 'were + subject + to-infinitive'." },
    { prompt: "Little ___ that the quiz would test reported speech shifts.", answer: "did they realise", options: ["did they realise", "they realised", "realised they", "did realise they"], why: "Fronted 'little' triggers do-support inversion." }
  ],

  // 4. Paragraph Desk
  paragraphDesk: [
    {
      task: "Ask your manager for one remote day a week.",
      order: [
        "I would like to request one day of remote work each week.",
        "On that day, I could finish reports without interruptions.",
        "Could we try this for a month and then review it?"
      ],
      extra: "My cousin also works from home.",
      why: "Open with the request, give a reason, then suggest a next step."
    },
    {
      task: "Complain to a shop about a broken kettle.",
      order: [
        "I am writing about a faulty kettle I bought from you last week.",
        "It stopped heating after only two uses.",
        "I would therefore like a replacement or a refund."
      ],
      extra: "I usually drink green tea.",
      why: "State the problem, give the evidence, then say what you want."
    },
    {
      task: "Describe your study space (A1).",
      order: [
        "My study space is a small desk next to the window.",
        "On the desk, there is a lamp, a notebook, and a computer.",
        "I like my study space because it is quiet and bright."
      ],
      extra: "My favorite food is pizza.",
      why: "Topic, supporting objects, then closing reason."
    },
    {
      task: "Introduce a new friend to your class.",
      order: [
        "This is my friend Bayu, and he is from Medan.",
        "He is a student, and he likes photography.",
        "Please say hello to him after class."
      ],
      extra: "Medan has many restaurants.",
      why: "Name the person, add details, then end with a friendly action."
    },
    {
      task: "Describe your morning routine.",
      order: [
        "I get up at half past five.",
        "Then I take a shower and have breakfast.",
        "After that, I go to work by bus."
      ],
      extra: "My favourite season is summer.",
      why: "Follow the order of time."
    },
    {
      task: "Report a lost suitcase.",
      order: [
        "My suitcase did not arrive on the flight from Jakarta.",
        "It is a small black case with my name on it.",
        "Please call me when you find it."
      ],
      extra: "I like window seats.",
      why: "Problem, description, request."
    },
    {
      task: "Apologise for missing a meeting.",
      order: [
        "I am very sorry that I missed our meeting yesterday.",
        "My flight was delayed and my phone had no signal.",
        "Could we meet on Friday morning instead?"
      ],
      extra: "Your office has big windows.",
      why: "Apology, reason, new plan."
    },
    {
      task: "Explain a problem on shared roads.",
      order: [
        "Cars and bicycles often compete for the same space.",
        "This makes accidents more likely, especially at junctions.",
        "Separate cycle lanes would reduce that risk."
      ],
      extra: "Bicycles have two wheels.",
      why: "Problem, effect, solution."
    },
    {
      task: "Recommend a café for group study.",
      order: [
        "Harbour Roasters is a reliable spot for group revision.",
        "It has long tables, steady Wi-Fi, and plenty of power sockets.",
        "Aim to arrive before 9 a.m. to grab a corner booth."
      ],
      extra: "Espresso beans are roasted in Brazil.",
      why: "Recommendation, practical features, timing tip."
    },
    {
      task: "Follow up on an unanswered email.",
      order: [
        "I am following up on the proposal I sent last Tuesday.",
        "Please let me know if you need any extra figures.",
        "I look forward to hearing your thoughts."
      ],
      extra: "Tuesday was a sunny day.",
      why: "Reference, offer support, polite close."
    }
  ],

  // 5. Evidence Hunter
  evidenceHunter: [
    {
      lines: [
        "The library will close on Friday for painting.",
        "Books due that day may be returned on Monday without a fine.",
        "The café next door stays open all week."
      ],
      q: "What happens if you return a Friday book on Monday?",
      ans: "You pay nothing extra",
      opts: ["You pay nothing extra", "You pay a fine", "You return it to the café"],
      proof: 1,
      why: "The notice waives the fine for those books."
    },
    {
      lines: [
        "The city added bike lanes on Park Road last spring.",
        "Shop owners expected to lose customers.",
        "By autumn, most of them reported more visitors than before."
      ],
      q: "How did the result compare with expectations?",
      ans: "It was better than feared",
      opts: ["It was better than feared", "It was worse than feared", "It was exactly as feared"],
      proof: 2,
      why: "More visitors is the opposite of losing customers."
    },
    {
      lines: [
        "Nina is a student at a university in Bandung.",
        "She studies architecture.",
        "In her free time, she plays badminton."
      ],
      q: "What is Nina's university subject?",
      ans: "Architecture",
      opts: ["Architecture", "Badminton", "Art"],
      proof: 1,
      why: "The second sentence names her subject."
    },
    {
      lines: [
        "The science building has a café on the first floor.",
        "The library is on the second floor.",
        "The computer lab is one floor above the library."
      ],
      q: "Which floor is the computer lab on?",
      ans: "The third floor",
      opts: ["The third floor", "The first floor", "The second floor"],
      proof: 2,
      why: "One floor above the second is the third."
    },
    {
      lines: [
        "The hotel check-in time is 3 p.m.",
        "Wilbur arrives at noon.",
        "He has to wait for his room."
      ],
      q: "How early is Wilbur?",
      ans: "Three hours",
      opts: ["Three hours", "One hour", "Twelve hours"],
      proof: 1,
      why: "Noon is three hours before 3 p.m."
    },
    {
      lines: [
        "Octopuses can change colour in less than a second.",
        "They use this to hide from predators.",
        "Some also use it to signal to each other."
      ],
      q: "What is the main idea?",
      ans: "Colour change serves octopuses in several ways",
      opts: ["Colour change serves octopuses in several ways", "Predators are fast", "Octopuses are colourful pets"],
      proof: 0,
      why: "The first sentence introduces the ability the others explain."
    },
    {
      lines: [
        "The author praises the city's new trams.",
        "She notes they are quiet and frequent.",
        "Her only complaint is the ticket price."
      ],
      q: "What is her overall attitude?",
      ans: "Mostly positive",
      opts: ["Mostly positive", "Strongly negative", "Uninterested"],
      proof: 0,
      why: "One minor complaint follows the praise."
    },
    {
      lines: [
        "Platform 4 is undergoing track repairs until Sunday.",
        "Express trains to Central now depart from Platform 2.",
        "Ticket offices close at 8 p.m."
      ],
      q: "Where do you board the express train to Central?",
      ans: "Platform 2",
      opts: ["Platform 2", "Platform 4", "The ticket office"],
      proof: 1,
      why: "The second line gives the temporary departure platform."
    },
    {
      lines: [
        "Early-bird registration ends on 10 May.",
        "After that date, the fee rises by 25%.",
        "Group discounts apply to teams of four or more."
      ],
      q: "When does the price go up?",
      ans: "After 10 May",
      opts: ["After 10 May", "Before 10 May", "Only for solo entries"],
      proof: 1,
      why: "Missing the early-bird deadline triggers the increase."
    },
    {
      lines: [
        "Although the app launched with few bugs, retention fell in week two.",
        "Survey notes showed users wanted offline flashcards.",
        "The next release adds downloadable decks."
      ],
      q: "What drove the planned feature?",
      ans: "User feedback from surveys",
      opts: ["User feedback from surveys", "Lower server costs", "Launch-day crashes"],
      proof: 1,
      why: "Survey notes identified the missing offline feature."
    }
  ],

  // 6. Writing Studio: [level, title, task]
  writingStudio: [
    ["A1", "People and names", "Write 4–5 sentences introducing someone you know. Include their name, role, and one thing they enjoy."],
    ["A2", "Opinion paragraph", "Do students learn better in groups or individually? State your view and give two reasons."],
    ["B1", "Public spaces", "Argue for improving one public space in your town or city with concrete suggestions."],
    ["B2", "Argument & counterargument", "Should cities prioritise public transport over road expansion? Write a balanced argument."],
    ["C1", "Policy recommendation", "Recommend a policy for responsible AI use in schools, including safeguards."],
    ["A2", "Weekend review", "Review a film, book, or café you tried recently in 5–6 sentences with one recommendation."],
    ["B1", "Problem & solution", "Traffic congestion near schools is rising. Outline two practical fixes and their trade-offs."],
    ["B2", "Trend summary", "Compare short daily study habits with weekend cramming; explain which yields better retention."],
    ["C1", "Executive memo", "Write a concise memo proposing a hybrid exam-prep schedule without sacrificing grading fairness."]
  ],

  // 7. Survival Trip
  survivalTrip: [
    { prompt: "Check-in: “Window or aisle?”", answer: "An aisle seat, please.", options: ["An aisle seat, please.", "Just give me a seat.", "Yes, I am."], why: "Answer the choice and add 'please'." },
    { prompt: "Officer: “What is the purpose of your visit?”", answer: "I'm here for a conference.", options: ["I'm here for a conference.", "That's my business.", "For two weeks."], why: "State the reason for travelling." },
    { prompt: "Security: “Would you mind opening your bag?”", answer: "Not at all. Here you are.", options: ["Not at all. Here you are.", "Yes. Open it yourself.", "Yes, I would love a bag."], why: "'Would you mind?' means 'Is it a problem?', so 'Not at all' agrees." },
    { prompt: "Clerk: “Do you have a reservation?”", answer: "Yes, under the name Riefky.", options: ["Yes, under the name Riefky.", "Obviously.", "Yes, I reserve it tomorrow."], why: "Confirm the booking clearly." },
    { prompt: "Clerk: “How will you be paying?”", answer: "By credit card, please.", options: ["By credit card, please.", "With money, of course.", "For three nights."], why: "Use 'by' for payment method." },
    { prompt: "You need a taxi. What do you say?", answer: "Could you call me a cab, please?", options: ["Could you call me a cab, please?", "Get me a cab.", "Could you call me Cab, please?"], why: "Polite request with the article 'a'." },
    { prompt: "Waiter: “Are you ready to order?”", answer: "Could I have a few more minutes?", options: ["Could I have a few more minutes?", "Can't you see I'm reading?", "Yes, I am order."], why: "Buy time politely." },
    { prompt: "You spill juice on the carpet. What do you say?", answer: "I'm so sorry. Can I help clean it?", options: ["I'm so sorry. Can I help clean it?", "That carpet was ugly anyway.", "I'm sorry for your carpet's loss."], why: "Apologise and offer practical help." },
    { prompt: "Pharmacist: “Any allergies to medicine?”", answer: "No, none that I know of.", options: ["No, none that I know of.", "I am allergy.", "Maybe next week."], why: "Clear, natural medical response." },
    { prompt: "Station staff: “Does this train stop at Central?”", answer: "Excuse me, does this train go to Central?", options: ["Excuse me, does this train go to Central?", "Central train now?", "You stop Central?"], why: "Polite, grammatical question." },
    { prompt: "Hotel: “Your room key stopped working.”", answer: "Could you reactivate it for me, please?", options: ["Could you reactivate it for me, please?", "Fix door.", "I am locked."], why: "Polite request for a quick fix." },
    { prompt: "Shop: “Would you like a receipt?”", answer: "Yes, a digital copy if possible.", options: ["Yes, a digital copy if possible.", "No receipt is never.", "Receipt me."], why: "Natural preference phrasing." }
  ],

  // 8. Form Lab
  formLab: [
    { prompt: "She is a FAST runner.", sub: "Is 'fast' an Adjective or an Adverb here?", answer: "Adjective", options: ["Adjective", "Adverb"], why: "It describes the noun 'runner'." },
    { prompt: "He drives FAST.", sub: "Is 'fast' an Adjective or an Adverb here?", answer: "Adverb", options: ["Adjective", "Adverb"], why: "It describes how he drives." },
    { prompt: "We took the EARLY train.", sub: "Is 'early' an Adjective or an Adverb here?", answer: "Adjective", options: ["Adjective", "Adverb"], why: "It describes 'train'." },
    { prompt: "They arrived EARLY.", sub: "Is 'early' an Adjective or an Adverb here?", answer: "Adverb", options: ["Adjective", "Adverb"], why: "It describes when they arrived." },
    { prompt: "She gave me a FRIENDLY smile.", sub: "Is 'friendly' an Adjective or an Adverb here?", answer: "Adjective", options: ["Adjective", "Adverb"], why: "Even though it ends in -ly, it describes the noun 'smile'." },
    { prompt: "This is HARD work.", sub: "Is 'hard' an Adjective or an Adverb here?", answer: "Adjective", options: ["Adjective", "Adverb"], why: "It describes 'work'." },
    { prompt: "He works HARD.", sub: "Is 'hard' an Adjective or an Adverb here?", answer: "Adverb", options: ["Adjective", "Adverb"], why: "It describes how he works." },
    { prompt: "The soup smells GOOD.", sub: "Is 'good' an Adjective or an Adverb here?", answer: "Adjective", options: ["Adjective", "Adverb"], why: "It follows a linking verb and describes the soup." },
    { prompt: "The bus runs DAILY.", sub: "Is 'daily' an Adjective or an Adverb here?", answer: "Adverb", options: ["Adjective", "Adverb"], why: "It says how often the bus runs." },
    { prompt: "They held a WEEKLY meeting.", sub: "Is 'weekly' an Adjective or an Adverb here?", answer: "Adjective", options: ["Adjective", "Adverb"], why: "It modifies the noun 'meeting'." },
    { prompt: "The new policy sounds FAIR.", sub: "Is 'fair' an Adjective or an Adverb here?", answer: "Adjective", options: ["Adjective", "Adverb"], why: "Linking verb 'sounds' takes an adjective." },
    { prompt: "Please speak CLEARLY.", sub: "Is 'clearly' an Adjective or an Adverb here?", answer: "Adverb", options: ["Adjective", "Adverb"], why: "It modifies the verb 'speak'." }
  ]
,
  // 9. Grammar Records: [recordId, area, ruleSummary, sampleTrap, fix]
  grammarRecords: [
    ["T-01", "Tenses", "Past Perfect vs. Past Simple", "After she finished the test, she had gone home.", "Use Past Simple for the later action; reserve Past Perfect for the earlier one."],
    ["T-02", "Tenses", "Future Perfect", "By Friday, I finish the draft.", "Use 'will have + past participle' for completion before a deadline."],
    ["A-01", "Agreement", "Intervention Phrases", "The box of flashcards are missing.", "Agree with the head noun ('box'), not the prepositional object."],
    ["M-01", "Modals & Mood", "Mandative Subjunctive", "The tutor insists he arrives early.", "Use bare infinitive ('arrive') in formal recommendations."],
    ["I-01", "Inversion", "Negative Fronting", "Never I have seen such a trick.", "Invert auxiliary and subject after negative/restrictive openers."]
  ]
,
  // 10. Tense Lab (Betty Azar 12-Tense System): { prompt, sub, tense, answer, options, why }
  tenseLab: [
    { prompt: "Water ___ at 100°C at sea level.", sub: "Azar 12-Tense Lab · Simple Present", tense: "Simple Present", answer: "boils", options: ["boils", "is boiling", "has boiled", "boiled"], why: "General truths and scientific facts use Simple Present." },
    { prompt: "Listen! Someone ___ at the front door.", sub: "Azar 12-Tense Lab · Present Progressive", tense: "Present Progressive", answer: "is knocking", options: ["is knocking", "knocks", "has knocked", "was knocking"], why: "An action happening right at the moment of speaking." },
    { prompt: "We ___ three mock tests so far this week.", sub: "Azar 12-Tense Lab · Present Perfect", tense: "Present Perfect", answer: "have completed", options: ["have completed", "completed", "are completing", "had completed"], why: "Unfinished time frame ('so far this week') with present relevance." },
    { prompt: "She ___ for the IELTS exam since April.", sub: "Azar 12-Tense Lab · Present Perfect Progressive", tense: "Present Perfect Progressive", answer: "has been studying", options: ["has been studying", "studies", "studied", "had studied"], why: "Duration from a past starting point up to now." },
    { prompt: "They ___ the contract yesterday afternoon.", sub: "Azar 12-Tense Lab · Simple Past", tense: "Simple Past", answer: "signed", options: ["signed", "have signed", "were signing", "had signed"], why: "Completed action at a specific past time." },
    { prompt: "The lights went out while we ___ the essay.", sub: "Azar 12-Tense Lab · Past Progressive", tense: "Past Progressive", answer: "were editing", options: ["were editing", "edited", "have edited", "had been editing"], why: "Background action in progress when another past event interrupted." },
    { prompt: "By the time the train arrived, he ___ the platform.", sub: "Azar 12-Tense Lab · Past Perfect", tense: "Past Perfect", answer: "had left", options: ["had left", "left", "was leaving", "has left"], why: "Earlier completed past action before another past event." },
    { prompt: "Before the move, they ___ in Bandung for eight years.", sub: "Azar 12-Tense Lab · Past Perfect Progressive", tense: "Past Perfect Progressive", answer: "had been living", options: ["had been living", "lived", "have lived", "were living"], why: "Continuous duration leading up to a past reference point." },
    { prompt: "I promise I ___ you the notes tonight.", sub: "Azar 12-Tense Lab · Simple Future", tense: "Simple Future", answer: "will send", options: ["will send", "am sending", "have sent", "sent"], why: "Spontaneous promise/decision uses 'will + base verb'." },
    { prompt: "At 9 a.m. tomorrow, we ___ the oral rubric.", sub: "Azar 12-Tense Lab · Future Progressive", tense: "Future Progressive", answer: "will be discussing", options: ["will be discussing", "discuss", "will have discussed", "are discussing"], why: "Action in progress at a specific future moment." },
    { prompt: "By December, she ___ all twelve tense modules.", sub: "Azar 12-Tense Lab · Future Perfect", tense: "Future Perfect", answer: "will have finished", options: ["will have finished", "finishes", "is finishing", "will be finishing"], why: "Action completed before a stated future deadline." },
    { prompt: "By next June, they ___ together for a decade.", sub: "Azar 12-Tense Lab · Future Perfect Progressive", tense: "Future Perfect Progressive", answer: "will have been working", options: ["will have been working", "will work", "have worked", "worked"], why: "Ongoing duration measured up to a future point." }
  ]
};
