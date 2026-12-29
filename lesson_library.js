/* Lesson Library: browse, read and self-check the lessons in lessons.js. */
(() => {
  const KEY = "riefcourse-lessons-done";
  let done = new Set();
  try { done = new Set(JSON.parse(localStorage.getItem(KEY)) || []); } catch (e) {}
  // Basics first, then intermediate, then the rest.
  const rank = l => l.area === "Common Indonesian Mistakes" ? -1 : l.area === "Basics" ? 0 : l.area === "Intermediate" ? 1 : l.area === "Advanced" ? 2 : 3;
  const lessons = Object.values(window.LESSON_BANK || {}).sort((a, b) => rank(a) - rank(b));
  const PRACTICE = { "Tenses": ["tense-lab", "Tense Lab"], "Word Forms": ["form-lab", "Form Lab"], "Agreement": ["grammar-drill", "Grammar Drill"], "Punctuation": ["grammar-drill", "Grammar Drill"], "Modifiers": ["grammar-drill", "Grammar Drill"] };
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

  function library() {
    const stage = open("Lesson Library");
    el("p", `${done.size} of ${lessons.length} lessons checked`, "muted", stage);
    const search = el("input", "", "", stage);
    search.type = "search";
    search.placeholder = "Search, e.g. tense or comma";
    search.style.cssText = "width:100%;box-sizing:border-box;padding:10px;font:inherit;";
    const list = el("div", "", "", stage);
    const draw = () => {
      list.innerHTML = "";
      const term = search.value.trim().toLowerCase();
      const hits = lessons.filter(l => `${l.area} ${l.title} ${l.rule}`.toLowerCase().includes(term));
      [...new Set(hits.map(l => l.area))].forEach(area => {
        el("h3", area, "", list);
        hits.filter(l => l.area === area).forEach(l => {
          btn(`${done.has(l.code) ? "✅ " : ""}${l.title}`, () => lesson(l), "", list).style.cssText = wide;
        });
      });
      if (!hits.length) el("p", "No lessons match that.", "muted", list);
    };
    search.addEventListener("input", draw);
    draw();
  }

  function lesson(l) {
    const stage = open(l.area);
    el("h2", l.title, "", stage);
    el("p", l.rule, "big", stage);
    el("h3", "Pay attention to", "", stage);
    const ul = el("ul", "", "", stage);
    (l.payAttentionTo || []).forEach(t => el("li", t, "", ul));

    el("h3", "Check yourself: which one is better?", "", stage);
    if (l.context) el("p", l.context, "muted", stage);
    const box = el("div", "", "", stage);
    const result = el("p", "", "", stage);
    shuf([[clean(l.example.fix), true], [clean(l.example.trap), false]]).forEach(([text, right]) => {
      btn(text, () => {
        result.textContent = `${right ? "✓ Correct." : "Not quite."} ${l.example.why}`;
        sfx(right ? "good" : "bad");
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
    const next = lessons[lessons.indexOf(l) + 1];
    if (next) btn("Next lesson", () => lesson(next), "primary", row);
    if (PRACTICE[l.area]) btn(`Practise in ${PRACTICE[l.area][1]}`, () => startGame(PRACTICE[l.area][0]), "", row);
    btn("All lessons", library, "", row);
  }

  // Home screen entry, under Quick Play.
  const entry = document.createElement("button");
  entry.type = "button";
  entry.className = "quick-play";
  entry.id = "lessonsBtn";
  entry.innerHTML = `<div>Lesson Library<small>Learn a rule, then check yourself</small></div><span aria-hidden="true">→</span>`;
  entry.onclick = library;
  $("quickPlayBtn")?.after(entry);
})();
