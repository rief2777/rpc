let WB_WORDS = null;

async function loadWbWords() {
  if (WB_WORDS) return WB_WORDS;
  try {
    const res = await fetch("words.txt");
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

/* Deduplicated anagram families by sorted letter signature */
const RAW_FAMILIES = [
  "master", "listen", "danger", "rescue", "planet", "silver",
  "cheater", "action", "bridge", "market", "flower", "orange",
  "formal", "notice", "escape", "manage", "create", "search",
  "choose", "spring", "winter", "summer", "design", "strong",
  "bright", "nature", "friend", "school", "family", "lesson",
  "reason", "change", "travel", "stone", "heart", "water",
  "light", "sound", "power", "dream", "peace", "trust",
  "voice", "world", "creative", "learning", "training", "thinking",
  "reading", "writing", "speaking", "practice", "progress", "question",
  "answered", "language", "culture", "journey", "balance", "strategy",
  "analyze", "explore", "discover", "connect", "imagine", "improve",
  "explain", "discuss", "prepare", "success", "freedom", "harmony",
  "mystery", "victory", "justice", "purpose", "courage", "patient",
  "curious", "honesty", "respect", "kindness", "focused", "mindful"
];

const WB_FAMILIES = (() => {
  const seen = new Set();
  const out = [];
  RAW_FAMILIES.forEach(word => {
    const key = word.toLowerCase().split("").sort().join("");
    if (seen.has(key)) return;
    seen.add(key);
    out.push({ label: word.toUpperCase(), letters: word.toLowerCase() });
  });
  return out;
})();

/* Collect all valid sub-words, longest first so full anagrams are never cut off */
function wbSubWords(letters, dict) {
  const pool = letters.toLowerCase().split("");
  const unique = new Set();

  function build(cur, remaining) {
    if (cur.length >= 3 && dict.has(cur)) unique.add(cur);
    if (cur.length >= pool.length) return;
    for (let i = 0; i < remaining.length; i++) {
      build(cur + remaining[i], remaining.slice(0, i).concat(remaining.slice(i + 1)));
    }
  }
  build("", pool);

  const arr = [...unique].sort((a, b) => b.length - a.length || a.localeCompare(b));
  return arr.slice(0, 36);
}

function injectWordBuilderCSS() {
  if (document.getElementById("wb-css")) return;
  const style = document.createElement("style");
  style.id = "wb-css";
  style.textContent = `
    .wb-shell { background:#1e222e; color:#f3efe2; border-radius:16px; padding:12px; font-family:"Courier New", Courier, monospace; border:3px solid #3a415a; }
    .wb-top { display:flex; justify-content:space-between; align-items:center; font-size:0.9rem; font-weight:700; color:#e8dcc0; margin-bottom:8px; flex-wrap:wrap; gap:6px; }
    .wb-top .wb-rating strong { color:#9be29b; }
    .wb-board { background:#2f3a34; border:8px solid #6e5a43; border-radius:8px; padding:20px 14px; text-align:center; box-shadow:inset 0 0 30px rgba(0,0,0,0.6); margin-bottom:10px; }
    .wb-word { font-size:2rem; letter-spacing:0.35rem; font-weight:800; color:#f7f3e3; min-height:2.4rem; }
    .wb-sub { font-size:0.85rem; color:#c9bfa8; margin-top:4px; letter-spacing:0.08rem; }
    .wb-layout { display:grid; grid-template-columns:1fr 1.15fr; gap:10px; }
    @media (max-width:640px) { .wb-layout { grid-template-columns:1fr; } }
    .wb-paper { background:#f3efe2; color:#222; border-radius:6px; padding:10px; border:2px solid #b9ae90; min-height:180px; max-height:250px; overflow-y:auto; font-size:0.85rem; line-height:1.45; }
    .wb-group { margin-bottom:8px; }
    .wb-group-title { font-weight:800; font-size:0.78rem; color:#5c5144; border-bottom:1px solid #b9ae90; padding-bottom:2px; margin-bottom:4px; letter-spacing:0.05em; }
    .wb-words { display:grid; grid-template-columns:repeat(2, 1fr); gap:2px 10px; }
    .wb-paper .found { color:#1b5e20; font-weight:800; }
    .wb-paper .missing { color:#9a8f7a; }
    .wb-letters { display:flex; gap:6px; flex-wrap:wrap; justify-content:center; margin:8px 0; }
    .wb-letter { width:42px; height:42px; font-size:1.15rem; font-weight:800; border-radius:8px; border:2px solid #6e5a43; background:#f3efe2; color:#222; cursor:pointer; }
    .wb-letter:disabled { opacity:0.25; cursor:default; }
    .wb-controls { display:flex; gap:6px; justify-content:center; flex-wrap:wrap; margin-top:6px; }
    .wb-controls button { background:#d8c9a3; border:2px solid #6e5a43; color:#1a1a1a; font-weight:700; border-radius:8px; padding:6px 10px; cursor:pointer; }
    .wb-controls button:hover { background:#efe2bf; }
    .wb-feedback { text-align:center; min-height:22px; margin-top:8px; font-weight:700; }
  `;
  document.head.appendChild(style);
}

window.runWordBuilder = async function() {
  const stage = $("stage");
  if (!stage) return;
  clearTimers();
  stage.innerHTML = "";
  injectWordBuilderCSS();

  el("p", "Loading dictionary…", "big", stage);
  const dict = await loadWbWords();
  if (!dict || !dict.size) {
    stage.innerHTML = "";
    el("p", "Could not load words.txt.", "bad", stage);
    btn("Try again", runWordBuilder, "primary", stage);
    btn("← Home", showHome, "", stage);
    return;
  }

  const diffCfg = {
    easy:   { time: 120, passPct: 50, hearts: 6 },
    normal: { time: 90,  passPct: 70, hearts: 4 },
    hard:   { time: 60,  passPct: 85, hearts: 3 }
  }[activeDiff] || { time: 90, passPct: 70, hearts: 4 };

  const chosen = WB_FAMILIES[Math.floor(Math.random() * WB_FAMILIES.length)];
  const letters = chosen.letters.toUpperCase().split("");
  const targets = wbSubWords(chosen.letters, dict);

  if (!targets.length) {
    stage.innerHTML = "";
    el("p", "No valid words for this letter set.", "bad", stage);
    btn("← Home", showHome, "primary", stage);
    return;
  }

  // Group targets by length (longest first)
  const byLen = {};
  targets.forEach(w => {
    const len = w.length;
    if (!byLen[len]) byLen[len] = [];
    byLen[len].push(w);
  });
  const lengthsDesc = Object.keys(byLen).map(Number).sort((a, b) => b - a);

  let timeLeft = diffCfg.time;
  let hearts = diffCfg.hearts;
  let found = new Set();
  let selected = [];
  let playing = true;

  const shell = el("div", "wb-shell", "", stage);
  const top = el("div", "wb-top", "", shell);
  const timeEl = el("span", "", "", top);
  const pctEl = el("span", "wb-rating", "", top);
  const heartsEl = el("span", "", "", top);

  const board = el("div", "wb-board", "", shell);
  const wordEl = el("div", "wb-word", "", board);
  const subEl = el("div", "wb-sub", "", board);

  const layout = el("div", "wb-layout", "", shell);
  const paper = el("div", "wb-paper", "", layout);
  const rightCol = el("div", "", "", layout);
  const lettersRow = el("div", "wb-letters", "", rightCol);
  const controls = el("div", "wb-controls", "", rightCol);
  const feedback = el("div", "wb-feedback", "", shell);

  const renderTop = () => {
    timeEl.textContent = `⏱️ ${fmtTime(Math.max(0, timeLeft))}`;
    heartsEl.textContent = "❤️".repeat(Math.max(0, hearts));
    const pct = Math.min(100, Math.round((found.size / targets.length) * 100));
    let rating = "Try again";
    if (pct >= 90) rating = "Excellent";
    else if (pct >= 70) rating = "Good";
    else if (pct >= 50) rating = "Pass";
    pctEl.innerHTML = `${pct}% · <strong>${rating}</strong>`;
  };

  const renderPaper = () => {
    paper.innerHTML = "";
    lengthsDesc.forEach(len => {
      const group = el("div", "wb-group", "", paper);
      el("div", `${len} letters`, "wb-group-title", group);
      const grid = el("div", "wb-words", "", group);
      byLen[len].forEach(w => {
        const d = el("div", "", found.has(w) ? "found" : "missing", grid);
        d.textContent = found.has(w) ? "✓ " + w.toUpperCase() : "• " + "_".repeat(len);
      });
    });
  };

  const renderLetters = () => {
    lettersRow.innerHTML = "";
    const counts = {};
    letters.forEach(l => counts[l] = (counts[l] || 0) + 1);
    selected.forEach(l => counts[l]--);
    const avail = [];
    Object.keys(counts).forEach(l => {
      for (let i = 0; i < counts[l]; i++) avail.push(l);
    });
    shuf(avail).forEach(l => {
      const b = el("button", l, "wb-letter", lettersRow);
      b.type = "button";
      b.disabled = !playing;
      b.onclick = () => {
        if (!playing) return;
        selected.push(l);
        wordEl.textContent = selected.join(" ");
        subEl.textContent = `${selected.length} letters · ${chosen.label}`;
        renderLetters();
      };
    });
  };

  const resetInput = () => {
    selected = [];
    wordEl.textContent = "— — —";
    subEl.textContent = `${chosen.label} · ${targets.length} words`;
    renderLetters();
  };

  const submitWord = () => {
    if (!playing) return;
    const word = selected.join("").toLowerCase();
    if (word.length < 3) {
      feedback.textContent = "Words need at least 3 letters.";
      feedback.style.color = "#ff8a8a";
      return;
    }
    if (!dict.has(word) || !targets.includes(word)) {
      hearts--;
      sfx("bad");
      feedback.style.color = "#ff8a8a";
      feedback.textContent = `"${word.toUpperCase()}" is not valid here. -1 ❤️`;
      resetInput();
      renderTop();
      if (hearts <= 0) return endGame(false, "Out of hearts!");
      return;
    }
    if (found.has(word)) {
      feedback.style.color = "#ffd43b";
      feedback.textContent = `Already found "${word.toUpperCase()}".`;
      return;
    }
    found.add(word);
    sfx("good");
    awardXP(5, { silent: true });
    feedback.style.color = "#9be29b";
    feedback.textContent = `Found "${word.toUpperCase()}"!`;
    resetInput();
    renderPaper();
    renderTop();
    checkWin();
  };

  const checkWin = () => {
    const pct = Math.round((found.size / targets.length) * 100);
    if (pct >= diffCfg.passPct) {
      playing = false;
      clearTimers();
      sfx("stamp");
      feedback.style.color = "#9be29b";
      feedback.textContent = `🎓 Passed with ${pct}%!`;
      btn("Play again", runWordBuilder, "primary", shell);
      btn("← Home", showHome, "", shell);
    }
  };

  const endGame = (won, msg) => {
    playing = false;
    clearTimers();
    if (!won) sfx("bad");
    feedback.style.color = won ? "#9be29b" : "#ff8a8a";
    feedback.textContent = msg;
    btn("Try again", runWordBuilder, "primary", shell);
    btn("← Home", showHome, "", shell);
  };

  controls.appendChild(btn("Enter", submitWord, "", controls));
  controls.appendChild(btn("Delete", () => { selected.pop(); wordEl.textContent = selected.length ? selected.join(" ") : "— — —"; renderLetters(); }, "", controls));
  controls.appendChild(btn("Clear", resetInput, "", controls));
  controls.appendChild(btn("Scramble", renderLetters, "", controls));

  const keyHandler = e => {
    if (!playing) return;
    if (e.key === "Enter") { submitWord(); return; }
    if (e.key === "Backspace") { e.preventDefault(); selected.pop(); wordEl.textContent = selected.length ? selected.join(" ") : "— — —"; renderLetters(); return; }
    const k = e.key.toUpperCase();
    if (/^[A-Z]$/.test(k)) {
      const counts = {};
      letters.forEach(l => counts[l] = (counts[l] || 0) + 1);
      selected.forEach(l => counts[l]--);
      if (counts[k] > 0) {
        selected.push(k);
        wordEl.textContent = selected.join(" ");
        subEl.textContent = `${selected.length} letters · ${chosen.label}`;
        renderLetters();
      }
    }
  };
  document.addEventListener("keydown", keyHandler);

  const origBack = $("backHome")?.onclick;
  if ($("backHome")) {
    $("backHome").onclick = () => {
      document.removeEventListener("keydown", keyHandler);
      clearTimers();
      if (origBack) origBack();
    };
  }

  sessionTimer = setInterval(() => {
    if (!playing) return;
    timeLeft--;
    renderTop();
    if (timeLeft <= 10 && timeLeft > 0) sfx("tick");
    if (timeLeft <= 0) {
      endGame(false, `⏰ Time's up! You found ${found.size}/${targets.length} words.`);
    }
  }, 1000);

  resetInput();
  renderPaper();
  renderTop();
};

window.GAME_REGISTRY["word-builder"] = {
  id: "word-builder",
  title: "Word Builder",
  lane: "lexis",
  laneLabel: "Spelling",
  blurb: "Find short and long words from scrambled anagram letters.",
  start: () => window.runWordBuilder()
};
