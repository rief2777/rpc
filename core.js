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
window.ICONS = window.ICONS || {};

let activeGameId = null, activeDiff = "normal", activeMode = "standard", elapsedSecs = 0;
let sessionTimer = null, elapsedTimer = null;
function clearTimers() {
  clearInterval(sessionTimer); sessionTimer = null;
  clearInterval(elapsedTimer); elapsedTimer = null;
}

const fmtTime = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
const heartsForDiff = () => ({ easy: 6, normal: 4, hard: 3 }[activeDiff] || 4);
const xpGain = () => ({ easy: 8, normal: 10, hard: 15 }[activeDiff] || 10);

/* ===== RECENTLY SEEN ===== */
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

/* ===== CEFR BANDS & MASTERY (separated from XP) ===== */
const CEFR_BANDS = [
  { code: "A1", band: "A1-A2", minXp: 0,    desc: "Beginner — basic words, simple present/past, everyday phrases." },
  { code: "A2", band: "A1-A2", minXp: 100,  desc: "Elementary — short conversations, routine situations, clear basics." },
  { code: "B1", band: "B1-B2", minXp: 250,  desc: "Intermediate — connected ideas, opinions, familiar topics." },
  { code: "B2", band: "B1-B2", minXp: 500,  desc: "Upper-intermediate — complex texts, fluent discussion, structured writing." },
  { code: "C1", band: "C1-C2", minXp: 900,  desc: "Advanced — precision, implicit meaning, academic/formal control." },
  { code: "C2", band: "C1-C2", minXp: 1500, desc: "Proficient — near-native nuance and effortless precision." }
];

const BAND_ORDER = { "A1-A2": 1, "B1-B2": 2, "C1-C2": 3 };
const BAND_MASTERY_TARGET = { "A1-A2": 6, "B1-B2": 8, "C1-C2": 6 };

// Only games that submit calibrated question evidence belong in Skill Diagnosis.
// The wider game catalogue is classified separately below.
const SKILL_META = [
  {
    key: "grammar",
    label: "Grammar & Tenses",
    ids: ["grammar-drill", "tense-lab", "form-lab"],
    desc: "Grammar, tense and word-form questions from scored practice."
  },
  {
    key: "lexis",
    label: "Vocabulary & Lexis",
    ids: ["word-twins"],
    desc: "Vocabulary choice and register in scored question-bank practice."
  },
  {
    key: "discourse",
    label: "Reading & Discourse",
    ids: ["sentence-rescue", "paragraph-desk", "evidence-hunter"],
    desc: "Connectors, paragraph relevance, reading comprehension and textual evidence."
  },
  {
    key: "functional",
    label: "Functional English",
    ids: ["survival-trip"],
    desc: "Context-appropriate responses in everyday situations."
  }
];

// Explicit catalogue order keeps the home screen grouped by learning purpose.
// Some activities award XP but do not yet submit evidence to Skill Diagnosis.
const GAME_CATALOGUE = [
  { id: "grammar-drill", lane: "grammar", laneLabel: "Grammar" },
  { id: "tense-lab", lane: "grammar", laneLabel: "Tenses" },
  { id: "form-lab", lane: "grammar", laneLabel: "Word Forms" },

  { id: "word-twins", lane: "lexis", laneLabel: "Vocabulary" },
  { id: "word-builder", lane: "lexis", laneLabel: "Spelling" },
  { id: "bomb-party", lane: "lexis", laneLabel: "Word Recall" },

  { id: "sentence-rescue", lane: "discourse", laneLabel: "Connectors" },
  { id: "paragraph-desk", lane: "discourse", laneLabel: "Structure" },
  { id: "evidence-hunter", lane: "discourse", laneLabel: "Reading" },
  { id: "speed-lab", lane: "discourse", laneLabel: "Reading Fluency" },
  { id: "writing-studio", lane: "discourse", laneLabel: "Writing" },

  { id: "survival-trip", lane: "functional", laneLabel: "Situational" }
];

