let BOMB_WORDS = null, BOMB_INDEX = null;

async function loadBombWords() {
  if (BOMB_WORDS) return BOMB_WORDS;
  try {
    const res = await fetch("words.txt");
    const text = await res.text();
    const list = text.split(/\s+/).map(w => w.trim().toLowerCase()).filter(w => w.length >= 2 && /^[a-z]+$/.test(w));
    BOMB_WORDS = new Set(list);
    BOMB_INDEX = list;
  } catch {
    BOMB_WORDS = new Set(); BOMB_INDEX = [];
  }
  return BOMB_WORDS;
}

function wordsContaining(combo, maxLen = 99) {
  if (!BOMB_INDEX) return [];
  const c = combo.toLowerCase();
  return BOMB_INDEX.filter(w => w.length <= maxLen && w.length >= c.length + 1 && w.includes(c));
}

const BOT_PROFILES = {
  "LOW A2":  { reaction: [6.0, 9.0], maxWordLen: 4, accuracy: 0.50, badge: "#60a5fa" },
  "HIGH A2": { reaction: [5.0, 7.5], maxWordLen: 5, accuracy: 0.58, badge: "#3b82f6" },
  "LOW B1":  { reaction: [3.8, 5.6], maxWordLen: 6, accuracy: 0.67, badge: "#2563eb" },
  "HIGH B1": { reaction: [2.8, 4.2], maxWordLen: 7, accuracy: 0.74, badge: "#1d4ed8" },
  "LOW B2":  { reaction: [2.1, 3.2], maxWordLen: 9, accuracy: 0.82, badge: "#7c3aed" },
  "HIGH B2": { reaction: [1.5, 2.3], maxWordLen: 11, accuracy: 0.88, badge: "#6d28d9" }
};

function injectArenaCSS() {
  if (document.getElementById("bomb-arena-css")) return;
  const style = document.createElement("style");
  style.id = "bomb-arena-css";
  style.textContent = `
    .ba-shell { background:#4c423d; color:#f4f0ea; border-radius:18px; padding:14px; font-family:system-ui,sans-serif; }
    .ba-arena { position:relative; width:100%; height:440px; max-width:460px; margin:0 auto; }
    .ba-seat { position:absolute; width:110px; text-align:center; transform:translate(-50%,-50%); transition:opacity 0.2s; }
    .ba-seat.dead { opacity:0.35; filter:grayscale(1); }
    .ba-name { font-size:0.92rem; font-weight:700; margin-bottom:2px; }
    .ba-hearts { font-size:0.78rem; letter-spacing:1px; margin-bottom:3px; height:16px; }
    .ba-avatar { width:58px; height:58px; border-radius:10px; background:#7a726c; display:flex; align-items:center; justify-content:center; font-size:2rem; margin:0 auto; border:2px solid rgba(255,255,255,0.2); }
    .ba-cefr { font-size:0.62rem; font-weight:800; margin-top:3px; padding:2px 6px; border-radius:999px; display:inline-block; color:#fff; }
    .ba-word { font-size:0.84rem; margin-top:3px; min-height:20px; font-weight:700; }
    .ba-bomb { position:absolute; left:50%; top:50%; transform:translate(-50%,-50%); width:78px; height:78px; border-radius:50%; background:#242220; border:4px solid #3c3835; display:flex; align-items:center; justify-content:center; font-size:1.25rem; font-weight:900; color:#fff; z-index:4; }
    .ba-fuse { position:absolute; left:50%; top:50%; width:90px; height:90px; transform:translate(-50%,-50%); pointer-events:none; z-index:3; }
    .ba-timerbar { text-align:center; font-weight:800; margin:8px 0; }
    .ba-inputrow { display:flex; gap:8px; }
    .ba-inputrow input { flex:1; padding:11px; border-radius:10px; border:2px solid #7a726c; background:#2b2826; color:#fff; text-align:center; }
    .ba-inputrow button { padding:10px 14px; border-radius:10px; border:none; background:#f4f0ea; color:#2b2826; font-weight:800; }
  `;
  document.head.appendChild(style);
}

