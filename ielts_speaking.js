/* IELTS Speaking practice. Original prompts and illustrative answers. Recordings are never saved or sent. */
(() => {
  const PARTS = [
    { name: "Part 1: Interview", time: "4–5 minutes. Short answers of 2–4 sentences.", talk: 30,
      plan: ["Answer the question directly.", "Give a reason.", "Add one detail or example."],
      topics: [
        ["Hometown", "Where is your hometown, and what do you like about it?"],
        ["Free time", "What do you usually do in your free time?"],
        ["Food", "Do you prefer eating at home or eating out? Why?"]],
      samples: [
        ["My hometown is Bogor. I like it because is cool and the food is good. Many people like to go there.", "Clear and relevant, but short, with simple words and a missing “it”."],
        ["I come from Bogor, which is not far from Jakarta. What I like most is the weather, because it is cooler than in many other cities. The food is also very good, especially the noodles.", "Longer, linked ideas and some comparison. Vocabulary is still general."],
        ["I’m from Bogor, a city about an hour south of Jakarta. I’m really fond of the climate. It rains a lot, which can be a nuisance, but it keeps everything green, and the evenings are pleasantly cool.", "Flexible structures and more precise words, with a balanced view."],
        ["I grew up in Bogor, just south of Jakarta. What I’ve always loved is how lush it is. You get these heavy afternoon downpours and then the whole place smells fresh. Traffic aside, I can’t imagine a nicer place to have grown up.", "Natural, precise and idiomatic without sounding rehearsed."]] },
    { name: "Part 2: Long turn", time: "1 minute to prepare, then speak for 1–2 minutes.", prep: 60, talk: 120,
      plan: ["Say what you will talk about.", "Set the scene: when, where, who.", "Tell what happened, in order.", "Finish with why it matters to you."],
      topics: [
        ["A helpful person", "Describe a person who helped you. You should say who the person is, how they helped, when it happened, and explain how you felt."],
        ["A useful skill", "Describe a skill you learned. You should say what it is, how you learned it, how long it took, and explain why it is useful."],
        ["A memorable trip", "Describe a trip you remember well. You should say where you went, who you went with, what you did, and explain why you remember it."]],
      samples: [
        ["I want to talk about my teacher. Her name is Bu Sari. She teach English in my school. When I was in grade ten, I was very bad in English and I afraid to speak. She helped me after class. We practised every week. She was very patient. After that I can speak better. I was happy and I thank her. She is a good teacher and I will always remember her.", "The story can be followed, but tense errors and repeated simple sentences limit it."],
        ["I’d like to talk about my English teacher, Bu Sari, who helped me a lot in grade ten. At that time I was really afraid of speaking, because I often made mistakes. She noticed this and offered to practise with me after class every Friday. First we talked about easy topics, like food or films, and later we did presentations. After a few months I felt much more confident. I was very grateful, because without her help I might still be too shy to speak.", "Clear order and a mix of simple and complex sentences. Some wording is predictable."],
        ["The person I’d like to describe is Bu Sari, my English teacher in grade ten. Back then I dreaded speaking in class; I’d rehearse a sentence in my head and then decide not to say it. She picked up on this and suggested meeting on Friday afternoons. To begin with, we just chatted about films, and she never interrupted to correct me. Instead, she’d note things down and go through them at the end. Within a few months I’d volunteered to give a presentation, which would have been unthinkable before. Looking back, I’m really grateful, because she changed how I saw mistakes.", "Sustained and well organised, with varied tenses and natural phrases."],
        ["I’m going to tell you about Bu Sari, who taught me English in grade ten and, without making a fuss about it, got me talking. I was the sort of student who’d sit at the back hoping not to be noticed. She obviously saw through that, because one day she casually asked whether I fancied a chat after school on Fridays. It never felt like a lesson. We’d argue about films, and only at the end would she point out a couple of things I might phrase differently. The turning point came a few months later, when I put my hand up to present and surprised everyone, myself included. What stays with me is less the grammar than the patience. She made getting it wrong feel perfectly ordinary.", "Fluent, precise and well paced, with a clear point of view."]] },
    { name: "Part 3: Discussion", time: "4–5 minutes. Develop each opinion.", talk: 60,
      plan: ["State your view.", "Explain why.", "Give an example from society, not only yourself.", "Mention a limit or another side."],
      topics: [
        ["Helping others", "Why do some people help strangers while others do not?"],
        ["Learning skills", "Which skills should schools teach that they often ignore?"],
        ["Travel", "Does tourism do more good than harm to local communities?"]],
      samples: [
        ["I think because some people are kind. Their parents teach them to help. But other people are busy or afraid, so they don’t help.", "A relevant view with basic reasons that are not developed."],
        ["In my opinion, it depends on how they were raised. If parents often help their neighbours, children usually copy them. However, some people are afraid of being cheated, especially in big cities, so they prefer not to get involved.", "Reasons and contrast are clear. An example would strengthen it."],
        ["I’d say upbringing plays a big part, but the situation matters just as much. In a crowded street, for instance, people often assume someone else will step in. In a village, where everyone knows each other, ignoring a neighbour would be frowned upon.", "Developed argument with a concrete comparison and good linking."],
        ["It’s tempting to put it down to character, but I suspect circumstances do much of the work. Someone rushing to work in a crowd can easily tell themselves it’s somebody else’s problem. Put that same person alone on a quiet road and they’d probably stop. That said, habits formed at home surely make some people quicker to act.", "Nuanced, speculative and concise, with precise hedging."]] }
  ];
  // Band 5, 6, 7 and 8 style answers for the remaining topics.
  const MORE = {
    "Free time": [
      "In my free time I usually watch videos and play games. Sometimes I go out with my friend. It make me relax.",
      "I usually spend my free time watching cooking videos, because they help me relax after school. At weekends I sometimes try one of the recipes with my sister.",
      "It depends on the day, but I’m quite into cooking at the moment. After sitting at a desk all week, I find it relaxing to do something with my hands, even if the results are a bit hit and miss.",
      "Lately I’ve got hooked on baking. There’s something very calming about having to measure everything precisely, which is odd, because I’m hopelessly disorganised otherwise."],
    "Food": [
      "I like eating at home because it is cheap. My mother cook very delicious food. Outside is expensive.",
      "I prefer eating at home, mainly because it is cheaper and healthier. My mother makes excellent soto, and we can talk together while we eat. But I enjoy eating out for birthdays.",
      "On the whole I’d rather eat at home. You know exactly what goes into the food, and it doesn’t cost a fortune. That said, eating out is a nice treat when nobody fancies doing the washing up.",
      "Given the choice, I’d stay in. It’s not that I don’t enjoy restaurants, but the best conversations in my family happen over a slightly chaotic dinner, with everyone helping themselves."],
    "A useful skill": [
      "I will tell about cooking. I learn it from my mother when I am twelve. First I only cut vegetable. It take about one year. Now I can cook fried rice and soup. It is useful because I can eat when my mother is not home. I like cooking very much.",
      "I’d like to talk about cooking, which I learned from my mother when I was about twelve. At first I only washed and cut vegetables, and later she let me use the stove. It took about a year before I could make a full meal. It is useful because I can take care of myself and help my family when everyone is busy.",
      "The skill I want to describe is cooking. I picked it up from my mother around the age of twelve, mostly by hanging around the kitchen. To start with, I was only trusted with chopping, and I burnt quite a few things once I moved on to frying. It took a year or so before I could put a whole meal together. It’s come in handy ever since, especially when my parents work late, and it also saves a lot of money.",
      "I’m going to talk about cooking, something I never actually set out to learn. I was about twelve and used to loiter in the kitchen, so my mother started handing me jobs, probably to keep me out of the way. There were some memorable disasters, including rice you could have built a wall with. Gradually, though, I stopped following instructions and started tasting and adjusting. It’s useful for the obvious reasons, but what I value most is that it gave me the nerve to try things I might get wrong."],
    "A memorable trip": [
      "I want to talk about my trip to Yogyakarta. I go with my family last year. We visit Borobudur temple and eat many food. The weather was very hot. I remember it because it is my first time go there and we take many photos. I was very happy.",
      "I’m going to talk about a trip to Yogyakarta that I took with my family last year. We travelled by train, which was fun because we could see rice fields on the way. We visited Borobudur early in the morning and tried local food in the evening. I remember it well because it was the first holiday we had all taken together for a long time.",
      "I’d like to describe a family trip to Yogyakarta last year. We took the overnight train, and although hardly anyone slept, there was a real sense of excitement. The highlight was getting to Borobudur just as it was getting light, before the crowds had arrived. We spent the evenings wandering around and trying street food. It stands out because my parents, who are usually rushed off their feet, finally seemed to relax.",
      "The trip that springs to mind is one to Yogyakarta with my family last year. On paper it was nothing extraordinary: a night train, a temple and an awful lot of food. But I have a vivid memory of standing at Borobudur as the mist lifted, with my father, who never stops checking his phone, completely silent beside me. I think that’s why it stuck. It was less about the place than about seeing my parents slow down for once."],
    "Learning skills": [
      "I think school should teach cooking and money. Because students need it in the future. Now we only study for exam.",
      "I think schools should teach how to manage money. Many young people start working without knowing how to save, so they spend everything quickly. A simple class about budgeting would help them.",
      "Personal finance is the obvious gap, in my view. Students can solve complicated equations but may have no idea how a loan works. Practising with a realistic monthly budget would make maths feel relevant, although parents have a role too.",
      "I’d make a case for learning how to disagree. Schools reward getting the right answer, yet adult life is full of questions that don’t have one. Regular structured debate might help, provided it didn’t turn into a contest for the loudest voice."],
    "Travel": [
      "I think tourism is good because people get money. But sometimes tourist make the place dirty.",
      "I believe it usually brings more benefits, because local people can open shops and homestays. However, it can also cause rubbish and traffic, so the government should control it.",
      "On balance I’d say it does more good, provided it’s managed properly. It creates jobs and can give people a reason to keep traditions alive. The trouble starts when prices rise so much that residents are pushed out.",
      "It really hinges on who pockets the money. Where villagers run the homestays, tourism can be a lifeline. Where outside companies own everything, locals may be left with the litter and little else. So I’d hesitate to generalise."]
  };
  const NOTES = {
    "Part 1": ["Relevant but simple, with a few errors.", "Clear reasons and an added detail.", "Flexible, natural phrasing.", "Precise, idiomatic and personal."],
    "Part 2": ["Understandable, but tense errors and short sentences.", "Well ordered, with some complex sentences.", "Sustained, with varied vocabulary.", "Fluent, vivid and reflective."],
    "Part 3": ["A basic view with little support.", "A reason, an example and another side.", "A developed argument with a condition.", "Nuanced, with careful hedging."]
  };
  // What each sentence does. One letter per sentence, then phrase notes, then the next step.
  const ROLES = {
    A: ["Answer", "#3b82f6", "Says the main idea directly."],
    R: ["Reason", "#22a35a", "Explains why."],
    E: ["Example or detail", "#d99a00", "Makes the idea concrete."],
    S: ["Setting", "#0e9aa7", "Gives the background: who, when or where."],
    T: ["Story", "#8b5cf6", "Moves through what happened."],
    O: ["Other side", "#e05263", "Adds a contrast or a limit."],
    F: ["Why it matters", "#d6568f", "Reflects or wraps up."]
  };
  const ANN = {
    "Hometown": [
      ["ARE", "because is cool=Missing “it”: because it is cool.", "Fix the missing subject and name one special food."],
      ["ARE", "which is not far from=A “which” clause joins two ideas.;cooler than=A comparison.", "Swap “very good” for a precise word and add a downside."],
      ["ARO", "really fond of=Stronger and more natural than “like”.;a nuisance=A precise word for a problem.", "Paint a picture the listener can see."],
      ["AREF", "how lush it is=Precise word for green and full of plants.;Traffic aside=A short, natural way to admit a drawback."]],
    "Free time": [
      ["AAR", "It make me relax=Verb agreement: it makes me relax.", "Join the ideas with “because” and give an example."],
      ["AE", "because they help me relax=A clear reason.", "Use more natural phrases than “usually spend”."],
      ["AR", "quite into=Informal and natural for “interested in”.;hit and miss=Idiom: sometimes good, sometimes not.", "Add a personal, surprising detail."],
      ["AR", "got hooked on=Vivid phrase for a new passion.;hopelessly disorganised=Strong, natural collocation."]],
    "Food": [
      ["ARO", "My mother cook=Verb agreement: my mother cooks.", "Compare directly: cheaper than eating out."],
      ["AEO", "mainly because=Signals the main reason.", "Use a less common phrase for “cheaper”."],
      ["ARO", "On the whole=Softens the opinion.;cost a fortune=Idiom for very expensive.;That said=Introduces a contrast.", "Make it personal with a vivid moment."],
      ["AR", "Given the choice=A flexible way to state a preference.;slightly chaotic=Precise and lively."]],
    "A helpful person": [
      ["ASSSTTTFFF", "She teach=Past story: she taught.;I afraid=Missing verb: I was afraid.", "Keep the past tense and link sentences with “so” and “when”."],
      ["ASTTTF", "She noticed this and offered=Two past verbs joined smoothly.;without her help I might still be=A conditional.", "Show the feeling with a concrete moment."],
      ["ASTTTTF", "I dreaded=Stronger than “I was afraid”.;picked up on=Phrasal verb: noticed.;would have been unthinkable=Advanced conditional.", "Let your attitude colour the story and vary the pace."],
      ["ASTTTTFF", "without making a fuss=Natural idiom.;saw through that=Understood what was hidden.;less the grammar than the patience=Elegant contrast."]],
    "A useful skill": [
      ["ASTTTFF", "I will tell about=Say “I’m going to talk about”.;I learn it=Past: I learned it.", "Use the past tense and join the short sentences."],
      ["ASTF", "At first=Orders the story.;take care of myself=Natural phrase.", "Add a problem you had and use phrasal verbs."],
      ["ASTTF", "picked it up=Learned without formal lessons.;only trusted with=Precise and natural.;come in handy=Idiom: been useful.", "Add humour or reflection on what it changed in you."],
      ["ASTTF", "loiter=Precise word: hang around.;you could have built a wall with=Humorous exaggeration.;gave me the nerve=Idiom: gave me courage."]],
    "A memorable trip": [
      ["ASTTFF", "I go with my family=Past: I went.;eat many food=Ate a lot of food.", "Use past verbs and say why one moment mattered."],
      ["ASTF", "which was fun because=Links a detail and a reason.;taken together=Natural phrase with “holiday”.", "Choose one highlight and describe it more fully."],
      ["ASTTF", "a real sense of excitement=Strong collocation.;rushed off their feet=Idiom: very busy.", "Start with a hook and end on an insight."],
      ["ASTFF", "springs to mind=Natural way to choose a topic.;On paper=Sets up a contrast with reality."]],
    "Helping others": [
      ["ARO", "I think because=Start with the view: I think it is because…", "Develop one reason with an example."],
      ["ARO", "it depends on=Avoids a too-simple answer.;However=Signals the other side.", "Add an example from society."],
      ["AEE", "plays a big part=Natural alternative to “is important”.;step in=Phrasal verb: help or intervene.", "Question your own view and hedge it."],
      ["AEEO", "put it down to=Phrasal verb: explain it by.;I suspect=Careful hedging."]],
    "Learning skills": [
      ["ARR", "school should=Plural: schools should.", "Explain one skill in detail."],
      ["ARE", "without knowing how to save=A compact clause.", "Add a limit or another side."],
      ["AEO", "the obvious gap=Concise, precise phrase.;feel relevant=Natural collocation.", "Challenge an assumption about school."],
      ["ARO", "make a case for=Argue in favour of.;provided it didn’t=Sets a condition."]],
    "Travel": [
      ["AO", "sometimes tourist make=Plural: tourists sometimes make.", "Give an example for each side."],
      ["AO", "it usually brings=A careful generalisation.", "State a condition: it helps if…"],
      ["AEO", "On balance=Gives a weighed judgement.;pushed out=Forced to leave.", "Show that the answer depends on who benefits."],
      ["AEOF", "who pockets the money=Idiomatic: who gets it.;a lifeline=Something people depend on."]]
  };

  function annotated(answer, [roles, notes, up], parent) {
    const phrases = notes.split(";").map(x => x.split("="));
    answer.split(/(?<=[.?!])\s+/).forEach((sentence, i) => {
      const [label, colour, job] = ROLES[roles[i]] || ROLES.E;
      const d = el("details", "", "", parent);
      d.style.cssText = `border-left:4px solid ${colour};padding:6px 10px;margin:8px 0;`;
      const top = el("summary", "", "", d);
      top.style.cursor = "pointer";
      el("small", label.toUpperCase(), "muted", top).style.display = "block";
      const hits = phrases.filter(([p]) => sentence.includes(p));
      let rest = sentence;
      hits.forEach(([p]) => {
        const at = rest.indexOf(p);
        if (at < 0) return;
        top.append(rest.slice(0, at));
        el("strong", p, "", top);
        rest = rest.slice(at + p.length);
      });
      top.append(rest);
      el("p", job, "muted", d);
      hits.forEach(([p, note]) => el("p", `“${p}”: ${note}`, "", d));
    });
    if (up) el("p", `To move up a band: ${up}`, "", parent).style.fontWeight = "700";
  }

  const TIPS = ["Did I answer the question?", "Did I keep going without long pauses?", "Did I use a reason and an example?", "Did I check my tenses?"];
  let stream = null, recorder = null, url = null, tick = null, visit = 0;

  function stop() {
    visit++;
    clearInterval(tick);
    if (recorder && recorder.state !== "inactive") recorder.stop();
    stream?.getTracks().forEach(t => t.stop());
    recorder = stream = null;
    if (url) URL.revokeObjectURL(url);
    url = null;
  }

  function open(title) {
    stop();
    clearTimers();
    activeGameId = null;
    $("homeView").hidden = true;
    $("floatControls").hidden = true;
    $("playView").hidden = false;
    $("activeTitle").textContent = "IELTS Speaking";
    const stage = $("stage");
    stage.hidden = false;
    stage.innerHTML = "";
    window.scrollTo(0, 0);
    el("h2", title, "", stage);
    return stage;
  }

  const wide = (label, fn, parent, cls = "") => {
    const b = btn(label, fn, cls, parent);
    b.style.cssText = "display:block;width:100%;margin:8px 0;";
    return b;
  };

  // Plain-language summary of the public band descriptors (ielts.org).
  const GUIDE = [
    ["Fluency and coherence", "Can you keep going and stay organised?",
      ["Keeps going by repeating, correcting or slowing down; leans on the same linkers.", "Speaks at length, but sometimes loses the thread.", "Speaks at length easily; some pauses to find language.", "Fluent; pauses are mostly to think about ideas."]],
    ["Vocabulary", "How flexible and precise are your words?",
      ["Enough for the topic, but little flexibility.", "Can discuss at length; meaning is clear despite some wrong choices.", "Flexible, with some less common and idiomatic words.", "Wide and precise; idiom used well, with rare slips."]],
    ["Grammar", "How varied and accurate are your sentences?",
      ["Simple sentences mostly right; few complex ones, often wrong.", "Mixes simple and complex; errors rarely block meaning.", "Uses complex forms flexibly; many error-free sentences.", "Wide range; most sentences are error-free."]],
    ["Pronunciation", "Judge this from your recording, not from text.",
      ["Some control, but listeners have to work at times.", "Generally understood; control is uneven.", "Better than 6, with some strengths of 8.", "Easy to understand; stress and intonation used well."]]
  ];

  function guide() {
    const stage = open("How to tell the bands apart");
    el("p", "Compare one criterion at a time. Real scores combine all four.", "muted", stage);
    GUIDE.forEach(([name, question, levels]) => {
      el("h3", name, "", stage);
      el("p", question, "muted", stage);
      levels.forEach((text, n) => {
        const p = el("p", "", "", stage);
        el("strong", `Band ${n + 5}: `, "", p);
        p.append(text);
      });
    });
    wide("Try: guess the band", guess, stage, "primary");
    wide("← All IELTS topics", menu, stage);
  }

  function guess() {
    const stage = open("Guess the band");
    const part = PARTS[Math.floor(Math.random() * PARTS.length)];
    const i = Math.floor(Math.random() * part.topics.length);
    const n = Math.floor(Math.random() * 4);
    const [title, prompt] = part.topics[i];
    const [answer, note] = samplesFor(part, i)[n];
    el("p", prompt, "muted", stage);
    el("p", answer, "big", stage);
    const feedback = document.createElement("p");
    feedback.setAttribute("role", "status");
    const buttons = [5, 6, 7, 8].map(band => wide(`Band ${band}`, () => {
      buttons.forEach(b => { b.disabled = true; });
      feedback.textContent = `${band === n + 5 ? "Yes." : "Not quite."} This is the band ${n + 5} style sample. ${note}`;
      wide("Another answer", guess, stage, "primary");
      wide("← Band guide", guide, stage);
    }, stage));
    stage.append(feedback);
  }

  // Phrases for when you know what you mean but not how to say it.
  const STUCK = [
    ["You forgot the word", ["It’s the thing you use to …", "I can’t think of the exact word, but it’s a kind of …", "It’s similar to …, but …"], "I can’t think of the exact word, but it’s a kind of pan for steaming rice."],
    ["You need time to think", ["That’s an interesting question.", "Let me think for a moment.", "I’ve never really thought about that, but …"], "I’ve never really thought about that, but I suppose schools could do more."],
    ["You want to say it again, better", ["What I mean is …", "Let me put it another way.", "Or rather, …"], "Phones are bad. What I mean is, they make it hard to concentrate."],
    ["You don’t understand the question", ["Sorry, could you repeat the question?", "Could you explain what you mean by …?", "Do you mean …?"], "Could you explain what you mean by “community”?"],
    ["You’re not sure", ["As far as I know, …", "I’m not certain, but I’d guess …", "It probably depends on …"], "I’m not certain, but I’d guess most people travel by motorbike."],
    ["You want to give an example", ["Take … for example.", "A good example of this is …", "In my case, …"], "Take my village, for example. Everyone helps at weddings."],
    ["You lost your train of thought", ["Where was I? Oh yes, …", "Anyway, the point is …", "Going back to the question, …"], "Anyway, the point is that the trip brought us closer."]
  ];

  function stuck() {
    const stage = open("When you’re stuck");
    el("p", "Keep talking: describe it, buy a little time or ask. Use these naturally, not in every answer.", "muted", stage);
    STUCK.forEach(([when, phrases, example]) => {
      el("h3", when, "", stage);
      const list = el("ul", "", "", stage);
      phrases.forEach(p => el("li", p, "", list));
      el("p", `Example: ${example}`, "muted", stage);
    });
    wide("← All IELTS topics", menu, stage);
  }

  function menu() {
    const stage = open("IELTS Speaking practice");
    el("p", "Original practice questions. Sample answers are illustrations, not examiner-scored.", "muted", stage);
    wide("How to tell the bands apart", guide, stage, "primary");
    wide("Guess the band", guess, stage);
    wide("When you’re stuck: useful phrases", stuck, stage);
    PARTS.forEach(part => {
      el("h3", part.name, "", stage);
      el("p", part.time, "muted", stage);
      part.topics.forEach((topic, i) => wide(topic[0], () => task(part, i), stage));
    });
  }

  function countdown(node, seconds, label, done) {
    clearInterval(tick);
    let left = seconds;
    const show = () => { node.textContent = `${label}: ${left}s`; };
    show();
    tick = setInterval(() => {
      left--;
      show();
      if (left <= 0) { clearInterval(tick); done?.(); }
    }, 1000);
  }

  const samplesFor = (part, i) => i === 0 ? part.samples : MORE[part.topics[i][0]].map((a, n) => [a, NOTES[part.name.slice(0, 6)][n]]);

  function task(part, i) {
    const [title, prompt] = part.topics[i];
    const stage = open(title);
    el("p", part.name, "muted", stage);
    el("p", prompt, "big", stage);
    el("h3", "How to structure it", "", stage);
    const list = el("ol", "", "", stage);
    part.plan.forEach(step => el("li", step, "", list));

    const clock = el("p", "", "muted", stage);
    if (part.prep) wide("Start 1-minute preparation", () => countdown(clock, part.prep, "Prepare", () => { clock.textContent = "Time to speak."; }), stage);

    const player = document.createElement("audio");
    player.controls = true;
    player.hidden = true;
    player.style.width = "100%";
    let busy = false;
    const record = wide("Record my answer", async () => {
      if (recorder?.state === "recording") return recorder.stop();
      if (busy) return;
      busy = true;
      const here = visit;
      try {
        const s = await navigator.mediaDevices.getUserMedia({ audio: true });
        if (here !== visit || !record.isConnected) return s.getTracks().forEach(t => t.stop());
        stream = s;
        const chunks = [];
        const r = recorder = new MediaRecorder(s);
        r.ondataavailable = e => chunks.push(e.data);
        r.onstop = () => {
          s.getTracks().forEach(t => t.stop());
          if (here !== visit || !record.isConnected) return;
          clearInterval(tick);
          if (url) URL.revokeObjectURL(url);
          url = URL.createObjectURL(new Blob(chunks, { type: r.mimeType }));
          player.src = url;
          player.hidden = false;
          record.textContent = "Record again";
          clock.textContent = "Listen, then check yourself below.";
        };
        r.start();
        record.textContent = "Stop";
        countdown(clock, part.talk, "Time left", () => { if (r.state === "recording") r.stop(); });
      } catch (e) {
        clock.textContent = "The microphone isn’t available here. Practise aloud, or open this page in Chrome or Safari.";
      } finally {
        busy = false;
      }
    }, stage, "primary");
    stage.append(player);

    el("h3", "Check yourself", "", stage);
    TIPS.forEach(tip => {
      const label = el("label", "", "", stage);
      label.style.display = "block";
      const box = document.createElement("input");
      box.type = "checkbox";
      label.append(box, " " + tip);
    });

    const samples = samplesFor(part, i);
    {
      el("h3", "Sample answers", "", stage);
      el("p", "Colour and label show each sentence’s job. Tap a sentence to see why. Bold words are worth copying, or fixing at band 5.", "muted", stage);
      samples.forEach(([answer, note], n) => {
        const d = el("details", "", "", stage);
        el("summary", `Band ${n + 5} style`, "", d);
        annotated(answer, ANN[title][n], d);
        el("p", note, "muted", d);
      });
    }
    wide("← All IELTS topics", menu, stage);
  }

  $("backHome")?.addEventListener("click", stop);
  window.addEventListener("pagehide", stop);

  (window.SPEAKING_TILES ||= []).push({ id: "ieltsBtn", title: "IELTS Speaking", desc: "Prompts, structure and sample answers", open: menu });
  renderHomeList();
})();