function getCefrByXpOnly(xp) {
  let current = CEFR_BANDS[0];
  for (const b of CEFR_BANDS) {
    if (xp >= b.minXp) current = b;
  }
  const idx = CEFR_BANDS.indexOf(current);
  return { current, next: CEFR_BANDS[idx + 1] || null, idx };
}

/* ===== PASSPORT, DIAGNOSTICS, VAULT, NAME ===== */
const PASS_KEY = "riefcourse-passport";
const VAULT_KEY = "riefcourse-vault";
const NAME_KEY = "riefcourse-learner-name";

let learnerName = "";
try { learnerName = localStorage.getItem(NAME_KEY) || ""; } catch (e) {}

let passport = {
  xp: 0, games: {}, bests: {}, streak: 0, bestStreak: 0,
  levelBests: {}, unlockedNotice: [], diagnostics: {}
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
if (!passport.diagnostics) passport.diagnostics = {};
if (!passport.levelBests) passport.levelBests = {};
const savePassport = () => { try { localStorage.setItem(PASS_KEY, JSON.stringify(passport)); } catch (e) {} };
const saveVault = () => { try { localStorage.setItem(VAULT_KEY, JSON.stringify(vault)); } catch (e) {} };
const saveName = n => {
  learnerName = String(n || "").trim().slice(0, 24);
  try { localStorage.setItem(NAME_KEY, learnerName); } catch (e) {}
};

/* Band mastery counts from levelBests (80%+ clears) */
function masteredBands() {
  const map = passport.levelBests || {};
  const countByBand = { "A1-A2": 0, "B1-B2": 0, "C1-C2": 0 };
  Object.entries(map).forEach(([k, pct]) => {
    const [band] = k.split("::");
    if (countByBand[band] !== undefined && pct >= 0.8) {
      countByBand[band]++;
    }
  });
  return countByBand;
}

/* Practice estimate based on game clears, not formal CEFR assessment. */
function getMasteredCefr() {
  const m = masteredBands();
  if (m["C1-C2"] >= BAND_MASTERY_TARGET["C1-C2"] && m["B1-B2"] >= BAND_MASTERY_TARGET["B1-B2"]) {
    return CEFR_BANDS.find(b => b.code === "C2");
  }
  if (m["C1-C2"] >= Math.ceil(BAND_MASTERY_TARGET["C1-C2"] * 0.5)) {
    return CEFR_BANDS.find(b => b.code === "C1");
  }
  if (m["B1-B2"] >= BAND_MASTERY_TARGET["B1-B2"]) {
    return CEFR_BANDS.find(b => b.code === "B2");
  }
  if (m["B1-B2"] >= Math.ceil(BAND_MASTERY_TARGET["B1-B2"] * 0.5)) {
    return CEFR_BANDS.find(b => b.code === "B1");
  }
  if (m["A1-A2"] >= BAND_MASTERY_TARGET["A1-A2"]) {
    return CEFR_BANDS.find(b => b.code === "A2");
  }
  return CEFR_BANDS[0];
}

function recordLevelPerformance(level, gameId, score, total) {
  if (!level || level === "All" || level === "mixed" || !total) return;
  const pct = score / total;
  passport.levelBests = passport.levelBests || {};
  const key = `${level}::${gameId}`;
  const prev = passport.levelBests[key] || 0;
  if (pct > prev) {
    passport.levelBests[key] = pct;
    savePassport();
  }
}

function vaultFingerprint(q) {
  if (q?.vaultKey) return q.vaultKey;
  return `${activeGameId || "misc"}::${q?.prompt || q?.q || ""}::${q?.answer || q?.ans || ""}`;
}
function addToVault(q) {
  if (!q || !q.prompt) return;
  const k = vaultFingerprint(q);
  const prev = vault[k];
  vault[k] = { item: { ...(prev ? prev.item : q), vaultKey: k }, clean: 0 };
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
const getVaultItems = () => Object.entries(vault).filter(([, v]) => v.item).map(([k, v]) => ({ ...v.item, vaultKey: k }));

/* ===== WORD OF THE DAY ===== */

/*
 * Use Jakarta's calendar date rather than the device's default timezone.
 * This keeps the daily word and displayed date consistent for RPC users
 * in Indonesia, even if their device timezone is configured differently.
 */
function getLocalDateString() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(new Date());

  const values = Object.fromEntries(parts.map(part => [part.type, part.value]));
  return `${values.year}-${values.month}-${values.day}`;
}

function formatGregorianDate(dateString) {
  const date = new Date(`${dateString}T00:00:00Z`);
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC"
  }).format(date);
}

