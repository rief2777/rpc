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

/* ===== PASSPORT ===== */
const PASS_KEY = "riefcourse-passport";
let passport = {
  xp: 0, games: {}, bests: {}, streak: 0, bestStreak: 0,
  vault: {}, levelBests: {}, unlockedNotice: []
};
try {
  const raw = localStorage.getItem(PASS_KEY);
  if (raw) {
    const p = JSON.parse(raw);
    if (p && p.games) passport = Object.assign(passport, p);
  }
} catch (e) {}
const savePassport = () => {
  try { localStorage.setItem(PASS_KEY, JSON.stringify(passport)); } catch (e) {}
};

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
function breakStreak() {
  passport.streak = 0;
  savePassport();
}

/* ===== LEVELS + TEACHER UNLOCK ===== */
const LEVELS = ["All", "A1-A2", "B1-B2", "C1-C2"];
const LEVEL_ORDER = { "A1-A2": 1, "B1-B2": 2, "C1-C2": 3 };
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

function renderLevelFilter() {
  const wrap = $("levelFilter");
  if (!wrap) return;
  wrap.innerHTML = "";
  LEVELS.forEach(lvl => {
    const unlocked = isLevelUnlocked(lvl);
    const label = lvl === "All" ? "All unlocked" : (unlocked ? lvl : `🔒 ${lvl}`);
    const b = btn(label, () => {
      if (!unlocked) {
        const need = lvl === "B1-B2"
          ? `Clear A1–A2 in ${CLEAR_MODES_REQUIRED} modes at 80%+ (${clearCountForLevel("A1-A2")}/${CLEAR_MODES_REQUIRED}) to unlock.`
          : `Clear B1–B2 in ${CLEAR_MODES_REQUIRED} modes at 80%+ (${clearCountForLevel("B1-B2")}/${CLEAR_MODES_REQUIRED}) to unlock.`;
        if ($("xpToast")) $("xpToast").textContent = "🔒 " + need;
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

function filterLevel(arr) {
  if (!Array.isArray(arr)) return [];
  if (activeLevel === "All") return arr;
  const exact = arr.filter(q => q && q.level === activeLevel);
  return exact.length ? exact : arr;
}

/* ===== SECRET CODES ===== */
/* Code 1: type "september" anywhere */
let secretBuffer = "";
document.addEventListener("keydown", e => {
  if (e.key.length !== 1) return;
  secretBuffer = (secretBuffer + e.key.toLowerCase()).slice(-20);
  if (secretBuffer.endsWith("september")) {
    secretBuffer = "";
    toggleTeacherUnlock();
  }
});

/* Code 2: tap the home title 5 times */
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
const THEME_KEY = "riefcourse-theme";
function applyTheme(t) {
  document.documentElement.setAttribute("data-theme", t);
  const label = t === "dark" ? "☀️ Light" : "🌑 Dark";
  if ($("homeThemeBtn")) $("homeThemeBtn").textContent = label;
  if ($("barThemeBtn")) $("barThemeBtn").textContent = label;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", t === "dark" ? "#000000" : "#e6dcc6");
  try { localStorage.setItem(THEME_KEY, t); } catch (e) {}
}
const toggleTheme = () => applyTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
if ($("homeThemeBtn")) $("homeThemeBtn").onclick = toggleTheme;
if ($("barThemeBtn")) $("barThemeBtn").onclick = toggleTheme;
try { applyTheme(localStorage.getItem(THEME_KEY) || "light"); } catch (e) { applyTheme("light"); }

/* ===== MUSIC & SFX ===== */
const bgm = $("bgm");
let musicOn = false;
if (bgm) bgm.volume = 0.4;
if ($("musicBtn")) {
  $("musicBtn").onclick = async () => {
    if (!bgm) return;
    if (!musicOn) {
      try {
        await bgm.play();
        musicOn = true;
        $("musicBtn").textContent = "🔊 Music On";
        $("musicBtn").setAttribute("aria-pressed", "true");
      } catch {
        $("musicBtn").textContent = "⚠️ Audio unavailable";
      }
    } else {
      bgm.pause();
      musicOn = false;
      $("musicBtn").textContent = "🔇 Music Off";
      $("musicBtn").setAttribute("aria-pressed", "false");
    }
  };
}

let sfxMuted = false, audioCtx;
try { sfxMuted = localStorage.getItem("riefcourse-mute") === "1"; } catch (e) {}
const updateSfxLabel = () => {
  if ($("sfxBtn")) $("sfxBtn").textContent = sfxMuted ? "🔕 SFX Off" : "🔔 SFX On";
};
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
      o.type = type;
      o.frequency.value = f;
      g.gain.setValueAtTime(vol, now + start);
      g.gain.exponentialRampToValueAtTime(0.001, now + start + len);
      o.connect(g).connect(audioCtx.destination);
      o.start(now + start);
      o.stop(now + start + len);
    };
    if (kind === "good") { tone(660, 0, 0.12, "sine"); tone(990, 0.09, 0.18, "sine"); }
    else if (kind === "bad") tone(170, 0, 0.25, "sawtooth");
    else if (kind === "tick") tone(880, 0, 0.04, "square", 0.06);
    else if (kind === "defuse") { tone(520, 0, 0.08, "triangle", 0.12); tone(780, 0.07, 0.12, "triangle", 0.12); }
    else if (kind === "explode") tone(80, 0, 0.7, "sine", 0.35);
    else { [523, 659, 784].forEach((f, i) => tone(f, i * 0.09, 0.2, "triangle")); }
  } catch (e) {}
}

/* ===== NAVIGATION & PASSPORT UI ===== */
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
  if (!passport.xp && !Object.keys(passport.games).length) {
    card.hidden = true;
    return;
  }
  card.hidden = false;
  card.innerHTML = "";
  const level = Math.floor(passport.xp / 100) + 1;
  el("h2", "Your learning passport", "", card);
  el("p", `Level ${level} · ${passport.xp} XP · 🔥 Best ${passport.bestStreak || 0}`, "", card);
  const row = el("div", "", "row", card);
  btn("Reset passport", () => {
    if (confirm("Erase all progress?")) {
      passport = {
        xp: 0, games: {}, bests: {}, streak: 0, bestStreak: 0,
        vault: {}, levelBests: {}, unlockedNotice: []
      };
      savePassport();
      renderPassport();
      renderLevelFilter();
      renderHomeList();
    }
  }, "", row);
}

/* ===== SAFE BOOT ===== */
function bootCore() {
  try {
    if (!localStorage.getItem("riefcourse-seen")) {
      const hint = $("firstRunHint");
      if (hint) hint.hidden = false;
    }
  } catch (e) {}

  try { renderLevelFilter(); } catch (e) { console.error("renderLevelFilter:", e); }
  try { renderPassport(); } catch (e) { console.error("renderPassport:", e); }
  try { renderHomeList(); } catch (e) { console.error("renderHomeList:", e); }
  try { bindTitleSecret(); } catch (e) { console.error("bindTitleSecret:", e); }

  if ($("backHome")) $("backHome").onclick = showHome;
  if ($("quickPlayBtn")) $("quickPlayBtn").onclick = () => {
    try { localStorage.setItem("riefcourse-seen", "1"); } catch (e) {}
    if (window.quickPlay) window.quickPlay();
  };
  if ($("optionsBtn")) {
    $("optionsBtn").onclick = () => {
      if ($("difficultyView")) $("difficultyView").hidden = false;
      if ($("stage")) $("stage").hidden = true;
    };
  }
  if ($("closeOptionsBtn")) {
    $("closeOptionsBtn").onclick = () => {
      if ($("difficultyView")) $("difficultyView").hidden = true;
      if ($("stage")) $("stage").hidden = false;
    };
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootCore);
} else {
  bootCore();
}
