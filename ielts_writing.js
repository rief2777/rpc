/* IELTS Writing practice. Original tasks and illustrative answers. Drafts stay on this device. */
(() => {
  const ROLES = { I: ["Introduction", "#3b82f6", "Restates the task in new words."], V: ["Overview", "#d6568f", "Sums up the biggest trends without listing figures."],
    D: ["Details", "#d99a00", "Groups figures and compares them."], B: ["Body paragraph", "#22a35a", "One main idea, explained with support."],
    O: ["Other side", "#e05263", "Develops the second view."], C: ["Conclusion", "#8b5cf6", "Answers the question without new ideas."] };

  const TASKS = [
    { name: "Task 1: Describe data", mins: 20, min: 150, plan: ["Paraphrase the title.", "Give an overview of the main trends.", "Group and compare details.", "Give no opinions or reasons."],
      prompt: "The table shows how students travelled to one school in 2015 and 2025. Summarise the main features and make comparisons where relevant.",
      table: [["", "2015", "2025"], ["Walking", "40%", "25%"], ["Bicycle", "25%", "15%"], ["Motorbike", "20%", "40%"], ["Bus", "10%", "15%"], ["Car", "5%", "5%"]],
      extra: ["Choose a table or chart from your schoolbook and summarise it in the same way."],
      samples: [
        ["IVDD", ["The table show how students go to school in 2015 and 2025.", "Many things changed. Motorbike is more popular.", "In 2015, walking is 40%. Bicycle is 25%. Motorbike is 20%. Bus is 10% and car is 5%.", "In 2025, walking is 25%. Bicycle is 15%. Motorbike is 40%. Bus is 15% and car is 5%. I think students like motorbike because it is fast."], "Lists figures without comparing, adds an opinion and is under 150 words."],
        ["IVDD", ["The table compares the ways students travelled to a school in 2015 and in 2025.", "Overall, fewer students walked or cycled in 2025, while the number using motorbikes increased a lot. Cars stayed the least common choice.", "In 2015, walking was the most popular way, at 40%. This was followed by cycling with 25% and motorbikes with 20%. Only 10% of students took the bus, and 5% came by car.", "Ten years later, the situation was different. Motorbikes became the most popular, rising to 40%, which was double the earlier figure. However, walking fell to 25% and cycling also decreased to 15%. Bus use went up slightly to 15%, but the percentage for cars did not change and remained at 5%. In total, motorbikes and buses were used by more than half of the students. This shows a clear change from walking and cycling to other types of transport over the ten years."], "Has a clear overview and some comparison, but the wording repeats."],
        ["IVDD", ["The table compares how pupils at one school got there in 2015 and a decade later.", "Overall, there was a marked shift from self-powered to motorised travel. Motorbikes overtook walking as the most common option, while cars remained marginal in both years.", "In 2015, walking and cycling together accounted for 65% of journeys, with walking alone making up 40%. By 2025, however, these figures had dropped considerably: the proportion of walkers fell to 25%, and that of cyclists declined from 25% to 15%.", "Over the same period, motorbike use doubled, climbing from 20% to 40%. Bus travel also grew, though more modestly, from 10% to 15%. In contrast, the share of students arriving by car was unchanged at just 5%. As a result, motorised transport, which had been used by only just over a third of pupils in 2015, served a clear majority ten years later. Walking, meanwhile, slipped from first place to second over the decade."], "Groups figures logically and varies the comparisons, with accurate grammar."],
        ["IVDD", ["The table sets out the modes of transport used by students at a particular school in 2015 and 2025.", "What stands out is a decisive move away from walking and cycling towards motorised travel, driven chiefly by motorbikes. Car use, by contrast, was negligible and static.", "At the start of the period, walking was comfortably the leading choice, at 40%, and together with cycling it represented almost two thirds of all journeys. Ten years on, this combined share had shrunk to 40%, with walking down to a quarter and cycling to just 15%.", "Motorbikes showed the reverse pattern, doubling from a fifth to two fifths and thereby displacing walking as the most popular option. Buses also gained ground, albeit far less dramatically, rising by five percentage points to 15%. Consequently, whereas motorised transport had carried just 35% of students in 2015, by 2025 it accounted for 60%. The balance between the two categories had therefore been more or less reversed over the decade."], "Selects and synthesises the data skilfully, with precise and flexible wording."]] },
    { name: "Task 2: Essay", mins: 40, min: 250, plan: ["Introduce the topic and state your position.", "Body 1: one view, with a reason and example.", "Body 2: the other view, with a reason and example.", "Conclude with your answer."],
      prompt: "Some people think students should be allowed to use phones at school. Others think phones should be banned. Discuss both views and give your own opinion.",
      extra: ["Many young people move to big cities. Is this a positive or negative development?"],
      samples: [
        ["IBOC", ["Nowadays many student have phone. Some people think they can use it at school but other people think no. I will discuss this.", "First, phone is useful. Students can search the information on internet. They can use dictionary for English. Also they can call their parents when the school is finish. It is very easy and fast, so many students like it. My friends use phone every day.", "Second, phone is bad for study. Students play game and open social media when teacher is teaching. They don't listen and get bad score. Sometimes they take photo of friend and it make problem. Also the eyes can be tired if they look the screen long time.", "In conclusion, phone have good and bad. I think school should make rule. Students can use phone only when teacher allow."], "A clear position, but ideas are thin, errors are frequent and it is under 250 words."],
        ["IBOC", ["Mobile phones are very common among students today. While some people believe they should be allowed at school, others want to ban them. In my opinion, they should be allowed only with clear rules.", "On the one hand, phones can help students learn. For example, they can look up new words in an online dictionary or search for information for a project. This is especially useful in schools that do not have many computers or books. Phones are also important for safety, because students can contact their parents if a class finishes late or there is an emergency.", "On the other hand, phones can easily distract students. Many teenagers check social media or play games during lessons, and then they do not understand the material. Some students also use their phones to cheat in tests or to take pictures of others without permission. Therefore, some schools decide that it is better to ban them completely, so that students can concentrate and talk to each other more during breaks.", "In conclusion, phones have both advantages and disadvantages. I believe that banning them is not necessary if teachers control when they are used. For instance, students could keep their phones in their bags and take them out only for learning activities. Schools could also explain the rules to parents, so that everyone supports them and knows what will happen if a student breaks them. In this way, they can get the benefits without losing their focus. I think this is a fair solution for both students and teachers."], "Well organised with relevant support, though some ideas and linkers are predictable."],
        ["IBOC", ["Whether pupils should have access to phones at school is a matter of ongoing debate. Although there are sound reasons for a ban, I would argue that controlled use is the wiser policy.", "Those who favour a ban point mainly to distraction. A phone in a pocket is a constant temptation, and even a single notification can pull a student’s attention away from a demanding task. Removing devices may also encourage teenagers to talk to one another at break instead of scrolling in silence. In addition, teachers are spared the exhausting job of policing screens, which leaves more time for actual teaching. Schools that value concentration therefore have understandable reasons for wanting phones out of the building.", "Nevertheless, supporters of phones raise points that should not be dismissed. Used purposefully, a phone is a dictionary, a calculator and a research tool in one, which matters greatly in schools with limited resources. Students also need to learn to manage technology, since they will be surrounded by it at university and at work. A total ban postpones that lesson rather than teaching it, and it can leave parents unable to reach their children after school.", "In my view, the best solution is to keep phones switched off and out of sight by default, while allowing them for specific activities chosen by the teacher. This protects concentration without giving up a useful tool. In short, what schools need is not simply prohibition but clear limits that are applied consistently. Rules that students understand are also far more likely to be respected."], "A position is kept throughout, with developed ideas and flexible language."],
        ["IBOC", ["Few classroom questions divide opinion as sharply as what to do about phones. While I understand the appeal of an outright ban, I believe that its advocates and opponents are often arguing about different things.", "The case for prohibition rests on attention, which is easily broken and slow to recover. A device need not even be in use to compete for a student’s thoughts; merely expecting a message can be enough. There is also a social cost. When every spare minute can be filled by a screen, the awkward but valuable business of making conversation is all too easily avoided. For younger pupils in particular, a school day without phones may be a welcome relief. Teachers, too, can begin a lesson without first having to negotiate over what stays in a bag.", "The opposing argument is that schools ought to prepare young people for the world as it is. Adults are expected to resist distraction without anyone confiscating their devices, and that self-control has to be acquired somewhere. Moreover, where textbooks are scarce, a phone may be a student’s only route to up-to-date material. These benefits are real, but they depend on deliberate teaching; simply permitting phones delivers none of them.", "On balance, I would restrict phones firmly in the lower years and relax the rules gradually as students mature, linking each freedom to explicit guidance on how to use it. The goal should not be to keep technology out for ever, but to ensure that pupils are its users rather than its targets. That is a harder task than banning, but a more useful one."], "Nuanced and cohesive, with precise vocabulary and a well-judged position."]] }
  ];
  TASKS.push(
    { id: "t1-time", name: "Task 1: Time use", mins: 20, min: 150, plan: TASKS[0].plan, extra: [],
      prompt: "The table shows the average hours per week that students aged 13 and 17 spent on five activities. Summarise the main features and make comparisons where relevant.",
      table: [["Hours a week", "Age 13", "Age 17"], ["Homework", "5", "11"], ["Sport", "8", "4"], ["Social media", "7", "14"], ["Reading", "4", "2"], ["Part-time work", "0", "6"]],
      samples: [
        ["IVDD", ["The table show hours of student in five activities.", "The old students do many homework and social media.", "Age 13 do homework 5 hours, sport 8 hours, social media 7 hours, reading 4 hours and work 0 hour.", "Age 17 do homework 11 hours, sport 4 hours, social media 14 hours, reading 2 hours and work 6 hours. I think they are very busy."], "Copies figures as a list, adds an opinion and is far under 150 words."],
        ["IVDD", ["The table gives information about how many hours per week students aged 13 and 17 spent on five different activities.", "Overall, the older students spent more time on homework, social media and work, but less time on sport and reading.", "Social media took the most time for 17-year-olds, at 14 hours, which was double the figure for 13-year-olds. Homework also increased a lot, from 5 hours to 11 hours. In addition, the older group worked for 6 hours in a part-time job, while the younger group did not work at all.", "On the other hand, sport was the most popular activity for 13-year-olds, at 8 hours, but it fell to only 4 hours for the older students. Reading was not very popular for either group. The younger students read for 4 hours, and the older students read for just 2 hours, which was half as much. So the two groups spent their week quite differently."], "Clear overview and relevant comparisons, with simple, repeated wording."],
        ["IVDD", ["The table compares the weekly time that 13-year-olds and 17-year-olds devoted to five activities.", "Overall, the older group spent considerably more time on screens, study and paid work, whereas sport and reading were more prominent among the younger students.", "The most striking differences were in social media use and homework. At 17, students spent 14 hours a week on social media, twice as much as those aged 13. Time spent on homework rose even more sharply in proportional terms, from 5 to 11 hours. Part-time work, which did not feature at all for the younger group, accounted for 6 hours among the older one.", "By contrast, the figures for sport and reading were both halved. Sport, which was the leading activity at 13 with 8 hours, dropped to 4 hours at 17. Reading followed the same pattern, falling from 4 hours to just 2, and was the least time-consuming of the five activities for the older students."], "Groups trends logically, with varied and accurate comparisons."],
        ["IVDD", ["The table sets out how students at two ages, 13 and 17, divided their weekly time among five pursuits.", "What emerges is a clear shift with age away from sport and reading and towards social media, homework and employment. The total time accounted for is also noticeably greater for the older group.", "Social media dominated at 17, absorbing 14 hours, double the figure recorded at 13. Homework grew by a similar number of hours, more than doubling from 5 to 11, while part-time work, absent from the younger students’ week, occupied 6 hours. Together these three activities amounted to 31 hours, compared with only 12 for 13-year-olds.", "The remaining two activities moved in the opposite direction, each being cut by half. Sport, the single largest commitment at 13, slipped from 8 hours to 4, and reading dwindled from 4 hours to 2. Consequently, although the older students had far more on their schedules overall, they set aside considerably less of that time for either exercise or books."], "Synthesises totals and trends skilfully, with precise wording."]] },
    { id: "t2-homework", name: "Task 2: Homework", mins: 40, min: 250, plan: ["State your position in the introduction.", "Body 1: your first reason, with an example.", "Body 2: your second reason, or answer the other view.", "Conclude by restating your position."], extra: [],
      prompt: "Some people believe that students should be given less homework. To what extent do you agree or disagree?",
      samples: [
        ["IBBC", ["Homework is a thing that all student have. Some people say it should be less. I am agree with this.", "First, students are tired. They study at school from morning until afternoon. When they go home they must do many homework until night. They don’t have time to sleep and next day they are sleepy in class. It is not good for health.", "Second, students need time for other thing. For example, they can play sport, help parents or learn music. If homework is too many, they cannot do it. My brother always do homework and he never play football now. He is very sad about this.", "In conclusion, I agree that homework should be less. Teacher can give a little homework but not every day."], "A clear opinion with relevant reasons, but frequent errors and under 250 words."],
        ["IBBC", ["In many schools, students receive a lot of homework every day. Some people think that the amount should be reduced. I mostly agree with this opinion, although I believe that some homework is still useful.", "The main reason is that too much homework can make students tired and stressed. After a long day at school, many of them have to study again until late at night. As a result, they do not get enough sleep, and it becomes difficult to pay attention in class the next day. They may also start to dislike studying, which is the opposite of what teachers want. Parents may also worry when they see their children looking exhausted and unhappy, and this can cause arguments at home.", "Another reason is that young people need time for other activities. Playing sport keeps them healthy, and spending time with family helps them feel supported. Some students also want to learn skills such as cooking or music, which schools do not always teach. However, if they have several assignments every evening, there is very little time left for these things. On the other hand, a small amount of homework can help students remember their lessons and learn to work by themselves.", "In conclusion, I agree that students should have less homework than many of them have now. Teachers should give short and useful tasks, so that students can review their lessons and still have time to rest and enjoy their lives. If schools do this, I think that students will be healthier and will also feel more positive about learning."], "A consistent position with developed reasons; linking is somewhat mechanical."],
        ["IBBC", ["It is often argued that pupils are burdened with too much homework. I largely agree, although the problem seems to lie as much in the kind of work set as in the quantity.", "Heavy workloads carry real costs. A teenager who finishes school in the afternoon and then faces several hours of exercises is likely to sacrifice sleep, exercise or family time, and often all three. Tiredness in turn undermines concentration the following day, so the extra study can end up being self-defeating. There is also a question of fairness, since children with a quiet room, a reliable internet connection and educated parents are far better placed to complete it than those without. Homework can therefore widen the gap between students instead of closing it.", "That said, abolishing homework altogether would be a mistake. Short, well-designed tasks help to fix new material in the memory and encourage students to manage their own time, a skill they will certainly need at university. Reading a chapter before a lesson or practising a few problems afterwards can be highly effective. What achieves little is copying out pages of notes simply so that something has been assigned.", "In short, I believe homework should be reduced wherever it is excessive or routine. Schools would do better to set less of it, coordinate deadlines between teachers and make sure that every task has a clear purpose. They could also ask students how long assignments actually take, since teachers often underestimate this. Homework that is manageable and meaningful is far more likely to be done with care, and far less likely to be copied in a hurry the next morning."], "Fully developed and cohesive, with flexible, accurate language."],
        ["IBBC", ["Calls to cut homework are easy to sympathise with, particularly for anyone who has watched a child labour over worksheets late into the evening. I agree with them to a considerable extent, provided that less does not simply come to mean none.", "The strongest objection to the current load is one of diminishing returns. An initial half hour of focused practice may consolidate a lesson, but the third or fourth hour is likely to be spent in a fog of fatigue, producing work that is completed rather than understood. Meanwhile the hours it displaces are hardly trivial. Sleep, sport and unhurried conversation are not rewards to be earned once study is finished; they are part of what makes learning possible.", "Defenders of homework rightly point out that independence has to be practised. Yet independence is poorly served by repetitive exercises that leave no room for choice or thought. A more demanding alternative would be to set fewer tasks that require students to apply an idea, pursue a question of their own or prepare to argue a point in class. Such work takes more effort to design, but it repays that effort, and it is far harder to copy from a friend. Students who see the point of a task are also more inclined to give it their full attention.", "On balance, then, most heavily loaded students should be given less to do at home. The aim, however, ought to be not an easier education but a more deliberate one, in which every assignment can justify the time it takes. A school that asked this question honestly might well find that much of what it sets could be dropped without loss."], "Nuanced, tightly argued and precise throughout."]] }
  );

  const GUIDE = [
    ["Task achievement / response", ["Covers the task only partly; ideas are thin.", "Addresses the task; some ideas need development.", "Covers all parts with a clear position or overview.", "Well developed and well supported."]],
    ["Coherence and cohesion", ["Some order, but linking is weak or repetitive.", "Clear progression; linking can be mechanical.", "Logical, with a clear idea in each paragraph.", "Flows smoothly; linking is barely noticeable."]],
    ["Vocabulary", ["Limited; spelling or word errors can strain the reader.", "Adequate, with some wrong choices.", "Flexible, with some less common words.", "Wide and precise, with rare slips."]],
    ["Grammar", ["Limited range; frequent errors.", "Simple and complex forms; some errors.", "Varied forms; many error-free sentences.", "Wide range; most sentences error-free."]]
  ];

  let tick = null;
  const stop = () => clearInterval(tick);
  const count = text => (text.trim().match(/\S+/g) || []).length;
  const wide = (label, fn, parent, cls = "") => {
    const b = btn(label, fn, cls, parent);
    b.style.cssText = "display:block;width:100%;margin:8px 0;";
    return b;
  };

  function open(title) {
    stop();
    clearTimers();
    activeGameId = null;
    $("homeView").hidden = true;
    $("floatControls").hidden = true;
    $("playView").hidden = false;
    $("activeTitle").textContent = "IELTS Writing";
    const stage = $("stage");
    stage.hidden = false;
    stage.innerHTML = "";
    window.scrollTo(0, 0);
    el("h2", title, "", stage);
    return stage;
  }

  function menu() {
    const stage = open("IELTS Writing practice");
    el("p", "Original tasks. Sample answers are illustrations, not examiner-scored.", "muted", stage);
    wide("How to tell the bands apart", guide, stage, "primary");
    wide("Guess the band", guess, stage);
    TASKS.forEach(t => wide(`${t.name} · ${t.mins} minutes`, () => task(t), stage));
  }

  function guide() {
    const stage = open("How to tell the bands apart");
    GUIDE.forEach(([name, levels]) => {
      el("h3", name, "", stage);
      levels.forEach((text, n) => {
        const p = el("p", "", "", stage);
        el("strong", `Band ${n + 5}: `, "", p);
        p.append(text);
      });
    });
    wide("← All writing tasks", menu, stage);
  }

  function guess() {
    const stage = open("Guess the band");
    const t = TASKS[Math.floor(Math.random() * TASKS.length)];
    const n = Math.floor(Math.random() * 4);
    const [, paragraphs, note] = t.samples[n];
    el("p", t.prompt, "muted", stage);
    showTable(t, stage);
    paragraphs.forEach(p => el("p", p, "", stage));
    const feedback = document.createElement("p");
    feedback.setAttribute("role", "status");
    const buttons = [5, 6, 7, 8].map(band => wide(`Band ${band}`, () => {
      buttons.forEach(b => { b.disabled = true; });
      feedback.textContent = `${band === n + 5 ? "Yes." : "Not quite."} This is the band ${n + 5} style sample. ${note}`;
      wide("Another answer", guess, stage, "primary");
      wide("← All writing tasks", menu, stage);
    }, stage));
    stage.append(feedback);
  }

  function showTable(t, stage) {
    if (!t.table) return;
    const table = el("table", "", "", stage);
    table.style.cssText = "width:100%;text-align:left;";
    t.table.forEach((row, i) => {
      const tr = el("tr", "", "", table);
      row.forEach(cell => el(i ? "td" : "th", cell, "", tr));
    });
  }

  function task(t) {
    const stage = open(t.name);
    const prompts = [t.prompt, ...t.extra];
    const question = el("p", prompts[0], "big", stage);
    showTable(t, stage);
    let index = 0;
    const key = () => `rpcDraft-${t.id || t.min}-${index}`;
    const box = document.createElement("textarea");
    box.rows = 12;
    box.setAttribute("aria-label", "Your answer");
    box.style.cssText = "width:100%;box-sizing:border-box;font:inherit;padding:10px;";
    const words = document.createElement("p");
    words.className = "muted";
    const update = () => { words.textContent = `${count(box.value)} words · aim for at least ${t.min}`; };
    const load = () => {
      try { box.value = localStorage.getItem(key()) || ""; } catch (e) { box.value = ""; }
      update();
    };
    box.oninput = () => {
      update();
      try { localStorage.setItem(key(), box.value); } catch (e) {}
    };
    el("h3", "How to structure it", "", stage);
    const plan = el("ol", "", "", stage);
    t.plan.forEach(step => el("li", step, "", plan));
    const clock = el("p", "", "muted", stage);
    wide(`Start ${t.mins}-minute timer`, () => {
      stop();
      const end = Date.now() + t.mins * 60000;
      const show = () => {
        const left = Math.max(0, Math.round((end - Date.now()) / 1000));
        clock.textContent = left ? `Time left: ${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}` : "Time is up.";
        if (!left) stop();
      };
      show();
      tick = setInterval(show, 1000);
    }, stage);
    if (t.extra.length && !t.table) wide("Try another question (samples are for the first)", () => {
      index = (index + 1) % prompts.length;
      question.textContent = prompts[index];
      load();
    }, stage);
    else t.extra.forEach(p => el("p", `Extra practice: ${p}`, "muted", stage));
    stage.append(box, words);
    load();

    el("h3", "Sample answers", "", stage);
    el("p", "Open a band, then tap a label to see that paragraph’s job.", "muted", stage);
    t.samples.forEach(([roles, paragraphs, note], n) => {
      const d = el("details", "", "", stage);
      el("summary", `Band ${n + 5} style · ${count(paragraphs.join(" "))} words`, "", d);
      paragraphs.forEach((text, i) => {
        const [label, colour, job] = ROLES[roles[i]];
        const block = el("div", "", "", d);
        block.style.cssText = `border-left:4px solid ${colour};padding:2px 10px;margin:10px 0;`;
        const info = el("details", "", "", block);
        el("summary", label.toUpperCase(), "muted", info).style.fontSize = ".8rem";
        el("p", job, "muted", info);
        el("p", text, "", block);
      });
      el("p", note, "", d).style.fontWeight = "700";
    });
    wide("← All writing tasks", menu, stage);
  }

  $("backHome")?.addEventListener("click", stop);
  (window.SPEAKING_TILES ||= []).push({ id: "writingBtn", lane: "discourse", label: "Writing", title: "IELTS Writing", desc: "Task 1 and 2 with band samples", open: menu });
  renderHomeList();
})();