/*
 * Hijri dates come from the MABIMS API.
 * The service uses published Kemenag calendar data where available.
 * It is independent from Kemenag, so this is not an official Kemenag API.
 */
const HIJRI_CACHE_PREFIX = "rpc-hijri-date:";

async function fetchHijriDate(dateString) {
  const cacheKey = `${HIJRI_CACHE_PREFIX}${dateString}`;

  // Reuse a successful lookup for this Gregorian date.
  try {
    const cached = JSON.parse(localStorage.getItem(cacheKey) || "null");

    if (cached && cached.date === dateString && cached.text && cached.source) {
      return cached;
    }
  } catch (e) {}

  try {
    const url = `https://api.mabims.dev/api/v1/convert?date=${encodeURIComponent(dateString)}&calendar=gregorian`;

    const response = await fetch(url, {
      method: "GET",
      headers: { Accept: "application/json" }
    });

    if (!response.ok) {
      throw new Error(`Hijri API returned HTTP ${response.status}`);
    }

    const data = await response.json();
    const output = data && data.output;

    // Validate the response before displaying or caching it.
    if (
      !output ||
      !Number.isInteger(output.day) ||
      !output.month_name ||
      !Number.isInteger(output.year)
    ) {
      throw new Error("Hijri API response was incomplete");
    }

    const result = {
      date: dateString,
      text: `${output.day} ${output.month_name} ${output.year} H`,
      source: data.source || "unknown",
      warnings: Array.isArray(data.warnings) ? data.warnings : []
    };

    try {
      localStorage.setItem(cacheKey, JSON.stringify(result));
    } catch (e) {}

    return result;
  } catch (error) {
    console.warn("Could not load the Hijri date:", error);
    return null;
  }
}

function getWordOfTheDay() {
  const pairs = (window.GAME_DATA && window.GAME_DATA.wordTwins) || [];
  if (!pairs.length) return null;

  const today = getLocalDateString();
  let hash = 0;

  for (let i = 0; i < today.length; i++) {
    hash = ((hash << 5) - hash) + today.charCodeAt(i);
    hash |= 0;
  }

  const idx = Math.abs(hash) % pairs.length;
  const [formal, everyday, why] = pairs[idx];

  return {
    date: today,
    displayDate: formatGregorianDate(today),
    formal,
    everyday,
    why,
    index: idx,
    total: pairs.length
  };
}

