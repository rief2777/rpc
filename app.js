const $ = id => document.getElementById(id);
const D = window.GAME_DATA || {};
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

/* ===== SESSION CAPS ===== */
const SESSION_CAPS = {
  "word-twins": 10, "sentence-rescue": 10, "grammar-drill": 10,
  "form-lab": 10, "survival-trip": 10, "tense-lab": 10,
  "evidence-hunter": 6, "paragraph-desk": 6, "writing-studio": 2,
  "bomb-party": 999
};
const DEFAULT_CAP = 10;
const getSessionCap = id => SESSION_CAPS[id] || DEFAULT_CAP;

/* ===== LEARNING PASSPORT & VAULT (declared BEFORE anything uses it) ===== */
const PASS_KEY = "riefcourse-passport";
const FIRST_RUN_KEY = "riefcourse-seen";
function vaultKeyFor(gameId, q) { return `${gameId || "misc"}::${q.prompt}::${q.answer}`; }
const vaultKey = q => vaultKeyFor(activeGameId, q);

let passport = { xp: 0, games: {}, bests: {}, streak: 0, bestStreak: 0, vault: {}, levelBests: {}, unlockedNotice: [] };
try {
  const saved = JSON.parse(localStorage.getItem(PASS_KEY));
  if (saved && saved.games) {
    const migratedVault = {};
    Object.entries(saved.vault || {}).forEach(([k, v]) => {
      if (v && v.item) migratedVault[vaultKeyFor(k.split("::")[0], v.item)] = v;
      else migratedVault[k] = v;
    });
    passport = {
      xp: saved.xp || 0, games: saved.games || {}, bests: saved.bests || {},
      streak: saved.streak || 0, bestStreak: saved.bestStreak || 0, vault: migratedVault,
      levelBests: saved.levelBests || {}, unlockedNotice: saved.unlockedNotice || []
    };
  }
} catch (e) {}
const savePassport = () => { try { localStorage.setItem(PASS_KEY, JSON.stringify(passport)); } catch (e) {} };

/* ===== CEFR LEVEL + PROGRESSION ===== */
const LEVEL_KEY = "riefcourse-level";
const UNLOCK_KEY = "riefcourse-teacher-unlocked";
const CLEAR_MODES_REQUIRED = 2;
const CLEAR_PCT = 0.8;
const LEVELS = ["All", "A1-A2", "B1-B2", "C1-C2"];
const LEVEL_ORDER = { "A1-A2": 1, "B1-B2": 2, "C1-C2": 3 };
let activeLevel = "All";
let teacherUnlocked = false;
try {
  const saved = localStorage.getItem(LEVEL_KEY);
  if (saved && LEVELS.includes(saved)) activeLevel = saved;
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
function maxUnlockedOrder() {
  if (teacherUnlocked || isLevelUnlocked("C1-C2")) return 3;
  if (isLevelUnlocked("B1-B2")) return 2;
  return 1;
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
    if (pct >= CLEAR_PCT && gameId !== "quick-play") {
      if (level === "A1-A2" && clearCountForLevel("A1-A2") >= CLEAR_MODES_REQUIRED && !(passport.unlockedNotice || []).includes("B1-B2")) {
        passport.unlockedNotice = [...(passport.unlockedNotice || []), "B1-B2"];
        savePassport(); sfx("stamp");
        if ($("xpToast")) $("xpToast").textContent = "🎉 B1–B2 unlocked!";
        renderLevelFilter();
      }
      if (level === "B1-B2" && clearCountForLevel("B1-B2") >= CLEAR_MODES_REQUIRED && !(passport.unlockedNotice || []).includes("C1-C2")) {
        passport.unlockedNotice = [...(passport.unlockedNotice || []), "C1-C2"];
        savePassport(); sfx("stamp");
        if ($("xpToast")) $("xpToast").textContent = "🎉 C1–C2 unlocked!";
        renderLevelFilter();
      }
    }
  }
}
function toggleTeacherUnlock() {
  teacherUnlocked = !teacherUnlocked;
  try { localStorage.setItem(UNLOCK_KEY, teacherUnlocked ? "1" : "0"); } catch (e) {}
  renderLevelFilter(); renderHomeList();
  if ($("xpToast")) $("xpToast").textContent = teacherUnlocked ? "🔓 Teacher unlock active — all levels open" : "🔒 Teacher unlock removed";
  sfx("stamp");
}

function renderLevelFilter() {
  const wrap = $("levelFilter");
  if (!wrap) return;
  wrap.innerHTML = "";
  LEVELS.forEach(level => {
    const unlocked = isLevelUnlocked(level);
    const label = level === "All" ? "All unlocked" : (unlocked ? level : `🔒 ${level}`);
    const b = btn(label, () => {
      if (!unlocked) {
        const need = level === "B1-B2"
          ? `Clear A1–A2 in ${CLEAR_MODES_REQUIRED} modes at 80%+ (${clearCountForLevel("A1-A2")}/${CLEAR_MODES_REQUIRED}) to unlock.`
          : `Clear B1–B2 in ${CLEAR_MODES_REQUIRED} modes at 80%+ (${clearCountForLevel("B1-B2")}/${CLEAR_MODES_REQUIRED}) to unlock.`;
        if ($("xpToast")) $("xpToast").textContent = "🔒 " + need;
        return;
      }
      activeLevel = level;
      try { localStorage.setItem(LEVEL_KEY, level); } catch (e) {}
      renderLevelFilter(); renderHomeList();
    }, level === activeLevel ? "primary" : "", wrap);
    b.setAttribute("role", "tab");
    b.setAttribute("aria-selected", String(level === activeLevel));
    if (!unlocked) { b.style.opacity = "0.55"; b.title = "Locked — clear previous level first"; }
  });
}

/* Secret codes */
let secretBuffer = "";
document.addEventListener("keydown", e => {
  if (e.key.length !== 1) return;
  secretBuffer = (secretBuffer + e.key.toLowerCase()).slice(-20);
  if (secretBuffer.endsWith("september")) { secretBuffer = ""; toggleTeacherUnlock(); }
});
let titleTapCount = 0, titleTapTimer = null;
function bindTitleSecret() {
  const h1 = document.querySelector("#homeView h1");
  if (!h1 || h1.dataset.secretBound) return;
  h1.dataset.secretBound = "1";
  h1.addEventListener("click", () => {
    titleTapCount++;
    clearTimeout(titleTapTimer);
    if (titleTapCount >= 5) { titleTapCount = 0; toggleTeacherUnlock(); return; }
    titleTapTimer = setTimeout(() => { titleTapCount = 0; }, 2500);
  });
}

/* ----- Theme ----- */
const THEME_KEY = "riefcourse-theme";
function applyTheme(t) {
  document.documentElement.setAttribute("data-theme", t);
  const label = t === "dark" ? "☀️ Light" : "🌑 Dark";
  if ($("homeThemeBtn")) $("homeThemeBtn").textContent = label;
  if ($("barThemeBtn")) $("barThemeBtn").textContent = label;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", t === "dark" ? "#000000" : "#faf6ee");
  try { localStorage.setItem(THEME_KEY, t); } catch (e) {}
}
const toggleTheme = () => applyTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
if ($("homeThemeBtn")) $("homeThemeBtn").onclick = toggleTheme;
if ($("barThemeBtn")) $("barThemeBtn").onclick = toggleTheme;
try { applyTheme(localStorage.getItem(THEME_KEY) || "light"); } catch (e) { applyTheme("light"); }

/* ----- Music & SFX ----- */
const bgm = $("bgm");
let musicOn = false;
if (bgm) bgm.volume = 0.4;
if ($("musicBtn")) {
  $("musicBtn").onclick = async () => {
    if (!bgm) return;
    if (!musicOn) {
      try {
        await bgm.play(); musicOn = true;
        $("musicBtn").textContent = "🔊 Music On";
        $("musicBtn").setAttribute("aria-pressed", "true");
      } catch { $("musicBtn").textContent = "⚠️ Audio unavailable"; }
    } else {
      bgm.pause(); musicOn = false;
      $("musicBtn").textContent = "🔇 Music Off";
      $("musicBtn").setAttribute("aria-pressed", "false");
    }
  };
}
let sfxMuted = false, audioCtx;
try { sfxMuted = localStorage.getItem("riefcourse-mute") === "1"; } catch (e) {}
const updateSfxLabel = () => { if ($("sfxBtn")) $("sfxBtn").textContent = sfxMuted ? "🔕 SFX Off" : "🔔 SFX On"; };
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
      const o = audioCtx.createOscillator(), g = audioCtx.createGain(), t = now + start;
      o.type = type; o.frequency.value = f;
      g.gain.setValueAtTime(vol, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + len);
      o.connect(g).connect(audioCtx.destination);
      o.start(t); o.stop(t + len);
    };
    const boom = () => {
      const o1 = audioCtx.createOscillator(), g1 = audioCtx.createGain();
      o1.type = "sine"; o1.frequency.setValueAtTime(90, now);
      o1.frequency.exponentialRampToValueAtTime(25, now + 0.7);
      g1.gain.setValueAtTime(0.45, now);
      g1.gain.exponentialRampToValueAtTime(0.001, now + 0.8);
      o1.connect(g1).connect(audioCtx.destination);
      o1.start(now); o1.stop(now + 0.8);
      const bufferSize = audioCtx.sampleRate * 0.5;
      const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 2);
      const noise = audioCtx.createBufferSource(), noiseGain = audioCtx.createGain(), filter = audioCtx.createBiquadFilter();
      filter.type = "lowpass"; filter.frequency.setValueAtTime(600, now);
      filter.frequency.exponentialRampToValueAtTime(80, now + 0.5);
      noise.buffer = buffer; noiseGain.gain.setValueAtTime(0.35, now);
      noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);
      noise.connect(filter).connect(noiseGain).connect(audioCtx.destination);
      noise.start(now);
    };
    if (kind === "good") { tone(660, 0, 0.12, "sine"); tone(990, 0.09, 0.18, "sine"); }
    else if (kind === "bad") { tone(170, 0, 0.25, "sawtooth"); }
    else if (kind === "tick") { tone(880, 0, 0.04, "square", 0.06); }
    else if (kind === "defuse") { tone(520, 0, 0.08, "triangle", 0.12); tone(780, 0.07, 0.12, "triangle", 0.12); }
    else if (kind === "explode") { boom(); }
    else { [523, 659, 784].forEach((f, i) => tone(f, i * 0.09, 0.2, "triangle")); }
  } catch (e) {}
}

/* ----- Just-in-Time Remediation ----- */
const L = window.LESSON_BANK || {};
let activeGameId = null, activeDiff = "normal", activeMode = "standard";

