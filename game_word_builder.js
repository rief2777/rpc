let WB_WORDS = null;

async function loadWbWords() {
  if (WB_WORDS) return WB_WORDS;
  try {
    const res = await fetch("common_words.txt");
    const text = await res.text();
    WB_WORDS = new Set(
      text.split(/\s+/)
        .map(w => w.trim().toLowerCase())
        .filter(w => w.length >= 3 && w.length <= 9 && /^[a-z]+$/.test(w))
    );
  } catch (e) {
    WB_WORDS = new Set();
  }
  return WB_WORDS;
}

// Five classes: more letters and a higher target each time you pass.
const WB_CLASSES = [
  { target: 5,  time: 90,  families: ["listen", "master", "planet", "rescue", "market", "friend"] },
  { target: 7,  time: 90,  families: ["silver", "danger", "orange", "escape", "nature", "bridge"] },
  { target: 9,  time: 100, families: ["create", "search", "stream", "praise", "garden"] },
  { target: 11, time: 110, families: ["teacher", "painter", "monster", "weather", "strange"] },
  { target: 13, time: 120, families: ["student", "reading", "parents", "marines", "pointer"] }
];

// True if the word can be spelled with these tiles, each used once.
function wbFits(word, letters) {
  const left = letters.split("");
  return [...word].every(ch => {
    const i = left.indexOf(ch);
    if (i < 0) return false;
    left.splice(i, 1);
    return true;
  });
}

let wbKeyHandler = null;

