/* Core tense lessons: meaning, formula, examples, timeline, contrast. */
(() => {
  // code, title, rule, [+, -, ?], [[use, example]], time words, timeline, compare, [trap, fix, why], practice [sentence, right, wrong, wrong]
  const T = [
    ["TG-01", "Present Simple", "Use it for habits, facts and timetables.",
      ["I / you / we / they + V1 · he / she / it + V-s", "do / does + not + V1", "Do / Does + subject + V1?"],
      [["Habit", "Rina walks to school."], ["Fact", "Water boils at 100°C at sea level."], ["Timetable", "The train leaves at nine."]],
      "always, usually, often, never, every day", "past ··· × × × NOW × × × ··· future", "Present Continuous is for something in progress or temporary.",
      ["He don't like coffee.", "He doesn't like coffee.", "He, she and it take does; the main verb stays in V1."],
      [["My father ___ in a bank.", "works", "work", "is work"], ["___ she speak English?", "Does", "Do", "Is"], ["They ___ not eat meat.", "do", "does", "are"]]],
    ["TG-02", "Present Continuous", "Use it for actions in progress or temporary situations around now.",
      ["am / is / are + V-ing", "am / is / are + not + V-ing", "Am / Is / Are + subject + V-ing?"],
      [["Happening now", "I am reading your message."], ["Temporary", "She is staying with her aunt this month."], ["Arrangement", "We are meeting Budi tonight."]],
      "now, right now, at the moment, this week", "past ——[≈ NOW ≈]—— future", "Present Simple is for what is usually true. Verbs such as know and want are normally not continuous.",
      ["I am knowing the answer.", "I know the answer.", "Know describes a state, so use the simple form."],
      [["Be quiet. The baby ___.", "is sleeping", "sleeps", "sleep"], ["I ___ what you mean.", "understand", "am understanding", "understanding"], ["What ___ you doing?", "are", "do", "is"]]],
    ["TG-03", "Present Perfect", "Use it to connect the past with now.",
      ["have / has + V3", "have / has + not + V3", "Have / Has + subject + V3?"],
      [["Experience", "I have visited Bali twice."], ["Result now", "She has lost her key, so she can't get in."], ["Still true", "We have lived here since 2020."]],
      "ever, never, already, yet, just, since, for", "past ×———— NOW (the link matters)", "Past Simple is for a finished time: I visited Bali last year.",
      ["I have seen him yesterday.", "I saw him yesterday.", "Yesterday is a finished time, so use Past Simple."],
      [["___ you ever eaten durian?", "Have", "Did", "Are"], ["He hasn't called ___.", "yet", "already", "ago"], ["I have known her ___ five years.", "for", "since", "from"]]],
    ["TG-04", "Present Perfect Continuous", "Use it for an activity that started earlier and is still going on, or has just stopped.",
      ["have / has + been + V-ing", "have / has + not + been + V-ing", "Have / Has + subject + been + V-ing?"],
      [["How long", "I have been waiting for an hour."], ["Recent evidence", "Your eyes are red. Have you been crying?"]],
      "for, since, all day, lately, how long", "start ×≈≈≈≈≈≈ NOW", "Present Perfect counts results: I have written three emails. This tense shows duration: I have been writing all morning.",
      ["I am studying since 7.", "I have been studying since 7.", "When an activity started in the past and continues now, use a perfect form with since + a starting point."],
      [["It ___ raining since noon.", "has been", "is", "was"], ["How long have you been ___?", "working", "work", "worked"], ["She has ___ three reports today, and all three are finished.", "written", "been writing", "writing"]]],
    ["TG-05", "Past Simple", "Use it for finished actions and states at a finished time.",
      ["V2", "did not + V1", "Did + subject + V1?"],
      [["One event", "We moved in 2019."], ["Sequence", "He opened the door and left."], ["Past habit", "I played outside every day as a child."]],
      "yesterday, last week, ago, in 2019", "——×—————— NOW", "Past Continuous gives the background: I was cooking when you called.",
      ["Did you went?", "Did you go?", "Did already shows the past, so use V1."],
      [["She ___ home two hours ago.", "went", "has gone", "goes"], ["I didn't ___ him.", "see", "saw", "seen"], ["When ___ you arrive?", "did", "have", "were"]]],
    ["TG-06", "Past Continuous", "Use it for an action in progress at a past moment.",
      ["was / were + V-ing", "was / were + not + V-ing", "Was / Were + subject + V-ing?"],
      [["At a moment", "At eight I was having dinner."], ["Interrupted", "She was sleeping when the phone rang."], ["Two together", "I was cooking while he was cleaning."]],
      "while, when, at that moment, at 8 p.m. last night", "——≈≈×≈≈—— NOW (× interrupts)", "Past Simple is for the shorter event that interrupts.",
      ["While I walked home, I was seeing an accident.", "While I was walking home, I saw an accident.", "Use Past Continuous to present an action as background or in progress. Use Past Simple to present another event as a completed occurrence."],
      [["They ___ TV when I arrived.", "were watching", "watch", "have watched"], ["He was driving when the tyre ___.", "burst", "was bursting", "has burst"], ["What were you ___ at noon?", "doing", "do", "did"]]],
    ["TG-07", "Past Perfect", "Use it for the earlier of two past times.",
      ["had + V3", "had + not + V3", "Had + subject + V3?"],
      [["Earlier event", "The bus had left before we arrived."], ["Reason", "I was hungry because I had skipped lunch."]],
      "before, after, by the time, already", "——×(had left)——×(arrived)—— NOW", "If before or after already makes the order clear, Past Simple is often fine too.",
      ["When we arrived, the film already started.", "When we arrived, the film had already started.", "The film started first."],
      [["By the time he called, I ___ asleep.", "had fallen", "have fallen", "was fall"], ["She ___ never seen snow before that trip.", "had", "has", "was"], ["After they had eaten, they ___.", "left", "have left", "leave"]]],
    ["TG-08", "Past Perfect Continuous", "Use it for how long something had been going on before a past moment.",
      ["had + been + V-ing", "had + not + been + V-ing", "Had + subject + been + V-ing?"],
      [["Duration", "He had been waiting for an hour when she came."], ["Cause", "The road was wet because it had been raining."]],
      "for, since, before, when", "——×≈≈≈≈×(past moment)—— NOW", "Past Perfect shows a completed result: He had run 5 km.",
      ["She was tired because she has been working.", "She was tired because she had been working.", "The reference point is past, so use had."],
      [["They had been ___ for hours before they rested.", "walking", "walked", "walk"], ["I ___ been studying for a year when I moved.", "had", "have", "was"], ["By noon she had ___ four pages.", "typed", "been typing", "typing"]]],
    ["TG-09", "Future Simple (will)", "Use will for predictions, promises and decisions made while speaking.",
      ["will + V1", "will not (won't) + V1", "Will + subject + V1?"],
      [["Decision now", "The phone is ringing. I will get it."], ["Promise", "I won't tell anyone."], ["Prediction", "I think she will pass."]],
      "tomorrow, soon, I think, probably", "NOW ——→ ×", "Use going to for intentions and predictions based on present evidence. Use Present Continuous for future arrangements that have been made.",
      ["I will to call you.", "I will call you.", "Will is followed by V1 without to."],
      [["A: It's hot. B: I ___ the window.", "'ll open", "open", "opened"], ["Look at those clouds. It ___ rain.", "is going to", "going to", "will to"], ["If it rains, we ___ inside.", "will stay", "stayed", "would stay"]]],
    ["TG-10", "Future Continuous", "Use it for an action that will be in progress at a future moment.",
      ["will + be + V-ing", "won't + be + V-ing", "Will + subject + be + V-ing?"],
      [["At a moment", "This time tomorrow I will be flying to Medan."], ["Polite question", "Will you be using the car tonight?"]],
      "this time tomorrow, at 8 tonight", "NOW ——≈≈×≈≈→", "Future Simple states the action; this tense puts you in the middle of it.",
      ["At nine I will working.", "At nine I will be working.", "The formula needs be before V-ing."],
      [["Don't call at seven. We ___ dinner.", "will be having", "will have had", "are have"], ["This time next week she will be ___ on a beach.", "lying", "lie", "lain"], ["Will you be ___ late?", "working", "work", "worked"]]],
    ["TG-11", "Future Perfect", "Use it for something completed before a future time.",
      ["will + have + V3", "won't + have + V3", "Will + subject + have + V3?"],
      [["Deadline", "I will have finished by Friday."], ["Total by then", "By June she will have read 20 books."]],
      "by, by then, by the time", "NOW ——×(done)——|deadline", "In a future time clause beginning with by the time, use a present form rather than will. Present Simple and Present Perfect are both possible.",
      ["By the time you will arrive, I will leave.", "By the time you arrive, I will have left.", "Use a present form after by the time; use Future Perfect for the action completed before that point."],
      [["By 2030, they ___ the bridge.", "will have built", "will build have", "have built"], ["She will have ___ by then.", "gone", "went", "go"], ["By the time he ___, we will have eaten.", "comes", "will come", "came"]]],
    ["TG-12", "Future Perfect Continuous", "Use it for how long an activity will have continued by a future time.",
      ["will + have + been + V-ing", "won't + have + been + V-ing", "Will + subject + have + been + V-ing?"],
      [["Duration by then", "By May I will have been working here for a year."]],
      "by ... for ...", "start ×≈≈≈≈≈≈|future point", "Future Perfect counts what is completed; this tense measures duration.",
      ["By July I will be living here for two years.", "By July I will have been living here for two years.", "For two years up to a future point needs have been."],
      [["By noon we will have been ___ for six hours.", "driving", "driven", "drive"], ["Next month he will have ___ teaching for ten years.", "been", "be", "being"], ["By Friday I ___ have been waiting a week.", "will", "am", "had"]]]
  ];

  const bank = {}, practice = {};
  T.forEach(([code, title, rule, form, uses, words, timeline, compare, [trap, fix, why], qs]) => {
    bank[code] = {
      code, area: "Tenses", title, rule, form, uses, timeline, compare,
      payAttentionTo: [`Time words: ${words}.`],
      example: { trap: `✗ ${trap}`, fix: `✓ ${fix}`, why }
    };
    practice[code] = qs;
  });

  // The guide comes first, followed by the existing contrast lessons.
  window.LESSON_BANK = { ...bank, ...(window.LESSON_BANK || {}) };
  window.LESSON_PRACTICE = { ...(window.LESSON_PRACTICE || {}), ...practice };
})();