function lessonCodeFor(q) {
  if (q && q.lesson && L[q.lesson]) return q.lesson;
  const text = `${q?.prompt || ""} ${q?.sub || ""} ${q?.why || ""}`.toLowerCase();
  if (text.includes("sfl ideational") || text.includes("transitivity") || text.includes("process")) return "SFL-ID-01";
  if (text.includes("sfl interpersonal") || text.includes("modality") || text.includes("mood")) return "SFL-IP-01";
  if (text.includes("sfl textual") || text.includes("theme")) return "SFL-TX-01";
  if (text.includes("pay by card") || text.includes("say that again") || text.includes("call a doctor")) return "PRAG-03";
  if (activeGameId === "survival-trip") return text.includes("mind") || text.includes("reactivate") ? "PRAG-02" : "PRAG-01";
  if (activeGameId === "form-lab") return text.includes("sound") || text.includes("smell") || text.includes("taste") || text.includes("linking") ? "F-01" : "F-02";
  if (text.includes("comma splice") || (text.includes("however") && text.includes("comma")) || (text.includes("therefore") && text.includes("comma"))) return "P-02";
  if (text.includes("semicolon") || text.includes("list")) return "P-03";
  if (text.includes("colon")) return "P-04";
  if (text.includes("quotation") || text.includes("quote") || text.includes("dialogue")) return "P-05";
  if (text.includes("dangling") || text.includes("misplaced") || text.includes("modifier")) return "M-02";
  if (text.includes("parallel") || text.includes("not only") || text.includes("to paint") || text.includes("improving")) return "P-01";
  if (text.includes("passive") || text.includes("participle") || text.includes("build") || text.includes("wrote") || text.includes("boring")) return "V-01";
  if (text.includes("whose") || text.includes("where") || text.includes("who she") || text.includes("non-defining")) return "R-01";
  if (text.includes("embedded") || text.includes("reported") || text.includes("was i") || text.includes("statement order")) return "Q-01";
  if ((text.includes("although") && text.includes("but")) || text.includes("news") || text.includes("each")) return "A-03";
  if (text.includes("number of")) return "A-02";
  if (text.includes("head noun") || text.includes("along with") || text.includes("list of")) return "A-01";
  if (text.includes("subjunctive") || text.includes("essential that") || text.includes("demanded that")) return "M-01";
  if (text.includes("inversion") || text.includes("rarely") || text.includes("not only") || text.includes("scarcely") || text.includes("no sooner") || text.includes("hardly")) return "I-01";
  if (text.includes("conditional") || text.includes("had i ") || text.includes("were i ")) return "C-01";
  if (text.includes("future perfect") || text.includes("will have")) return "T-02";
  if (text.includes("past perfect progressive") || text.includes("had been")) return "T-04";
  if (text.includes("past perfect") || text.includes("had left") || text.includes("had sold")) return "T-01";
  if (text.includes("present perfect")) return "T-03";
  if (text.includes("by the time") && text.includes("will")) return "T-06";
  return null;
}
function renderLessonCard(q, parent, compact = false) {
  const code = lessonCodeFor(q);
  const entry = code ? L[code] : null;
  if (!entry) return;
  const box = el("div", "", "slot", parent);
  el("strong", `${entry.code} · ${entry.title}`, "", box);
  el("p", entry.rule, "", box);
  if (entry.example) {
    el("p", `${entry.example.trap}  →  ${entry.example.fix}`, "muted", box);
    if (entry.example.why) el("p", entry.example.why, "muted", box);
  }
  if (!compact && entry.payAttentionTo?.length) el("p", "Check: " + entry.payAttentionTo[0], "muted", box);
}

function showGrammarRecords() {
  clearTimers();
  const stage = $("stage");
  stage.innerHTML = "";
  el("h2", "📘 Grammar Records & Quick Examples", "", stage);
  el("p", "Browse clear-cut Trap vs. Fix examples before you play. Filter by topic or search a keyword.", "muted", stage);
  const bankEntries = Object.values(window.LESSON_BANK || {});
  const areas = ["All", ...new Set(bankEntries.map(e => e.area || "General"))];
  let activeArea = "All", query = "";
  const ctrl = el("div", "", "ref-controls", stage);
  const searchInput = el("input", "", "", ctrl);
  searchInput.type = "text"; searchInput.placeholder = "Search rule, trap, or keyword…";
  searchInput.setAttribute("aria-label", "Search grammar records");
  const pills = el("div", "", "ref-pills", stage);
  const listWrap = el("div", "", "", stage);
  const renderList = () => {
    listWrap.innerHTML = "";
    const q = norm(query);
    const filtered = bankEntries.filter(entry => {
      const matchArea = activeArea === "All" || (entry.area || "General") === activeArea;
      const hay = norm(`${entry.code} ${entry.area} ${entry.title} ${entry.rule} ${entry.example?.trap || ""} ${entry.example?.fix || ""}`);
      return matchArea && (!q || hay.includes(q));
    });
    if (!filtered.length) return el("p", "No matching lessons found.", "muted", listWrap);
    filtered.forEach(entry => {
      const card = el("div", "", "ref-card", listWrap);
      const meta = el("div", "", "ref-meta", card);
      el("strong", `${entry.code} · ${entry.title}`, "", meta);
      el("small", entry.area || "General", "lane-pill", meta);
      el("p", entry.rule, "", card);
      if (entry.example) {
        const pair = el("div", "", "ref-pair", card);
        el("span", entry.example.trap, "ref-trap", pair);
        el("span", entry.example.fix, "ref-fix", pair);
        if (entry.example.why) el("small", entry.example.why, "muted", pair);
      }
      if (entry.payAttentionTo?.length) el("p", "Watch for: " + entry.payAttentionTo.join(" · "), "muted", card);
    });
  };
  areas.forEach(area => {
    const b = btn(area, () => {
      activeArea = area;
      pills.querySelectorAll("button").forEach(x => x.classList.toggle("primary", x === b));
      renderList();
    }, area === "All" ? "primary" : "", pills);
  });
  searchInput.oninput = () => { query = searchInput.value; renderList(); };
  renderList();
  const row = el("div", "", "row", stage);
  btn("Back to game", () => {
    const g = GAMES.find(x => x.id === activeGameId);
    if (g) { $("difficultyView").hidden = true; stage.hidden = false; g.run(); }
    else $("backHome").click();
  }, "primary", row);
  btn("← All games", () => $("backHome").click(), "", row);
}

let sessionTimer = null, elapsedTimer = null, elapsedSecs = 0;
function clearTimers() { clearInterval(sessionTimer); sessionTimer = null; clearInterval(elapsedTimer); elapsedTimer = null; }
const fmtTime = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
const xpGain = () => ({ easy: 8, normal: 10, hard: 15 }[activeDiff] || 10);
const heartsForDiff = () => ({ easy: 6, normal: 4, hard: 3 }[activeDiff] || 4);
const attackSecondsForDiff = () => ({ easy: 20, normal: 15, hard: 10 }[activeDiff] || 15);

function awardXP(amount = xpGain(), opts = {}) {
  if (!activeGameId || amount <= 0) return;
  passport.streak = (passport.streak || 0) + 1;
  if (passport.streak > (passport.bestStreak || 0)) passport.bestStreak = passport.streak;
  const bonus = passport.streak >= 5 ? Math.round(amount * 0.25) : 0;
  const total = amount + bonus;
  passport.xp += total;
  passport.games[activeGameId] = (passport.games[activeGameId] || 0) + total;
  savePassport();
  if ($("xpToast")) $("xpToast").textContent = bonus ? `+${amount} +${bonus}🔥 XP (${passport.streak}x)` : `+${amount} XP (${passport.streak}x)`;
  if (!opts.silent) sfx("good");
}
function breakStreak() { passport.streak = 0; savePassport(); }

function addToVault(q) {
  if (!q || !q.prompt) return;
  passport.vault = passport.vault || {};
  passport.vault[vaultKey(q)] = { item: q, clean: 0 };
  savePassport();
}
function markVaultClean(q) {
  if (!q || !q.prompt || !passport.vault) return;
  const k = vaultKey(q);
  const entry = passport.vault[k];
  if (!entry) return;
  entry.clean = (entry.clean || 0) + 1;
  if (entry.clean >= 2) delete passport.vault[k];
  savePassport();
}
const getVaultItems = () => Object.values(passport.vault || {}).map(v => v.item).filter(Boolean);

async function copyText(text, buttonEl) {
  try {
    await navigator.clipboard.writeText(text);
    if (buttonEl) {
      const orig = buttonEl.textContent;
      buttonEl.textContent = "Copied!";
      setTimeout(() => { buttonEl.textContent = orig; }, 1600);
    }
  } catch (e) { if (buttonEl) buttonEl.textContent = "Copy failed"; }
}
function recordBest(key, score) {
  passport.bests = passport.bests || {};
  const prev = passport.bests[key] || 0;
  if (score > prev) { passport.bests[key] = score; savePassport(); return true; }
  return false;
}
function maxMerge(a, b) {
  const out = { ...(a || {}) };
  Object.entries(b || {}).forEach(([k, v]) => { out[k] = Math.max(out[k] || 0, Number(v) || 0); });
  return out;
}

function renderPassport() {
  const card = $("passportCard");
  if (!card) return;
  if (!passport.xp && !Object.keys(passport.games).length) { card.hidden = true; return; }
  card.hidden = false;
  const vals = Object.values(passport.games);
  const stamps = vals.filter(x => x >= 50).length;
  const level = Math.floor(passport.xp / 100) + 1;
  const badges = [
    ["🎫 First steps", passport.xp > 0],
    ["🧭 Explorer: 3 games", vals.length >= 3],
    ["🌏 World traveller: 8 stamps", stamps >= 8],
    ["🏅 500 XP", passport.xp >= 500],
    ["🏆 1500 XP", passport.xp >= 1500]
  ];
  card.innerHTML = "";
  el("h2", "Your learning passport", "", card);
  el("p", `Level ${level} · ${passport.xp} XP · 🔥 Best ${passport.bestStreak || 0} · 🧩 Vault ${getVaultItems().length} · ${stamps} of 10 stamps`, "", card);
  el("p", badges.map(([label, ok]) => ok ? label : label + " (locked)").join("  ·  "), "muted", card);
  const row = el("div", "", "row", card);
  [["exportPass","Export"],["importPass","Import"],["recordsHomeBtn","📘 Grammar records"],["resetPass","Reset passport"]].forEach(([id,t]) => { btn(t, null, "", row).id = id; });

  $("exportPass").onclick = () => copyText(JSON.stringify(passport), $("exportPass"));
  $("importPass").onclick = () => {
    const raw = prompt("Paste your exported Learning Passport JSON:");
    if (!raw) return;
    try {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object" && parsed.games) {
        passport = {
          xp: Math.max(Number(parsed.xp) || 0, passport.xp || 0),
          games: maxMerge(passport.games, parsed.games),
          bests: maxMerge(passport.bests, parsed.bests),
          streak: Number(parsed.streak) || 0,
          bestStreak: Math.max(Number(parsed.bestStreak) || 0, passport.bestStreak || 0),
          vault: { ...(passport.vault || {}), ...(parsed.vault || {}) },
          levelBests: { ...(passport.levelBests || {}), ...(parsed.levelBests || {}) },
          unlockedNotice: parsed.unlockedNotice || passport.unlockedNotice || []
        };
        savePassport(); renderPassport(); renderHomeList();
      }
    } catch (e) {}
  };
  $("recordsHomeBtn").onclick = () => {
    clearTimers(); activeGameId = "grammar-drill";
    $("activeTitle").textContent = "Grammar Records"; $("xpToast").textContent = "";
    $("homeView").hidden = true; $("floatControls").hidden = true; $("playView").hidden = false;
    $("difficultyView").hidden = true; $("stage").hidden = false;
    showGrammarRecords();
  };
  $("resetPass").onclick = () => {
    if (card.dataset.sure) {
      passport = { xp: 0, games: {}, bests: {}, streak: 0, bestStreak: 0, vault: {}, levelBests: {}, unlockedNotice: [] };
      delete card.dataset.sure; savePassport(); renderPassport(); renderHomeList();
    } else {
      card.dataset.sure = "1"; $("resetPass").textContent = "Tap again to erase";
      const disarm = e => {
        if (e.target.closest("#resetPass")) return;
        delete card.dataset.sure; $("resetPass").textContent = "Reset passport";
        card.removeEventListener("click", disarm);
      };
      card.addEventListener("click", disarm);
    }
  };
}

