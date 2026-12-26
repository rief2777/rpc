const $ = id => document.getElementById(id);
const shuf = arr => [...arr].sort(() => Math.random() - 0.5);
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
window.RPC = window.RPC || {};

let activeGameId = null, activeDiff = "normal", activeMode = "standard", elapsedSecs = 0;
let sessionTimer = null, elapsedTimer = null;

function clearTimers() {
  clearInterval(sessionTimer); sessionTimer = null;
  clearInterval(elapsedTimer); elapsedTimer = null;
}
const fmtTime = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
const heartsForDiff = () => ({ easy: 6, normal: 4, hard: 3 }[activeDiff] || 4);
const xpGain = () => ({ easy: 8, normal: 10, hard: 15 }[activeDiff] || 10);
const attackSeconds = () => ({ easy: 20, normal: 15, hard: 10 }[activeDiff] || 15);

/* Passport */
const PASS_KEY = "riefcourse-passport";
let passport = { xp: 0, games: {}, bests: {}, streak: 0, bestStreak: 0, vault: {}, levelBests: {}, unlockedNotice: [] };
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

/* Levels */
const LEVELS = ["All", "A1-A2", "B1-B2", "C1-C2"];
const LEVEL_ORDER = { "A1-A2": 1, "B1-B2": 2, "C1-C2": 3 };
let activeLevel = "All";
try {
  const s = localStorage.getItem("riefcourse-level");
  if (s && LEVELS.includes(s)) activeLevel = s;
} catch (e) {}

function filterLevel(arr) {
  if (!Array.isArray(arr)) return [];
  if (activeLevel === "All") return arr;
  const exact = arr.filter(q => q && q.level === activeLevel);
  return exact.length ? exact : arr;
}

function renderLevelFilter() {
  const wrap = $("levelFilter");
  if (!wrap) return;
  wrap.innerHTML = "";
  LEVELS.forEach(lvl => {
    const b = btn(lvl === "All" ? "All unlocked" : lvl, () => {
      activeLevel = lvl;
      try { localStorage.setItem("riefcourse-level", lvl); } catch (e) {}
      renderLevelFilter();
      renderHomeList();
    }, lvl === activeLevel ? "primary" : "", wrap);
  });
}

/* Theme */
function applyTheme(t) {
  document.documentElement.setAttribute("data-theme", t);
  const label = t === "dark" ? "☀️ Light" : "🌑 Dark";
  if ($("homeThemeBtn")) $("homeThemeBtn").textContent = label;
  if ($("barThemeBtn")) $("barThemeBtn").textContent = label;
  try { localStorage.setItem("riefcourse-theme", t); } catch (e) {}
}
const toggleTheme = () => applyTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
if ($("homeThemeBtn")) $("homeThemeBtn").onclick = toggleTheme;
if ($("barThemeBtn")) $("barThemeBtn").onclick = toggleTheme;
try { applyTheme(localStorage.getItem("riefcourse-theme") || "light"); } catch (e) { applyTheme("light"); }

/* SFX */
let sfxMuted = false, audioCtx;
function sfx(kind) {
  if (sfxMuted) return;
  try {
    audioCtx = audioCtx || new AudioContext();
    audioCtx.resume();
    const now = audioCtx.currentTime;
    const tone = (f, start, len, type) => {
      const o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.type = type; o.frequency.value = f;
      g.gain.setValueAtTime(0.1, now + start);
      g.gain.exponentialRampToValueAtTime(0.001, now + start + len);
      o.connect(g).connect(audioCtx.destination);
      o.start(now + start); o.stop(now + start + len);
    };
    if (kind === "good") { tone(660, 0, 0.12, "sine"); tone(990, 0.09, 0.18, "sine"); }
    else if (kind === "bad") tone(170, 0, 0.25, "sawtooth");
    else if (kind === "tick") tone(880, 0, 0.04, "square");
    else { [523, 659, 784].forEach((f, i) => tone(f, i * 0.09, 0.2, "triangle")); }
  } catch (e) {}
}

/* Navigation */
function showHome() {
  clearTimers();
  activeGameId = null;
  if ($("playView")) $("playView").hidden = true;
  if ($("homeView")) $("homeView").hidden = false;
  if ($("floatControls")) $("floatControls").hidden = false;
  renderPassport();
  renderHomeList();
}

/* Passport UI */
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
      passport = { xp: 0, games: {}, bests: {}, streak: 0, bestStreak: 0, vault: {}, levelBests: {}, unlockedNotice: [] };
      savePassport(); renderPassport(); renderHomeList();
    }
  }, "", row);
}
