/* TOEFL ITP, TOEFL iBT and PTE practice. Original items; sample answers are illustrations, not official scores. */
(() => {
  let stream = null, recorder = null, url = null, tick = null, visit = 0;
  function stop() {
    visit++; clearInterval(tick); window.speechSynthesis?.cancel();
    if (recorder && recorder.state !== "inactive") recorder.stop();
    stream?.getTracks().forEach(t => t.stop()); recorder = stream = null;
    if (url) URL.revokeObjectURL(url); url = null;
  }
  function open(title, heading) {
    stop(); clearTimers(); activeGameId = null;
    $("homeView").hidden = true; $("floatControls").hidden = true; $("playView").hidden = false;
    $("activeTitle").textContent = title;
    const stage = $("stage"); stage.hidden = false; stage.innerHTML = ""; window.scrollTo(0, 0);
    el("h2", heading, "", stage);
    return stage;
  }
  const wide = (label, fn, parent, cls = "") => { const b = btn(label, fn, cls, parent); b.style.cssText = "display:block;width:100%;margin:8px 0;"; return b; };
  const say = text => { if (!window.speechSynthesis) return; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = "en-US"; u.rate = 0.9; speechSynthesis.speak(u); };
  function countdown(node, seconds, done) {
    clearInterval(tick);
    let left = seconds;
    const show = () => { node.textContent = `Time left: ${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`; };
    show();
    tick = setInterval(() => { left--; show(); if (left <= 0) { clearInterval(tick); done?.(); } }, 1000);
  }
  function recording(stage, seconds, clock) {
    const player = document.createElement("audio");
    player.controls = true; player.hidden = true; player.style.width = "100%";
    let busy = false;
    const record = wide("Record my answer", async () => {
      if (recorder?.state === "recording") return recorder.stop();
      if (busy) return;
      busy = true;
      const here = visit;
      try {
        const s = await navigator.mediaDevices.getUserMedia({ audio: true });
        if (here !== visit) return s.getTracks().forEach(t => t.stop());
        stream = s;
        const chunks = [], r = recorder = new MediaRecorder(s);
        r.ondataavailable = e => chunks.push(e.data);
        r.onstop = () => {
          s.getTracks().forEach(t => t.stop());
          if (here !== visit) return;
          clearInterval(tick);
          if (url) URL.revokeObjectURL(url);
          url = URL.createObjectURL(new Blob(chunks, { type: r.mimeType }));
          player.src = url; player.hidden = false; record.textContent = "Record again";
        };
        r.start(); record.textContent = "Stop";
        countdown(clock, seconds, () => { if (r.state === "recording") r.stop(); });
      } catch (e) { clock.textContent = "The microphone isn’t available here. Practise aloud instead."; }
      finally { busy = false; }
    }, stage, "primary");
    stage.append(player);
  }

  const COLORS = ["#e04848", "#2ea057", "#3478dc", "#b7791f", "#8b5cf6"];
  // A sample is [level, note, [job, sentence], ...]
  function samples(stage, list) {
    el("h3", "Sample answers", "", stage);
    list.forEach(([level, note, ...parts]) => {
      const d = el("details", "", "", stage);
      el("summary", level, "", d);
      parts.forEach(([job, text], i) => {
        const p = el("p", "", "", d);
        p.style.cssText = `border-left:4px solid ${COLORS[i % COLORS.length]};padding-left:8px;`;
        el("small", `${job}: `, "muted", p);
        p.append(text);
      });
      el("p", note, "muted", d);
    });
  }

  // Speaking or writing task: prompt, structure, timer, then samples.
  function task(x, t) {
    const stage = open(x.name, t.title);
    el("p", t.time, "muted", stage);
    el("p", t.prompt, "big", stage);
    if (t.speak) wide("Listen to the question", () => say(t.prompt), stage);
    el("h3", "How to structure it", "", stage);
    const ol = el("ol", "", "", stage);
    t.plan.forEach(s => el("li", s, "", ol));
    const clock = el("p", "", "muted", stage);
    if (t.speak) recording(stage, t.seconds, clock);
    else {
      const area = document.createElement("textarea");
      area.rows = 8; area.placeholder = "Write here";
      area.style.cssText = "width:100%;box-sizing:border-box;font:inherit;padding:10px;";
      const count = el("p", "0 words", "muted", null);
      area.oninput = () => { count.textContent = `${area.value.trim() ? area.value.trim().split(/\s+/).length : 0} words`; };
      wide("Start timer", () => countdown(clock, t.seconds, () => { clock.textContent = "Time. Check your work."; }), stage);
      stage.append(clock, area, count);
    }
    samples(stage, t.samples);
    wide(`← All ${x.name} practice`, () => menu(x), stage);
  }

  // Listen and repeat: hear it, say it, then reveal the text.
  function repeat(x, sentences, n = 0) {
    const stage = open(x.name, "Listen and repeat");
    el("p", `Sentence ${n + 1} of ${sentences.length}. Listen, then repeat it exactly.`, "muted", stage);
    wide("Play sentence", () => say(sentences[n]), stage, "primary");
    const clock = el("p", "", "muted", stage);
    recording(stage, 12, clock);
    const shown = el("p", "", "big", stage);
    wide("Show the sentence", () => { shown.textContent = sentences[n]; }, stage);
    wide(n + 1 < sentences.length ? "Next sentence" : "Start again", () => repeat(x, sentences, (n + 1) % sentences.length), stage);
    wide(`← All ${x.name} practice`, () => menu(x), stage);
  }

  // Multiple choice: [prompt, right, wrong, wrong, wrong, reason, audio?]
  function quiz(x, title, items, n = 0, score = 0) {
    const stage = open(x.name, title);
    if (n >= items.length) {
      el("p", `${score} of ${items.length} correct`, "big", stage);
      wide("Try again", () => quiz(x, title, items), stage, "primary");
      return wide(`← All ${x.name} practice`, () => menu(x), stage);
    }
    const [prompt, right, a, b, c, why, audio] = items[n];
    el("p", `${n + 1} of ${items.length}`, "muted", stage);
    if (audio) wide("Play conversation", () => say(audio), stage, "primary");
    el("p", prompt, "big", stage);
    let done = false;
    (right.length === 1 ? [right, a, b, c].sort() : shuf([right, a, b, c])).forEach(option => wide(option, () => {
      if (done) return;
      done = true;
      const ok = option === right;
      el("p", `${ok ? "Correct." : `Not quite. Answer: ${right}.`} ${why}`, "", stage);
      wide("Continue", () => quiz(x, title, items, n + 1, score + (ok ? 1 : 0)), stage, "primary");
    }, stage));
  }

  const interview = (title, prompt, a, b) => ({ title, prompt, speak: true, seconds: 45, time: "45 seconds, no preparation.",
    plan: ["Answer directly.", "Give one reason.", "Give an example.", "End in one short sentence."], samples: [
      ["Developing", "Relevant and clear, but thin, with repeated words and small errors.", ...a],
      ["Stronger", "Direct, developed and connected.", ...b]] });
  const S = (answer, reason, example, ending) => [["Answer", answer], ["Reason", reason], ["Example", example], ["Ending", ending]];

  const itp = { name: "TOEFL ITP", quizzes: [
    ["Structure", [
      ["___ the heavy rain, the match continued.", "Despite", "Although", "Even", "However", "“Despite” takes a noun phrase."],
      ["The museum, ___ in 1962, attracts many students.", "built", "was built", "building", "which built", "A reduced passive clause."],
      ["Not only ___ cheap, but it is also durable.", "is the material", "the material is", "the material", "does the material", "“Not only” at the start needs inversion."],
      ["___ water boils depends on air pressure.", "The temperature at which", "The temperature which", "At which temperature", "Which the temperature", "The subject is a noun phrase with “at which”."]]],
    ["Written expression: find the error", [
      ["The results of the study (A) was (B) published (C) in a (D) respected journal.", "A", "B", "C", "D", "“Results” is plural: were."],
      ["She enjoys (A) reading, (B) swimming, and (C) to cook (D) for friends.", "C", "A", "B", "D", "Parallel form: cooking."],
      ["(A) Each of the (B) students (C) have (D) a locker.", "C", "A", "B", "D", "“Each” is singular: has."],
      ["The city is (A) famous (B) for (C) its (D) beautifully parks.", "D", "A", "B", "C", "An adjective is needed: beautiful."]]],
    ["Listening", [
      ["What does the woman mean?", "She has not finished yet.", "She finished last night.", "She will not do it.", "The man should write it.", "“I wish I were” shows it is not done.", "Have you finished the report? ... I wish I were."],
      ["What does the man suggest?", "Asking the librarian", "Buying the book", "Going home", "Waiting a week", "“Why not ask” is a suggestion.", "I can’t find that book anywhere. ... Why not ask the librarian?"],
      ["What can be understood?", "The class was cancelled.", "The class was long.", "The man was late.", "The room moved.", "“Called off” means cancelled.", "How was class? ... It was called off."]]],
    ["Reading", [
      ["Mangroves grow along warm coasts. Their tangled roots slow waves and trap mud, which protects villages and gives young fish a place to hide. What is the main idea?", "Mangroves protect coasts and shelter fish.", "Fish destroy mangrove roots.", "Villages grow mangroves to sell.", "Mud is harmful to coasts.", "The other choices are not stated."],
      ["“Their tangled roots slow waves.” The word “tangled” is closest to:", "twisted together", "very short", "brightly coloured", "easily broken", "Roots wind around each other."]]]] };

  const ibt = { name: "TOEFL iBT",
    repeat: ["The library opens at eight.", "Please bring your student card.", "The study rooms are on the second floor.", "You can borrow up to five books.", "Food is not allowed near the computers.", "If you need help, ask at the front desk.", "Books that are returned late may result in a small fine."],
    tasks: [
      interview("Interview: studying", "Do you prefer to study alone or with others? Why?",
        S("I like study alone.", "Because it is quiet and I can focus.", "In my house I study in my room and it is good.", "So alone is better for me."),
        S("I generally prefer studying alone.", "It lets me control the pace and stay focused.", "Before my last exam, I reviewed difficult topics twice without holding anyone up.", "That said, I join a group when I need to test my understanding.")),
      interview("Interview: technology", "How has technology changed the way you learn?",
        S("Technology changes my learning very much.", "I can find many information in internet.", "For example I watch video for grammar.", "It is very helpful."),
        S("It has made my learning far more flexible.", "I can review material whenever a gap opens up.", "On the train, I often replay short grammar videos.", "The challenge is not getting distracted.")),
      { title: "Write an email", time: "About 7 minutes.", seconds: 420, prompt: "You missed a class because you were ill. Email your lecturer: explain, ask what you missed and ask for one more day for the assignment.",
        plan: ["Greeting", "Why you are writing", "Details", "Polite request", "Thanks and name"], samples: [
          ["Developing", "All points are there, but the tone is direct and there are errors.", ["Greeting", "Hello sir,"], ["Purpose", "I not come to class yesterday because sick."], ["Request", "Give me the material and one more day for assignment."], ["Closing", "Thank you."]],
          ["Stronger", "Polite, complete and easy to act on.", ["Greeting", "Dear Dr. Putri,"], ["Purpose", "I am writing to explain that I missed yesterday’s class because I was ill."], ["Request", "Could you tell me what I should catch up on?"], ["Request", "Would it also be possible to submit the assignment one day later?"], ["Closing", "Thank you for your understanding. Kind regards, Dimas"]]] },
      { title: "Academic discussion", time: "About 10 minutes, at least 100 words.", seconds: 600, prompt: "Your professor asks: “Should universities require attendance?” One student says yes, for discipline. Another says no, adults can decide. Add your view.",
        plan: ["Your view", "Reason", "Example", "Respond to another student"], samples: [
          ["Developing", "A clear view, but short and simple.", ["View", "I think attendance is necessary."], ["Reason", "Students will be lazy if not."], ["Response", "I agree with the first student."]],
          ["Stronger", "Develops one idea and engages with the other side.", ["View", "I would require attendance only where learning depends on taking part."], ["Reason", "Discussion classes lose value when the group keeps changing."], ["Example", "A debate seminar with half the students absent cannot test many viewpoints."], ["Response", "The second student is right about adults, but in such classes an absence also affects others."]]] }] };

  const pte = { name: "PTE Academic",
    repeat: ["The lecture has been moved to the main hall.", "Researchers found a clear link between sleep and memory.", "All assignments must be submitted online before Friday.", "The results were different from what we had expected."],
    tasks: [
      ...[["Situation: group project", "Your project partner missed a deadline. What would you say to them?",
          ["Hey, you are late with your part. Send it today."], ["Greet and open", "Hi Rani, have you got a minute?"], ["Problem", "I noticed your section hasn’t come in yet, and our deadline is close."], ["Request", "Could you send it by tonight, or tell me if you need help?"]],
        ["Situation: library fine", "You returned a book late because you were in hospital. Speak to the librarian.",
          ["I am late because hospital. Please no fine."], ["Greet and open", "Excuse me, could I ask about a late fee?"], ["Problem", "I was in hospital last week, so I couldn’t return this book on time."], ["Request", "Would it be possible to waive the fine if I show a letter?"]]]
        .map(([title, prompt, weak, ...strong]) => ({ title, prompt, speak: true, seconds: 40, time: "10 seconds to prepare, 40 seconds to speak.", plan: ["Greet the person.", "Explain the problem.", "Make a polite request."], samples: [["Developing", "Understandable, but abrupt.", ["Message", weak[0]]], ["Stronger", "Suits the listener and the situation.", ...strong]] })),
      { title: "Essay", time: "20 minutes, 200–300 words.", seconds: 1200, prompt: "Some people think online courses will replace classrooms. To what extent do you agree?",
        plan: ["Introduction with your position", "First reason and example", "Second reason or the other side", "Conclusion"], samples: [
          ["Stronger (outline sentences)", "Build each sentence into a paragraph.", ["Position", "Online courses will change classrooms more than replace them."], ["First reason", "They widen access for people who work or live far from campus."], ["Other side", "Practical and social learning still benefits from being in one room."], ["Conclusion", "A blend of both is the likelier future."]]] }] };

  function menu(x) {
    const stage = open(x.name, `${x.name} practice`);
    el("p", "Original practice items. Sample answers are illustrations, not official scores.", "muted", stage);
    (x.quizzes || []).forEach(([title, items]) => wide(title, () => quiz(x, title, items), stage));
    if (x.repeat) wide("Listen and repeat", () => repeat(x, x.repeat), stage);
    (x.tasks || []).forEach(t => wide(t.title, () => task(x, t), stage));
    wide("← Home", showHome, stage);
  }

  window.EXAM_PRACTICE = { itpBtn: () => menu(itp), ibtBtn: () => menu(ibt), pteBtn: () => menu(pte) };
  $("backHome")?.addEventListener("click", stop);
  window.addEventListener("pagehide", stop);
})();