/* ===== ADAPTIVE CAT HELPERS ===== */
const ehCefr = v => v < 1.0 ? "A1" : v < 1.4 ? "A2" : v < 1.8 ? "B1" : v < 2.2 ? "B2" : "C1";
const ehExpected = (theta, b) => 1 / (1 + Math.exp(-(theta - b) * 1.4));
const ehUpdateTheta = (theta, b, score, k = 0.55) => Math.max(0.5, Math.min(2.7, theta + k * (score - ehExpected(theta, b))));

function estimateDifficulty(q, gameId) {
  if (q.level === "A1-A2") return 1.0;
  if (q.level === "B1-B2") return 1.7;
  if (q.level === "C1-C2") return 2.3;
  if (typeof q.difficulty === "number") return q.difficulty;
  const subText = `${q.sub || ""} ${q.why || ""} ${q.answer || ""}`;
  const words = `${q.prompt || ""} ${subText}`.trim().split(/\s+/).filter(Boolean);
  const avgWord = words.length ? words.reduce((a, w) => a + w.length, 0) / words.length : 5;
  const complex = /\b(although|unless|whereas|nevertheless|consequently|subjunctive|inversion|participle|condition|reported|passive|perfect|continuous|progressive|non-defining|embedded)\b/i.test(subText);
  if (gameId === "tense-lab") {
    const t = (q.tense || "").toLowerCase();
    if (t.includes("present simple") || t.includes("past simple")) return 0.9;
    if (t.includes("present continuous") || t.includes("future simple")) return 1.2;
    if (t.includes("present perfect") || t.includes("past continuous")) return 1.5;
    if (t.includes("future continuous") || t.includes("past perfect")) return 1.8;
    return 2.1;
  }
  if (gameId === "form-lab") {
    const optCount = Array.isArray(q.options) ? q.options.length : 3;
    if (optCount <= 2) return 1.0;
    return complex ? 1.9 : 1.5;
  }
  if (gameId === "word-twins") {
    const len = (q.answer || "").length;
    return len > 14 ? 1.8 : len > 9 ? 1.4 : 1.0;
  }
  if (gameId === "evidence-hunter") return typeof q.difficulty === "number" ? q.difficulty : 1.3;
  let base = 1.1;
  if (q.sub) base += 0.15;
  if (words.length > 24) base += 0.25;
  if (avgWord > 6.5) base += 0.2;
  if (complex) base += 0.35;
  if ((q.options || []).length > 3) base += 0.15;
  return Math.max(0.6, Math.min(2.5, base));
}

function pickNextAdaptive(pool, seenKeys, theta) {
  const remaining = pool.filter(q => !seenKeys.has(q.__id));
  if (!remaining.length) return null;
  return remaining.reduce((best, item) =>
    Math.abs(estimateDifficulty(item, activeGameId) - theta) < Math.abs(estimateDifficulty(best, activeGameId) - theta)
      ? item : best
  );
}
function tagPool(items) {
  return items.map((q, i) => ({ ...q, __id: `${q.prompt || ""}::${q.answer || ""}::${i}` }));
}

/* ===== LEVEL-AWARE POOL BUILDER ===== */
function levelOrderOf(q) {
  if (!q || !q.level || q.level === "mixed" || q.level === "All") return 0;
  return LEVEL_ORDER[q.level] || 0;
}
function filterLevel(arr) {
  if (!Array.isArray(arr)) return [];
  const ceiling = maxUnlockedOrder();
  if (activeLevel === "All") {
    const allowed = arr.filter(q => {
      const ord = levelOrderOf(q);
      return ord === 0 || ord <= ceiling;
    });
    return allowed.length ? allowed : arr;
  }
  const levelOrd = LEVEL_ORDER[activeLevel] || 1;
  const exact = arr.filter(q => q && q.level === activeLevel);
  if (exact.length) return exact;
  const capped = arr.filter(q => {
    const ord = levelOrderOf(q);
    return ord === 0 || ord <= Math.min(levelOrd, ceiling);
  });
  return capped.length ? capped : arr;
}

function poolForGame(id) {
  if (id === "word-twins") {
    const pairs = D.wordTwins || [], allTwins = pairs.map(p => p[1]);
    return pairs.map(([hard, twin, why]) => {
      const others = [...new Set(allTwins.filter(t => t !== twin))];
      return {
        prompt: hard, sub: "Pick the everyday phrasal verb twin.", answer: twin,
        options: [twin, ...shuf(others).slice(0, 3)],
        why: `${hard} = ${twin}. ${why}`, level: "mixed"
      };
    });
  }
  if (id === "sentence-rescue") return filterLevel(D.sentenceRescue);
  if (id === "grammar-drill") return filterLevel(D.grammarDrill);
  if (id === "survival-trip") return filterLevel(D.survivalTrip);
  if (id === "form-lab") return filterLevel(D.formLab);
  if (id === "tense-lab") {
    const items = filterLevel(D.tenseLab);
    const allTenses = [...new Set(items.map(x => x.tense).filter(Boolean))];
    const idDrills = items.filter(x => x.tense).map((x, i) => ({
      prompt: x.prompt.replace("___", `[${x.answer}]`) + ` (${x.tense})`,
      sub: "Which Azar tense label matches this sentence?", answer: x.tense,
      options: [x.tense, ...shuf(allTenses.filter(t => t !== x.tense)).slice(0, 3)],
      why: x.why, level: x.level || "mixed"
    }));
    return [...items, ...idDrills];
  }
  if (id === "paragraph-desk") return filterLevel((D.paragraphDesk || []).map(t => ({
    prompt: t.task, sub: "Which sentence is OFF TOPIC (does not belong)?",
    answer: t.extra, options: [t.extra, ...t.order], why: t.why, level: "mixed"
  })));
  if (id === "evidence-hunter") {
    const mapped = getMergedCATBank().map(c => ({
      prompt: c.prompt, sub: c.sentences.join(" "), answer: c.options[c.correctOptionIndex],
      options: c.options, why: `${c.receipt} Evidence: "${c.sentences[c.proofIndex]}"`,
      difficulty: c.difficulty, level: c.level || "mixed"
    }));
    return filterLevel(mapped);
  }
  if (id === "writing-studio") {
    const prompts = D.writingStudio || [];
    const mapped = prompts.map(([lvl, title, task]) => {
      const right = `${lvl}: ${title}`;
      const lvlTag = (lvl === "A1" || lvl === "A2") ? "A1-A2" : (lvl === "B1" || lvl === "B2") ? "B1-B2" : "C1-C2";
      return {
        prompt: task, sub: "Which unit matches this writing prompt?", answer: right,
        options: [right, ...shuf(prompts.filter(x => x[1] !== title)).slice(0, 2).map(x => `${x[0]}: ${x[1]}`)],
        why: `This belongs to ${right}.`, level: lvlTag
      };
    });
    return filterLevel(mapped);
  }
  return [];
}

/* ===== MERGED EVIDENCE HUNTER POOLS ===== */
const DEFAULT_OLD_DIFFICULTY = 1.2;
function getMergedCATBank() {
  const bank = Array.isArray(D.evidenceHunterCAT) ? [...D.evidenceHunterCAT] : [];
  const old = Array.isArray(D.evidenceHunter) ? D.evidenceHunter : [];
  old.forEach((item, index) => {
    if (bank.some(c => c.prompt === item.q)) return;
    bank.push({
      id: `EH-OLD-${index}`, topic: "Legacy", difficulty: DEFAULT_OLD_DIFFICULTY,
      languageNote: "Classic Evidence Hunter", sentences: item.lines,
      prompt: item.q, options: item.opts,
      correctOptionIndex: item.opts.indexOf(item.ans),
      proofIndex: item.proof, receipt: item.why
    });
  });
  return bank;
}

