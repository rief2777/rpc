/* Lesson Library: browse, read and self-check the lessons in lessons.js. */
(() => {
  const KEY = "riefcourse-lessons-done";
  let done = new Set();
  try { done = new Set(JSON.parse(localStorage.getItem(KEY)) || []); } catch (e) {}

  // Migrate legacy ID-01..ID-14 completion flags to INA-01..INA-14.
  done = new Set([...done].map(c => (/^ID-\d+$/.test(c) ? "INA-" + c.slice(3) : c)));

  // Basics first, then intermediate, then the rest.
  const rank = l =>
    l.area === "Common Indonesian Mistakes" ? -1 :
    l.area === "Basics" ? 0 :
    l.area === "Intermediate" ? 1 :
    l.area === "Advanced" ? 2 : 3;

  const lessons = Object.values(window.LESSON_BANK || {}).sort((a, b) => rank(a) - rank(b));

  const PRACTICE = {
    "Tenses": ["tense-lab", "Tense Lab"],
    "Word Forms": ["form-lab", "Form Lab"],
    "Agreement": ["grammar-drill", "Grammar Drill"],
    "Punctuation": ["grammar-drill", "Grammar Drill"],
    "Modifiers": ["grammar-drill", "Grammar Drill"],
    "SFL · Ideational": ["grammar-drill", "Grammar Drill"],
    "SFL · Interpersonal": ["survival-trip", "Survival Trip"],
    "SFL · Textual": ["writing-studio", "Writing Studio"],
    "Argument & Coherence": ["writing-studio", "Writing Studio"],
    "Speed Reading": ["speed-lab", "Speed Lab"]
  };

  const clean = s => String(s).replace(/^[✗✓]\s*/, "");

  function open(title) {
    clearTimers();
    activeGameId = null;
    $("homeView").hidden = true;
    $("floatControls").hidden = true;
    $("playView").hidden = false;
    const stage = $("stage");
    stage.hidden = false;
    stage.innerHTML = "";
    $("activeTitle").textContent = title;
    window.scrollTo(0, 0);
    return stage;
  }

  const wide = "display:block;width:100%;text-align:left;margin:6px 0;";

  // Shelves keep the first screen short; any area not listed lands on the last one.
  const SHELVES = [
    { svg: "mistake", name: "Common Indonesian mistakes", areas: ["Common Indonesian Mistakes"] },
    { svg: "basics", name: "Basics", areas: ["Basics"] },
    { svg: "intermediate", name: "Intermediate", areas: ["Intermediate"] },
    { svg: "advanced", name: "Advanced", areas: ["Advanced"] },
    { svg: "puzzle", name: "Collocations", areas: ["Collocations"] },
    { svg: "puzzle", name: "Phrasal verbs", areas: ["Phrasal Verbs"] },
    { svg: "clock", name: "Tenses", areas: ["Tenses"] },
    { svg: "pencil", name: "Punctuation", areas: ["Punctuation", "Sentence Boundaries"] },
    { svg: "compass", name: "Meaning and style (SFL)", areas: ["SFL · Ideational", "SFL · Interpersonal", "SFL · Textual", "Functional Grammar"] },
    { svg: "compass", name: "Argument & coherence", areas: ["Argument & Coherence"] },
    { svg: "clock", name: "Speed reading", areas: ["Speed Reading"] },
    { svg: "pencil", name: "Formulas", areas: ["Formulas"] },
    { svg: "puzzle", name: "More grammar", areas: [] }
  ];

  const shelfOf = l => SHELVES.find(s => s.areas.includes(l.area)) || SHELVES[SHELVES.length - 1];

  // Inside the SFL shelf, keep Ideational → Interpersonal → Textual in order.
  const sflOrder = area =>
    area === "SFL · Ideational" ? 0 :
    area === "SFL · Interpersonal" ? 1 :
    area === "SFL · Textual" ? 2 :
    area === "Functional Grammar" ? 3 : 4;

  const sortForShelf = shelf => {
    const items = lessons.filter(l => shelfOf(l) === shelf);
    if (shelf.name === "Meaning and style (SFL)") {
      return items.sort((a, b) => sflOrder(a.area) - sflOrder(b.area) || a.code.localeCompare(b.code));
    }
    return items;
  };

  const onShelf = shelf => sortForShelf(shelf);

  const listItem = (l, parent) => {
    btn(`${done.has(l.code) ? "✅ " : ""}${l.title}`, () => lesson(l), "", parent).style.cssText = wide;
  };

  function library() {
    const stage = open("Lesson Library");
    const search = el("input", "", "", stage);
    search.type = "search";
    search.placeholder = "Search, e.g. tense or comma";
    search.style.cssText = "width:100%;box-sizing:border-box;padding:12px;font:inherit;";
    const view = el("div", "", "", stage);

    const draw = () => {
      view.innerHTML = "";
      const term = search.value.trim().toLowerCase();
      if (term) {
        const hits = lessons.filter(l =>
          `${l.area} ${l.title} ${l.rule}`.toLowerCase().includes(term)
        );
        hits.forEach(l => listItem(l, view));
        if (!hits.length) el("p", "No lessons match that.", "muted", view);
        return;
      }
      const next = lessons.find(l => !done.has(l.code));
      if (next) btn(`▶ ${done.size ? "Continue" : "Start here"}: ${next.title}`, () => lesson(next), "primary", view).style.cssText = wide;

      const grid = el("div", "", "", view);
      grid.style.cssText = "display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px;";

      SHELVES.forEach(shelf => {
        const items = onShelf(shelf);
        if (!items.length) return;
        const count = items.filter(l => done.has(l.code)).length;
        const tile = btn("", () => shelfView(shelf), "", grid);
        tile.style.cssText = "min-height:110px;padding:10px;";
        el("div", "", "", tile).innerHTML = iconSvg(shelf.svg, 28);
        el("div", shelf.name, "", tile);
        el("small", `${count} / ${items.length} done`, "muted", tile);
      });
    };

    search.addEventListener("input", draw);
    draw();
  }

  function shelfView(shelf) {
    const stage = open(shelf.name);
    btn("← All topics", library, "", stage);
    onShelf(shelf).forEach(l => listItem(l, stage));
  }

  // SFL colour code. Underline styles differ too, so colour is not the only clue.
  const SFL = {
    p: ["Participant",   "rgba(224,72,72,.25)",  "solid #e04848"],
    v: ["Process",       "rgba(46,160,87,.28)",  "double #2ea057"],
    c: ["Circumstance",  "rgba(52,120,220,.25)", "dotted #3478dc"],
    a: ["Attribute",     "rgba(214,160,42,.28)", "dashed #d6a02a"],
    x: ["Meta / other",  "rgba(140,140,160,.22)","solid #8c8ca0"]
  };

  function chip(parent, kind, text) {
    const entry = SFL[kind] || SFL.x;
    const [, bg, line] = entry;
    el("span", text, "", parent).style.cssText =
      `background:${bg};border-bottom:3px ${line};border-radius:3px;padding:0 2px;`;
  }

  // Examples carry explicit {p:}, {v:}, {c:}, {a:}, {x:} marks.
  function marked(parent, text) {
    text.split(/(\{[pvcax]:[^}]*\})/).forEach(part => {
      const m = part.match(/^\{([pvcax]):([\s\S]*)\}$/);
      if (m) chip(parent, m[1], m[2]);
      else parent.append(part);
    });
  }

  // Formulas are coloured by the words they use.
  const TOKENS = /(Subject|subject|I \/ you \/ we \/ they|he \/ she \/ it|object|would have|had not|had been|have been|will have|will be|will|would|had|have|has|Would|Will|Be|Do|Does|Did|Am|Is|Are|Have|Has|am|is|are|was|were|be|been|do|does|did|get|modal|Modal|verb|V-ing|V-s|V1|V2|V3)(?![A-Za-z])/;

  function formula(parent, text) {
    text.split(new RegExp("(?<![A-Za-z])" + TOKENS.source)).forEach(part => {
      if (!part) return;
      if (/^(Subject|subject|object|I \/ you \/ we \/ they|he \/ she \/ it)$/.test(part)) chip(parent, "p", part);
      else if (TOKENS.test(part) && part.match(TOKENS)[0] === part) chip(parent, "v", part);
      else parent.append(part);
    });
  }

  function legend(parent) {
    Object.keys(SFL).forEach(k => {
      chip(parent, k, SFL[k][0]);
      parent.append("  ");
    });
    // One worked example, so the labels mean something.
    const help = el("details", "", "", parent);
    el("summary", "What do the colours mean?", "", help).style.cursor = "pointer";
    const example = el("div", "", "", help);
    marked(example, "{p:Dani} {v:reads} {p:a comic} {c:at night}.");
    [["p", "who or what takes part (siapa/apa)"], ["v", "what happens or is (kata kerja)"],
     ["c", "when, where or how (keterangan)"], ["a", "what someone or something is like (sifat)"]].forEach(([k, meaning]) => {
      const row = el("div", "", "", help);
      chip(row, k, SFL[k][0]);
      row.append(`: ${meaning}`);
    });
  }

  function lesson(l) {
    const stage = open(l.area);
    el("h2", l.title, "", stage);
    el("p", l.rule, "big", stage);

    if (l.form) {
      el("h3", "Formula", "", stage);
      const key = el("p", "", "muted", stage);
      legend(key);
      ["＋", "−", "？"].forEach((sign, i) =>
        formula(el("p", `${sign}  `, "", stage), l.form[i])
      );

      el("h3", "When to use it", "", stage);
      l.uses.forEach(([use, sentence]) => {
        const p = el("p", "", "", stage);
        el("strong", `${use}: `, "", p);
        marked(p, (window.SFL_MARKS || {})[sentence] || sentence);
      });

      if (l.timeline) {
        el("h3", "Timeline", "", stage);
        el("p", l.timeline, "muted", stage);
      }

      el("h3", "Compare", "", stage);
      el("p", l.compare, "", stage);
    }

    const real = (window.REAL_EXAMPLES || {})[l.code];
    if (real) {
      const [sentence, credit, url] = real;
      el("h3", "From real life", "", stage);
      marked(el("p", "", "", stage), sentence);
      const source = el("p", "Source: ", "muted", stage);
      const link = el("a", credit, "", source);
      link.href = url; link.target = "_blank"; link.rel = "noopener";
      source.append(", CC BY-SA 4.0. Colour marks added.");
    }

    el("h3", "Pay attention to", "", stage);
    const ul = el("ul", "", "", stage);
    (l.payAttentionTo || []).forEach(t => el("li", t, "", ul));

    el("h3", "Check yourself: which one is better?", "", stage);
    if (l.context) el("p", l.context, "muted", stage);

    const box = el("div", "", "", stage);
    const result = el("p", "", "", stage);
    const coloured = el("p", "", "", stage);

    // Colour appears only after answering, so it never gives the answer away.
    const showColours = () => {
      const mark = (window.SFL_MARKS || {})[clean(l.example.fix)];
      if (!mark) return;
      coloured.innerHTML = "";
      legend(coloured);
      el("br", "", "", coloured);
      marked(coloured, mark);
    };

    shuf([[clean(l.example.fix), true], [clean(l.example.trap), false]]).forEach(([text, right]) => {
      btn(text, () => {
        result.textContent = `${right ? "✓ Correct." : "Not quite."} ${l.example.why}`;
        sfx(right ? "good" : "bad");
        showColours();
        if (right) {
          done.add(l.code);
          try { localStorage.setItem(KEY, JSON.stringify([...done])); } catch (e) {}
        }
      }, "", box).style.cssText = wide;
    });

    const questions = (window.LESSON_PRACTICE || {})[l.code] || [];
    if (questions.length) el("h3", "Practice", "", stage);
    questions.forEach(([sentence, right, ...wrong], n) => {
      el("p", `${n + 1}. ${sentence}`, "", stage);
      const choices = el("div", "", "row", stage);
      const note = el("p", "", "muted", stage);
      shuf([right, ...wrong]).forEach(option => {
        btn(option, () => {
          const ok = option === right;
          note.textContent = ok ? "✓ Correct." : "Not quite. Try again.";
          sfx(ok ? "good" : "bad");
        }, "", choices);
      });
    });

    const row = el("div", "", "row", stage);
    const siblings = onShelf(shelfOf(l));
    const next = siblings[siblings.indexOf(l) + 1];
    if (next) btn("Next lesson", () => lesson(next), "primary", row);
    if (PRACTICE[l.area]) btn(`Practise in ${PRACTICE[l.area][1]}`, () => startGame(PRACTICE[l.area][0]), "", row);
    btn(`Back to ${shelfOf(l).name}`, () => shelfView(shelfOf(l)), "", row);
  }

  (window.SPEAKING_TILES ||= []).push({
    id: "lessonsBtn",
    lane: "grammar",
    label: "Lessons",
    title: "Lesson Library",
    desc: "Learn a rule, then check yourself",
    open: library
  });

  renderHomeList();
})();