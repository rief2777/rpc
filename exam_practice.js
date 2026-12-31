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
  // Two speakers: different voices where the phone has them, and always a different pitch.
  function talk(turns) {
    if (!window.speechSynthesis) return;
    speechSynthesis.cancel();
    const voices = speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang));
    turns.forEach(([who, text]) => {
      const u = new SpeechSynthesisUtterance(text);
      const voice = voices[who === "Woman" ? 0 : 1] || voices[0];
      if (voice) u.voice = voice;
      u.lang = voice ? voice.lang : "en-US";
      u.pitch = who === "Woman" ? 1.3 : 0.7;
      u.rate = 0.9;
      speechSynthesis.speak(u);
    });
  }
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
      const key = `rpcExamDraft-${x.name}-${t.title}`;
      const update = () => { count.textContent = `${area.value.trim() ? area.value.trim().split(/\s+/).length : 0} words`; };
      try { area.value = localStorage.getItem(key) || ""; } catch (e) {}
      update();
      area.oninput = () => { update(); try { localStorage.setItem(key, area.value); } catch (e) {} };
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
    if (Array.isArray(audio)) {
      el("p", `Speakers: first the ${audio[0][0].toLowerCase()}, then the ${audio[1][0].toLowerCase()}.`, "muted", stage);
      wide("Play conversation", () => talk(audio), stage, "primary");
    } else if (audio) wide("Play audio", () => say(audio), stage, "primary");
    el("p", prompt, "big", stage).style.whiteSpace = "pre-line";
    let done = false;
    (right.length === 1 ? [right, a, b, c].sort() : shuf([right, a, b, c].filter(Boolean))).forEach(option => wide(option, () => {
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
      ["What does the woman mean?", "She has not finished yet.", "She finished last night.", "She will not do it.", "The man should write it.", "“I wish I were” shows it is not done.", [["Man", "Have you finished the report?"], ["Woman", "I wish I were."]]],
      ["What does the man suggest?", "Asking the librarian", "Buying the book", "Going home", "Waiting a week", "“Why not ask” is a suggestion.", [["Woman", "I can’t find that book anywhere."], ["Man", "Why not ask the librarian?"]]],
      ["What can be understood?", "The class was cancelled.", "The class was long.", "The man was late.", "The room moved.", "“Called off” means cancelled.", [["Woman", "How was class?"], ["Man", "It was called off."]]]]],
    ["Reading", [
      ["Mangroves grow along warm coasts. Their tangled roots slow waves and trap mud, which protects villages and gives young fish a place to hide. What is the main idea?", "Mangroves protect coasts and shelter fish.", "Fish destroy mangrove roots.", "Villages grow mangroves to sell.", "Mud is harmful to coasts.", "The other choices are not stated."],
      ["“Their tangled roots slow waves.” The word “tangled” is closest to:", "twisted together", "very short", "brightly coloured", "easily broken", "Roots wind around each other."]]]] };

  const ibt = { name: "TOEFL iBT", quizzes: [
    ["Reading", [
      ["Complete the word: “Bees are impor___ to farmers because they carry pollen.”", "tant", "tance", "tantly", "ting", "An adjective is needed after “are”."],
      ["Notice: “The pool is closed Monday for cleaning. It reopens Tuesday at 7 a.m.” When can you swim next?", "Tuesday morning", "Monday evening", "Monday at 7 a.m.", "Next week", "It reopens Tuesday at 7."],
      ["“Cities are warmer than the countryside partly because dark roads absorb sunlight and release the heat at night.” What causes some of the extra warmth?", "Dark surfaces storing heat", "Cooler nights", "More farmland", "Less sunlight", "Roads absorb sunlight and release heat later."]]],
    ["Listening", [
      ["Choose the best response.", "Sure, I’ll send them tonight.", "Yes, I took the bus.", "It was a long lecture.", "No, it’s on the desk lamp.", "The speaker is asking for notes.", "Could you share your notes with me?"],
      ["What is the announcement mainly about?", "A room change", "A cancelled exam", "A new teacher", "A library fine", "The seminar moves to Room 12.", "Attention, please. Today’s history seminar will be in Room 12 instead of Room 5."],
      ["What is the speaker’s main point?", "Sleep helps memory.", "Exams should be shorter.", "Students sleep too much.", "Memory cannot improve.", "The talk links sleep with keeping new information.", "When we sleep, the brain goes over what we learned that day. That is one reason a good night can help you remember more than late studying."]]]],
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

  const pte = { name: "PTE Academic", quizzes: [
    ["Reading", [
      ["“The new policy had a significant ___ on attendance.”", "effect", "affect", "effort", "efficiency", "“Have an effect on” is the noun phrase."],
      ["Which sentence should come first?", "Many cities now offer shared bicycles.", "However, they are not always returned properly.", "This problem has led to new rules.", "Such rules include parking zones.", "It stands alone and introduces the topic."],
      ["“Although the method is cheap, it is rarely used because it is slow.” Why is it rarely used?", "It takes too long.", "It costs too much.", "It is new.", "It is unsafe.", "“Because it is slow” gives the reason."]]],
    ["Listening", [
      ["Choose the sentence you hear.", "The deadline has been extended until Friday.", "The deadline was extended on Friday.", "The deadline has been expected since Friday.", "The deadlines have been extended until Friday.", "Check each word and ending.", "The deadline has been extended until Friday."],
      ["Fill the gap: “Water is essential for all living ___.”", "organisms", "organism", "organs", "organisations", "The plural follows “all”.", "Water is essential for all living organisms."],
      ["Which is the best summary?", "Trees can cool city streets.", "Cities should remove trees.", "Summer is getting shorter.", "Roads are cheaper than parks.", "The talk is about shade and cooling.", "Planting trees along streets gives shade and releases moisture, so those streets often stay cooler in summer."]]]],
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

  // Extra items: [prompt, right, wrong, wrong, wrong, reason, audio]
  const E = (sentence, answer, why) => [sentence, answer, ...["A", "B", "C", "D"].filter(l => l !== answer), why];
  const [structure, errors, listening, reading] = itp.quizzes.map(q => q[1]);
  structure.push(
    ["___ one of the oldest cities in the region.", "Yogyakarta is", "Yogyakarta being", "Being Yogyakarta", "Yogyakarta, which is", "The sentence needs a subject and a main verb."],
    ["The harder the students practised, ___.", "the more confident they became", "they became more confident", "more confident they became", "the more they became confident", "“The more …, the more …” pattern."],
    ["Rarely ___ such a clear explanation.", "have I heard", "I have heard", "I heard", "have heard I", "A negative adverb first needs inversion."],
    ["The committee suggested that the meeting ___ postponed.", "be", "is", "was", "being", "“Suggest that” takes the base form."],
    ["___ finished the exam, the students left the room.", "Having", "Have", "They have", "Had", "A participle clause for the earlier action."],
    ["Coral reefs, ___ thousands of species, are under threat.", "which support", "they support", "support", "which supports", "A relative clause with a plural verb."],
    ["Neither the teacher nor the students ___ aware of the change.", "were", "was", "is", "has been", "The verb agrees with the nearer subject."],
    ["It was not until 1990 ___ the bridge was completed.", "that", "when", "then", "which", "“It was not until … that”."]);
  errors.push(
    E("The informations (A) on the website (B) is updated (C) every (D) week.", "A", "“Information” is uncountable."),
    E("He (A) has lived (B) in Medan (C) since (D) five years.", "C", "Use “for” with a length of time."),
    E("The number (A) of visitors (B) have increased (C) sharply (D).", "B", "“The number of” takes a singular verb."),
    E("This is (A) the most (B) easiest (C) question on (D) the test.", "B", "Do not use “most” with “easiest”."),
    E("The scientist (A) which (B) discovered it (C) received (D) a prize.", "B", "Use “who” for a person."),
    E("Students are required (A) to submit (B) they (C) essays on time (D).", "C", "A possessive is needed: their."),
    E("Despite of (A) the traffic, we (B) arrived (C) early enough (D).", "A", "“Despite” takes no “of”."),
    E("The report was (A) written (B) careful (C) by the (D) team.", "C", "An adverb is needed: carefully."));
  const L = (ask, right, a, b, c, why, first, one, two) => [ask, right, a, b, c, why, [[first, one], [first === "Man" ? "Woman" : "Man", two]]];
  listening.push(
    L("What does the man mean?", "He would like to join.", "He has already eaten.", "He cannot cook.", "He is leaving now.", "“Count me in” means yes.", "Woman", "We’re getting noodles after class.", "Count me in."),
    L("What does the woman imply?", "The test was difficult.", "She missed the test.", "The test was short.", "She wrote the test.", "“You can say that again” shows agreement.", "Man", "That test was really hard.", "You can say that again."),
    L("What will the woman probably do?", "Ask for more time", "Submit today", "Drop the course", "Help the man", "She plans to ask for an extension.", "Man", "Can you finish the project by Monday?", "I doubt it. I’d better ask for an extension."),
    L("What does the man mean?", "The printer is broken again.", "The printer is new.", "He fixed the printer.", "He does not need to print.", "“Not again” shows a repeated problem.", "Woman", "The printer isn’t working.", "Oh, not again."),
    L("What can be understood about the woman?", "She has not seen the film.", "She disliked the film.", "She saw it twice.", "She made the film.", "“I’ve been meaning to” shows she has not yet.", "Man", "Did you like the new film?", "I’ve been meaning to see it."),
    L("What does the man suggest?", "Taking a break", "Studying longer", "Going to bed tomorrow", "Changing the subject", "“Why don’t you” introduces a suggestion.", "Woman", "I’ve read this page four times.", "Why don’t you take a short walk?"),
    L("What does the woman mean?", "She is very busy.", "She is free all week.", "She enjoys waiting.", "She has finished work.", "“Up to my ears” means very busy.", "Man", "Could you help me this week?", "I’m up to my ears in assignments."),
    L("What had the man assumed?", "The library was open.", "The library was closed.", "The woman was a librarian.", "It was Sunday.", "“I thought it was” shows his belief.", "Woman", "The library is closed today.", "Really? I thought it was open on Saturdays."),
    L("What does the woman mean?", "The man should not worry.", "The man will fail.", "She did not listen.", "The talk is cancelled.", "She reassures him.", "Man", "I’m nervous about my presentation.", "You’ll do fine. You know it inside out."));
  const P = (passage, ...items) => items.map(([q, right, a, b, c, why]) => [`${passage}\n\n${q}`, right, a, b, c, why]);
  reading.push(...P("Bamboo is a grass, although many people take it for a tree. Some species grow remarkably fast, and a cut stem can be replaced by new shoots from the same root system. Builders value bamboo because it is light yet strong. It must be treated, however, or insects and moisture will damage it.",
      ["What is the passage mainly about?", "Qualities of bamboo", "How to kill insects", "Kinds of trees", "The history of building", "Every sentence describes bamboo."],
      ["Bamboo is actually a kind of", "grass", "tree", "insect", "root", "Stated in the first sentence."],
      ["The word “remarkably” is closest to", "unusually", "slightly", "slowly", "rarely", "It stresses how fast."],
      ["Why do builders value bamboo?", "It is light and strong.", "It never decays.", "It is heavy.", "It needs no treatment.", "Stated directly."],
      ["The word “It” in the last sentence refers to", "bamboo", "a builder", "moisture", "the root", "The builders’ material."]),
    ...P("Before printing, books in Europe were copied by hand, which made them slow to produce and expensive. The printing press allowed many identical copies to be made quickly. As books became cheaper, more people had a reason to learn to read, and ideas travelled further than before.",
      ["What made early books expensive?", "They were copied by hand.", "They were printed twice.", "Few ideas existed.", "Readers wrote them.", "Hand copying was slow."],
      ["The word “identical” is closest to", "exactly alike", "very large", "new", "private", "Copies were the same."],
      ["What can be inferred?", "Printing helped literacy grow.", "Printing stopped reading.", "Books became rare.", "Ideas stayed local.", "Cheaper books gave reasons to read."]));

  const note = "Community garden. Volunteers meet every Saturday from 8 to 11 a.m. Tools are provided, but bring your own gloves. New members must attend a short safety talk before their first session. The garden gives half of its vegetables to a local food bank.";
  const T = (q, right, why) => [`${note}\n\n${q}`, right, ...["True", "False", "Not Given"].filter(x => x !== right), "", why];
  const G = (spoken, q, right, a, b, why) => [q, right, a, b, "", why, spoken];
  const ielts = { name: "IELTS", quizzes: [
    ["Reading: True, False, Not Given", [
      T("Volunteers meet once a week.", "True", "Every Saturday."),
      T("Members must bring their own tools.", "False", "Tools are provided."),
      T("Gloves can be bought at the garden.", "Not Given", "Buying gloves is not mentioned."),
      T("The safety talk comes before the first session.", "True", "Stated in the third sentence."),
      T("All the vegetables go to a food bank.", "False", "Only half."),
      T("The garden opened last year.", "Not Given", "No date is given.")]],
    ["Listening: details", [
      G("The course starts on the thirteenth of March, not the thirtieth.", "When does the course start?", "13 March", "30 March", "3 March", "Thirteenth is stressed against thirtieth."),
      G("It was forty pounds, but students now pay only twenty five.", "What do students pay?", "£25", "£40", "£15", "The old price is a distractor."),
      G("Let’s meet at the museum. Actually, the museum is closed, so make it the station.", "Where will they meet?", "The station", "The museum", "The café", "The plan changes."),
      G("My surname is Halim. That’s H, A, L, I, M.", "What is the surname?", "Halim", "Halem", "Alim", "Spelled aloud."),
      G("Bring your passport and two photos. You don’t need your certificate this time.", "What is not needed?", "The certificate", "The passport", "The photos", "“Don’t need” marks it."),
      G("Most people came by bus, though the organisers had expected them to drive.", "How did most people travel?", "By bus", "By car", "On foot", "Expectation and fact differ.")]]] };

  // One-page tasks: typed answers or choices, checked together.
  const tidy = v => v.toLowerCase().replace(/[’']/g, "'").replace(/[.,]+$/, "").replace(/\s+/g, " ").trim();
  function form(x, t) {
    const stage = open(x.name, t.title);
    el("p", t.intro, "muted", stage);
    if (t.audio) wide("Play recording", () => talk(t.audio), stage, "primary");
    if (t.passage) t.passage.forEach(p => el("p", p, "", stage));
    const rows = t.items.map(([question, answers, why, options], i) => {
      const box = el("div", "", "", stage);
      box.style.cssText = "margin:14px 0;";
      const label = el("label", `${i + 1}. ${question}`, "", box);
      const field = document.createElement(options ? "select" : "input");
      field.id = `exam-field-${i}`;
      label.htmlFor = field.id;
      field.style.cssText = "display:block;width:100%;box-sizing:border-box;font:inherit;padding:8px;margin-top:4px;";
      if (options) ["Choose an answer", ...options].forEach((text, n) => { const o = el("option", text, "", field); o.value = n ? text : ""; });
      else { field.autocomplete = "off"; field.autocapitalize = "off"; field.spellcheck = false; field.setAttribute("autocorrect", "off"); }
      box.append(field);
      return { field, answers, why, result: el("p", "", "", box) };
    });
    const total = el("p", "", "big", stage);
    total.setAttribute("role", "status");
    wide("Check my answers", () => {
      let score = 0;
      rows.forEach(({ field, answers, why, result }) => {
        const ok = answers.some(a => tidy(a) === tidy(field.value));
        if (ok) score++;
        field.disabled = true;
        result.textContent = `${ok ? "✓ Correct." : `✗ Answer: ${answers[0]}.`} ${why}`;
      });
      total.textContent = `${score} of ${rows.length} correct`;
    }, stage, "primary");
    wide("Try again", () => form(x, t), stage);
    wide(`← All ${x.name} practice`, () => menu(x), stage);
  }

  const M = text => ["Man", text], W = text => ["Woman", text];
  const TF = ["True", "False", "Not Given"];
  ielts.forms = [
    { title: "Listening: form completion", intro: "A phone booking. Write NO MORE THAN TWO WORDS AND/OR A NUMBER. In the test you hear it once, and spelling counts. Read the gaps first.",
      audio: [W("Good morning, Riverside Centre. How can I help?"), M("I’d like to book a room for a family party."), W("Certainly. Can I take your surname?"), M("It’s Pratama. P, R, A, T, A, M, A."), W("And which date?"), M("The twelfth of June. Sorry, no, the fourteenth of June."), W("How many people are coming?"), M("About twenty, I thought, but it’s only going to be sixteen."), W("Then the Garden Room would suit you. It costs eighty five pounds for the evening."), M("That’s fine. What time can we arrive?"), W("The room opens at six thirty."), M("Will there be food?"), W("We can provide it. Any special requirements?"), M("Yes, vegetarian meals, please. And could we borrow a projector?"), W("Of course. Just leave a deposit of thirty pounds.")],
      items: [["Surname:", ["Pratama"], "It was spelled out."], ["Date: ___ June", ["14", "14th", "fourteenth"], "He corrected himself."], ["Number of guests:", ["16", "sixteen"], "Twenty was his first guess."], ["Name of room:", ["Garden Room", "the Garden Room", "Garden"], "Suggested by the receptionist."], ["Room price: £", ["85", "£85", "eighty-five", "eighty five"], "For the evening."], ["Arrival time: ___ p.m.", ["6.30", "6:30", "six thirty"], "When the room opens."], ["Type of meals:", ["vegetarian"], "His special requirement."], ["Equipment to borrow:", ["projector", "a projector"], "He asked for it."]] },
    { title: "Reading: city trees", intro: "Spend about 15 minutes. For True, False, Not Given, use only the passage.",
      passage: ["On a hot afternoon, a street lined with mature trees can feel noticeably different from a bare one a few hundred metres away. The most obvious reason is shade. Leaves intercept much of the sunlight that would otherwise strike pavements and walls, so these surfaces absorb less heat and release less of it after dark. Trees also draw water from the soil and lose it through their leaves. As this water evaporates, it takes heat from the surrounding air.",
        "These benefits are not shared equally. In many cities, wealthier districts have considerably more tree cover than poorer ones, partly because they have larger gardens and wider pavements. Residents of crowded neighbourhoods, who are often least able to afford air conditioning, may therefore be the most exposed to extreme heat.",
        "Planting campaigns are a popular response, since they are visible and relatively cheap to announce. Keeping young trees alive is harder. Their roots are small, and many die in their first few years if nobody waters them. A sapling also casts very little shade, so the full cooling effect may not arrive for decades. For this reason, some planners argue that protecting existing large trees should come before planting new ones.",
        "Species matter too. A city that relies on a single kind of tree risks losing many at once if a pest or disease arrives. Mixing species spreads that risk. Planners must also consider roots that can lift paving, and branches that may interfere with power lines. The aim is not simply to plant as many trees as possible, but to put suitable trees where people need them and to look after them."],
      items: [["Trees cause surfaces to release less heat at night.", ["True"], "Paragraph 1: they absorb less, so release less after dark.", TF], ["Poorer districts usually have wider pavements.", ["False"], "Wider pavements are linked to wealthier districts.", TF], ["Most cities spend more on air conditioning than on trees.", ["Not Given"], "Spending is not compared.", TF], ["Newly planted trees provide their full cooling effect quickly.", ["False"], "It may take decades.", TF],
        ["What is the main idea of paragraph 2?", ["Tree cover is unevenly distributed."], "The paragraph compares districts.", ["Air conditioning is too expensive.", "Tree cover is unevenly distributed.", "Gardens are becoming smaller."]], ["Why do some planners favour protecting large trees?", ["New trees take a long time to help."], "Young trees die easily and give little shade.", ["Large trees are cheaper to announce.", "New trees take a long time to help.", "Large trees never catch diseases."]], ["Which title fits best?", ["Putting the right trees in the right places"], "The last sentence sums it up.", ["The history of city parks", "Why trees damage streets", "Putting the right trees in the right places"]],
        ["Complete with ONE WORD: As water ___ from leaves, it takes heat from the air.", ["evaporates"], "Paragraph 1."], ["Complete with ONE WORD: Young trees have small ___, so they need watering.", ["roots"], "Paragraph 3."], ["Complete with ONE WORD: Using a mix of ___ reduces the risk from disease.", ["species"], "Paragraph 4."]] }
  ];

  function menu(x) {
    const stage = open(x.name, `${x.name} practice`);
    el("p", "Original practice items. Sample answers are illustrations, not official scores.", "muted", stage);
    (x.quizzes || []).forEach(([title, items]) => wide(title, () => quiz(x, title, items), stage));
    (x.forms || []).forEach(t => wide(t.title, () => form(x, t), stage));
    if (x.repeat) wide("Listen and repeat", () => repeat(x, x.repeat), stage);
    (x.tasks || []).forEach(t => wide(t.title, () => task(x, t), stage));
    wide("← Home", showHome, stage);
  }

  window.EXAM_PRACTICE = { ieltsExamBtn: () => menu(ielts), itpBtn: () => menu(itp), ibtBtn: () => menu(ibt), pteBtn: () => menu(pte) };
  $("backHome")?.addEventListener("click", stop);
  window.addEventListener("pagehide", stop);
})();