/* ===== ADAPTIVE MCQ ENGINE ===== */
function runQuiz({ items, heartsStart, label, isRetry = false }) {
  clearTimers();
  const stage = $("stage"), isAttack = activeMode === "attack", isType = activeMode === "typeit";
  const cap = getSessionCap(activeGameId);
  if (!Array.isArray(items) || !items.length) {
    el("p", "No questions loaded for this game.", "bad", stage);
    btn("Back to games", () => $("backHome").click(), "primary", stage);
    return;
  }
  const tagged = tagPool(items).slice(0, cap);
  let pool = shuf(tagged);
  let seen = new Set();
  let idx = 0, score = 0, hearts = heartsStart, left = attackSecondsForDiff(), missed = [];
  let theta = { easy: 1.0, normal: 1.4, hard: 1.8 }[activeDiff] || 1.4;
  let currentQ = null;
  elapsedSecs = 0;

  const finish = reason => {
    clearTimers(); sfx("stamp");
    const bestKey = `${activeGameId}:${activeMode}:${activeDiff}`;
    const isNewBest = !isRetry && recordBest(bestKey, score);
    const bestVal = (passport.bests && passport.bests[bestKey]) || score;
    if (activeLevel !== "All" && activeGameId !== "quick-play" && !isAttack) {
      recordLevelPerformance(activeLevel, activeGameId, score, pool.length);
    }
    stage.innerHTML = "";
    el("p", reason, "big", stage);
    el("p", `Estimated level: ${ehCefr(theta)} · Score: ${score}${isAttack ? " pts" : " / " + pool.length} · Best: ${bestVal}${isNewBest ? " ✨" : ""} · Time: ${fmtTime(elapsedSecs)}`, "", stage);
    if (missed.length) {
      const seenLesson = new Set();
      missed.filter(m => { const c = lessonCodeFor(m) || m.prompt; if (seenLesson.has(c)) return false; seenLesson.add(c); return true; })
        .slice(0, 3).forEach(m => renderLessonCard(m, stage, true));
      btn(`Retry missed (${missed.length})`, () => runQuiz({ items: missed, heartsStart: heartsForDiff(), label: label + " · Review", isRetry: true }), "primary", stage);
    }
    const shareText = [
      `Riefcourse Proficiency Corner — ${label}`,
      `Mode: ${isAttack ? "Time Attack" : isType ? "Type It" : "Standard"} (${activeDiff})`,
      `Estimated: ${ehCefr(theta)}`,
      `Score: ${score}${isAttack ? " pts" : " / " + pool.length} · Best: ${bestVal} · Time: ${fmtTime(elapsedSecs)}`,
      `Passport: Lv.${Math.floor(passport.xp / 100) + 1} (${passport.xp} XP · 🔥${passport.bestStreak || 0})`
    ].join("\n");
    const copyBtn = btn("Copy score", () => copyText(shareText, copyBtn), "", stage);
    if (activeGameId === "grammar-drill" || activeGameId === "tense-lab") btn("📘 Grammar records", showGrammarRecords, "", stage);
    btn("Play again", () => runQuiz({ items, heartsStart, label }), missed.length ? "" : "primary", stage);
  };

  if (isAttack) {
    sessionTimer = setInterval(() => {
      left--;
      const tEl = stage.querySelector("[data-timer]");
      if (tEl) tEl.textContent = fmtTime(Math.max(0, left));
      if (left <= 5 && left > 0) sfx("tick");
      if (left <= 0) {
        hearts--; breakStreak();
        if (currentQ) { missed.push(currentQ); addToVault(currentQ); }
        sfx("bad");
        if (hearts <= 0) finish("Out of hearts!"); else { idx++; nextStep(); }
      }
    }, 1000);
  } else {
    elapsedTimer = setInterval(() => {
      elapsedSecs++;
      const tEl = stage.querySelector("[data-timer]");
      if (tEl) tEl.textContent = fmtTime(elapsedSecs);
    }, 1000);
  }

  const nextStep = () => {
    if (!isAttack && (hearts <= 0 || idx >= pool.length)) return finish(hearts <= 0 ? "Out of hearts!" : "Session complete!");
    if (isAttack && hearts <= 0) return finish("Out of hearts!");
    if (isAttack && (seen.size >= pool.length || idx >= pool.length)) {
      seen.clear(); pool = shuf(tagged); idx = 0;
    }
    let q = pickNextAdaptive(pool, seen, theta);
    if (!q) {
      seen.clear(); pool = shuf(tagged);
      q = pickNextAdaptive(pool, seen, theta);
      if (!q) return finish("Session complete!");
    }
    currentQ = q; seen.add(q.__id);
    if (isAttack) left = attackSecondsForDiff();
    stage.innerHTML = "";
    el("div", "", "stat", stage).innerHTML = `${label} · ⏱️ <span data-timer>${fmtTime(isAttack ? left : elapsedSecs)}</span> · ${"❤️".repeat(hearts)} · ⭐ ${score} · Level ${ehCefr(theta)} · ${seen.size}/${pool.length}`;
    const prog = el("progress", "", "", stage);
    prog.max = pool.length || 1;
    prog.value = isAttack ? Math.min(seen.size, pool.length) : idx;
    prog.setAttribute("aria-label", "Session progress");
    el("p", q.prompt, "big", stage);
    if (q.sub) el("p", q.sub, "muted", stage);
    const grid = el("div", "", "opt-grid", stage);

    const resolve = raw => {
      const ok = norm(raw) === norm(q.answer);
      const b = estimateDifficulty(q, activeGameId);
      const prevTheta = theta;
      theta = ehUpdateTheta(theta, b, ok ? 1 : 0);
      if (isAttack) {
        if (ok) { score++; markVaultClean(q); awardXP(); } else { hearts--; breakStreak(); missed.push(q); addToVault(q); sfx("bad"); }
        idx++; nextStep(); return;
      }
      stage.innerHTML = "";
      if (ok) { score++; markVaultClean(q); awardXP(); } else { hearts--; breakStreak(); missed.push(q); addToVault(q); sfx("bad"); }
      el("p", ok ? "Correct!" : `Not quite — answer: ${q.answer}`, "big", stage);
      el("p", `Estimated level: ${ehCefr(theta)}${theta !== prevTheta ? (theta > prevTheta ? " ↑" : " ↓") : ""}`, "stat", stage);
      if (q.why) el("p", q.why, "muted", stage);
      if (!ok) renderLessonCard(q, stage, false);
      btn(idx + 1 < pool.length && hearts > 0 ? "Next" : "See results", () => { idx++; nextStep(); }, "primary", stage);
    };

    if (isType) {
      const input = el("input", "", "", stage);
      input.type = "text"; input.placeholder = "Type the answer, then press Enter…";
      input.setAttribute("aria-label", "Your answer"); input.autocomplete = "off"; input.spellcheck = false;
      const submit = btn("Check", () => { if (input.value.trim()) resolve(input.value); }, "primary", stage);
      input.addEventListener("keydown", e => { if (e.key === "Enter") submit.click(); });
      setTimeout(() => input.focus(), 50);
    } else {
      const opts = shuf(q.options);
      opts.forEach((opt, i) => {
        const b = btn(opt, () => resolve(opt), "", grid);
        b.dataset.key = i + 1;
      });
      // keyboard shortcuts 1-4
      const keyHandler = e => {
        if (!/^[1-4]$/.test(e.key)) return;
        const target = grid.querySelector(`button[data-key="${e.key}"]`);
        if (target) target.click();
      };
      document.addEventListener("keydown", keyHandler);
      const cleanup = () => document.removeEventListener("keydown", keyHandler);
      // clean up on next step
      const observer = new MutationObserver(() => {
        if (!document.body.contains(grid)) { cleanup(); observer.disconnect(); }
      });
      observer.observe(stage, { childList: true });
    }
  };
  nextStep();
}

/* ----- Adaptive CAT Evidence Hunter ----- */
function ehPickNext(bank, seenIds, theta) {
  const pool = bank.filter(c => !seenIds.includes(c.id));
  return pool.length ? pool.reduce((best, item) => Math.abs(item.difficulty - theta) < Math.abs(best.difficulty - theta) ? item : best) : null;
}

function runEvidenceHunter() {
  // Time Attack disabled for Evidence Hunter to preserve the 2-step mechanic
  if (activeMode === "attack") {
    const stage = $("stage");
    stage.innerHTML = "";
    el("p", "Evidence Hunter works best in Standard or Type It mode.", "big", stage);
    el("p", "The two-step 'prove it' mechanic doesn't fit a per-question timer.", "muted", stage);
    el("div", "", "row", stage);
    btn("Play Standard", () => { activeMode = "standard"; $("modePicker").querySelectorAll("[data-mode]").forEach(b => b.classList.toggle("primary", b.dataset.mode === "standard")); runEvidenceHunter(); }, "primary", stage);
    btn("Back to games", () => $("backHome").click(), "", stage);
    return;
  }
  const catBank = filterLevel(getMergedCATBank());
  if (!catBank.length) {
    const items = poolForGame("evidence-hunter");
    if (items.length) return runQuiz({ items, heartsStart: heartsForDiff(), label: "Evidence Hunter" });
    const stage = $("stage"); stage.innerHTML = "";
    el("p", "No Evidence Hunter cases loaded.", "bad", stage);
    btn("Back to games", () => $("backHome").click(), "primary", stage);
    return;
  }

  clearTimers(); elapsedSecs = 0;
  elapsedTimer = setInterval(() => { elapsedSecs++; const tEl = $("stage").querySelector("[data-timer]"); if (tEl) tEl.textContent = fmtTime(elapsedSecs); }, 1000);

  const cap = getSessionCap(activeGameId);
  const targetCount = Math.min(cap, catBank.length);
  let theta = { easy: 1.0, normal: 1.4, hard: 1.8 }[activeDiff] || 1.4;
  const seenIds = [], history = [];
  let activeCase = ehPickNext(catBank, seenIds, theta), step1Correct = false;
  let missed = [];

  const finishDebrief = () => {
    clearTimers(); sfx("stamp");
    const stage = $("stage"); stage.innerHTML = "";
    const fullCount = history.filter(h => h.score === 1).length;
    const partialCount = history.filter(h => h.score > 0 && h.score < 1).length;
    recordBest(`evidence-hunter:standard:${activeDiff}`, fullCount);
    if (activeLevel !== "All") recordLevelPerformance(activeLevel, "evidence-hunter", fullCount, history.length);
    el("p", `Session complete · Estimated level: ${ehCefr(theta)}`, "big", stage);
    el("p", `Full proofs: ${fullCount}/${history.length} · Partial: ${partialCount} · Time: ${fmtTime(elapsedSecs)}`, "muted", stage);
    if (missed.length) {
      const seenLesson = new Set();
      missed.filter(m => { const c = lessonCodeFor(m) || m.prompt; if (seenLesson.has(c)) return false; seenLesson.add(c); return true; })
        .slice(0, 3).forEach(m => renderLessonCard(m, stage, true));
      btn(`Retry missed (${missed.length})`, () => {
        const retryItems = missed.map(m => ({
          prompt: m.prompt, sub: m.sentences?.join(" "),
          answer: m.options?.[m.correctOptionIndex], options: m.options, why: m.receipt
        }));
        runQuiz({ items: retryItems, heartsStart: heartsForDiff(), label: "Evidence Hunter · Review", isRetry: true });
      }, "primary", stage);
    }
    history.forEach((h, i) => {
      const row = el("div", "", "slot", stage);
      row.innerHTML = `<strong>#${i + 1} ${h.id}</strong> · ${ehCefr(h.difficulty)} · ${h.topic} — <span class="muted">${h.score} pts</span>`;
    });
    btn("Play again", runEvidenceHunter, "primary", stage);
  };

  const drawStep2 = () => {
    const stage = $("stage"); stage.innerHTML = "";
    el("div", "", "stat", stage).innerHTML = `Evidence Hunter · ${history.length + 1}/${targetCount} · Level ${ehCefr(theta)} · ⏱️ <span data-timer>${fmtTime(elapsedSecs)}</span>`;
    el("p", activeCase.sentences.join(" "), "", stage);
    el("p", step1Correct ? "Step 1 ✓ — Now tap the sentence that proves it:" : "Step 1 missed — still tap the sentence that proves it:", "big", stage);
    const grid = el("div", "", "opt-grid", stage);
    activeCase.sentences.forEach((line, sIdx) => {
      btn(line, () => {
        const step2Correct = sIdx === activeCase.proofIndex;
        let score = 0, verdict = "Missed both steps";
        if (step1Correct && step2Correct) { score = 1.0; verdict = "Full Proof (+1.0)"; awardXP(15); }
        else if (step1Correct) { score = 0.5; verdict = "Partial Credit (+0.5)"; awardXP(8); }
        else if (step2Correct) { score = 0.25; verdict = "Good eye on proof (+0.25)"; breakStreak(); sfx("bad"); }
        else { breakStreak(); sfx("bad"); addToVault({ prompt: activeCase.prompt, answer: activeCase.options[activeCase.correctOptionIndex], why: activeCase.receipt }); }
        if (score < 1) missed.push(activeCase);
        const prevTheta = theta;
        theta = ehUpdateTheta(theta, activeCase.difficulty, score);
        seenIds.push(activeCase.id);
        history.push({ id: activeCase.id, topic: activeCase.topic, difficulty: activeCase.difficulty, score });
        stage.innerHTML = "";
        el("p", verdict, "big", stage);
        el("p", `Estimated level: ${ehCefr(theta)}${theta > prevTheta ? " ↑" : theta < prevTheta ? " ↓" : ""}`, "stat", stage);
        el("p", activeCase.receipt, "", stage);
        if (activeCase.languageNote) el("p", `Language Profile: ${activeCase.languageNote}`, "muted", stage);
        btn(history.length >= targetCount ? "View summary" : "Next Case →", () => {
          if (history.length >= targetCount) return finishDebrief();
          activeCase = ehPickNext(catBank, seenIds, theta) || catBank[history.length % catBank.length];
          step1Correct = false;
          drawStep1();
        }, "primary", stage);
      }, "", grid);
    });
  };

  const drawStep1 = () => {
    const stage = $("stage"); stage.innerHTML = "";
    if (!activeCase) return finishDebrief();
    el("div", "", "stat", stage).innerHTML = `Evidence Hunter · Case ${history.length + 1}/${targetCount} · Level ${ehCefr(theta)} · ⏱️ <span data-timer>${fmtTime(elapsedSecs)}</span>`;
    el("p", activeCase.sentences.join(" "), "", stage);
    el("p", activeCase.prompt, "big", stage);
    const grid = el("div", "", "opt-grid", stage);
    activeCase.options.forEach((opt, idx) => btn(opt, () => { step1Correct = idx === activeCase.correctOptionIndex; drawStep2(); }, "", grid));
  };
  drawStep1();
}