function renderWordOfTheDay() {
  const wrap = $("wotdCard");
  if (!wrap) return;

  wrap.innerHTML = "";

  const wotd = getWordOfTheDay();
  if (!wotd) {
    wrap.hidden = true;
    return;
  }

  wrap.hidden = false;

  const head = el("div", "", "ref-meta", wrap);
  head.style.display = "flex";
  head.style.flexWrap = "wrap";
  head.style.justifyContent = "space-between";
  head.style.alignItems = "center";
  head.style.columnGap = "16px";
  head.style.rowGap = "10px";
  head.style.paddingBottom = "12px";
  head.style.borderBottom = "1px solid var(--border, rgba(127, 127, 127, 0.25))";

  const heading = el("h2", "", "", head);
  heading.style.display = "flex";
  heading.style.alignItems = "center";
  heading.style.gap = "7px";
  heading.style.margin = "0";

  if (window.ICONS.sparkles) {
    const icon = el("span", "", "", heading);
    icon.innerHTML = window.ICONS.sparkles;
    icon.setAttribute("aria-hidden", "true");
  }

  el("span", "Word of the Day", "", heading);

  const dates = el("div", "", "", head);
  dates.style.display = "flex";
  dates.style.flexDirection = "column";
  dates.style.alignItems = "flex-end";
  dates.style.gap = "3px";
  dates.style.flex = "0 0 auto";
  dates.style.textAlign = "right";
  dates.style.fontVariantNumeric = "tabular-nums";

  el("small", wotd.displayDate, "muted", dates);

  // Reserve the second line while the API responds, avoiding a layout jump.
  const hijriLine = el("small", "\u00a0", "muted", dates);
  hijriLine.style.minHeight = "1em";
  wrap.dataset.wotdDate = wotd.date;

  fetchHijriDate(wotd.date).then(result => {
    // Ignore an old response if the card has since been re-rendered.
    if (wrap.dataset.wotdDate !== wotd.date) return;

    if (!result) {
      hijriLine.textContent = "Unavailable";
      return;
    }

    hijriLine.textContent = result.source === "mabims-computed"
      ? `${result.text} (calculated)`
      : result.text;
  });

  const content = el("div", "", "", wrap);
  content.style.paddingTop = "12px";

  const pairRow = el("p", "", "", content);
  pairRow.style.fontSize = "1.1rem";
  pairRow.style.fontWeight = "600";
  pairRow.style.lineHeight = "1.45";
  pairRow.style.margin = "0 0 8px";

  el("span", wotd.formal, "", pairRow);
  el("span", " → ", "muted", pairRow);
  el("span", wotd.everyday, "", pairRow);

  if (wotd.why) {
    const explanation = el("p", wotd.why, "muted", content);
    explanation.style.margin = "0";
  }

  const row = el("div", "", "row", wrap);
  row.style.marginTop = "14px";
  btn("Practise in Word Twins", () => startGame("word-twins"), "", row);
}

function awardXP(amount = xpGain(), opts = {}) {
  if (!activeGameId || amount <= 0) return;
  passport.streak = (passport.streak || 0) + 1;
  passport.bestStreak = Math.max(passport.bestStreak || 0, passport.streak);
  const total = amount + (passport.streak >= 5 ? Math.round(amount * 0.25) : 0);
  passport.xp += total;
  passport.games[activeGameId] = (passport.games[activeGameId] || 0) + total;
  savePassport();
  if ($("xpToast")) $("xpToast").textContent = `+${total} XP`;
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
  else if (![SEEN_KEY, PASS_KEY].some(k => localStorage.getItem(k))) activeLevel = "A1-A2";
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
  const mastered = getMasteredCefr();
  const currentOrd = BAND_ORDER[mastered.band] || 1;
  const lvlOrd = BAND_ORDER[level] || 1;
  if (lvlOrd <= currentOrd) return true;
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
    $("xpToast").textContent = teacherUnlocked ? "Teacher unlock active" : "Teacher unlock removed";
  }
  sfx("stamp");
}

function filterLevel(arr) {
  if (!Array.isArray(arr)) return [];
  if (activeLevel === "All") return arr;
  const exact = arr.filter(q => q && q.level === activeLevel);
  return exact.length ? exact : arr.filter(q => !q?.level || q.level === "mixed");
}

