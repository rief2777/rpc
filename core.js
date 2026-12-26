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
const saveRecentSeen = () => {
  try { localStorage.setItem(SEEN_KEY, JSON.stringify(recentSeen)); } catch (e) {}
};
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

/* ===== PASSPORT ===== */
const PASS_KEY = "riefcourse-passport";
let passport = {
  xp: 0, games: {}, bests: {}, streak: 0, bestStreak: 0,
  levelBests: {}, unlockedNotice: []
};
try {
  const raw = localStorage.getItem(PASS_KEY);
  if (raw) {
    const p = JSON.parse(raw);
    if (p && p.games) passport = Object.assign(passport, p);
  }
} catch (e) {}
const savePassport = () => { try { localStorage.setItem(PASS_KEY, JSON.stringify(passport)); } catch (e) {} };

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

let activeLevel = "All";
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
  // Include exact level + mixed so a 10-question level pool never starves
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
        if ($("xpToast")) $("xpToast").textContent = "🔒 Clear previous level first (or unlock as teacher).";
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

/* ===== NAVIGATION & UI ===== */
function showHome() {
  clearTimers();
  activeGameId = null;
  if ($("playView")) $("playView").hidden = true;
  if ($("homeView")) $("homeView").hidden = false;
  if ($("floatControls")) $("floatControls").hidden = false;
  renderPassport();
  renderHomeList();
}

function renderPassport() {
  const card = $("passportCard");
  if (!card) return;
  if (!passport.xp && !Object.keys(passport.games).length) { card.hidden = true; return; }
  card.hidden = false;
  card.innerHTML = "";
  const level = Math.floor(passport.xp / 100) + 1;
  el("h2", "Your learning passport", "", card);
  el("p", `Level ${level} · ${passport.xp} XP · 🔥 Best ${passport.bestStreak || 0}`, "", card);
  const row = el("div", "", "row", card);
  btn("Reset passport", () => {
    if (confirm("Erase all progress?")) {
      passport = { xp: 0, games: {}, bests: {}, streak: 0, bestStreak: 0, levelBests: {}, unlockedNotice: [] };
      recentSeen = {};
      savePassport(); saveRecentSeen(); renderPassport(); renderHomeList();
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
  renderHomeList();
  bindTitleSecret();
  if ($("backHome")) $("backHome").onclick = showHome;
  if ($("quickPlayBtn")) $("quickPlayBtn").onclick = () => window.quickPlay();
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bootCore);
else bootCore();