const runWordTwins = () => runQuiz({ items: poolForGame("word-twins"), heartsStart: heartsForDiff(), label: activeMode === "typeit" ? "Word Twins · Type It" : "Word Twins" });
const runSentenceRescue = () => runQuiz({ items: poolForGame("sentence-rescue"), heartsStart: heartsForDiff(), label: "Sentence Rescue" });
const runGrammarDrill = () => runQuiz({ items: poolForGame("grammar-drill"), heartsStart: heartsForDiff(), label: "Grammar Drill" });
const runSurvivalTrip = () => runQuiz({ items: poolForGame("survival-trip"), heartsStart: heartsForDiff(), label: "Survival Trip" });
const runFormLab = () => runQuiz({ items: poolForGame("form-lab"), heartsStart: heartsForDiff(), label: "Form Lab" });
const runTenseLab = () => runQuiz({ items: poolForGame("tense-lab"), heartsStart: heartsForDiff(), label: "Tense Lab (12 Tenses)" });

function runParagraphDesk() {
  if (activeMode === "attack") return runQuiz({ items: poolForGame("paragraph-desk"), heartsStart: heartsForDiff(), label: "Paragraph Desk · Time Attack" });
  clearTimers(); elapsedSecs = 0;
  elapsedTimer = setInterval(() => { elapsedSecs++; const tEl = $("stage").querySelector("[data-timer]"); if (tEl) tEl.textContent = fmtTime(elapsedSecs); }, 1000);

  const stage = $("stage");
  const cap = getSessionCap(activeGameId);
  const tasks = shuf([...(D.paragraphDesk || [])]).slice(0, cap);
  if (!tasks.length) {
    stage.innerHTML = "";
    el("p", "No Paragraph Desk tasks loaded.", "bad", stage);
    btn("Back to games", () => $("backHome").click(), "primary", stage);
    return;
  }
  let idx = 0, pick = [], pool = [], missed = [];
  const load = () => { pick = []; pool = shuf([...tasks[idx].order, tasks[idx].extra]); draw(); };
  const finish = () => {
    clearTimers(); sfx("stamp");
    stage.innerHTML = "";
    el("p", "Session complete!", "big", stage);
    el("p", `Completed: ${idx}/${tasks.length} · Time: ${fmtTime(elapsedSecs)}`, "muted", stage);
    if (missed.length) {
      const seenLesson = new Set();
      missed.filter(m => { const c = lessonCodeFor(m) || m.prompt; if (seenLesson.has(c)) return false; seenLesson.add(c); return true; })
        .slice(0, 3).forEach(m => renderLessonCard(m, stage, true));
      btn(`Retry missed (${missed.length})`, () => {
        const retryItems = missed.map(m => ({ prompt: m.task, sub: "Which sentence is OFF TOPIC?", answer: m.extra, options: [m.extra, ...m.order], why: m.why }));
        runQuiz({ items: retryItems, heartsStart: heartsForDiff(), label: "Paragraph Desk · Review", isRetry: true });
      }, "primary", stage);
    }
    btn("Play again", () => { idx = 0; missed = []; runParagraphDesk(); }, "primary", stage);
  };
  const draw = (msg = "") => {
    stage.innerHTML = "";
    if (idx >= tasks.length) return finish();
    const t = tasks[idx];
    el("div", "", "stat", stage).innerHTML = `Paragraph Desk · ${idx + 1}/${tasks.length} · ⏱️ <span data-timer>${fmtTime(elapsedSecs)}</span>`;
    el("p", t.task, "big", stage);
    el("p", "Tap 3 sentences in order. Leave out the off-topic one.", "muted", stage);
    ["1. Opening", "2. Support", "3. Closing"].forEach((lbl, i) => {
      const slot = el("div", "", "slot", stage);
      el("small", lbl, "muted", slot);
      if (pick[i]) btn(pick[i], () => { pick.splice(i, 1); draw(); }, "", slot);
    });
    const grid = el("div", "", "opt-grid", stage);
    pool.filter(s => !pick.includes(s)).forEach(s => btn(s, () => { if (pick.length < 3) { pick.push(s); draw(); } }, "", grid));
    if (msg) el("p", msg, "bad", stage);
    if (pick.length === 3) {
      btn("📨 Send", () => {
        if (pick.every((s, i) => s === t.order[i])) {
          awardXP(15); stage.innerHTML = ""; el("p", "Sent!", "big", stage);
          el("p", t.order.join(" "), "", stage); el("p", t.why, "muted", stage);
          btn(idx + 1 < tasks.length ? "Next" : "See results", () => { idx++; idx < tasks.length ? load() : finish(); }, "primary", stage);
        } else {
          sfx("bad");
          if (!missed.includes(t)) missed.push(t);
          draw(pick.includes(t.extra) ? "One sentence is off topic." : "Right sentences, check the order.");
        }
      }, "primary", stage);
    }
  };
  load();
}