function renderLevelFilter() {
  const wrap = $("levelFilter");
  if (!wrap) return;
  wrap.innerHTML = "";
  LEVELS.forEach(lvl => {
    const unlocked = isLevelUnlocked(lvl);
    const label = lvl === "All" ? "All levels" : (unlocked ? lvl : `Locked ${lvl}`);
    const b = btn(label, () => {
      if (!unlocked) {
        if ($("xpToast")) $("xpToast").textContent = "Locked — clear previous band at 80%+ mastery.";
        return;
      }
      activeLevel = lvl;
      try { localStorage.setItem("riefcourse-level", lvl); } catch (e) {}
      sfx("click");
      renderLevelFilter();
      renderHomeList();
    }, lvl === activeLevel ? "primary" : "", wrap);
    if (!unlocked) b.style.opacity = "0.5";
  });
}

/* Secrets */
let secretBuffer = "";
document.addEventListener("keydown", e => {
  if (e.key.length !== 1) return;
  secretBuffer = (secretBuffer + e.key.toLowerCase()).slice(-20);
  if (secretBuffer.endsWith("september")) {
    secretBuffer = "";
    toggleTeacherUnlock();
  }
});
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
  const html = t === "dark"
    ? `${window.ICONS.sun || ""}<span>Light</span>`
    : `${window.ICONS.moon || ""}<span>Dark</span>`;
  if ($("homeThemeBtn")) $("homeThemeBtn").innerHTML = html;
  if ($("barThemeBtn")) $("barThemeBtn").innerHTML = html;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", t === "dark" ? "#1e2129" : "#ede8dd");
  try { localStorage.setItem("riefcourse-theme", t); } catch (e) {}
}
if ($("homeThemeBtn")) $("homeThemeBtn").onclick = () => applyTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
if ($("barThemeBtn")) $("barThemeBtn").onclick = () => applyTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
try { applyTheme(localStorage.getItem("riefcourse-theme") || "light"); } catch (e) { applyTheme("light"); }

/* ===== SFX & MUSIC ===== */
let sfxMuted = false;
try { sfxMuted = localStorage.getItem("riefcourse-mute") === "1"; } catch (e) {}
if (window.sfxSetMuted) window.sfxSetMuted(sfxMuted);

function updateSfxLabel() {
  if ($("sfxBtn")) {
    $("sfxBtn").innerHTML = sfxMuted
      ? `${window.ICONS.volumeOff || ""}<span>SFX Off</span>`
      : `${window.ICONS.volume || ""}<span>SFX On</span>`;
  }
}
if ($("sfxBtn")) {
  $("sfxBtn").onclick = () => {
    sfxMuted = !sfxMuted;
    if (window.sfxSetMuted) window.sfxSetMuted(sfxMuted);
    try { localStorage.setItem("riefcourse-mute", sfxMuted ? "1" : "0"); } catch (e) {}
    updateSfxLabel();
    sfx("click");
  };
}
updateSfxLabel();

const bgm = $("bgm");
let musicOn = false;
if (bgm) bgm.volume = 0.4;
if ($("musicBtn") && bgm) {
  $("musicBtn").innerHTML = `${window.ICONS.volumeOff || ""}<span>Music Off</span>`;
  $("musicBtn").onclick = async () => {
    if (!musicOn) {
      try {
        await bgm.play();
        musicOn = true;
        $("musicBtn").innerHTML = `${window.ICONS.volume || ""}<span>Music On</span>`;
        $("musicBtn").setAttribute("aria-pressed", "true");
      } catch {
        $("musicBtn").innerHTML = `<span>Audio unavailable</span>`;
      }
    } else {
      bgm.pause();
      musicOn = false;
      $("musicBtn").innerHTML = `${window.ICONS.volumeOff || ""}<span>Music Off</span>`;
      $("musicBtn").setAttribute("aria-pressed", "false");
    }
  };
}

/* ===== NAVIGATION & DIAGNOSTIC PASSPORT ===== */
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

let passportExpanded = false;

