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
    .ba-shell { background:#3f3733; color:#f4f0ea; border-radius:18px; padding:16px; font-family:system-ui,sans-serif; }
    .ba-arena { position:relative; width:100%; height:420px; max-width:460px; margin:0 auto 28px; }
    .ba-seat { position:absolute; width:118px; text-align:center; transform:translate(-50%,-50%); padding:8px 6px; border-radius:14px; border:2px solid transparent; transition:all 0.2s ease; }
    .ba-seat.active { border-color:#ffd43b; background:rgba(255,212,59,0.14); box-shadow:0 0 18px rgba(255,212,59,0.45); transform:translate(-50%,-50%) scale(1.06); }
    .ba-seat.dead { opacity:0.3; filter:grayscale(1); }
    .ba-turnbadge { font-size:0.6rem; font-weight:800; letter-spacing:0.08em; color:#1a1614; background:#ffd43b; border-radius:999px; padding:2px 8px; display:inline-block; margin-bottom:4px; text-transform:uppercase; }
    .ba-name { font-size:0.9rem; font-weight:700; }
    .ba-hearts { font-size:0.72rem; letter-spacing:1px; height:15px; }
    .ba-avatar { width:54px; height:54px; border-radius:12px; background:#7a726c; display:flex; align-items:center; justify-content:center; font-size:1.8rem; margin:3px auto; border:2px solid rgba(255,255,255,0.15); }
    .ba-cefr { font-size:0.58rem; font-weight:800; letter-spacing:0.05em; padding:2px 6px; border-radius:999px; display:inline-block; color:#fff; }
    .ba-word { font-size:0.8rem; margin-top:4px; min-height:18px; font-weight:800; color:#6ee76e; letter-spacing:0.04em; }
    .ba-bomb { position:absolute; left:50%; top:50%; transform:translate(-50%,-50%); width:92px; height:92px; border-radius:50%; background:#1d1b19; border:4px solid #4b4440; display:flex; flex-direction:column; align-items:center; justify-content:center; z-index:5; box-shadow:0 0 0 8px rgba(0,0,0,0.22); }
    .ba-combo { font-size:1.35rem; font-weight:900; letter-spacing:0.1em; color:#fff; text-transform:uppercase; }
    .ba-combo-sub { font-size:0.55rem; color:#aaa; letter-spacing:0.08em; margin-top:2px; }
    .ba-fuse { position:absolute; left:50%; top:50%; width:360px; height:360px; transform:translate(-50%,-50%); pointer-events:none; z-index:2; }
    .ba-status { text-align:center; font-weight:800; font-size:1.05rem; margin:10px 0 6px; min-height:26px; }
    .ba-timerbar { text-align:center; font-weight:800; margin:4px 0 8px; font-size:0.95rem; color:#ffd43b; }
    .ba-inputrow { display:flex; gap:8px; }
    .ba-inputrow input { flex:1; min-width:0; padding:12px; border-radius:10px; border:2px solid #7a726c; background:#2b2826; color:#fff; font-size:1rem; text-align:center; font-weight:700; letter-spacing:0.05em; }
    .ba-inputrow button { padding:10px 16px; border-radius:10px; border:none; background:#ffd43b; color:#1a1614; font-weight:800; cursor:pointer; }
  `;
  document.head.appendChild(style);
}

window.GAME_REGISTRY["bomb-party"] = {
  id: "bomb-party",
  title: "Bomb Party",
  lane: "functional",
  laneLabel: "Speed",
  target: "Fast Spelling & Word Recognition",
  goal: "Type a valid word containing the combo before the timer hits 0",
  passRule: "Last player standing wins",
  blurb: "4-seat radial arena vs bots.",
  start: () => window.runBombParty()
};

window.runBombParty = async function() {
  const stage = $("stage");
  if (!stage) return;
  clearTimers();
  stage.innerHTML = "";
  injectArenaCSS();

  const meta = window.GAME_REGISTRY["bomb-party"];
  renderCompartmentHeader(meta);

  el("p", "Loading words…", "big", stage);
  const set = await loadBombWords();
  if (!set || !set.size) {
    stage.innerHTML = "";
    renderCompartmentHeader(meta);
    el("p", "Could not load words.txt", "bad", stage);
    btn("Try again", runBombParty, "primary", stage);
    return;
  }

  const bank = filterLevel((window.GAME_DATA || {}).bombParty || []);
  if (!bank.length) {
    stage.innerHTML = "";
    renderCompartmentHeader(meta);
    el("p", "No Bomb Party combos loaded.", "bad", stage);
    btn("← Home", showHome, "primary", stage);
    return;
  }

  stage.innerHTML = "";
  renderCompartmentHeader(meta);

  const lineup = [
    { name: "Dani", avatar: "🦊", cefr: "LOW A2" },
    { name: "Adam", avatar: "🐼", cefr: "LOW B1" },
    { name: "Annisa", avatar: "🦉", cefr: "HIGH B1" }
  ];
  const bots = lineup.map((b, i) => ({ ...b, seatClass: ["top", "right", "left"][i], hearts: heartsForDiff(), word: "", alive: true, timer: null }));
  const player = { name: "You", avatar: "🙂", cefr: "YOU", seatClass: "bottom", hearts: heartsForDiff(), word: "", alive: true };

  const seatPositions = {
    top: { left: "50%", top: "14%" },
    right: { left: "82%", top: "50%" },
    left: { left: "18%", top: "50%" },
    bottom: { left: "50%", top: "83%" }
  };

  let currentCombo = null, timeLeft = 14, roundTimer = null, activeSeat = null, roundScore = 0, playing = true;

  const shell = el("div", "", "ba-shell", stage);
  const statusEl = el("div", "", "ba-status", shell);
  const timerBar = el("div", "", "ba-timerbar", shell);
  const arena = el("div", "", "ba-arena", shell);
  const bombEl = el("div", "", "ba-bomb", arena);
  const comboEl = el("div", "", "ba-combo", bombEl);
  el("div", "CONTAINS", "ba-combo-sub", bombEl);

  const fuseSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  fuseSvg.setAttribute("class", "ba-fuse");
  fuseSvg.setAttribute("viewBox", "0 0 100 100");
  fuseSvg.innerHTML = `<line id="fuseLine" x1="50" y1="50" x2="50" y2="25" stroke="#ffd43b" stroke-width="3.5" stroke-linecap="round"/>`;
  arena.appendChild(fuseSvg);

  const feedbackEl = el("p", "", "muted", shell);
  feedbackEl.style.textAlign = "center";
  feedbackEl.style.minHeight = "22px";

  const inputRow = el("div", "", "ba-inputrow", shell);
  const input = el("input", "", "", inputRow);
  input.placeholder = "Waiting…";
  input.autocomplete = "off";
  input.spellcheck = false;
  const submitBtn = btn("Submit", () => submitPlayer(), "primary", inputRow);

  const seatEls = {};
  [...bots, player].forEach(p => {
    const s = el("div", "", "ba-seat", arena);
    const pos = seatPositions[p.seatClass];
    s.style.left = pos.left;
    s.style.top = pos.top;

    const badge = el("div", "", "ba-turnbadge", s);
    badge.textContent = "YOUR TURN";
    badge.style.display = "none";

    el("div", (p === player && learnerName) || p.name, "ba-name", s).style.overflowWrap = "anywhere";
    const hEl = el("div", "", "ba-hearts", s);
    el("div", p.avatar, "ba-avatar", s);
    const bdg = el("div", p.cefr, "ba-cefr", s);
    bdg.style.background = BOT_PROFILES[p.cefr]?.badge || "#3b5bdb";
    const wEl = el("div", "", "ba-word", s);

    seatEls[p.name] = { root: s, hearts: hEl, word: wEl, badge };
  });

  const renderSeats = () => {
    [...bots, player].forEach(p => {
      const r = seatEls[p.name];
      if (!r) return;
      r.root.classList.toggle("dead", !p.alive);
      r.root.classList.toggle("active", playing && p === activeSeat);
      r.badge.style.display = (playing && p === activeSeat) ? "inline-block" : "none";
      r.hearts.textContent = p.alive ? "❤️".repeat(Math.max(0, p.hearts)) : "💀";
      r.word.textContent = p.word;
    });
  };

  const pointFuse = seatClass => {
    const pos = seatPositions[seatClass] || seatPositions.top;
    const x = parseFloat(pos.left) - 50;
    const y = parseFloat(pos.top) - 50;
    const line = fuseSvg.querySelector("#fuseLine");
    if (line) { line.setAttribute("x2", 50 + x * 0.62); line.setAttribute("y2", 50 + y * 0.62); }
  };

  const updateTurnUI = () => {
    if (!playing || !activeSeat) {
      input.disabled = true; input.placeholder = "Waiting…"; submitBtn.disabled = true;
      return;
    }
    if (activeSeat === player) {
      statusEl.textContent = `🎯 YOUR TURN — type a word containing "${currentCombo.combo.toUpperCase()}"`;
      input.disabled = false; submitBtn.disabled = false;
      input.placeholder = `Word with ${currentCombo.combo.toUpperCase()}…`;
      setTimeout(() => input.focus(), 50);
    } else {
      statusEl.textContent = `⏳ ${activeSeat.name} is thinking…`;
      input.disabled = true; submitBtn.disabled = true;
      input.placeholder = `Waiting for ${activeSeat.name}…`;
    }
  };

  const seats = [player, bots[1], bots[0], bots[2]]; // clockwise from the bottom
  const used = new Set();
  let turn = Math.floor(Math.random() * seats.length) - 1;

  // Bots prefer words that appear in the app's own questions, not obscure dictionary words.
  const familiar = [...new Set(JSON.stringify(window.GAME_DATA).toLowerCase().match(/[a-z]{3,}/g))].filter(w => set.has(w));

  // False once the player goes Home or opens something else.
  const onScreen = () => shell.isConnected && !$("playView")?.hidden;
  const stopTimers = () => { clearInterval(roundTimer); bots.forEach(x => clearTimeout(x.timer)); };
  const later = fn => setTimeout(() => { if (onScreen()) fn(); }, 1100);
  const showTime = () => { timerBar.textContent = `⏱️ ${fmtTime(Math.max(0, timeLeft))}`; };

  const finishTurn = message => {
    playing = false;
    stopTimers();
    feedbackEl.textContent = message;
    renderSeats();
    updateTurnUI();
    later(!player.alive || bots.every(x => !x.alive) ? endGame : resetRound);
  };

  const loseHeart = (p, message) => {
    p.hearts--;
    if (p.hearts <= 0) p.alive = false;
    p.word = "💥";
    sfx("explode");
    finishTurn(message);
  };

  const accept = (p, word) => {
    used.add(word);
    p.word = word.toUpperCase();
    roundScore++;
    awardXP(p === player ? 5 : 1, { silent: true });
    sfx("defuse");
    finishTurn(`${p === player ? "You" : p.name} played "${p.word}" ✓`);
  };

  const botAnswer = bot => {
    const prof = BOT_PROFILES[bot.cefr] || BOT_PROFILES["HIGH B1"];
    const combo = currentCombo.combo.toLowerCase();
    const fits = w => w.includes(combo) && w.length > combo.length && w.length <= prof.maxWordLen && !used.has(w);
    let words = familiar.filter(fits);
    if (!words.length) words = wordsContaining(combo, prof.maxWordLen).filter(fits);
    if (words.length && Math.random() < prof.accuracy) accept(bot, words[Math.floor(Math.random() * words.length)]);
    else loseHeart(bot, `${bot.name} got stuck! -1 ❤️`);
  };

  const resetRound = () => {
    stopTimers();
    feedbackEl.textContent = "";
    do { turn = (turn + 1) % seats.length; } while (!seats[turn].alive);
    activeSeat = seats[turn];
    currentCombo = shuf(bank)[0];
    timeLeft = 14; playing = true;
    activeSeat.word = "";
    input.value = "";
    comboEl.textContent = currentCombo.combo.toUpperCase();
    pointFuse(activeSeat.seatClass);
    renderSeats();
    updateTurnUI();
    showTime();

    if (activeSeat !== player) {
      const bot = activeSeat;
      const [min, max] = (BOT_PROFILES[bot.cefr] || BOT_PROFILES["HIGH B1"]).reaction;
      bot.timer = setTimeout(() => { if (onScreen() && playing) botAnswer(bot); }, (min + Math.random() * (max - min)) * 1000);
    }

    roundTimer = setInterval(() => {
      if (!onScreen()) return stopTimers();
      timeLeft--;
      showTime();
      if (timeLeft <= 0) return loseHeart(activeSeat, activeSeat === player ? "💥 You ran out of time! -1 ❤️" : `💥 ${activeSeat.name} ran out of time!`);
      if (timeLeft <= 5) sfx("tick");
    }, 1000);
  };

  const endGame = () => {
    stopTimers();
    playing = false;
    statusEl.textContent = player.alive ? "🏆 You won the arena!" : "💀 You're out. Try again!";
    feedbackEl.textContent = `Words played this match: ${roundScore}`;
    renderSeats(); updateTurnUI();
    btn("Play again", () => runBombParty(), "primary", shell);
    btn("← Back home", showHome, "", shell);
  };

  // A wrong word costs nothing but time: the player can try again.
  const submitPlayer = () => {
    if (!playing || activeSeat !== player) return;
    const val = input.value.trim().toLowerCase().replace(/[^a-z]/g, "");
    if (!val) return;
    const combo = currentCombo.combo.toLowerCase();
    const problem = !val.includes(combo) ? `doesn't contain ${combo.toUpperCase()}`
      : val === combo ? "needs more letters"
      : used.has(val) ? "was already used"
      : !set.has(val) ? "isn't in the word list" : "";
    if (!problem) return accept(player, val);
    sfx("bad");
    feedbackEl.textContent = `"${val}" ${problem}. Try again.`;
    input.select();
  };

  input.addEventListener("keydown", e => { if (e.key === "Enter") submitPlayer(); });

  resetRound();
};