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

const RAW_FAMILIES = [
  "master", "listen", "danger", "rescue", "planet", "silver",
  "cheater", "action", "bridge", "market", "flower", "orange",
  "formal", "notice", "escape", "manage", "create", "search",
  "choose", "spring", "winter", "summer", "design", "strong",
  "bright", "nature", "friend", "school", "family", "lesson",
  "reason", "change", "travel", "stone", "heart", "water",
  "light", "sound", "power", "dream", "peace", "trust",
  "voice", "world"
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

function wbAllValidWords(letters, dict) {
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
  return [...unique].sort((a, b) => b.length - a.length || a.localeCompare(b));
}

window.runWordBuilder = async function() {
  const stage = $("stage");
  if (!stage) return;
  clearTimers();
  stage.innerHTML = "";

  const loadingMsg = el("p", "Loading dictionary…", "big", stage);
  const dict = await loadWbWords();
  loadingMsg.remove();

  if (!dict || !dict.size) {
    stage.innerHTML = "";
    el("p", "Could not load words.txt.", "bad", stage);
    btn("Try again", runWordBuilder, "primary", stage);
    btn("← Home", showHome, "", stage);
    return;
  }

  const diffCfg = {
    easy:   { time: 120, goal: 10, hearts: 6 },
    normal: { time: 90,  goal: 14, hearts: 4 },
    hard:   { time: 60,  goal: 18, hearts: 3 }
  }[activeDiff] || { time: 90, goal: 14, hearts: 4 };

  let chosen = null, allValid = [];
  const shuffledFams = shuf(WB_FAMILIES);
  for (const fam of shuffledFams) {
    const words = wbAllValidWords(fam.letters, dict);
    if (words.length >= diffCfg.goal) {
      chosen = fam;
      allValid = words;
      break;
    }
  }
  if (!chosen) {
    chosen = shuffledFams[0];
    allValid = wbAllValidWords(chosen.letters, dict);
  }

  // Keep everything lowercase for logic; uppercase only for display
  const lettersLower = chosen.letters.toLowerCase().split("");
  const lettersUpper = chosen.letters.toUpperCase().split("");
  const validSet = new Set(allValid);

  let timeLeft = diffCfg.time;
  let hearts = diffCfg.hearts;
  let found = new Set();
  let selected = [];
  let playing = true;

  const top = el("div", "", "stat", stage);
  const board = el("div", "", "slot", stage);
  board.style.textAlign = "center";
  board.style.padding = "20px 12px";
  const wordEl = el("div", "", "big", board);
  wordEl.style.letterSpacing = "0.25em";
  wordEl.style.fontSize = "1.8rem";
  wordEl.textContent = "— — —";
  const subEl = el("div", "", "muted", board);
  subEl.textContent = `Letters from: ${chosen.label}`;

  const lettersRow = el("div", "", "row", stage);
  lettersRow.style.justifyContent = "center";

  const controls = el("div", "", "row", stage);

  const feedback = el("p", "", "", stage);
  feedback.style.fontWeight = "700";
  feedback.style.minHeight = "24px";

  el("h2", "Your notebook", "", stage);
  const paper = el("div", "", "slot", stage);
  paper.style.maxHeight = "220px";
  paper.style.overflowY = "auto";

  const renderTop = () => {
    const pct = Math.min(100, Math.round((found.size / diffCfg.goal) * 100));
    let rating = "Try again";
    if (pct >= 90) rating = "Excellent";
    else if (pct >= 70) rating = "Good";
    else if (pct >= 50) rating = "Pass";
    top.innerHTML = `⏱️ ${fmtTime(Math.max(0, timeLeft))} · ${"❤️".repeat(Math.max(0, hearts))} · ${pct}% <strong>${rating}</strong> (${found.size}/${diffCfg.goal})`;
  };

  const renderPaper = () => {
    paper.innerHTML = "";
    if (!found.size) {
      el("p", `No words found yet. Try making a 3+ letter word from ${chosen.label}.`, "muted", paper);
      return;
    }
    const byLen = {};
    [...found].forEach(w => {
      const len = w.length;
      if (!byLen[len]) byLen[len] = [];
      byLen[len].push(w);
    });
    Object.keys(byLen).map(Number).sort((a, b) => b - a).forEach(len => {
      const row = el("div", "", "", paper);
      el("strong", `${len} letters: `, "", row);
      el("span", byLen[len].map(w => w.toUpperCase()).join(" · "), "", row);
    });
  };

  const updateBoard = () => {
    wordEl.textContent = selected.length ? selected.join(" ").toUpperCase() : "— — —";
  };

  const renderLetters = () => {
    lettersRow.innerHTML = "";
    const counts = {};
    lettersLower.forEach(l => counts[l] = (counts[l] || 0) + 1);
    selected.forEach(l => counts[l]--);
    const avail = [];
    Object.keys(counts).forEach(l => {
      for (let i = 0; i < counts[l]; i++) avail.push(l);
    });
    shuf(avail).forEach(l => {
      const b = btn(l.toUpperCase(), () => {
        if (!playing) return;
        selected.push(l);
        updateBoard();
        renderLetters();
      }, "", lettersRow);
      b.style.width = "44px";
      b.style.height = "44px";
      b.style.padding = "0";
      b.style.fontWeight = "800";
      b.disabled = !playing;
    });
  };

  const resetInput = () => {
    selected = [];
    updateBoard();
    renderLetters();
  };

  const endGame = (won, msg) => {
    playing = false;
    clearTimers();
    if (!won) sfx("bad");
    feedback.textContent = msg;
    feedback.className = won ? "" : "bad";
    const row = el("div", "", "row", stage);
    btn("Play again", runWordBuilder, "primary", row);
    btn("← Home", showHome, "", row);
  };

  const submitWord = () => {
    if (!playing) return;
    const word = selected.join("").toLowerCase();
    if (word.length < 3) {
      feedback.textContent = "Words need at least 3 letters.";
      feedback.className = "bad";
      return;
    }
    // Letters check (all lowercase now)
    const poolCounts = {};
    lettersLower.forEach(l => poolCounts[l] = (poolCounts[l] || 0) + 1);
    for (const ch of word) {
      if (!poolCounts[ch]) {
        feedback.textContent = `"${word.toUpperCase()}" uses letters not in ${chosen.label}.`;
        feedback.className = "bad";
        return;
      }
      poolCounts[ch]--;
    }
    if (!dict.has(word)) {
      hearts--;
      sfx("bad");
      feedback.textContent = `"${word.toUpperCase()}" is not a valid word. -1 ❤️`;
      feedback.className = "bad";
      resetInput();
      renderTop();
      if (hearts <= 0) return endGame(false, "Out of hearts!");
      return;
    }
    if (found.has(word)) {
      feedback.textContent = `Already found "${word.toUpperCase()}".`;
      feedback.className = "muted";
      return;
    }
    found.add(word);
    sfx("good");
    awardXP(5, { silent: true });
    feedback.textContent = `Found "${word.toUpperCase()}"!`;
    feedback.className = "";
    resetInput();
    renderPaper();
    renderTop();
    if (found.size >= diffCfg.goal) {
      sfx("stamp");
      return endGame(true, `🎓 Goal reached! You found ${found.size} words.`);
    }
  };

  controls.appendChild(btn("Enter", submitWord, "primary", controls));
  controls.appendChild(btn("Delete", () => {
    selected.pop();
    updateBoard();
    renderLetters();
  }, "", controls));
  controls.appendChild(btn("Clear", resetInput, "", controls));
  controls.appendChild(btn("Scramble", renderLetters, "", controls));

  const keyHandler = e => {
    if (!playing) return;
    if (e.key === "Enter") { submitWord(); return; }
    if (e.key === "Backspace") {
      e.preventDefault();
      selected.pop();
      updateBoard();
      renderLetters();
      return;
    }
    const k = e.key.toLowerCase();
    if (/^[a-z]$/.test(k)) {
      const counts = {};
      lettersLower.forEach(l => counts[l] = (counts[l] || 0) + 1);
      selected.forEach(l => counts[l]--);
      if (counts[k] > 0) {
        selected.push(k);
        updateBoard();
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
      endGame(false, `⏰ Time's up! You found ${found.size} words.`);
    }
  }, 1000);

  renderTop();
  resetInput();
  renderPaper();
};

window.GAME_REGISTRY["word-builder"] = {
  id: "word-builder",
  title: "Word Builder",
  lane: "lexis",
  laneLabel: "Spelling",
  blurb: "Build as many valid words as you can from the letter pool.",
  start: () => window.runWordBuilder()
};