window.runWordBuilder = async function() {
  const stage = $("stage");
  if (!stage) return;
  clearTimers();
  if (wbKeyHandler) document.removeEventListener("keydown", wbKeyHandler);
  stage.innerHTML = "";
  renderCompartmentHeader(window.GAME_REGISTRY["word-builder"]);

  const loading = el("p", "Loading dictionary…", "big", stage);
  const dict = await loadWbWords();
  if (!loading.isConnected) return; // the player left while words were loading
  loading.remove();
  if (!dict.size) {
    el("p", "Could not load common_words.txt.", "bad", stage);
    btn("Try again", runWordBuilder, "primary", stage);
    return;
  }

  let level = 0;
  try { level = Math.min(WB_CLASSES.length - 1, Math.max(0, Number(localStorage.getItem("riefcourse-wb-class")) || 0)); } catch (e) {}
  const cfg = WB_CLASSES[level];
  const letters = shuf(cfg.families)[0];
  const valid = [...dict].filter(w => wbFits(w, letters));
  // Words that appear in the app's questions, shown afterwards as ones worth learning.
  const familiar = new Set(JSON.stringify(window.GAME_DATA).toLowerCase().match(/[a-z]{3,}/g));

  let tiles = shuf([...letters]), picked = [], timeLeft = cfg.time, playing = true;
  const found = new Set();

  const board = el("div", "", "slot", stage);
  board.style.textAlign = "center";
  el("div", `English Class ${level + 1} of ${WB_CLASSES.length}`, "muted", board);
  const statEl = el("div", "", "big", board);
  const bar = el("progress", "", "", board);
  bar.max = cfg.target;
  bar.style.width = "100%";
  const wordEl = el("div", "", "big", board);
  wordEl.style.cssText = "letter-spacing:0.2em;min-height:2em;border-bottom:3px solid currentColor;margin:10px 0;";
  const feedback = el("div", "Spell words of 3 letters or more.", "", board);
  feedback.style.minHeight = "1.6em";

  const grid = "display:grid;gap:6px;margin:10px 0;";
  const tileRow = el("div", "", "", stage);
  tileRow.style.cssText = grid + `grid-template-columns:repeat(${letters.length},1fr);`;
  const controls = el("div", "", "", stage);
  controls.style.cssText = grid + "grid-template-columns:1fr 1fr 2fr;";
  const notebook = el("p", "", "muted", stage);

  // False once the player goes Home or opens something else.
  const onScreen = () => board.isConnected && !$("playView")?.hidden;

  const render = () => {
    statEl.textContent = `⏱️ ${fmtTime(Math.max(0, timeLeft))} · ${found.size} / ${cfg.target}`;
    bar.value = Math.min(found.size, cfg.target);
    wordEl.textContent = picked.map(i => tiles[i]).join("").toUpperCase();
    tileRow.innerHTML = "";
    tiles.forEach((ch, i) => {
      const b = btn(ch.toUpperCase(), () => { if (playing && !picked.includes(i)) { picked.push(i); sfx("click"); render(); } }, "", tileRow);
      b.style.cssText = "padding:0;height:52px;min-width:0;font-size:1.4rem;font-weight:800;";
      b.disabled = !playing || picked.includes(i);
      b.style.opacity = b.disabled ? "0.3" : "1";
    });
    notebook.textContent = found.size ? "Notebook: " + [...found].join(", ") : "";
  };

  const submit = () => {
    if (!playing || !picked.length) return;
    const word = picked.map(i => tiles[i]).join("");
    picked = [];
    // A mistake costs time only, never the whole round.
    const problem = word.length < 3 ? "is too short" : found.has(word) ? "is already in your notebook" : !dict.has(word) ? "isn't in the word list" : "";
    if (problem) { sfx("bad"); feedback.textContent = `${word.toUpperCase()} ${problem}.`; return render(); }
    found.add(word);
    awardXP(2, { silent: true });
    sfx(found.size === cfg.target ? "stamp" : "good");
    feedback.textContent = found.size === cfg.target ? "🎓 Passed! Keep going until the bell." : `✓ ${word.toUpperCase()}`;
    render();
  };

  const undo = () => { if (playing) { picked.pop(); render(); } };
  btn("Shuffle", () => { if (playing) { picked = []; tiles = shuf(tiles); render(); } }, "", controls);
  btn("⌫ Delete", undo, "", controls);
  btn("Enter", submit, "primary", controls);

  wbKeyHandler = e => {
    if (!onScreen()) return document.removeEventListener("keydown", wbKeyHandler);
    if (!playing) return;
    if (e.key === "Enter") { e.preventDefault(); return submit(); }
    if (e.key === "Backspace") { e.preventDefault(); return undo(); }
    const i = tiles.findIndex((ch, n) => ch === e.key.toLowerCase() && !picked.includes(n));
    if (i >= 0) { picked.push(i); render(); }
  };
  document.addEventListener("keydown", wbKeyHandler);

  const bell = () => {
    playing = false;
    clearTimers();
    picked = [];
    render();
    const passed = found.size >= cfg.target;
    if (passed) {
      try { localStorage.setItem("riefcourse-wb-class", String(Math.min(level + 1, WB_CLASSES.length - 1))); } catch (e) {}
    }
    feedback.textContent = passed ? `🎓 Class ${level + 1} passed with ${found.size} words!` : `🔔 Bell! ${found.size} of ${cfg.target}. Try this class again.`;
    const missed = shuf(valid.filter(w => familiar.has(w) && !found.has(w))).slice(0, 6);
    if (missed.length) el("p", "You could also have made: " + missed.join(", "), "", stage);
    const row = el("div", "", "row", stage);
    btn(passed && level < WB_CLASSES.length - 1 ? "Next class" : "Play again", runWordBuilder, "primary", row);
    btn("← Home", showHome, "", row);
  };

  sessionTimer = setInterval(() => {
    if (!onScreen()) return clearTimers();
    timeLeft--;
    render();
    if (timeLeft <= 0) return bell();
    if (timeLeft <= 10) sfx("tick");
  }, 1000);
  render();
};

window.GAME_REGISTRY["word-builder"] = {
  id: "word-builder",
  title: "Word Builder",
  lane: "lexis",
  laneLabel: "Spelling",
  target: "Anagram & Word Formation",
  goal: "Spell enough words from the tiles to pass the class",
  passRule: "Reach the target before the bell",
  blurb: "Build words from scrambled letters.",
  start: () => window.runWordBuilder()
};
