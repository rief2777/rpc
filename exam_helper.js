/* Exam Helper: formats and strategies in our own words. Formats checked December 2026. */
(() => {
  // section: [name, format, how to approach it, try this]
  const EXAMS = [
    { name: "IELTS Academic", score: "Bands 0–9", url: "https://ielts.org/take-a-test/test-types/ielts-academic-test", sections: [
      ["Listening", "40 questions, about 30 minutes. The audio plays once.", "Read the questions first, predict the kind of answer, and check spelling and word limits.", "Before playing any audio, write what each gap needs: a name, number, place or noun."],
      ["Reading", "40 questions, 60 minutes, long academic texts.", "Skim for the map of the text, then scan for each answer. Do not spend too long on one question.", "Give each paragraph of an article a five-word heading."],
      ["Writing", "60 minutes. Task 1: describe a graph, chart or process (150+ words). Task 2: essay (250+ words). Task 2 counts more.", "Task 1: introduction, overview, two detail paragraphs. Task 2: position, two developed reasons, conclusion.", "Plan in 5 minutes: “Should public transport be free? Give your view.”"],
      ["Speaking", "11–14 minutes, three parts: interview, long turn, discussion.", "Answer directly, give a reason, add an example. In part 2, use your minute to note keywords.", "Speak for one minute about a skill you learned."]] },
    { name: "TOEFL ITP Level 1", score: "310–677", url: "https://www.ets.org/toefl/itp/test-content.html", sections: [
      ["Listening", "50 questions, 35 minutes.", "Read the choices before you hear the item. Listen for meaning, since a choice that repeats the same sounds can be a trap.", "Listen to a short dialogue and say what the second speaker means in your own words."],
      ["Structure and Written Expression", "40 questions, 25 minutes. Complete sentences and find errors.", "Find the subject and verb first. Then check agreement, verb form, parallel structure, word form and articles.", "Find the error: “The list of new members are on the board.” (are → is)"],
      ["Reading", "50 questions, 55 minutes.", "Read the first sentence of each paragraph, then use the question to find the detail. Guess words from context.", "State the main idea of a paragraph in one sentence."]] },
    { name: "TOEFL iBT", score: "Bands 1–6", url: "https://www.ets.org/toefl/test-takers/ibt/about/content.html", sections: [
      ["Reading", "Adaptive. Complete the words, read daily-life texts and academic passages. About 30 minutes.", "For missing letters, use grammar and the whole sentence. For passages, locate evidence before choosing.", "Cover the last half of some words in a paragraph and restore them."],
      ["Listening", "Adaptive. Choose a response, conversations, announcements and academic talks. About 29 minutes.", "Catch the speaker’s purpose first, then the details.", "After a short talk, note its purpose and two points."],
      ["Writing", "Build a sentence, write an email and join an academic discussion. About 23 minutes.", "Email: greeting, purpose, details, request, closing. Discussion: your view, a reason, an example, a link to another idea.", "Email a lecturer to ask for a new appointment time."],
      ["Speaking", "About 8 minutes. Listen and repeat 7 sentences, then answer 4 interview questions, 45 seconds each. No preparation time.", "Repeat the meaning and word order exactly. In the interview: answer, reason, example, short ending.", "Answer in 45 seconds: “How do you prefer to study, and why?”"]] },
    { name: "PTE Academic", score: "10–90", url: "https://www.pearsonpte.com/pte-academic/test-format", sections: [
      ["Speaking and Writing", "About 76–84 minutes. Read aloud, repeat sentence, describe image, retell lecture, short answers, summarise a group discussion, respond to a situation, summarise a text, essay.", "Speak clearly at a steady pace and start before the microphone closes. Describe image: overview, two key features, conclusion. Respond to a situation: greet, explain, ask politely. Summarise discussion: topic, each view, outcome.", "You have 40 seconds: your group project partner missed a deadline. What do you say to them?"],
      ["Reading", "About 23–30 minutes: gap fills, multiple choice and reordering paragraphs.", "For reordering, find the sentence that can stand alone, then follow pronouns and linkers.", "Cut a paragraph into sentences and rebuild it."],
      ["Listening", "About 31–39 minutes: summarise a talk, choose answers, fill gaps and write from dictation.", "Take keyword notes. In dictation, check every word and ending.", "Hear one sentence once and write it exactly."]] }
  ];

  const wide = "display:block;width:100%;margin:8px 0;";
  function open(title) {
    clearTimers();
    activeGameId = null;
    $("homeView").hidden = true;
    $("floatControls").hidden = true;
    $("playView").hidden = false;
    $("activeTitle").textContent = title;
    const stage = $("stage");
    stage.hidden = false;
    stage.innerHTML = "";
    window.scrollTo(0, 0);
    return stage;
  }
  const big = (label, fn, parent) => { btn(label, fn, "", parent).style.cssText = wide; };

  function exam(x) {
    const view = open(x.name);
    el("p", `Score: ${x.score}`, "muted", view);
    // IELTS keeps its speaking and writing practice on the same page.
    if (x.id === "ieltsExamBtn") {
      [["ieltsBtn", "Speaking practice"], ["writingBtn", "Writing practice"]].forEach(([id, label]) => {
        if ($(id)) big(label, () => $(id).click(), view);
      });
    }
    const practise = (window.EXAM_PRACTICE || {})[x.id];
    if (practise) btn("Practise now", practise, "primary", view).style.cssText = wide;
    x.sections.forEach(([name, format, how, task]) => {
      const box = el("details", "", "", view);
      box.style.cssText = "margin:8px 0;";
      el("summary", name, "big", box).style.cursor = "pointer";
      el("p", format, "", box);
      el("h3", "How to approach it", "", box);
      el("p", how, "", box);
      el("h3", "Try this", "", box);
      el("p", task, "", box);
    });
    el("p", "Practice tips only, not official material. Formats change, so check before you book.", "muted", view);
    const link = el("a", "Official test page", "", view);
    link.href = x.url; link.target = "_blank"; link.rel = "noopener";
    big("← Home", showHome, view);
  }

  [["ieltsExamBtn", "IELTS", "Format, tips, speaking and writing practice"],
   ["itpBtn", "TOEFL ITP", "Listening, structure and reading"],
   ["ibtBtn", "TOEFL iBT", "All four skills"],
   ["pteBtn", "PTE Academic", "All four skills"]].forEach(([id, title, desc], i) => {
    EXAMS[i].id = id;
    (window.SPEAKING_TILES ||= []).push({ id, lane: "discourse", label: "Exam", title, desc, open: () => exam(EXAMS[i]) });
  });
  renderHomeList();
})();