function runWritingStudio() {
  if (activeMode === "attack") return runQuiz({ items: poolForGame("writing-studio"), heartsStart: heartsForDiff(), label: "Writing Studio · Time Attack" });
  clearTimers(); elapsedSecs = 0;
  elapsedTimer = setInterval(() => { elapsedSecs++; const tEl = $("stage").querySelector("[data-timer]"); if (tEl) tEl.textContent = fmtTime(elapsedSecs); }, 1000);
  const units = D.fixBuild || [], prompts = D.writingStudio || [], wordGoal = { easy: 40, normal: 90, hard: 180 }[activeDiff] || 90;
  let sessionCount = 0, missed = [];
  const cap = getSessionCap(activeGameId);

  const finish = () => {
    clearTimers(); sfx("stamp");
    const stage = $("stage"); stage.innerHTML = "";
    el("p", "Session complete!", "big", stage);
    el("p", `Drafts completed: ${sessionCount}/${cap} · Time: ${fmtTime(elapsedSecs)}`, "muted", stage);
    if (missed.length) {
      const seenLesson = new Set();
      missed.filter(m => { const c = lessonCodeFor(m) || m.prompt; if (seenLesson.has(c)) return false; seenLesson.add(c); return true; })
        .slice(0, 3).forEach(m => renderLessonCard(m, stage, true));
      btn(`Retry missed (${missed.length})`, () => {
        const retryItems = missed.map(m => ({ prompt: m.prompt, sub: "Pick the right sentence", answer: m.answer, options: m.options, why: m.why }));
        runQuiz({ items: retryItems, heartsStart: heartsForDiff(), label: "Writing Studio · Review", isRetry: true });
      }, "primary", stage);
    }
    btn("Play again", () => { sessionCount = 0; missed = []; pickUnit(); }, "primary", stage);
  };

  const pickUnit = () => {
    if (sessionCount >= cap) return finish();
    const stage = $("stage"); stage.innerHTML = "";
    if (!units.length) {
      const [lvl, title, task] = prompts[Math.floor(Math.random() * prompts.length)] || ["A2", "Draft", "Write a short paragraph."];
      el("div", "", "stat", stage).innerHTML = `${lvl} · Writing Studio · ⏱️ <span data-timer>${fmtTime(elapsedSecs)}</span>`;
      el("h2", title, "", stage); el("p", task, "", stage);
      el("textarea", "", "", stage).placeholder = "Start writing your draft here...";
      btn("Another prompt", () => { sessionCount++; pickUnit(); }, "", stage);
      btn("Finish", finish, "primary", stage);
      return;
    }
    const u = units[Math.floor(Math.random() * units.length)];
    let fixIdx = 0, fixedCount = 0, extraCleared = false, modelShown = false, showDiff = true;
    const fixedLog = [];

    const appendSentenceDiff = (parent, before, weak, after, better, isSolved) => {
      const row = el("div", "", "diff-row", parent);
      if (before) el("span", before, "", row);
      if (showDiff) {
        el("span", weak, "diff-old", row);
        if (isSolved) el("span", better, "diff-new", row);
        else el("span", "___", "diff-new", row);
      } else {
        el("span", isSolved ? better : "___", isSolved ? "ref-fix" : "diff-old", row);
      }
      if (after) el("span", after, "", row);
    };

    const render = (msg = "", msgCls = "bad") => {
      stage.innerHTML = "";
      el("div", "", "stat", stage).innerHTML = `${u.level} · Fix & Build · ⏱️ <span data-timer>${fmtTime(elapsedSecs)}</span> · Fixes ${fixedCount}/${u.fixes.length}`;
      el("h2", u.title, "", stage);

      const s1 = el("div", "", "slot", stage);
      const s1Head = el("div", "", "ref-meta", s1);
      el("strong", "Step 1: Fix the weak spots", "", s1Head);
      const diffBtn = btn(showDiff ? "Hide diff" : "Before / After", () => { showDiff = !showDiff; render(msg, msgCls); }, "", s1Head);
      diffBtn.style.padding = "4px 10px"; diffBtn.style.fontSize = "0.82rem";

      if (fixedLog.length) {
        const doneBox = el("div", "", "ref-pair", s1);
        fixedLog.forEach(([before, weak, after, better]) => appendSentenceDiff(doneBox, "✓ " + before, weak, after, better, true));
      }
      if (fixIdx < u.fixes.length) {
        const [before, weak, after, better, wrong, why] = u.fixes[fixIdx];
        const curBox = el("div", "", "ref-pair", s1);
        appendSentenceDiff(curBox, before, weak, after, better, false);
        el("p", "Pick the cleaner replacement:", "muted", s1);
        const grid = el("div", "", "opt-grid", s1);
        shuf([better, wrong]).forEach(choice => btn(choice, () => {
          if (choice === better) { fixedLog.push([before, weak, after, better]); fixedCount++; fixIdx++; render(`Fixed! ${why}`, "ref-fix"); }
          else {
            sfx("bad");
            missed.push({ prompt: `Pick the cleaner replacement: ${before}___${after}`, answer: better, options: [better, wrong], why });
            render(`Not quite — ${why}`, "bad");
          }
        }, "", grid));
      } else el("p", "All weak spots fixed.", "ref-fix", s1);

      const s2 = el("div", "", "slot", stage);
      el("strong", "Step 2: Spot the off-topic sentence", "", s2);
      if (!extraCleared) {
        el("p", "Which sentence does NOT belong in the model paragraph?", "muted", s2);
        const grid = el("div", "", "opt-grid", s2);
        shuf([...u.para, u.extra]).forEach(line => btn(line, () => {
          if (line === u.extra) { extraCleared = true; awardXP(15); render("Removed the off-topic sentence.", "ref-fix"); }
          else {
            sfx("bad");
            missed.push({ prompt: u.ask, answer: u.extra, options: [u.extra, line], why: "That sentence actually supports the paragraph." });
            render("That sentence actually supports the paragraph.", "bad");
          }
        }, "", grid));
      } else {
        el("p", u.para.join(" "), "", s2);
        el("p", `Removed intruder: "${u.extra}"`, "muted", s2);
      }

      const s3 = el("div", "", "slot", stage);
      el("strong", "Step 3: Build your version", "", s3);
      el("p", u.ask, "", s3);
      const ta = el("textarea", "", "", s3);
      ta.placeholder = `Try adding a sentence like: "${u.model}"`;
      const goal = el("p", `Target: about ${wordGoal} words (0 written)`, "muted", s3);
      const fb = el("p", "", "", s3);
      ta.oninput = () => { const n = ta.value.trim() ? ta.value.trim().split(/\s+/).length : 0; goal.textContent = `Target: about ${wordGoal} words (${n} written)`; };

      const row = el("div", "", "row", s3);
      btn("Check draft", () => {
        const v = ta.value.trim(), words = v ? v.split(/\s+/).length : 0;
        if (!v) { fb.textContent = "Write a draft first so we can check it."; fb.className = "bad"; return; }
        const checksHit = [/[.!?]$/.test(v), /\b(for example|for instance|however|therefore|moreover|in addition|although)\b/i.test(v), words >= Math.min(25, Math.round(wordGoal * 0.4))].filter(Boolean).length;
        fb.className = "";
        fb.textContent = `${words} words · ${checksHit}/3 structure signals detected` + (words < wordGoal ? ` (aim for ~${wordGoal}).` : " · Goal met!");
        if (words >= wordGoal && !ta.dataset.awarded) { ta.dataset.awarded = "1"; awardXP(30); }
      }, "primary", row);
      btn(modelShown ? "Hide model answer" : "Show model answer", () => { modelShown = !modelShown; render(msg, msgCls); }, "", row);
      btn("Another topic", () => { sessionCount++; pickUnit(); }, "", row);
      btn("Finish session", finish, "", row);

      if (modelShown) {
        const box = el("div", "", "ref-pair", s3);
        el("span", `Model sentence to add: ${u.model}`, "ref-fix", box);
        el("span", `Full model paragraph: ${u.para.join(" ")}`, "muted", box);
        u.checks.forEach(c => el("small", `• ${c}`, "muted", box));
      }
      if (msg) el("p", msg, msgCls, stage);
    };
    render();
  };
  pickUnit();
}

/* ===== BOMB PARTY WORD ENGINE ===== */
let BOMB_WORDS = null, BOMB_WORDS_LOADING = false, BOMB_INDEX = null;

async function loadBombWords() {
  if (BOMB_WORDS) return BOMB_WORDS;
  if (BOMB_WORDS_LOADING) return null;
  BOMB_WORDS_LOADING = true;
  try {
    const res = await fetch("words.txt");
    const text = await res.text();
    const list = text.split(/\s+/).map(w => w.trim().toLowerCase()).filter(w => w.length >= 2 && /^[a-z]+$/.test(w));
    BOMB_WORDS = new Set(list);
    BOMB_INDEX = list;
    return BOMB_WORDS;
  } catch (err) {
    BOMB_WORDS = new Set();
    BOMB_INDEX = [];
    return BOMB_WORDS;
  } finally {
    BOMB_WORDS_LOADING = false;
  }
}

function wordsContaining(combo, maxLen = 99) {
  if (!BOMB_INDEX) return [];
  const c = combo.toLowerCase();
  const out = [];
  for (let i = 0; i < BOMB_INDEX.length; i++) {
    const w = BOMB_INDEX[i];
    if (w.length > maxLen || w.length < c.length + 1) continue;
    if (w.includes(c)) out.push(w);
  }
  return out;
}

const BOT_PROFILES = {
  "LOW A2":  { reaction: [6.0, 9.0], maxWordLen: 4, accuracy: 0.50, badge: "#60a5fa" },
  "HIGH A2": { reaction: [5.0, 7.5], maxWordLen: 5, accuracy: 0.58, badge: "#3b82f6" },
  "LOW B1":  { reaction: [3.8, 5.6], maxWordLen: 6, accuracy: 0.67, badge: "#2563eb" },
  "HIGH B1": { reaction: [2.8, 4.2], maxWordLen: 7, accuracy: 0.74, badge: "#1d4ed8" },
  "LOW B2":  { reaction: [2.1, 3.2], maxWordLen: 9, accuracy: 0.82, badge: "#7c3aed" },
  "HIGH B2": { reaction: [1.5, 2.3], maxWordLen: 11, accuracy: 0.88, badge: "#6d28d9" },
  "LOW C1":  { reaction: [1.1, 1.6], maxWordLen: 14, accuracy: 0.93, badge: "#db2777" },
  "HIGH C1": { reaction: [0.75, 1.15], maxWordLen: 99, accuracy: 0.97, badge: "#be123c" }
};

function botLineupForDifficulty(diff) {
  const lineups = {
    easy: [
      { name: "Dani",   avatar: "🦊", cefr: "LOW A2" },
      { name: "Destia", avatar: "🐰", cefr: "HIGH A2" },
      { name: "Adam",   avatar: "🐼", cefr: "LOW B1" }
    ],
    normal: [
      { name: "Adam",   avatar: "🐼", cefr: "LOW B1" },
      { name: "Annisa", avatar: "🦉", cefr: "HIGH B1" },
      { name: "Barrack", avatar: "🧑‍🎤", cefr: "LOW B2" }
    ],
    hard: [
      { name: "Annisa", avatar: "🦉", cefr: "HIGH B1" },
      { name: "Barrack", avatar: "🧑‍🎤", cefr: "LOW B2" },
      { name: "Brittney", avatar: "🐱", cefr: "HIGH B2" }
    ]
  };
  return lineups[diff] || lineups.normal;
}

function highlightCombo(word, combo) {
  const w = String(word || "");
  const c = String(combo || "").toLowerCase();
  const idx = w.toLowerCase().indexOf(c);
  if (!c || idx === -1) return w;
  return w.slice(0, idx) + `<span class="combo-match" style="color:#6ee76e;font-weight:800">${w.slice(idx, idx + c.length)}</span>` + w.slice(idx + c.length);
}

/* ===== BOMB PARTY (RADIAL 4-SEAT VS BOTS) ===== */
const BOT_PROFILES = {
  "LOW A2":  { reaction: [6.0, 9.0], maxWordLen: 4, accuracy: 0.50, badge: "#60a5fa" },
  "HIGH A2": { reaction: [5.0, 7.5], maxWordLen: 5, accuracy: 0.58, badge: "#3b82f6" },
  "LOW B1":  { reaction: [3.8, 5.6], maxWordLen: 6, accuracy: 0.67, badge: "#2563eb" },
  "HIGH B1": { reaction: [2.8, 4.2], maxWordLen: 7, accuracy: 0.74, badge: "#1d4ed8" },
  "LOW B2":  { reaction: [2.1, 3.2], maxWordLen: 9, accuracy: 0.82, badge: "#7c3aed" },
  "HIGH B2": { reaction: [1.5, 2.3], maxWordLen: 11, accuracy: 0.88, badge: "#6d28d9" },
  "LOW C1":  { reaction: [1.1, 1.6], maxWordLen: 14, accuracy: 0.93, badge: "#db2777" },
  "HIGH C1": { reaction: [0.75, 1.15], maxWordLen: 99, accuracy: 0.97, badge: "#be123c" }
};

function botLineupForDifficulty(diff) {
  const lineups = {
    easy: [
      { name: "Dani",   avatar: "🦊", cefr: "LOW A2" },
      { name: "Destia", avatar: "🐰", cefr: "HIGH A2" },
      { name: "Adam",   avatar: "🐼", cefr: "LOW B1" }
    ],
    normal: [
      { name: "Adam",   avatar: "🐼", cefr: "LOW B1" },
      { name: "Annisa", avatar: "🦉", cefr: "HIGH B1" },
      { name: "Barrack", avatar: "🧑‍🎤", cefr: "LOW B2" }
    ],
    hard: [
      { name: "Annisa", avatar: "🦉", cefr: "HIGH B1" },
      { name: "Barrack", avatar: "🧑‍🎤", cefr: "LOW B2" },
      { name: "Brittney", avatar: "🐱", cefr: "HIGH B2" }
    ]
  };
  return lineups[diff] || lineups.normal;
}