function renderPassport() {
  const card = $("passportCard");
  if (!card) return;
  const xp = passport.xp || 0;
  const mastered = getMasteredCefr();
  const xpInfo = getCefrByXpOnly(xp);
  const level = Math.floor(xp / 100) + 1;
  const xpInLevel = xp % 100;
  const vaultItems = getVaultItems();
  const bands = masteredBands();

  card.hidden = false;
  card.innerHTML = "";
  card.className = "status-strip";

  const main = el("div", "", "status-main", card);

  if (learnerName) {
    el("strong", learnerName, "", main);
  } else {
    const nameBtn = btn("Set name", () => {
      const n = prompt("Name for your passport:", learnerName || "");
      if (n !== null) { saveName(n); renderPassport(); }
    }, "", main);
    nameBtn.style.padding = "3px 8px";
    nameBtn.style.fontSize = "0.78rem";
  }

  el("span", mastered.code, "status-badge", main);
  el("span", `Lv ${level} · ${xp} XP`, "muted", main);
  if (vaultItems.length) el("span", `Vault: ${vaultItems.length}`, "muted", main);

  const toggleBtn = btn(passportExpanded ? "Hide" : "Diagnosis", () => {
    passportExpanded = !passportExpanded;
    sfx("click");
    renderPassport();
  }, "", card);
  toggleBtn.style.padding = "4px 10px";
  toggleBtn.style.fontSize = "0.78rem";

  if (passportExpanded) {
    const panel = el("div", "", "passport-panel", card);

    el("p", `RPC practice estimate: ${mastered.code} band (${mastered.band})`, "muted", panel);
    el("p", `Engagement: Level ${level} (${xp} XP). XP rewards participation; practice estimates summarise game clears, not certified CEFR proficiency.`, "muted", panel);

    const bar = el("progress", "", "", panel);
    bar.max = 100; bar.value = xpInLevel;
    el("p", `${xpInLevel}/100 XP to Level ${level + 1}`, "muted", panel);

    el("h2", "Practice clears by band", "", panel);
    Object.entries(BAND_MASTERY_TARGET).forEach(([bandName, target]) => {
      const cleared = bands[bandName] || 0;
      const pct = Math.min(100, Math.round((cleared / target) * 100));
      const box = el("div", "", "skill-diag", panel);
      const rowTop = el("div", "", "skill-row", box);
      el("strong", bandName, "", rowTop);
      el("span", `${cleared}/${target} game modes at 80%+ best score`, "muted", rowTop);
      const sb = el("progress", "", "", box);
      sb.max = 100; sb.value = pct;
    });

    el("h2", "Skill Diagnosis", "", panel);
    SKILL_META.forEach(skill => {
      const est = skillEstimate(skill.key);
      const box = el("div", "", "skill-diag", panel);
      const rowTop = el("div", "", "skill-row", box);
      el("strong", skill.label, "", rowTop);
      el("span", describeEstimate(skill.key), est && est.enough ? "status-badge" : "muted", rowTop);
      el("small", skill.desc, "muted", box);
      if (est) {
        el("small", `${Math.round(est.accuracy * 100)}% correct, recent answers count more (${est.count} kept)`, "muted", box).style.display = "block";
        const cap = estimateCaption(est);
        if (cap) el("small", cap, "muted skill-caption", box).style.display = "block";
      }
      const sbar = el("progress", "", "", box);
      sbar.max = 100; sbar.value = est ? Math.round(est.accuracy * 100) : 0;
    });

    el("p", "These are provisional practice estimates based on best scores in selected game modes. They are not CEFR proficiency results or a substitute for a validated assessment. Current multiple-choice evidence mainly covers reading, grammar and vocabulary, not speaking, listening or independent writing.", "muted", panel);

    const row = el("div", "", "row", panel);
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
          meta: { target: "Review missed questions", goal: "Clear each item twice to remove it from vault", passRule: "Keep hearts above 0" }
        });
      }, "primary", row);
    }

    btn("Reset game progress", () => {
      const confirmed = confirm(
        "Reset game progress?\n\n" +
        "This will clear:\n" +
        "• Passport XP and game records\n" +
        "• Best scores and mastery records\n" +
        "• Weak-Spot Vault items\n" +
        "• Recently seen question history\n\n" +
        "Lesson completion, IELTS writing drafts, learner name, " +
        "level selection, theme, audio settings, and other saved data will remain."
      );

      if (confirmed) {
        passport = {
          xp: 0,
          games: {},
          bests: {},
          streak: 0,
          bestStreak: 0,
          levelBests: {},
          unlockedNotice: [],
          diagnostics: {}
        };

        vault = {};
        recentSeen = {};
        passportExpanded = false;

        savePassport();
        saveVault();
        saveRecentSeen();

        renderPassport();
        renderHomeList();
      }
    }, "", row);
  }
}

