const $ = id => document.getElementById(id);
const shuf = arr => {
  const b = [...arr];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
};
const norm = s => String(s ?? "").trim().toLowerCase().replace(/[’‘`]/g, "'").replace(/\s+/g, " ");
const el = (tag, text = "", cls = "", parent = null) => {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (cls) node.className = cls;
  if (parent) parent.append(node);
  return node;
};
const btn = (text, fn, cls = "", parent = $("stage")) => {
  const b = el("button", text, cls, parent);
  b.type = "button";
  b.onclick = fn;
  return b;
};

window.GAME_DATA = window.GAME_DATA || {};
window.LESSON_BANK = window.LESSON_BANK || {};
window.GAME_REGISTRY = window.GAME_REGISTRY || {};

let activeGameId = null, activeDiff = "normal", activeMode = "standard", elapsedSecs = 0;
let sessionTimer = null, elapsedTimer = null;
function clearTimers() {
  clearInterval(sessionTimer); sessionTimer = null;
  clearInterval(elapsedTimer); elapsedTimer = null;
}

const fmtTime = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
const heartsForDiff = () => ({ easy: 6, normal: 4, hard: 3 }[activeDiff] || 4);
const xpGain = () => ({ easy: 8, normal: 10, hard: 15 }[activeDiff] || 10);

/* ===== RECENTLY SEEN QUEUE (anti-repeat) ===== */
const SEEN_KEY = "riefcourse-recent-seen";
let recentSeen = {};
try {
  const raw = localStorage.getItem(SEEN_KEY);
  if (raw) recentSeen = JSON.parse(raw) || {};
} catch (e) { recentSeen = {}; }
const saveRecentSeen = () => { try { localStorage.setItem(SEEN_KEY, JSON.stringify(recentSeen)); } catch (e) {} };
function questionFingerprint(q, fallback = "") {
  if (!q) return fallback;
  const p = q.prompt || q.q || q.task || (Array.isArray(q) ? q[0] : "");
  return String(p || fallback).slice(0, 90);
}
function markQuestionsSeen(gameKey, items) {
  if (!recentSeen[gameKey]) recentSeen[gameKey] = [];
  const ids = items.map(q => questionFingerprint(q));
  recentSeen[gameKey] = [...new Set([...ids, ...recentSeen[gameKey]])].slice(0, 120);
  saveRecentSeen();
}
function sortLeastRecentlySeen(gameKey, items) {
  const seen = new Set(recentSeen[gameKey] || []);
  const fresh = [], old = [];
  items.forEach(q => {
    if (seen.has(questionFingerprint(q))) old.push(q);
    else fresh.push(q);
  });
  return [...shuf(fresh), ...shuf(old)];
}

/* ===== PASSPORT, NAME, LEARNER LEVEL & WORD OF THE DAY ===== */
const PASS_KEY = "riefcourse-passport";
const VAULT_KEY = "riefcourse-vault";
const NAME_KEY = "riefcourse-learner-name";
const LEARNER_LEVEL_KEY = "riefcourse-learner-level";

const CEFR_LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];
const CEFR_TO_BAND = {
  "A1": "A1-A2",
  "A2": "A1-A2",
  "B1": "B1-B2",
  "B2": "B1-B2",
  "C1": "C1-C2",
  "C2": "C1-C2"
};

let learnerName = "";
let learnerCefr = "B1";
try {
  learnerName = localStorage.getItem(NAME_KEY) || "";
  const savedCefr = localStorage.getItem(LEARNER_LEVEL_KEY);
  if (savedCefr && CEFR_LEVELS.includes(savedCefr)) learnerCefr = savedCefr;
} catch (e) {}

let passport = {
  xp: 0, games: {}, bests: {}, streak: 0, bestStreak: 0,
  levelBests: {}, unlockedNotice: []
};
let vault = {};
try {
  const raw = localStorage.getItem(PASS_KEY);
  if (raw) {
    const p = JSON.parse(raw);
    if (p && p.games) passport = Object.assign(passport, p);
  }
  const vRaw = localStorage.getItem(VAULT_KEY);
  if (vRaw) vault = JSON.parse(vRaw) || {};
} catch (e) {}
const savePassport = () => { try { localStorage.setItem(PASS_KEY, JSON.stringify(passport)); } catch (e) {} };
const saveVault = () => { try { localStorage.setItem(VAULT_KEY, JSON.stringify(vault)); } catch (e) {} };
const saveName = n => {
  learnerName = String(n || "").trim().slice(0, 24);
  try { localStorage.setItem(NAME_KEY, learnerName); } catch (e) {}
};
const saveLearnerCefr = lvl => {
  if (!CEFR_LEVELS.includes(lvl)) return;
  learnerCefr = lvl;
  try { localStorage.setItem(LEARNER_LEVEL_KEY, lvl); } catch (e) {}
  const mappedBand = CEFR_TO_BAND[lvl];
  if (mappedBand) {
    activeLevel = mappedBand;
    try { localStorage.setItem("riefcourse-level", mappedBand); } catch (e) {}
  }
  renderLevelFilter();
  renderPassport();
  renderHomeList();
};

function vaultFingerprint(q) {
  return `${activeGameId || "misc"}::${q?.prompt || q?.q || ""}::${q?.answer || q?.ans || ""}`;
}
function addToVault(q) {
  if (!q || !q.prompt) return;
  const k = vaultFingerprint(q);
  const prev = vault[k];
  vault[k] = { item: q, clean: prev ? (prev.clean || 0) : 0 };
  saveVault();
}
function markVaultClean(q) {
  if (!q || !q.prompt) return;
  const k = vaultFingerprint(q);
  if (!vault[k]) return;
  vault[k].clean = (vault[k].clean || 0) + 1;
  if (vault[k].clean >= 2) delete vault[k];
  saveVault();
}
const getVaultItems = () => Object.values(vault).map(v => v.item).filter(Boolean);

/* Deterministic server-free Word of the Day */
function getWordOfTheDay() {
  const pairs = (window.GAME_DATA && window.GAME_DATA.wordTwins) || [];
  if (!pairs.length) return null;
  const today = new Date().toISOString().slice(0, 10);
  let hash = 0;
  for (let i = 0; i < today.length; i++) {
    hash = ((hash << 5) - hash) + today.charCodeAt(i);
    hash |= 0;
  }
  const idx = Math.abs(hash) % pairs.length;
  const [formal, everyday, why] = pairs[idx];
  return { formal, everyday, why, raw: pairs[idx] };
}

function renderWordOfTheDay() {
  const wrap = $("wotdCard");
  if (!wrap) return;
  wrap.innerHTML = "";
  const wotd = getWordOfTheDay();
  if (!wotd) { wrap.hidden = true; return; }
  wrap.hidden = false;

  el("h2", "✨ Word of the Day", "", wrap);
  const pairRow = el("p", "", "", wrap);
  pairRow.style.fontSize = "1.15rem";
  pairRow.innerHTML = `<strong>${wotd.formal}</strong> <span class="muted">→</span> <strong>${wotd.everyday}</strong>`;
  if (wotd.why) el("p", wotd.why, "muted", wrap);

  const row = el("div", "", "row", wrap);
  btn("Practise in Word Twins", () => startGame("word-twins"), "primary", row);
}

function awardXP(amount = xpGain(), opts = {}) {
  if (!activeGameId || amount <= 0) return;
  passport.streak = (passport.streak || 0) + 1;
  passport.bestStreak = Math.max(passport.bestStreak || 0, passport.streak);
  const total = amount + (passport.streak >= 5 ? Math.round(amount * 0.25) : 0);
  passport.xp += total;
  passport.games[activeGameId] = (passport.games[activeGameId] || 0) + total;
  savePassport();
  if ($("xpToast")) $("xpToast").textContent = `+${total} XP (${passport.streak}x)`;
  if (!opts.silent) sfx("good");
}
function breakStreak() { passport.streak = 0; savePassport(); }

/* ===== LEVELS & TEACHER UNLOCK ===== */
const LEVELS = ["All", "A1-A2", "B1-B2", "C1-C2"];
const UNLOCK_KEY = "riefcourse-teacher-unlocked";
const CLEAR_MODES_REQUIRED = 2;
const CLEAR_PCT = 0.8;

let activeLevel = CEFR_TO_BAND[learnerCefr] || "All";
let teacherUnlocked = false;
try {
  const s = localStorage.getItem("riefcourse-level");
  if (s && LEVELS.includes(s)) activeLevel = s;
  teacherUnlocked = localStorage.getItem(UNLOCK_KEY) === "1";
} catch (e) {}

function clearCountForLevel(level) {
  const map = passport.levelBests || {};
  let count = 0;
  Object.entries(map).forEach(([k, pct]) => {
    const [lvl, mode] = k.split("::");
    if (lvl === level && pct >= CLEAR_PCT && mode !== "quick-play") count++;
  });
  return count;
}

function isLevelUnlocked(level) {
  if (level === "All" || level === "A1-A2" || teacherUnlocked) return true;
  const learnerBand = CEFR_TO_BAND[learnerCefr];
  if (level === learnerBand) return true;
  if (level === "B1-B2") return clearCountForLevel("A1-A2") >= CLEAR_MODES_REQUIRED;
  if (level === "C1-C2") return clearCountForLevel("B1-B2") >= CLEAR_MODES_REQUIRED;
  return false;
}

function toggleTeacherUnlock() {
  teacherUnlocked = !teacherUnlocked;
  try { localStorage.setItem(UNLOCK_KEY, teacherUnlocked ? "1" : "0"); } catch (e) {}
  renderLevelFilter();
  renderHomeList();
  if ($("xpToast")) {
    $("xpToast").textContent = teacherUnlocked
      ? "🔓 Teacher unlock active — all levels open"
      : "🔒 Teacher unlock removed";
  }
  sfx("stamp");
}

function filterLevel(arr) {
  if (!Array.isArray(arr)) return [];
  if (activeLevel === "All") return arr;
  const exact = arr.filter(q => q && q.level === activeLevel);
  const mixed = arr.filter(q => !q || !q.level || q.level === "mixed");
  const combined = [...exact, ...mixed];
  return combined.length ? combined : arr;
}

function renderLevelFilter() {
  const wrap = $("levelFilter");
  if (!wrap) return;
  wrap.innerHTML = "";
  LEVELS.forEach(lvl => {
    const unlocked = isLevelUnlocked(lvl);
    const label = lvl === "All" ? "All unlocked" : (unlocked ? lvl : `🔒 ${lvl}`);
    const b = btn(label, () => {
      if (!unlocked) {
        if ($("xpToast")) $("xpToast").textContent = "🔒 Clear previous level first (or set your learner level in Passport).";
        return;
      }
      activeLevel = lvl;
      try { localStorage.setItem("riefcourse-level", lvl); } catch (e) {}
      renderLevelFilter();
      renderHomeList();
    }, lvl === activeLevel ? "primary" : "", wrap);
    b.setAttribute("role", "tab");
    b.setAttribute("aria-selected", String(lvl === activeLevel));
    if (!unlocked) {
      b.style.opacity = "0.55";
      b.title = "Locked — clear previous level first";
    }
  });
}

/* Secret 1: type "september" */
let secretBuffer = "";
document.addEventListener("keydown", e => {
  if (e.key.length !== 1) return;
  secretBuffer = (secretBuffer + e.key.toLowerCase()).slice(-20);
  if (secretBuffer.endsWith("september")) {
    secretBuffer = "";
    toggleTeacherUnlock();
  }
});

/* Secret 2: tap title 5 times */
let titleTapCount = 0, titleTapTimer = null;
function bindTitleSecret() {
  const h1 = document.querySelector("#homeView h1");
  if (!h1 || h1.dataset.secretBound) return;
  h1.dataset.secretBound = "1";
  h1.addEventListener("click", () => {
    titleTapCount++;
    clearTimeout(titleTapTimer);
    if (titleTapCount >= 5) {
      titleTapCount = 0;
      toggleTeacherUnlock();
      return;
    }
    titleTapTimer = setTimeout(() => { titleTapCount = 0; }, 2500);
  });
}

/* ===== THEME ===== */
function applyTheme(t) {
  document.documentElement.setAttribute("data-theme", t);
  const label = t === "dark" ? "☀️ Light" : "🌑 Dark";
  if ($("homeThemeBtn")) $("homeThemeBtn").textContent = label;
  if ($("barThemeBtn")) $("barThemeBtn").textContent = label;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", t === "dark" ? "#1e2129" : "#ede8dd");
  try { localStorage.setItem("riefcourse-theme", t); } catch (e) {}
}
if ($("homeThemeBtn")) $("homeThemeBtn").onclick = () => applyTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
if ($("barThemeBtn")) $("barThemeBtn").onclick = () => applyTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
try { applyTheme(localStorage.getItem("riefcourse-theme") || "light"); } catch (e) { applyTheme("light"); }

/* ===== SFX & MUSIC ===== */
let sfxMuted = false, audioCtx;
try { sfxMuted = localStorage.getItem("riefcourse-mute") === "1"; } catch (e) {}
function updateSfxLabel() { if ($("sfxBtn")) $("sfxBtn").textContent = sfxMuted ? "🔕 SFX Off" : "🔔 SFX On"; }
if ($("sfxBtn")) {
  $("sfxBtn").onclick = () => {
    sfxMuted = !sfxMuted;
    try { localStorage.setItem("riefcourse-mute", sfxMuted ? "1" : "0"); } catch (e) {}
    updateSfxLabel();
  };
}
updateSfxLabel();

function sfx(kind) {
  if (sfxMuted) return;
  try {
    audioCtx = audioCtx || new AudioContext();
    audioCtx.resume();
    const now = audioCtx.currentTime;
    const tone = (f, start, len, type, vol = 0.1) => {
      const o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.type = type; o.frequency.value = f;
      g.gain.setValueAtTime(vol, now + start);
      g.gain.exponentialRampToValueAtTime(0.001, now + start + len);
      o.connect(g).connect(audioCtx.destination);
      o.start(now + start); o.stop(now + start + len);
    };
    if (kind === "good") { tone(660, 0, 0.12, "sine"); tone(990, 0.09, 0.18, "sine"); }
    else if (kind === "bad") tone(170, 0, 0.25, "sawtooth");
    else if (kind === "tick") tone(880, 0, 0.04, "square", 0.06);
    else if (kind === "defuse") { tone(520, 0, 0.08, "triangle", 0.12); tone(780, 0.07, 0.12, "triangle", 0.12); }
    else if (kind === "explode") tone(80, 0, 0.7, "sine", 0.35);
    else { [523, 659, 784].forEach((f, i) => tone(f, i * 0.09, 0.2, "triangle")); }
  } catch (e) {}
}

const bgm = $("bgm");
let musicOn = false;
if (bgm) bgm.volume = 0.4;
if ($("musicBtn") && bgm) {
  $("musicBtn").onclick = async () => {
    if (!musicOn) {
      try { await bgm.play(); musicOn = true; $("musicBtn").textContent = "🔊 Music On"; $("musicBtn").setAttribute("aria-pressed", "true"); }
      catch { $("musicBtn").textContent = "⚠️ Audio unavailable"; }
    } else {
      bgm.pause(); musicOn = false; $("musicBtn").textContent = "🔇 Music Off"; $("musicBtn").setAttribute("aria-pressed", "false");
    }
  };
}

/* ===== NAVIGATION & PASSPORT UI ===== */
function showHome() {
  clearTimers();
  activeGameId = null;
  if ($("playView")) $("playView").hidden = true;
  if ($("homeView")) $("homeView").hidden = false;
  if ($("floatControls")) $("floatControls").hidden = false;
  renderPassport();
  renderWordOfTheDay();
  renderHomeList();
}

function renderPassport() {
  const card = $("passportCard");
  if (!card) return;
  if (!passport.xp && !Object.keys(passport.games).length && !learnerName) {
    card.hidden = true;
    return;
  }
  card.hidden = false;
  card.innerHTML = "";

  const xp = passport.xp || 0;
  const level = Math.floor(xp / 100) + 1;
  const xpInLevel = xp % 100;
  const vaultItems = getVaultItems();

  const head = el("div", "", "ref-meta", card);
  const titleText = learnerName
    ? `${learnerName}'s Learning Passport`
    : `Your learning passport`;
  el("h2", titleText, "", head);
  const collapseBtn = btn("Collapse", () => {
    const body = card.querySelector(".passport-body");
    const hidden = body.hidden;
    body.hidden = !hidden;
    collapseBtn.textContent = hidden ? "Collapse" : "Expand";
  }, "", head);

  const body = el("div", "passport-body", "", card);

  const cefrLine = el("p", "", "", body);
  cefrLine.innerHTML = `🎓 Learner level: <strong>${learnerCefr}</strong> <span class="muted">(${CEFR_TO_BAND[learnerCefr]})</span> · Level ${level} (${xp} XP) · 🔥 Best streak ${passport.bestStreak || 0}`;

  const prog = el("progress", "", "", body);
  prog.max = 100;
  prog.value = xpInLevel;
  el("p", `${xpInLevel}/100 XP to Level ${level + 1}`, "muted", body);

  const lanes = [
    ["Grammar", ["grammar-drill", "form-lab", "tense-lab"]],
    ["Lexis", ["word-twins", "sentence-rescue", "word-builder"]],
    ["Discourse", ["paragraph-desk", "evidence-hunter", "writing-studio"]],
    ["Functional", ["survival-trip", "bomb-party"]]
  ];
  const laneWrap = el("div", "", "", body);
  lanes.forEach(([name, ids]) => {
    const sum = ids.reduce((acc, id) => acc + (passport.games[id] || 0), 0);
    const row = el("div", "", "", laneWrap);
    row.style.marginBottom = "6px";
    el("small", `${name}: ${sum} XP`, "muted", row);
    const p = el("progress", "", "", row);
    p.max = 200;
    p.value = Math.min(200, sum);
  });

  el("p", `🧩 Weak-spot vault: ${vaultItems.length} missed question${vaultItems.length === 1 ? "" : "s"} queued`, "muted", body);

  const row = el("div", "", "row", body);

  btn(learnerName ? `Name: ${learnerName}` : "Add your name", () => {
    const next = prompt("What should we call you on your passport?", learnerName || "");
    if (next !== null) {
      saveName(next);
      renderPassport();
    }
  }, "", row);

  btn(`CEFR: ${learnerCefr}`, () => {
    const next = prompt("Enter your English level (A1, A2, B1, B2, C1, C2):", learnerCefr);
    if (next && CEFR_LEVELS.includes(next.trim().toUpperCase())) {
      saveLearnerCefr(next.trim().toUpperCase());
      sfx("good");
    } else if (next !== null) {
      alert("Choose one of: A1, A2, B1, B2, C1, C2");
    }
  }, "", row);

  if (vaultItems.length) {
    btn(`Review Vault (${vaultItems.length})`, () => {
      activeGameId = "vault-review";
      if ($("homeView")) $("homeView").hidden = true;
      if ($("floatControls")) $("floatControls").hidden = true;
      if ($("playView")) $("playView").hidden = false;
      if ($("stage")) $("stage").hidden = false;
      if ($("activeTitle")) $("activeTitle").textContent = "Weak-Spot Vault";
      runQuiz({
        items: vaultItems,
        label: "Weak-Spot Vault",
        meta: {
          target: "Review Missed Questions",
          goal: "Clear missed items twice to remove them from your vault",
          passRule: "Keep hearts above 0"
        }
      });
    }, "primary", row);
  }

  btn("Export", () => {
    const data = JSON.stringify({ passport, vault, learnerName, learnerCefr });
    navigator.clipboard?.writeText(data).then(() => alert("Progress copied to clipboard!"))
      .catch(() => alert("Copy failed."));
  }, "", row);

  btn("Import", () => {
    const raw = prompt("Paste exported passport JSON:");
    if (!raw) return;
    try {
      const parsed = JSON.parse(raw);
      if (parsed.passport) passport = Object.assign(passport, parsed.passport);
      if (parsed.vault) vault = parsed.vault;
      if (typeof parsed.learnerName === "string") saveName(parsed.learnerName);
      if (typeof parsed.learnerCefr === "string" && CEFR_LEVELS.includes(parsed.learnerCefr)) {
        saveLearnerCefr(parsed.learnerCefr);
      }
      savePassport(); saveVault(); renderPassport(); renderHomeList();
      alert("Progress imported!");
    } catch (e) { alert("Invalid JSON."); }
  }, "", row);

  btn("Reset", () => {
    if (confirm("Erase all progress and vault?")) {
      passport = { xp: 0, games: {}, bests: {}, streak: 0, bestStreak: 0, levelBests: {}, unlockedNotice: [] };
      vault = {};
      recentSeen = {};
      savePassport(); saveVault(); saveRecentSeen();
      renderPassport(); renderHomeList();
    }
  }, "", row);
}

function renderCompartmentHeader(meta) {
  const stage = $("stage");
  if (!stage || !meta) return;
  const box = el("div", "compartment-box", "", stage);
  el("strong", `🎯 Target: ${meta.target || "English practice"}`, "", box);
  el("div", `📋 Goal: ${meta.goal || "Complete the session."}`, "muted", box);
  el("div", `🏁 Pass: ${meta.passRule || "Finish cleanly."}`, "muted", box);
  return box;
}

function renderHomeList() {
  const list = $("gameList");
  if (!list) return;
  list.innerHTML = "";
  const vaultItems = getVaultItems();

  if (vaultItems.length) {
    const li = el("li", "", "", list);
    li.dataset.lane = "vault";
    const b = el("button", "", "", li);
    b.type = "button";
    const top = el("div", "", "", b);
    el("small", "VAULT", "lane-pill", top);
    el("strong", "Weak-Spot Vault", "", top);
    el("span", `Clear ${vaultItems.length} missed question${vaultItems.length === 1 ? "" : "s"} twice to master.`, "", top);
    b.onclick = () => {
      activeGameId = "vault-review";
      if ($("homeView")) $("homeView").hidden = true;
      if ($("floatControls")) $("floatControls").hidden = true;
      if ($("playView")) $("playView").hidden = false;
      if ($("stage")) $("stage").hidden = false;
      if ($("activeTitle")) $("activeTitle").textContent = "Weak-Spot Vault";
      runQuiz({
        items: vaultItems,
        label: "Weak-Spot Vault",
        meta: {
          target: "Review Missed Questions",
          goal: "Clear missed items twice to remove them from your vault",
          passRule: "Keep hearts above 0"
        }
      });
    };
    list.appendChild(li);
  }

  Object.values(window.GAME_REGISTRY).forEach(g => {
    const li = el("li", "", "", list);
    li.dataset.lane = g.lane || "grammar";
    const b = el("button", "", "", li);
    b.type = "button";
    const top = el("div", "", "", b);
    el("small", g.laneLabel || "Practice", "lane-pill", top);
    el("strong", g.title, "", top);
    el("span", g.goal || g.blurb || "", "", top);
    const xp = (passport.games && passport.games[g.id]) || 0;
    el("em", xp >= 50 ? `✅ Stamped · ${xp} XP` : `${xp} / 50 XP`, "", b);
    b.onclick = () => startGame(g.id);
  });
}

function startGame(id) {
  clearTimers();
  activeGameId = id;
  const g = window.GAME_REGISTRY[id];
  if (!g) return;
  if ($("homeView")) $("homeView").hidden = true;
  if ($("floatControls")) $("floatControls").hidden = true;
  if ($("playView")) $("playView").hidden = false;
  if ($("stage")) $("stage").hidden = false;
  if ($("activeTitle")) $("activeTitle").textContent = g.title;
  if ($("xpToast")) $("xpToast").textContent = "";
  g.start(g);
}

function bootCore() {
  renderLevelFilter();
  renderPassport();
  renderWordOfTheDay();
  renderHomeList();
  bindTitleSecret();
  if ($("backHome")) $("backHome").onclick = showHome;
  if ($("quickPlayBtn")) $("quickPlayBtn").onclick = () => window.quickPlay();
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bootCore);
else bootCore();