function highlightCombo(word, combo) {
  const w = String(word || "");
  const c = String(combo || "").toLowerCase();
  const idx = w.toLowerCase().indexOf(c);
  if (!c || idx === -1) return w;
  return w.slice(0, idx) + `<span class="combo-match" style="color:#6ee76e;font-weight:800">${w.slice(idx, idx + c.length)}</span>` + w.slice(idx + c.length);
}

function runBombParty() {
  const stage = $("stage");
  clearTimers(); elapsedSecs = 0;
  stage.innerHTML = "";

  if (!BOMB_WORDS) {
    el("p", "Loading word list…", "big", stage);
    loadBombWords().then(set => {
      if (!set || !set.size) {
        el("p", "Could not load words.txt. Place it next to index.html.", "bad", stage);
        btn("Try again", runBombParty, "primary", stage);
        return;
      }
      runBombParty();
    });
    return;
  }

  const rawBank = filterLevel(D.bombParty || []);
  const bank = rawBank.length ? rawBank : (D.bombParty || []);
  if (!bank.length) {
    el("p", "No Bomb Party combos loaded.", "bad", stage);
    btn("Back to games", () => $("backHome").click(), "primary", stage);
    return;
  }

  if (!document.getElementById("bomb-arena-css")) {
    const style = document.createElement("style");
    style.id = "bomb-arena-css";
    style.textContent = `
      .ba-shell { background:#4c423d; color:#f4f0ea; border-radius:18px; padding:14px; position:relative; overflow:hidden; font-family:system-ui,sans-serif; }
      .ba-top { display:flex; justify-content:center; align-items:center; gap:10px; font-size:0.85rem; color:#e6dfd7; margin-bottom:6px; }
      .ba-pill { border:1.5px solid rgba(255,255,255,0.45); border-radius:999px; padding:4px 12px; font-weight:700; background:transparent; color:#fff; }
      .ba-arena { position:relative; width:100%; height:440px; max-width:460px; margin:0 auto; }
      .ba-seat { position:absolute; width:110px; text-align:center; transform:translate(-50%,-50%); transition:opacity 0.2s; }
      .ba-seat.dead { opacity:0.35; filter:grayscale(1); }
      .ba-name { font-size:0.92rem; font-weight:700; margin-bottom:2px; }
      .ba-hearts { font-size:0.78rem; letter-spacing:1px; margin-bottom:3px; height:16px; }
      .ba-avatar { width:58px; height:58px; border-radius:10px; background:#7a726c; display:flex; align-items:center; justify-content:center; font-size:2rem; margin:0 auto; border:2px solid rgba(255,255,255,0.2); }
      .ba-cefr { font-size:0.62rem; font-weight:800; letter-spacing:0.06em; margin-top:3px; padding:2px 6px; border-radius:999px; display:inline-block; color:#fff; }
      .ba-word { font-size:0.84rem; margin-top:3px; min-height:20px; font-weight:700; letter-spacing:0.04em; }
      .ba-bomb { position:absolute; left:50%; top:48%; transform:translate(-50%,-50%); width:78px; height:78px; border-radius:50%; background:#242220; border:4px solid #3c3835; display:flex; align-items:center; justify-content:center; font-size:1.25rem; font-weight:900; color:#fff; letter-spacing:0.08em; box-shadow:0 0 0 6px rgba(0,0,0,0.18); z-index:4; }
      .ba-fuse { position:absolute; left:50%; top:48%; width:88px; height:88px; transform:translate(-50%,-50%); pointer-events:none; z-index:3; }
      .ba-timerbar { text-align:center; font-weight:800; margin:8px 0 4px; font-size:1rem; }
      .ba-inputrow { display:flex; gap:8px; margin-top:6px; }
      .ba-inputrow input { flex:1; padding:11px; border-radius:10px; border:2px solid #7a726c; background:#2b2826; color:#fff; font-size:1rem; text-align:center; }
      .ba-inputrow button { padding:10px 14px; border-radius:10px; border:none; background:#f4f0ea; color:#2b2826; font-weight:800; cursor:pointer; }
    `;
    document.head.appendChild(style);
  }

  let lineup = botLineupForDifficulty(activeDiff);
  const bots = lineup.map((b, i) => ({
    ...b,
    seatClass: ["top", "right", "left"][i] || "left",
    hearts: heartsForDiff(),
    word: "",
    alive: true,
    timer: null
  }));

  const player = {
    name: "You",
    cefr: activeLevel === "All" ? "YOUR LEVEL" : activeLevel,
    avatar: "🙂",
    seatClass: "bottom-left",
    hearts: heartsForDiff(),
    word: "",
    alive: true
  };

  const secondsForDiff = { easy: 18, normal: 14, hard: 10 }[activeDiff] || 14;
  let currentCombo = null, timeLeft = secondsForDiff, roundTimer = null, activeSeat = null, usedCombos = new Set(), roundScore = 0, playing = true;

  const seatPositions = {
    "top": { left: "50%", top: "16%" },
    "right": { left: "80%", top: "48%" },
    "left": { left: "20%", top: "48%" },
    "bottom-left": { left: "32%", top: "82%" }
  };

  const shell = el("div", "ba-shell", "", stage);
  const topBar = el("div", "ba-top", "", shell);
  el("span", "Bomb Party · vs Bots", "", topBar);

  const arena = el("div", "ba-arena", "", shell);
  const bombEl = el("div", "ba-bomb", "", arena);
  const fuseSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  fuseSvg.setAttribute("class", "ba-fuse");
  fuseSvg.setAttribute("viewBox", "0 0 100 100");
  fuseSvg.innerHTML = `<defs><marker id="arr" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#ffd43b"/></marker></defs><line id="fuseLine" x1="50" y1="50" x2="50" y2="18" stroke="#ffd43b" stroke-width="5" marker-end="url(#arr)"/>`;
  arena.appendChild(fuseSvg);

  const timerBar = el("div", "ba-timerbar", "", shell);
  const feedbackEl = el("p", "", "muted", shell);
  feedbackEl.style.textAlign = "center";
  feedbackEl.style.minHeight = "20px";

  const inputRow = el("div", "ba-inputrow", "", shell);
  const input = document.createElement("input");
  input.type = "text";
  input.placeholder = "Type your word, then Enter…";
  input.autocomplete = "off"; input.spellcheck = false;
  inputRow.appendChild(input);
  const submitBtn = btn("Submit", () => submitPlayer(), "primary", inputRow);

  const seatEls = {};
  [...bots, player].forEach(p => {
    const s = el("div", `ba-seat ${p.seatClass}`, "", arena);
    const pos = seatPositions[p.seatClass] || seatPositions["top"];
    s.style.left = pos.left; s.style.top = pos.top;
    el("div", p.name, "ba-name", s);
    const hEl = el("div", "ba-hearts", "", s);
    el("div", p.avatar, "ba-avatar", s);
    const profile = BOT_PROFILES[p.cefr];
    const badge = el("div", p.cefr, "ba-cefr", s);
    badge.style.background = profile ? profile.badge : "#3b5bdb";
    const wEl = el("div", "ba-word", "", s);
    seatEls[p.name] = { root: s, hearts: hEl, word: wEl };
  });

  const renderSeats = () => {
    [...bots, player].forEach(p => {
      const ref = seatEls[p.name];
      if (!ref) return;
      ref.root.classList.toggle("dead", !p.alive);
      ref.hearts.textContent = p.alive ? "❤️".repeat(Math.max(0, p.hearts)) : "💀";
      ref.word.innerHTML = highlightCombo(p.word, currentCombo ? currentCombo.combo : "");
    });
  };

  const pointFuseAt = (seatClass) => {
    const pos = seatPositions[seatClass] || seatPositions["top"];
    const x = parseFloat(pos.left) - 50;
    const y = parseFloat(pos.top) - 48;
    const line = fuseSvg.querySelector("#fuseLine");
    if (line) { line.setAttribute("x2", 50 + x * 0.65); line.setAttribute("y2", 50 + y * 0.65); }
  };

  const clearBotTimers = () => {
    bots.forEach(b => { if (b.timer) { clearTimeout(b.timer); b.timer = null; } });
  };

  const resetRound = () => {
    clearInterval(roundTimer);
    clearBotTimers();
    feedbackEl.textContent = "";
    const pool = bank.filter(b => !usedCombos.has(b.combo));
    if (!pool.length) usedCombos = new Set();
    currentCombo = (pool.length ? shuf(pool) : shuf(bank))[0];
    usedCombos.add(currentCombo.combo);
    timeLeft = secondsForDiff;
    playing = true;

    [...bots, player].forEach(p => { p.word = ""; });
    bombEl.textContent = currentCombo.combo;
    renderSeats();

    const activePlayers = [...bots, player].filter(p => p.alive);
    if (!activePlayers.length) { checkWinner(); return; }
    activeSeat = activePlayers[Math.floor(Math.random() * activePlayers.length)];
    pointFuseAt(activeSeat.seatClass);
    input.value = "";
    if (activeSeat === player) setTimeout(() => input.focus(), 80);
    input.disabled = !player.alive || activeSeat !== player;

    scheduleBots();
    startRoundTimer();
  };

  const startRoundTimer = () => {
    roundTimer = setInterval(() => {
      if (!playing) return;
      timeLeft--;
      timerBar.textContent = `⏱️ ${fmtTime(Math.max(0, timeLeft))} · Combo: ${currentCombo.combo}`;
      if (timeLeft <= 5 && timeLeft > 0) sfx("tick");
      if (timeLeft <= 0) {
        clearInterval(roundTimer);
        sfx("explode");
        if (activeSeat) {
          activeSeat.hearts--;
          if (activeSeat.hearts <= 0) activeSeat.alive = false;
          activeSeat.word = "💥";
        }
        renderSeats();
        checkWinner();
        if (playing) setTimeout(resetRound, 1100);
      }
    }, 1000);
  };

  const scheduleBots = () => {
    clearBotTimers();
    bots.forEach(bot => {
      if (!bot.alive) return;
      const prof = BOT_PROFILES[bot.cefr] || BOT_PROFILES["HIGH B1"];
      const delaySec = prof.reaction[0] + Math.random() * (prof.reaction[1] - prof.reaction[0]);
      bot.timer = setTimeout(() => {
        if (!playing || !bot.alive || !currentCombo) return;
        const candidates = wordsContaining(currentCombo.combo, prof.maxWordLen);
        const scarcityFactor = candidates.length ? Math.min(1, candidates.length / 5) : 0;
        const effectiveAccuracy = prof.accuracy * scarcityFactor;
        if (candidates.length && Math.random() <= effectiveAccuracy) {
          candidates.sort((a, b) => prof.maxWordLen <= 6 ? a.length - b.length : b.length - a.length);
          const chosen = candidates[Math.floor(Math.random() * Math.min(candidates.length, 8))];
          bot.word = chosen;
          renderSeats();
          sfx("good");
          if (bot === activeSeat) {
            roundScore++;
            awardXP(4, { silent: true });
            clearInterval(roundTimer);
            playing = false;
            setTimeout(resetRound, 600);
          }
        } else {
          bot.word = "…";
          if (bot === activeSeat) {
            bot.hearts--;
            if (bot.hearts <= 0) bot.alive = false;
            renderSeats();
            sfx("bad");
            clearInterval(roundTimer);
            playing = false;
            checkWinner();
            if (playing) setTimeout(resetRound, 900);
          }
        }
      }, delaySec * 1000);
    });
  };

  const checkWinner = () => {
    const alive = [...bots, player].filter(p => p.alive);
    if (alive.length <= 1) {
      playing = false;
      clearInterval(roundTimer);
      clearBotTimers();
      const winner = alive[0];
      sfx("stamp");
      feedbackEl.textContent = winner && winner === player
        ? "🏆 You won the arena!"
        : `💀 ${winner ? winner.name + " (" + winner.cefr + ") won the arena." : "Game over."}`;
      if (winner === player) recordBest(`bomb-party:standard:${activeDiff}`, roundScore);
      btn("Play again", runBombParty, "primary", shell);
    }
  };

  const submitPlayer = () => {
    if (!playing || !player.alive || activeSeat !== player || !currentCombo) return;
    const val = input.value.trim().toLowerCase().replace(/[^a-z]/g, "");
    if (!val) return;
    const comboLower = currentCombo.combo.toLowerCase();
    if (val.length < comboLower.length + 1 || !val.includes(comboLower) || !BOMB_WORDS.has(val)) {
      player.word = "❌";
      renderSeats();
      player.hearts--;
      if (player.hearts <= 0) player.alive = false;
      sfx("bad");
      clearInterval(roundTimer);
      playing = false;
      checkWinner();
      if (playing) setTimeout(resetRound, 900);
      return;
    }
    player.word = val;
    renderSeats();
    roundScore++;
    awardXP(5, { silent: true });
    sfx("defuse");
    clearInterval(roundTimer);
    playing = false;
    setTimeout(resetRound, 650);
  };

  input.addEventListener("keydown", e => { if (e.key === "Enter") submitPlayer(); });
  submitBtn.onclick = submitPlayer;

  resetRound();
}