function renderCompartmentHeader(meta) {
  return null;
}

function renderHomeList() {
  const list = $("gameList");
  if (!list) return;
  list.innerHTML = "";

  (window.SPEAKING_TILES || []).forEach(({ id, title, desc, open, lane = "speaking", label = "Speaking" }) => {
    const li = el("li", "", "", list);
    li.dataset.lane = lane;
    const b = el("button", "", "", li);
    b.type = "button";
    b.id = id;
    const top = el("div", "", "", b);
    const pill = el("small", "", "lane-pill", top);
    el("span", "", "lane-dot", pill);
    pill.append(label);
    el("strong", title, "", top);
    el("span", desc, "", top);
    b.onclick = open;
  });

  const vaultItems = getVaultItems();

  if (vaultItems.length) {
    const li = el("li", "", "", list);
    li.dataset.lane = "vault";
    const b = el("button", "", "", li);
    b.type = "button";
    const top = el("div", "", "", b);
    const pill = el("small", "", "lane-pill", top);
    el("span", "", "lane-dot", pill);
    pill.append("Vault");
    el("strong", "Weak-Spot Vault", "", top);
    el("span", `Review ${vaultItems.length} missed question${vaultItems.length === 1 ? "" : "s"}.`, "", top);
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
        meta: { target: "Review missed questions", goal: "Clear each item twice", passRule: "Keep hearts above 0" }
      });
    };
    list.appendChild(li);
  }

  const registeredGames = Object.values(window.GAME_REGISTRY);
  const catalogueIds = new Set(GAME_CATALOGUE.map(item => item.id));

  const orderedGames = [
    ...GAME_CATALOGUE
      .map(item => window.GAME_REGISTRY[item.id])
      .filter(Boolean),
    ...registeredGames
      .filter(game => !catalogueIds.has(game.id))
      .sort((a, b) => a.title.localeCompare(b.title))
  ];

  orderedGames.forEach(g => {
    const classification = GAME_CATALOGUE.find(item => item.id === g.id);
    const li = el("li", "", "", list);
    li.dataset.lane = classification?.lane || g.lane || "grammar";
    const b = el("button", "", "", li);
    b.type = "button";
    const top = el("div", "", "", b);
    const pill = el("small", "", "lane-pill", top);
    el("span", "", "lane-dot", pill);
    pill.append(classification?.laneLabel || g.laneLabel || "Practice");
    el("strong", g.title, "", top);
    el("span", g.goal || g.blurb || "", "", top);
    const xp = (passport.games && passport.games[g.id]) || 0;
    el("em", xp > 0 ? `${xp} XP` : "Not started", "", b);
    b.onclick = () => startGame(g.id);
  });
}

function startGame(id) {
  clearTimers();
  activeGameId = id;
  const g = window.GAME_REGISTRY[id];
  if (!g) return;
  sfx("click");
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
  if ($("backHome")) $("backHome").onclick = () => { sfx("click"); showHome(); };
  if ($("quickPlayBtn")) $("quickPlayBtn").onclick = () => { sfx("click"); window.quickPlay(); };

  document.addEventListener("pointerdown", e => {
    if (e.target.closest("button")) sfx("click");
  }, { passive: true });
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bootCore);
else bootCore();