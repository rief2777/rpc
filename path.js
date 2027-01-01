/* A1-A2 path: notice, choose, write, listen, then review after 2 and 7 days. */
(() => {
const LESSONS = [
 {
  "title": "Keep “be”",
  "rule": "Use am, is or are before an adjective, noun or place.",
  "examples": "I am tired. / She is at home.",
  "choose": [
   "My mother ___ very kind.",
   "is",
   "does",
   "“Kind” describes her, so it needs “is”.",
   "“Does” goes with an action verb, not an adjective."
  ],
  "write": [
   "Saya lapar.",
   [
    "I am hungry",
    "I'm hungry"
   ]
  ],
  "listen": [
   "They are at the library.",
   "Where are they?",
   "At the library",
   "At the market"
  ]
 },
 {
  "title": "He, she and -s",
  "rule": "With he, she or it, add -s to the verb in the Present Simple.",
  "examples": "He works here. / She likes tea.",
  "choose": [
   "My father ___ coffee.",
   "drinks",
   "drink",
   "“My father” is “he”, so the verb takes -s.",
   "“Drink” goes with I, you, we and they."
  ],
  "write": [
   "Dia (perempuan) tinggal di Bekasi.",
   [
    "She lives in Bekasi"
   ]
  ],
  "listen": [
   "He gets up at five.",
   "What time does he get up?",
   "Five",
   "Nine"
  ]
 },
 {
  "title": "Don’t and doesn’t",
  "rule": "Use don’t or doesn’t plus the base verb.",
  "examples": "I don’t smoke. / He doesn’t drive.",
  "choose": [
   "She doesn’t ___ meat.",
   "eat",
   "eats",
   "After “doesn’t”, the verb has no -s.",
   "The -s is already in “doesn’t”."
  ],
  "write": [
   "Saya tidak suka durian.",
   [
    "I don't like durian",
    "I do not like durian"
   ]
  ],
  "listen": [
   "She doesn't work on Sunday.",
   "When is she free?",
   "Sunday",
   "Monday"
  ]
 },
 {
  "title": "Plurals",
  "rule": "Add a plural ending after two or more.",
  "examples": "two books / three boxes",
  "choose": [
   "I have three ___.",
   "cats",
   "cat",
   "Three is more than one.",
   "English marks the plural even when a number shows it."
  ],
  "write": [
   "Saya punya dua adik laki-laki.",
   [
    "I have two younger brothers",
    "I have two little brothers"
   ]
  ],
  "listen": [
   "We need four chairs.",
   "How many chairs?",
   "Four",
   "Five"
  ]
 },
 {
  "title": "A and an",
  "rule": "Use a or an for one countable thing; an goes before a vowel sound.",
  "examples": "a pen / an apple",
  "choose": [
   "He is ___ engineer.",
   "an",
   "a",
   "“Engineer” starts with a vowel sound.",
   "“A” goes before a consonant sound."
  ],
  "write": [
   "Saya seorang guru.",
   [
    "I am a teacher",
    "I'm a teacher"
   ]
  ],
  "listen": [
   "I want an orange.",
   "What does the speaker want?",
   "An orange",
   "A lemon"
  ]
 },
 {
  "title": "Questions with do",
  "rule": "For an action, begin with do or does, then the subject and base verb.",
  "examples": "Do you swim? / Does she cook?",
  "choose": [
   "___ your sister play badminton?",
   "Does",
   "Is",
   "“Play” is an action and “your sister” is “she”.",
   "“Is” would need “playing”."
  ],
  "write": [
   "Kamu tinggal di mana?",
   [
    "Where do you live"
   ]
  ],
  "listen": [
   "Do you have a pen?",
   "What is the speaker asking for?",
   "A pen",
   "A book"
  ]
 },
 {
  "title": "Past time",
  "rule": "For a finished past time, use the past form.",
  "examples": "I went yesterday. / She cooked last night.",
  "choose": [
   "We ___ to Bogor last week.",
   "went",
   "go",
   "“Last week” is finished.",
   "“Go” talks about habits or the present."
  ],
  "write": [
   "Saya menonton TV tadi malam.",
   [
    "I watched TV last night",
    "I watched television last night"
   ]
  ],
  "listen": [
   "He missed the bus this morning.",
   "What did he miss?",
   "The bus",
   "The class"
  ]
 },
 {
  "title": "There is and there are",
  "rule": "Use there is for one thing and there are for more than one.",
  "examples": "There is a bank. / There are two shops.",
  "choose": [
   "___ many students here.",
   "There are",
   "There have",
   "“Students” is plural, and we are saying they exist.",
   "“Have” needs an owner, such as “we”."
  ],
  "write": [
   "Ada sebuah masjid dekat rumah saya.",
   [
    "There is a mosque near my house",
    "There's a mosque near my house"
   ]
  ],
  "listen": [
   "There is a cat under the table.",
   "Where is the cat?",
   "Under the table",
   "On the chair"
  ]
 },
 {
  "title": "Like, not “very like”",
  "rule": "Put really before the verb, or very much after the object.",
  "examples": "I really like it. / I like it very much.",
  "choose": [
   "I ___ fried rice.",
   "really like",
   "very like",
   "“Really” can describe a verb.",
   "“Very” cannot go directly before a verb."
  ],
  "write": [
   "Saya sangat suka musik.",
   [
    "I really like music",
    "I like music very much",
    "I love music"
   ]
  ],
  "listen": [
   "She really likes her new school.",
   "How does she feel?",
   "Happy with it",
   "Unhappy with it"
  ]
 },
 {
  "title": "In, on, at",
  "rule": "Use at for clock times, on for days and in for months.",
  "examples": "at seven / on Monday / in May",
  "choose": [
   "The test is ___ Friday.",
   "on",
   "in",
   "Days take “on”.",
   "“In” is for months and years."
  ],
  "write": [
   "Kelas saya mulai jam tujuh.",
   [
    "My class starts at seven",
    "My class starts at 7",
    "My class begins at seven"
   ]
  ],
  "listen": [
   "The party is on Saturday at six.",
   "When is the party?",
   "Saturday at six",
   "Sunday at six"
  ]
 }
];
const KEY = "riefcourse-path";
let saved = {};
try { saved = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
const DAY = 864e5, wide = "display:block;width:100%;margin:8px 0;";
const norm = s => s.toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9' ]/g, "").replace(/\s+/g, " ").trim();
// Stars are earned over time: 1 on completion, 2 and 3 at the later reviews.
const stars = i => { const n = saved[i]?.step || 0; return "★".repeat(n) + "☆".repeat(3 - n); };
let slipped = false;
const due = i => saved[i] && saved[i].next && saved[i].next <= Date.now();

function open(heading) {
  window.speechSynthesis?.cancel();
  clearTimers(); activeGameId = null;
  $("homeView").hidden = true; $("floatControls").hidden = true; $("playView").hidden = false;
  $("activeTitle").textContent = "A1-A2 Path";
  const stage = $("stage"); stage.hidden = false; stage.innerHTML = ""; window.scrollTo(0, 0);
  el("h2", heading, "", stage);
  return stage;
}
const big = (label, fn, parent, cls = "") => { const b = btn(label, fn, cls, parent); b.style.cssText = wide; return b; };

function menu() {
  const view = open("Your A1-A2 path");
  el("p", "Belajar berurutan. Pelajaran yang sudah selesai akan muncul lagi untuk diulang.", "muted", view);
  LESSONS.forEach((l, i) => {
    const state = ` ${stars(i)}${due(i) ? " · review today" : ""}`;
    big(`${i + 1}. ${l.title}${state}`, () => { slipped = false; due(i) ? choose(i) : notice(i); }, view, due(i) ? "primary" : "");
  });
  big("← Home", showHome, view);
}

function notice(i) {
  slipped = false;
  const l = LESSONS[i], view = open(l.title);
  el("p", l.rule, "big", view);
  el("p", l.examples, "", view);
  big("Try it", () => choose(i), view, "primary");
}

function choose(i) {
  const [sentence, right, wrong, whyRight, whyWrong] = LESSONS[i].choose, view = open("Choose");
  el("p", sentence, "big", view);
  const out = el("div", "", "", view);
  shuf([right, wrong]).forEach(option => big(option, () => {
    out.innerHTML = "";
    if (option !== right) { slipped = true; el("p", `Not yet. ${whyWrong}`, "", out); return; }
    el("p", `Correct. ${whyRight} “${wrong}” does not fit: ${whyWrong}`, "", out);
    big("Next: write it", () => write(i), out, "primary");
  }, view));
  view.append(out);
}

function write(i) {
  const [prompt, accepted] = LESSONS[i].write, view = open("Write it in English");
  el("p", prompt, "big", view);
  const input = el("input", "", "", view);
  input.style.cssText = wide + "box-sizing:border-box;padding:12px;font:inherit;";
  input.setAttribute("autocapitalize", "sentences");
  const out = el("div", "", "", view);
  big("Check", () => {
    if (!input.value.trim()) return input.focus();
    out.innerHTML = "";
    const match = accepted.some(a => norm(a) === norm(input.value));
    // Other correct wordings exist, so a mismatch is compared, not marked wrong.
    el("p", match ? "Correct." : `Compare with: “${accepted[0]}.” Yours may also be right. Check the rule: ${LESSONS[i].rule}`, "", out);
    big("Next: listen", () => listen(i), out, "primary");
  }, view, "primary");
  view.append(out);
}

function listen(i) {
  const [sentence, question, right, wrong] = LESSONS[i].listen, view = open("Listen");
  big("Play", () => {
    if (!window.speechSynthesis) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(sentence);
    u.lang = "en-US"; u.rate = 0.85;
    speechSynthesis.speak(u);
  }, view, "primary");
  el("p", question, "big", view);
  const out = el("div", "", "", view);
  shuf([right, wrong]).forEach(option => big(option, () => {
    out.innerHTML = "";
    if (option !== right) { el("p", "Not yet. Play it again and listen for the key word.", "", out); return; }
    el("p", `Correct. You heard: “${sentence}” Now say it aloud once.`, "", out);
    big("Finish", () => finish(i), out, "primary");
  }, view));
  big("I can’t hear it: show the sentence", () => { out.innerHTML = ""; el("p", sentence, "", out); }, view);
  view.append(out);
}

function finish(i) {
  const old = saved[i], now = Date.now();
  let earned = false, fixed = false;
  // First completion: review in 2 days. A due review: 7 days later, then finished.
  if (!old) { saved[i] = { step: 1, next: now + 2 * DAY, missed: slipped }; earned = true; }
  else if (old.next && old.next <= now) {
    fixed = !!old.missed && !slipped;
    saved[i] = { step: old.step === 1 ? 2 : 3, next: old.step === 1 ? now + 7 * DAY : 0, missed: slipped };
    earned = true;
  }
  if (fixed) awardXP(5, { silent: true });
  try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) {}
  const view = open(earned ? "Star earned" : "Practice done");
  el("p", stars(i), "big", view);
  if (fixed) el("p", "You fixed an earlier mistake: +5 XP.", "", view);
  const next = saved[i].next;
  el("p", next ? `Next star: review from ${new Date(next).toLocaleDateString()}.` : "All three stars. You remembered it over time.", "", view);
  big("Back to the path", menu, view, "primary");
}

window.addEventListener("pagehide", () => window.speechSynthesis?.cancel());
(window.SPEAKING_TILES ||= []).push({ id: "pathBtn", lane: "grammar", label: "Start here", title: "A1-A2 Path", desc: "10 short lessons in order", open: menu });
renderHomeList();
})();