const GAMES = [
  { id: "word-twins", title: "Word Twins", lane: "lexis", laneLabel: "Lexis", blurb: "Match formal words to everyday phrasal twins.", run: runWordTwins },
  { id: "sentence-rescue", title: "Sentence Rescue", lane: "lexis", laneLabel: "Flow", blurb: "Join ideas with the right linker — contrast, cause, or condition.", run: runSentenceRescue },
  { id: "grammar-drill", title: "Grammar Drill", lane: "grammar", laneLabel: "Grammar", blurb: "TOEFL-style agreement, tense, and error-spotting drills.", run: runGrammarDrill },
  { id: "paragraph-desk", title: "Paragraph Desk", lane: "discourse", laneLabel: "Structure", blurb: "Order a paragraph and cut the off-topic sentence.", run: runParagraphDesk },
  { id: "evidence-hunter", title: "Evidence Hunter", lane: "discourse", laneLabel: "Reading", blurb: "Answer the inference question and tap the proof line.", run: runEvidenceHunter },
  { id: "writing-studio", title: "Writing Studio", lane: "discourse", laneLabel: "Writing", blurb: "Fix weak sentences, then draft your own paragraph.", run: runWritingStudio },
  { id: "survival-trip", title: "Survival Trip", lane: "functional", laneLabel: "Situational", blurb: "Real travel situations — pick the reply that works.", run: runSurvivalTrip },
  { id: "form-lab", title: "Form Lab", lane: "grammar", laneLabel: "Word Forms", blurb: "Pick the right noun, verb, adjective, or participle.", run: runFormLab },
  { id: "tense-lab", title: "Tense Lab", lane: "grammar", laneLabel: "12 Tenses", blurb: "Fill the gap, then name the tense.", run: runTenseLab },
  { id: "bomb-party", title: "Bomb Party", lane: "functional", laneLabel: "Speed", blurb: "4-seat radial arena vs CEFR-ranked bots — defuse the combo first.", run: runBombParty }
];

function startGameInstant(gameId) {
  clearTimers();
  activeGameId = gameId; activeMode = "standard"; activeDiff = "normal";
  const g = GAMES.find(x => x.id === gameId);
  if (!g) return;
  const mp = $("modePicker");
  if (mp) {
    mp.querySelectorAll("[data-mode]").forEach(m => m.classList.toggle("primary", m.dataset.mode === "standard"));
    const typeBtn = mp.querySelector('[data-mode="typeit"]');
    if (typeBtn) typeBtn.style.display = gameId === "word-twins" ? "" : "none";
  }
  $("activeTitle").textContent = g.title + (activeLevel !== "All" ? " · " + activeLevel : "");
  $("xpToast").textContent = "";
  $("homeView").hidden = true; $("floatControls").hidden = true; $("playView").hidden = false;
  $("difficultyView").hidden = true; $("stage").hidden = false;
  try { localStorage.setItem(FIRST_RUN_KEY, "1"); } catch (e) {}
  g.run();
}

function quickPlay() {
  clearTimers();
  activeGameId = "quick-play"; activeMode = "standard"; activeDiff = "normal";
  const mix = [];
  ["word-twins", "sentence-rescue", "grammar-drill", "form-lab", "survival-trip", "tense-lab"].forEach(id => {
    try {
      const p = poolForGame(id);
      if (Array.isArray(p) && p.length) shuf(p).slice(0, 2).forEach(q => mix.push(q));
    } catch (err) {}
  });
  if (!mix.length) { alert("No questions available for Quick Play."); return; }
  $("activeTitle").textContent = "Quick Play" + (activeLevel !== "All" ? " · " + activeLevel : "");
  $("xpToast").textContent = "";
  $("homeView").hidden = true; $("floatControls").hidden = true; $("playView").hidden = false;
  $("difficultyView").hidden = true; $("stage").hidden = false;
  try { localStorage.setItem(FIRST_RUN_KEY, "1"); } catch (e) {}
  runQuiz({ items: mix, heartsStart: heartsForDiff(), label: "Quick Play" });
}
window.quickPlay = quickPlay;

function renderHomeList() {
  const list = $("gameList");
  if (!list) return;
  list.innerHTML = "";
  const vaultItems = getVaultItems();
  if (vaultItems.length) {
    const li = el("li", "", "", list); li.dataset.lane = "vault";
    const b = el("button", "", "", li); b.type = "button";
    el("strong", "🧩 Fix My Weak Spots", "", b);
    el("span", "Clear misses twice.", "", b);
    el("em", vaultItems.length + " queued", "", b);
    b.onclick = () => {
      clearTimers(); activeGameId = "weak-spots"; activeMode = "standard"; activeDiff = "normal";
      $("activeTitle").textContent = "Weak-Spot Vault"; $("xpToast").textContent = "";
      $("homeView").hidden = true; $("floatControls").hidden = true; $("playView").hidden = false;
      $("difficultyView").hidden = true; $("stage").hidden = false;
      runQuiz({ items: vaultItems, heartsStart: heartsForDiff(), label: "Weak-Spot Vault", isRetry: true });
      const hintWrap = el("div", "", "", $("stage"));
      vaultItems.slice(0, 2).forEach(item => renderLessonCard(item, hintWrap, true));
    };
  }
  GAMES.forEach(g => {
    const li = el("li", "", "", list); li.dataset.lane = g.lane || "grammar";
    const b = el("button", "", "", li); b.type = "button";
    const xp = passport.games[g.id] || 0;
    const bestStd = (passport.bests && passport.bests[`${g.id}:standard:${activeDiff}`]) || 0;
    const bestAtk = (passport.bests && passport.bests[`${g.id}:attack:${activeDiff}`]) || 0;
    const bestTag = (bestStd || bestAtk) ? ` · Best ${Math.max(bestStd, bestAtk)}` : "";
    const top = el("div", "", "", b);
    el("small", g.laneLabel || "Practice", "lane-pill", top);
    el("strong", g.title, "", top);
    el("span", g.blurb, "", top);
    const levelTag = activeLevel !== "All" ? ` · ${activeLevel}` : "";
    el("em", (xp >= 50 ? "✅ Stamped · " + xp + " XP" : xp + " / 50 XP to stamp") + bestTag + levelTag, "", b);
    b.onclick = () => startGameInstant(g.id);
  });
}

$("quickPlayBtn").onclick = quickPlay;
$("backHome").onclick = () => { clearTimers(); activeGameId = null; $("playView").hidden = true; $("homeView").hidden = false; $("floatControls").hidden = false; renderPassport(); renderHomeList(); };
$("optionsBtn").onclick = () => {
  const dv = $("difficultyView"), st = $("stage");
  dv.hidden = false; st.hidden = true;
  dv.scrollIntoView({ behavior: "smooth", block: "start" });
};
$("closeOptionsBtn").onclick = () => {
  const dv = $("difficultyView"), st = $("stage");
  dv.hidden = true; st.hidden = false;
};
$("modePicker").addEventListener("click", e => {
  const m = e.target.closest("[data-mode]"); if (!m) return;
  activeMode = m.dataset.mode;
  $("modePicker").querySelectorAll("[data-mode]").forEach(b => b.classList.toggle("primary", b === m));
});
$("difficultyView").addEventListener("click", e => {
  const b = e.target.closest("[data-diff]"); if (!b) return;
  activeDiff = b.dataset.diff;
  if (activeMode === "typeit" && activeGameId !== "word-twins") activeMode = "standard";
  const g = GAMES.find(x => x.id === activeGameId); if (!g) return;
  $("difficultyView").hidden = true; $("stage").hidden = false; g.run();
});
if ($("diffRecordsBtn")) $("diffRecordsBtn").onclick = () => { $("difficultyView").hidden = true; $("stage").hidden = false; showGrammarRecords(); };

/* ===== BOOT (wrapped so it never dies silently) ===== */
function bootApp() {
  try {
    if (!localStorage.getItem(FIRST_RUN_KEY)) $("firstRunHint").hidden = false;
  } catch (e) {}
  try {
    renderLevelFilter();
    renderPassport();
    renderHomeList();
    bindTitleSecret();
  } catch (err) {
    console.error("Boot error:", err);
    const list = $("gameList");
    if (list) {
      list.innerHTML = `<li style="grid-column:1/-1;padding:12px;border:2px solid #a62626;border-radius:12px;color:#a62626">
        ⚠️ Failed to load games: ${err.message}. Check that all question .js files are present.
      </li>`;
    }
  }
}
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootApp);
} else {
  bootApp();
}
