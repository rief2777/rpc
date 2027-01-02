let BOMB_WORDS = null, BOMB_INDEX = null;

async function loadBombWords() {
  if (BOMB_WORDS) return BOMB_WORDS;
  try {
    const res = await fetch("words.txt?v=2");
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
    .ba-arena { position:relative; width:100%; height:420px; max-width:460px; margin:44px auto 28px; }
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

// Selectable opponents. "cefr" sets speed, accuracy and word length; "style" sets which words they favour.
const BOT_ROSTER = [
  { name: "Dani", cefr: "LOW A2", style: "short", bio: "Talks like a kid. Short words, often gets stuck.", win: ["Yay! I did it!", "Look, look! I know that one!", "Do I get a sticker now?"], fail: ["That’s not fair! Too hard!", "Umm... I forgot.", "Can I have one more turn? Pleeease?"] },
  { name: "Sari", cefr: "HIGH A2", style: "any", bio: "Cheerful, careful beginner.", win: ["Got it!", "Slow and steady!", "Oh, that worked!"], fail: ["Wait, I almost had it.", "It was on the tip of my tongue."] },
  { name: "Adam", cefr: "LOW B1", style: "any", bio: "Pop culture fan. Sees every turn as a show.", win: ["This turn has more drama than a K-drama.", "Put that word in the next Marvel movie.", "Netflix, call me. I have a new series.", "Top of the FYP, right there."], fail: ["My brain is buffering like bad Wi-Fi.", "Even the Avengers lose sometimes.", "That was a K-drama cliffhanger. To be continued.", "VAR, please check that. I want my turn back."] },
  { name: "Annisa", cefr: "HIGH B1", style: "long", bio: "Bookworm who loves long words.", win: ["A nice long one.", "Straight from chapter three.", "I do enjoy a good syllable."], fail: ["Too ambitious.", "I should have gone shorter."] },
  { name: "Bayu", cefr: "LOW B2", style: "short", bio: "Talks like a video game. Fast, short words.", win: ["Combo x2!", "Quest complete. Next level!", "Critical hit!"], fail: ["Game over... continue? Yes.", "Connection lost. Totally lag.", "HP low. Retreating!"] },
  { name: "Maya", cefr: "HIGH B2", style: "long", bio: "The kung fu master. Quick, accurate, long words.", win: ["Patience is the root of vocabulary, young one.", "The word flows like water.", "You must practise your stance, and your spelling."], fail: ["Even the old tiger sometimes slips.", "You have learned well, student.", "Hmm. My tea was too hot. I lost focus."] }
];

// Original illustrated portraits, drawn in code. To use a picture instead,
// add img: "avatars/maya.png" to a bot in BOT_ROSTER.
const PORTRAITS = {
  Dani:   { bg:"#fcd34d", skin:"#e8b48a", hair:"#2b1d16", shirt:"#ef4444", style:"spiky", kid:true },
  Sari:   { bg:"#f9a8d4", skin:"#f0c29c", hair:"#3b2418", shirt:"#0d9488", style:"hijab", cloth:"#7c3aed" },
  Adam:   { bg:"#93c5fd", skin:"#c98e64", hair:"#1f1510", shirt:"#334155", style:"cap", cloth:"#dc2626" },
  Annisa: { bg:"#c4b5fd", skin:"#dca47a", hair:"#23150f", shirt:"#b45309", style:"long", glasses:true },
  Bayu:   { bg:"#6ee7b7", skin:"#b9805a", hair:"#141010", shirt:"#1d4ed8", style:"spiky", headset:true },
  Maya:   { bg:"#fca5a5", skin:"#e3ad84", hair:"#d9d9d9", shirt:"#7f1d1d", style:"bun" },
  You:    { bg:"#cbd5e1", skin:"#d29a70", hair:"#2b1d16", shirt:"#475569", style:"short" }
};

function portrait(name, img) {
  if (img) return img;
  const p = PORTRAITS[name] || PORTRAITS.You;
  const short = `<path d="M17 30Q15 8 32 9Q49 8 47 30Q44 18 32 19Q20 18 17 30Z" fill="${p.hair}"/>`;
  const back = p.style === "long" ? `<path d="M13 54Q10 8 32 8Q54 8 51 54Z" fill="${p.hair}"/>`
    : p.style === "hijab" ? `<path d="M10 60Q9 6 32 6Q55 6 54 60Z" fill="${p.cloth}"/>`
    : p.style === "bun" ? `<circle cx="32" cy="9" r="7" fill="${p.hair}"/>` : "";
  const top = {
    spiky: `<path d="M17 28L15 14L23 17L27 7L33 15L41 8L42 17L50 15L47 28Q42 19 32 20Q22 19 17 28Z" fill="${p.hair}"/>`,
    cap: `<path d="M17 25Q17 9 32 9Q47 9 47 25Z" fill="${p.cloth}"/><rect x="30" y="22" width="25" height="4" rx="2" fill="${p.cloth}"/>`,
    hijab: `<path d="M18 27Q20 14 32 14Q44 14 46 27Q40 19 32 19Q24 19 18 27Z" fill="${p.cloth}"/>`
  }[p.style] || short;
  const extras = (p.glasses ? `<g fill="none" stroke="#1f2937" stroke-width="1.6"><circle cx="25" cy="31" r="5"/><circle cx="39" cy="31" r="5"/><path d="M30 31h4"/></g>` : "")
    + (p.headset ? `<path d="M15 32Q14 6 32 6Q50 6 49 32" fill="none" stroke="#111827" stroke-width="3"/><g fill="#111827"><rect x="11" y="28" width="7" height="11" rx="3"/><rect x="46" y="28" width="7" height="11" rx="3"/></g>` : "");
  const eye = p.kid ? 2.6 : 2;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="${p.bg}"/>${back}`
    + `<path d="M10 64Q12 47 32 47Q52 47 54 64Z" fill="${p.shirt}"/><rect x="27" y="40" width="10" height="10" fill="${p.skin}"/>`
    + `<ellipse cx="32" cy="31" rx="${p.kid ? 15 : 14}" ry="${p.kid ? 15 : 16}" fill="${p.skin}"/>${top}`
    + `<circle cx="25" cy="31" r="${eye}" fill="#1f1510"/><circle cx="39" cy="31" r="${eye}" fill="#1f1510"/>`
    + `${extras}<path d="M27 39Q32 43 37 39" fill="none" stroke="#7a3b2e" stroke-width="1.8" stroke-linecap="round"/></svg>`;
  return "data:image/svg+xml," + encodeURIComponent(svg);
}

function addPortrait(parent, bot, size) {
  const image = el("img", "", "", parent);
  image.src = portrait(bot.name, bot.img);
  image.alt = "";
  image.style.cssText = `width:${size}px;height:${size}px;border-radius:12px;object-fit:cover;flex:none;`;
  return image;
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

function showBotPicker(stage, meta) {
  let saved = [];
  try { saved = JSON.parse(localStorage.getItem("riefcourse-bots")) || []; } catch (e) {}
  const chosen = new Set(BOT_ROSTER.filter(b => saved.includes(b.name)).map(b => b.name));
  if (!chosen.size) ["Dani", "Adam", "Annisa"].forEach(n => chosen.add(n));

  el("p", "Choose 1 to 3 opponents", "big", stage);
  const cards = BOT_ROSTER.map(bot => {
    const card = btn("", () => {
      if (chosen.has(bot.name)) chosen.delete(bot.name);
      else if (chosen.size < 3) chosen.add(bot.name);
      paint();
    }, "", stage);
    card.style.cssText = "display:flex;align-items:center;gap:10px;width:100%;text-align:left;margin:6px 0;padding:8px 10px;";
    return { bot, card };
  });
  const start = btn("Start match", () => {
    const lineup = BOT_ROSTER.filter(b => chosen.has(b.name));
    try { localStorage.setItem("riefcourse-bots", JSON.stringify(lineup.map(b => b.name))); } catch (e) {}
    window.runBombParty(lineup);
  }, "primary", stage);
  btn("← Home", showHome, "", stage);

  function paint() {
    cards.forEach(({ bot, card }) => {
      const on = chosen.has(bot.name);
      card.textContent = "";
      addPortrait(card, bot, 48);
      setIconText(el("span", "", "", card), on ? "check" : "", `${bot.name} · ${bot.cefr} — ${bot.bio}`);
      card.setAttribute("aria-pressed", on);
      card.style.outline = on ? "3px solid #ffd43b" : "none";
    });
    start.disabled = !chosen.size;
  }
  paint();
}

window.runBombParty = async function(picked) {
  const stage = $("stage");
  if (!stage) return;
  clearTimers();
  stage.innerHTML = "";
  injectArenaCSS();

  const meta = window.GAME_REGISTRY["bomb-party"];
  renderCompartmentHeader(meta);

  if (!Array.isArray(picked)) return showBotPicker(stage, meta);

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

  const lineup = picked;
  const seatNames = { 1: ["top"], 2: ["left", "right"], 3: ["top", "right", "left"] }[lineup.length];
  const bots = lineup.map((b, i) => ({ ...b, seatClass: seatNames[i], hearts: heartsForDiff(), word: "", alive: true, timer: null }));
  const player = { name: "You", cefr: "YOU", seatClass: "bottom", hearts: heartsForDiff(), word: "", alive: true };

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
    badge.textContent = p === player ? "YOUR TURN" : "PLAYING";
    badge.style.display = "none";

    el("div", (p === player && learnerName) || p.name, "ba-name", s).style.overflowWrap = "anywhere";
    const hEl = el("div", "", "ba-hearts", s);
    addPortrait(el("div", "", "ba-avatar", s), p, 54);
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
      r.hearts.innerHTML = p.alive ? `<span style="color:#ff5c6c">${iconSvg("heart", 14).repeat(Math.max(0, p.hearts))}</span>` : iconSvg("skull", 16);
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
      statusEl.textContent = `YOUR TURN — type a word containing "${currentCombo.combo.toUpperCase()}"`;
      input.disabled = false; submitBtn.disabled = false;
      input.placeholder = `Word with ${currentCombo.combo.toUpperCase()}…`;
      setTimeout(() => input.focus(), 50);
    } else {
      setIconText(statusEl, "hourglass", `${activeSeat.name} is thinking…`);
      input.disabled = true; submitBtn.disabled = true;
      input.placeholder = `Waiting for ${activeSeat.name}…`;
    }
  };

  const seats = ["bottom", "left", "top", "right"].map(c => [player, ...bots].find(p => p.seatClass === c)).filter(Boolean); // clockwise
  const used = new Set();
  // Player rewards: streak multiplies points, every 3rd in a row gives a heart, long words bank seconds.
  let score = 0, streak = 0, bonusTime = 0, best = 0;
  try { best = Number(localStorage.getItem("riefcourse-bomb-best")) || 0; } catch (e) {}
  const scoreEl = el("div", "", "", shell);
  scoreEl.style.cssText = "text-align:center;font-weight:700;color:#ffd43b;margin:4px 0;";
  shell.insertBefore(scoreEl, shell.firstChild);
  feedbackEl.style.cssText += "color:#fff;opacity:1;font-weight:700;text-align:center;";
  const showScore = () => { scoreEl.innerHTML = `${iconSvg("star")} ${score} · ${iconSvg("flame")} ${streak} in a row · Best ${best}`; };
  showScore();

  const reward = word => {
    streak++;
    const multiplier = streak >= 6 ? 3 : streak >= 3 ? 2 : 1;
    const points = word.length * multiplier;
    score += points;
    const notes = [`+${points}${multiplier > 1 ? ` (x${multiplier})` : ""}`];
    if (streak % 3 === 0 && player.hearts < 5) { player.hearts++; notes.push("+1 heart"); }
    if (word.length >= 7) { bonusTime = 4; notes.push("+4s next turn"); }
    if (score > best) {
      best = score;
      try { localStorage.setItem("riefcourse-bomb-best", String(best)); } catch (e) {}
    }
    showScore();
    return notes.join(" · ");
  };
  let turn = Math.floor(Math.random() * seats.length) - 1;

  // Bots prefer words that appear in the app's own questions, not obscure dictionary words.
  const familiar = [...new Set(JSON.stringify(window.GAME_DATA).toLowerCase().match(/[a-z]{3,}/g))].filter(w => set.has(w));

  // False once the player goes Home or opens something else.
  const onScreen = () => shell.isConnected && !$("playView")?.hidden;
  const stopTimers = () => { clearInterval(roundTimer); bots.forEach(x => clearTimeout(x.timer)); };
  const later = fn => setTimeout(() => { if (onScreen()) fn(); }, 1100);
  const showTime = () => { setIconText(timerBar, "clock", fmtTime(Math.max(0, timeLeft))); };

  const finishTurn = message => {
    playing = false;
    stopTimers();
    feedbackEl.textContent = message;
    renderSeats();
    updateTurnUI();
    later(!player.alive || bots.every(x => !x.alive) ? endGame : resetRound);
  };

  const loseHeart = (p, message) => {
    if (p === player) { streak = 0; showScore(); }
    p.hearts--;
    if (p.hearts <= 0) p.alive = false;
    p.word = "BOOM";
    sfx("explode");
    finishTurn(message);
  };

  const accept = (p, word) => {
    used.add(word);
    p.word = word.toUpperCase();
    roundScore++;
    awardXP(p === player ? 5 : 1, { silent: true });
    sfx("defuse");
    finishTurn(p === player ? `You played "${p.word}" ✓ ${reward(word)}` : `${p.name} played "${p.word}": “${shuf(p.win)[0]}”`);
  };

  const botAnswer = bot => {
    const prof = BOT_PROFILES[bot.cefr] || BOT_PROFILES["HIGH B1"];
    const combo = currentCombo.combo.toLowerCase();
    const fits = w => w.includes(combo) && w.length > combo.length && w.length <= prof.maxWordLen && !used.has(w);
    let words = familiar.filter(fits);
    if (!words.length) words = wordsContaining(combo, prof.maxWordLen).filter(fits);
    // Favour the shortest or longest third of the options, depending on style.
    if (bot.style !== "any") {
      words.sort((x, y) => bot.style === "short" ? x.length - y.length : y.length - x.length);
      words = words.slice(0, Math.max(1, Math.ceil(words.length / 3)));
    }
    if (words.length && Math.random() < prof.accuracy) accept(bot, words[Math.floor(Math.random() * words.length)]);
    else loseHeart(bot, `${bot.name}: “${shuf(bot.fail)[0]}” -1 heart`);
  };

  const resetRound = () => {
    stopTimers();
    feedbackEl.textContent = "";
    do { turn = (turn + 1) % seats.length; } while (!seats[turn].alive);
    activeSeat = seats[turn];
    currentCombo = shuf(bank)[0];
    timeLeft = 14; playing = true;
    if (activeSeat === player) { timeLeft += bonusTime; bonusTime = 0; }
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
      if (timeLeft <= 0) return loseHeart(activeSeat, activeSeat === player ? "You ran out of time! -1 heart" : `${activeSeat.name} ran out of time!`);
      if (timeLeft <= 5) sfx("tick");
    }, 1000);
  };

  const endGame = () => {
    stopTimers();
    playing = false;
    setIconText(statusEl, player.alive ? "trophy" : "skull", player.alive ? "You won the arena!" : "You're out. Try again!", 22);
    feedbackEl.textContent = `Your score: ${score} · Best: ${best} · Words this match: ${roundScore}`;
    renderSeats(); updateTurnUI();
    btn("Rematch", () => runBombParty(lineup), "primary", shell);
    btn("Change bots", () => runBombParty(), "", shell);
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