window.GAME_REGISTRY["bomb-party"] = {
  id: "bomb-party", title: "Bomb Party", lane: "functional", laneLabel: "Speed",
  blurb: "Radial arena vs bots.",
  start: () => window.runBombParty()
};

window.runBombParty = async function() {
  const stage = $("stage");
  if (!stage) return;
  clearTimers();
  stage.innerHTML = "";
  injectArenaCSS();

  if (!BOMB_WORDS) {
    el("p", "Loading words…", "big", stage);
    const set = await loadBombWords();
    if (!set || !set.size) {
      stage.innerHTML = "";
      el("p", "Could not load words.txt", "bad", stage);
      btn("Try again", runBombParty, "primary", stage);
      return;
    }
  }

  const D = window.GAME_DATA || {};
  const bank = filterLevel(D.bombParty || []);
  if (!bank.length) {
    el("p", "No Bomb Party combos loaded.", "bad", stage);
    btn("← Home", showHome, "primary", stage);
    return;
  }

  const lineup = [
    { name: "Dani", avatar: "🦊", cefr: "LOW A2" },
    { name: "Adam", avatar: "🐼", cefr: "LOW B1" },
    { name: "Annisa", avatar: "🦉", cefr: "HIGH B1" }
  ];
  const bots = lineup.map((b, i) => ({ ...b, seatClass: ["top", "right", "left"][i], hearts: heartsForDiff(), word: "", alive: true, timer: null }));
  const player = { name: "You", avatar: "🙂", cefr: "YOU", seatClass: "bottom-left", hearts: heartsForDiff(), word: "", alive: true };

  const seatPositions = { top: { left: "50%", top: "16%" }, right: { left: "80%", top: "50%" }, left: { left: "20%", top: "50%" }, "bottom-left": { left: "50%", top: "84%" } };
  let currentCombo = null, timeLeft = 14, roundTimer = null, activeSeat = null, roundScore = 0, playing = true;

  const shell = el("div", "ba-shell", "", stage);
  const arena = el("div", "ba-arena", "", shell);
  const bombEl = el("div", "ba-bomb", "", arena);
  const fuseSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  fuseSvg.setAttribute("class", "ba-fuse");
  fuseSvg.setAttribute("viewBox", "0 0 100 100");
  fuseSvg.innerHTML = `<line id="fuseLine" x1="50" y1="50" x2="50" y2="18" stroke="#ffd43b" stroke-width="5"/>`;
  arena.appendChild(fuseSvg);

  const timerBar = el("div", "ba-timerbar", "", shell);
  const feedbackEl = el("p", "", "muted", shell);
  const inputRow = el("div", "ba-inputrow", "", shell);
  const input = el("input", "", "", inputRow);
  input.placeholder = "Type word + Enter…";
  const submitBtn = btn("Submit", () => submitPlayer(), "primary", inputRow);

  const seatEls = {};
  [...bots, player].forEach(p => {
    const s = el("div", "ba-seat", "", arena);
    const pos = seatPositions[p.seatClass];
    s.style.left = pos.left; s.style.top = pos.top;
    el("div", p.name, "ba-name", s);
    const hEl = el("div", "ba-hearts", "", s);
    el("div", p.avatar, "ba-avatar", s);
    const badge = el("div", p.cefr, "ba-cefr", s);
    badge.style.background = BOT_PROFILES[p.cefr]?.badge || "#3b5bdb";
    const wEl = el("div", "ba-word", "", s);
    seatEls[p.name] = { root: s, hearts: hEl, word: wEl };
  });

  const renderSeats = () => {
    [...bots, player].forEach(p => {
      const r = seatEls[p.name];
      if (!r) return;
      r.root.classList.toggle("dead", !p.alive);
      r.hearts.textContent = p.alive ? "❤️".repeat(Math.max(0, p.hearts)) : "💀";
      r.word.textContent = p.word;
    });
  };

  const pointFuse = seatClass => {
    const pos = seatPositions[seatClass] || seatPositions.top;
    const x = parseFloat(pos.left) - 50;
    const y = parseFloat(pos.top) - 50;
    const line = fuseSvg.querySelector("#fuseLine");
    if (line) { line.setAttribute("x2", 50 + x * 0.65); line.setAttribute("y2", 50 + y * 0.65); }
  };

  const resetRound = () => {
    clearInterval(roundTimer);
    bots.forEach(b => clearTimeout(b.timer));
    const pool = bank.length ? shuf(bank) : [];
    currentCombo = pool[0];
    timeLeft = 14; playing = true;
    [...bots, player].forEach(p => p.word = "");
    bombEl.textContent = currentCombo.combo;
    renderSeats();
    const alive = [...bots, player].filter(p => p.alive);
    activeSeat = alive[Math.floor(Math.random() * alive.length)];
    pointFuse(activeSeat.seatClass);
    input.value = "";
    input.disabled = activeSeat !== player || !player.alive;
    if (activeSeat === player) input.focus();
    bots.forEach(bot => {
      if (!bot.alive) return;
      const prof = BOT_PROFILES[bot.cefr] || BOT_PROFILES["HIGH B1"];
      const delay = prof.reaction[0] + Math.random() * (prof.reaction[1] - prof.reaction[0]);
      bot.timer = setTimeout(() => {
        if (!playing || !bot.alive || !currentCombo) return;
        const words = wordsContaining(currentCombo.combo, prof.maxWordLen);
        if (words.length && Math.random() <= prof.accuracy) {
          bot.word = words[0]; renderSeats();
          if (bot === activeSeat) { roundScore++; awardXP(4, { silent: true }); playing = false; clearInterval(roundTimer); setTimeout(resetRound, 600); }
        } else if (bot === activeSeat) {
          bot.hearts--; if (bot.hearts <= 0) bot.alive = false;
          renderSeats(); playing = false; clearInterval(roundTimer); setTimeout(resetRound, 700);
        }
      }, delay * 1000);
    });
    roundTimer = setInterval(() => {
      if (!playing) return;
      timeLeft--;
      timerBar.textContent = `⏱️ ${fmtTime(Math.max(0, timeLeft))} · Combo: ${currentCombo.combo}`;
      if (timeLeft <= 0) {
        clearInterval(roundTimer); playing = false;
        if (activeSeat) { activeSeat.hearts--; if (activeSeat.hearts <= 0) activeSeat.alive = false; }
        renderSeats();
        if ([...bots, player].filter(p => p.alive).length <= 1) return endGame();
        setTimeout(resetRound, 700);
      }
    }, 1000);
  };

  const endGame = () => {
    clearInterval(roundTimer);
    bots.forEach(b => clearTimeout(b.timer));
    const alive = [...bots, player].filter(p => p.alive);
    const winner = alive[0];
    feedbackEl.textContent = winner === player ? "🏆 You won!" : `💀 ${winner?.name} won.`;
    btn("Play again", runBombParty, "primary", shell);
  };

  const submitPlayer = () => {
    if (!playing || activeSeat !== player) return;
    const val = input.value.trim().toLowerCase().replace(/[^a-z]/g, "");
    if (!val) return;
    const combo = currentCombo.combo.toLowerCase();
    if (!val.includes(combo) || !BOMB_WORDS.has(val)) {
      player.hearts--; if (player.hearts <= 0) player.alive = false;
      sfx("bad"); playing = false; clearInterval(roundTimer); renderSeats();
      setTimeout([...bots, player].filter(p => p.alive).length <= 1 ? endGame : resetRound, 700);
      return;
    }
    player.word = val; renderSeats(); roundScore++; awardXP(5, { silent: true });
    sfx("defuse"); playing = false; clearInterval(roundTimer); setTimeout(resetRound, 600);
  };

  input.addEventListener("keydown", e => { if (e.key === "Enter") submitPlayer(); });
  submitBtn.onclick = submitPlayer;
  resetRound();
};
