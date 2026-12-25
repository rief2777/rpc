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
const norm = s => String(s ?? "").trim().toLowerCase().replace(/\s+/g, " ");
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

/* ----- Theme: Cream (Light) vs Blackout (Dark) ----- */
const THEME_KEY = "riefcourse-theme";
function applyTheme(t) {
 document.documentElement.setAttribute("data-theme", t);
 const label = t === "dark" ? "☀️ Cream" : "🌑 Blackout";
 $("homeThemeBtn").textContent = label;
 $("barThemeBtn").textContent = label;
 try { localStorage.setItem(THEME_KEY, t); } catch (e) {}
}
const toggleTheme = () => applyTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
$("homeThemeBtn").onclick = toggleTheme;
$("barThemeBtn").onclick = toggleTheme;
try { applyTheme(localStorage.getItem(THEME_KEY) || "light"); } catch (e) { applyTheme("light"); }

/* ----- Background Music (bgm.mp3) ----- */
const bgm = $("bgm");
let musicOn = false;
bgm.volume = 0.4;
$("musicBtn").onclick = async () => {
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

/* ----- Sound Effects ----- */
let sfxMuted = false, audioCtx;
try { sfxMuted = localStorage.getItem("riefcourse-mute") === "1"; } catch (e) {}
const updateSfxLabel = () => { $("sfxBtn").textContent = sfxMuted ? "🔕 SFX Off" : "🔔 SFX On"; };
$("sfxBtn").onclick = () => {
 sfxMuted = !sfxMuted;
 try { localStorage.setItem("riefcourse-mute", sfxMuted ? "1" : "0"); } catch (e) {}
 updateSfxLabel();
};
updateSfxLabel();

function sfx(kind) {
 if (sfxMuted) return;
 try {
 audioCtx = audioCtx || new AudioContext();
 audioCtx.resume();
 const tone = (f, start, len, type) => {
 const o = audioCtx.createOscillator(), g = audioCtx.createGain(), t = audioCtx.currentTime + start;
 o.type = type; o.frequency.value = f;
 g.gain.setValueAtTime(0.1, t);
 g.gain.exponentialRampToValueAtTime(0.001, t + len);
 o.connect(g).connect(audioCtx.destination);
 o.start(t); o.stop(t + len);
 };
 if (kind === "good") { tone(660, 0, 0.12, "sine"); tone(990, 0.09, 0.18, "sine"); }
 else if (kind === "bad") { tone(170, 0, 0.25, "sawtooth"); }
 else { [523, 659, 784].forEach((f, i) => tone(f, i * 0.09, 0.2, "triangle")); }
 } catch (e) {}
}

/* ----- Just-in-Time Remediation (window.LESSON_BANK) ----- */
const L = window.LESSON_BANK || {};

function lessonCodeFor(q) {
 if (q && q.lesson && L[q.lesson]) return q.lesson;
 const text = `${q?.prompt || ""} ${q?.sub || ""} ${q?.why || ""}`.toLowerCase();
 if (text.includes("sfl ideational") || text.includes("transitivity") || text.includes("process")) return "SFL-ID-01";
 if (text.includes("sfl interpersonal") || text.includes("modality") || text.includes("mood")) return "SFL-IP-01";
 if (text.includes("sfl textual") || text.includes("theme")) return "SFL-TX-01";
 if (activeGameId === "survival-trip") return text.includes("mind") || text.includes("reactivate") ? "PRAG-02" : "PRAG-01";
 if (activeGameId === "form-lab") return text.includes("sound") || text.includes("smell") || text.includes("linking") ? "F-01" : "F-02";
 if (text.includes("future perfect") || text.includes("will have")) return "T-02";
 if (text.includes("past perfect progressive") || text.includes("had been")) return "T-04";
 if (text.includes("past perfect") || text.includes("had left") || text.includes("had sold")) return "T-01";
 if (text.includes("present perfect")) return "T-03";
 if (text.includes("by the time") && text.includes("will")) return "T-06";
 if (text.includes("number of")) return "A-02";
 if (text.includes("head noun") || text.includes("along with") || text.includes("list of") || text.includes("each")) return "A-01";
 if (text.includes("subjunctive") || text.includes("essential that") || text.includes("demanded that")) return "M-01";
 if (text.includes("inversion") || text.includes("rarely") || text.includes("not only") || text.includes("scarcely") || text.includes("no sooner") || text.includes("hardly")) return "I-01";
 if (text.includes("conditional") || text.includes("had i ") || text.includes("were i ")) return "C-01";
 return null;
}

function renderLessonCard(q, parent, compact = false) {
 const code = lessonCodeFor(q);
 const entry = code ? L[code] : null;
 if (!entry) return;
 const box = el("div", "", "slot", parent);
 const cues = Array.isArray(entry.payAttentionTo) ? entry.payAttentionTo.map(c => `${c}
`).join("") : "";
 const exTrap = entry.example?.trap ? `

Trap: ${entry.example.trap}` : "";
 const exFix = entry.example?.fix ? `

Fix: ${entry.example.fix}` : "";
 box.innerHTML =
 ` **Micro-lesson · ${entry.code} · ${entry.title}** ` +
 `

${entry.area || "Practice"}

` +
 `

${entry.rule}

` +
 (compact ? "" : `

${entry.mistakeCue || ""}

`) +
 (!compact && cues ? `

${cues}

` : "") +
 (exTrap || exFix ? `

${exTrap}${exFix}

` : "");
}

function showGrammarRecords() {
 clearTimers();
 const stage = $("stage");
 stage.innerHTML = "";
 const recs = D.grammarRecords || [];
 el("h2", "Grammar Records", "", stage);
 el("p", "Quick diagnostic codes for tenses, agreement, mood, and inversion.", "muted", stage);
 if (!recs.length) {
 el("p", "No grammar records loaded yet.", "muted", stage);
 } else {
 recs.forEach(([code, area, rule, trap, fix]) => {
 const box = el("div", "", "slot", stage);
 box.innerHTML = ` **${code} · ${area} — ${rule}**

Trap: ${trap}

Fix: ${fix}`;
 });
 }
 btn("Back to game", () => {
 const g = GAMES.find(x => x.id === activeGameId);
 if (g) {
 $("difficultyView").hidden = true;
 stage.hidden = false;
 g.run();
 } else {
 $("backHome").click();
 }
 }, "primary", stage);
}

/* ----- Learning Passport ----- */
const PASS_KEY = "riefcourse-passport";
let passport = { xp: 0, games: {}, bests: {}, streak: 0, bestStreak: 0, vault: {} };
try {
 const saved = JSON.parse(localStorage.getItem(PASS_KEY));
 if (saved && saved.games) {
 const migratedVault = {};
 Object.entries(saved.vault || {}).forEach(([k, v]) => {
 if (v && v.item) {
 const gid = k.split("::")[0];
 migratedVault[vaultKeyFor(gid, v.item)] = v;
 } else {
 migratedVault[k] = v;
 }
 });
 passport = {
 xp: saved.xp || 0,
 games: saved.games || {},
 bests: saved.bests || {},
 streak: saved.streak || 0,
 bestStreak: saved.bestStreak || 0,
 vault: migratedVault
 };
 }
} catch (e) {}
const savePassport = () => { try { localStorage.setItem(PASS_KEY, JSON.stringify(passport)); } catch (e) {} };

let activeGameId = null, activeDiff = "normal", activeMode = "standard";
let sessionTimer = null, elapsedTimer = null, elapsedSecs = 0;

function clearTimers() {
 clearInterval(sessionTimer); sessionTimer = null;
 clearInterval(elapsedTimer); elapsedTimer = null;
}
const fmtTime = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

const xpGain = () => ({ easy: 8, normal: 10, hard: 15 }[activeDiff] || 10);
const heartsForDiff = () => ({ easy: 6, normal: 4, hard: 3 }[activeDiff] || 4);
const attackSecondsForDiff = () => ({ easy: 20, normal: 15, hard: 10 }[activeDiff] || 15);

function awardXP(amount = xpGain()) {
 if (!activeGameId || amount <= 0) return;
 passport.streak = (passport.streak || 0) + 1;
 if (passport.streak > (passport.bestStreak || 0)) passport.bestStreak = passport.streak;
 const bonus = passport.streak >= 5 ? Math.round(amount * 0.25) : 0;
 const total = amount + bonus;
 passport.xp += total;
 passport.games[activeGameId] = (passport.games[activeGameId] || 0) + total;
 savePassport();
 $("xpToast").textContent = bonus ? `+${amount} +${bonus}🔥 XP (${passport.streak}x)` : `+${amount} XP (${passport.streak}x)`;
 sfx("good");
}
function breakStreak() {
 passport.streak = 0;
 savePassport();
}

/* Vault keys include the answer so identical prompts from different games never collide. */
function vaultKeyFor(gameId, q) {
 return `${gameId || "misc"}::${q.prompt}::${q.answer}`;
}
const vaultKey = q => vaultKeyFor(activeGameId, q);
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
function getVaultItems() {
 if (!passport.vault) return [];
 return Object.values(passport.vault).map(v => v.item).filter(Boolean);
}
async function copyText(text, buttonEl) {
 try {
 await navigator.clipboard.writeText(text);
 if (buttonEl) {
 const orig = buttonEl.textContent;
 buttonEl.textContent = "Copied!";
 setTimeout(() => { buttonEl.textContent = orig; }, 1600);
 }
 } catch (e) {
 if (buttonEl) buttonEl.textContent = "Copy failed";
 }
}

function recordBest(key, score) {
 passport.bests = passport.bests || {};
 const prev = passport.bests[key] || 0;
 if (score > prev) {
 passport.bests[key] = score;
 savePassport();
 return true;
 }
 return false;
}

/* Merge two {key: number} maps, keeping the higher value per key. */
function maxMerge(a, b) {
 const out = { ...(a || {}) };
 Object.entries(b || {}).forEach(([k, v]) => {
 out[k] = Math.max(out[k] || 0, Number(v) || 0);
 });
 return out;
}

function renderPassport() {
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
 const card = $("passportCard");
 card.innerHTML =
 ` **Your learning passport**

` +
 `Earn 50 XP in a game to stamp that stop.

` +
 `Level ${level} · ${passport.xp} XP · 🔥 Best ${passport.bestStreak || 0} · 🧩 Vault ${getVaultItems().length} · ${stamps} of 9 stamps` +
 `` +
 badges.map(([label, ok]) =>
 `${label}${ok ? "" : " (locked)"}`
 ).join("") +
 `

` +
`Saved in this browser.` +
`` +
`` +
`` +
`` +
`

`;
 $("exportPass").onclick = () => {
 const payload = JSON.stringify(passport);
 copyText(payload, $("exportPass"));
 };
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
 vault: { ...(passport.vault || {}), ...(parsed.vault || {}) }
 };
 savePassport();
 renderPassport();
 renderHomeList();
 }
 } catch (e) {}
 };
 $("recordsHomeBtn").onclick = () => {
 clearTimers();
 activeGameId = "grammar-drill";
 $("activeTitle").textContent = "Grammar Records";
 $("xpToast").textContent = "";
 $("homeView").hidden = true;
 $("floatControls").hidden = true;
 $("playView").hidden = false;
 $("difficultyView").hidden = true;
 $("stage").hidden = false;
 showGrammarRecords();
 };
 $("resetPass").onclick = () => {
 if (card.dataset.sure) {
 passport = { xp: 0, games: {}, bests: {}, streak: 0, bestStreak: 0, vault: {} };
 delete card.dataset.sure;
 savePassport();
 renderPassport();
 renderHomeList();
 } else {
 card.dataset.sure = "1";
 $("resetPass").textContent = "Tap again to erase";
 const disarm = e => {
 if (e.target.closest("#resetPass")) return;
 delete card.dataset.sure;
 $("resetPass").textContent = "Reset passport";
 card.removeEventListener("click", disarm);
 };
 card.addEventListener("click", disarm);
 }
 };
}

/* ----- Build Quiz Pool for Any Game (including Time Attack) ----- */
function poolForGame(id) {
 if (id === "word-twins") {
 const pairs = D.wordTwins || [];
 const allTwins = pairs.map(p => p[1]);
 return pairs.map(([hard, twin, why]) => ({
 prompt: hard,
 sub: "Pick the everyday phrasal verb twin.",
 answer: twin,
 options: [twin, ...shuf(allTwins.filter(t => t !== twin)).slice(0, 3)],
 why: `${hard} = ${twin}. ${why}`
 }));
 }
 if (id === "sentence-rescue") return D.sentenceRescue || [];
 if (id === "grammar-drill") return D.grammarDrill || [];
 if (id === "survival-trip") return D.survivalTrip || [];
 if (id === "form-lab") return D.formLab || [];
 if (id === "tense-lab") {
 const items = D.tenseLab || [];
 const allTenses = [...new Set(items.map(x => x.tense).filter(Boolean))];
 const idDrills = items.filter(x => x.tense).map(x => ({
 prompt: x.prompt.replace("___", `[${x.answer}]`),
 sub: "Which Azar tense label matches this sentence?",
 answer: x.tense,
 options: [x.tense, ...shuf(allTenses.filter(t => t !== x.tense)).slice(0, 3)],
 why: x.why
 }));
 return [...items, ...idDrills];
 }
 if (id === "paragraph-desk") {
 return (D.paragraphDesk || []).map(t => ({
 prompt: t.task,
 sub: "Which sentence is OFF TOPIC (does not belong)?",
 answer: t.extra,
 options: [t.extra, ...t.order],
 why: t.why
 }));
 }
 if (id === "evidence-hunter") {
 return (D.evidenceHunter || []).map(c => ({
 prompt: c.q,
 sub: c.lines.join(" "),
 answer: c.ans,
 options: c.opts,
 why: `${c.why} Evidence: "${c.lines[c.proof]}"`
 }));
 }
 if (id === "writing-studio") {
 const prompts = D.writingStudio || [];
 return prompts.map(([lvl, title, task]) => {
 const choices = shuf(prompts.filter(x => x[1] !== title)).slice(0, 2).map(x => `${x[0]}: ${x[1]}`);
 const right = `${lvl}: ${title}`;
 return {
 prompt: task,
 sub: "Which unit matches this writing prompt?",
 answer: right,
 options: [right, ...choices],
 why: `This belongs to ${right}.`
 };
 });
 }
 return [];
}

/* ----- Shared Quiz Engine (Standard Timer + Time Attack + Type It) ----- */
function runQuiz({ items, heartsStart, label, isRetry = false }) {
 clearTimers();
 const stage = $("stage");
 const isAttack = activeMode === "attack";
 const isType = activeMode === "typeit";
 let list = isRetry ? [...items] : shuf(items), idx = 0, score = 0, hearts = heartsStart, left = attackSecondsForDiff(), missed = [];
 elapsedSecs = 0;

 const finish = reason => {
 clearTimers();
 sfx("stamp");
 const bestKey = `${activeGameId}:${activeMode}:${activeDiff}`;
 const isNewBest = !isRetry && recordBest(bestKey, score);
 const bestVal = (passport.bests && passport.bests[bestKey]) || score;
 stage.innerHTML = "";
 el("p", reason, "big", stage);
 el("p", `Score: ${score}${isAttack ? " points" : " / " + list.length} · Best: ${bestVal}${isNewBest ? " ✨" : ""} · Time: ${fmtTime(elapsedSecs)}`, "", stage);
 if (missed.length) {
 const seenCodes = new Set();
 const uniqueMissed = missed.filter(m => {
 const c = lessonCodeFor(m) || m.prompt;
 if (seenCodes.has(c)) return false;
 seenCodes.add(c);
 return true;
 }).slice(0, 3);
 uniqueMissed.forEach(m => renderLessonCard(m, stage, true));
 btn(`Retry missed (${missed.length})`, () => runQuiz({ items: missed, heartsStart: heartsForDiff(), label: label + " · Review", isRetry: true }), "primary", stage);
 }
 const shareText = [
 `Riefcourse Proficiency Corner — ${label}`,
 `Mode: ${isAttack ? "Time Attack" : isType ? "Type It" : "Standard"} (${activeDiff})`,
 `Score: ${score}${isAttack ? " pts" : " / " + list.length} · Best: ${bestVal} · Time: ${fmtTime(elapsedSecs)}`,
 `Passport: Lv.${Math.floor(passport.xp / 100) + 1} (${passport.xp} XP · 🔥${passport.bestStreak || 0})`
 ].join("\n");
 const copyBtn = btn("Copy score", () => copyText(shareText, copyBtn), "", stage);
 if (activeGameId === "grammar-drill" || activeGameId === "tense-lab") {
 btn("📘 Grammar records", showGrammarRecords, "", stage);
 }
 btn("Play again", () => runQuiz({ items, heartsStart, label }), missed.length ? "" : "primary", stage);
 };

 if (isAttack) {
 sessionTimer = setInterval(() => {
 left--;
 const tEl = stage.querySelector("[data-timer]");
 if (tEl) tEl.textContent = fmtTime(Math.max(0, left));
 if (left <= 0) {
 hearts--;
 breakStreak();
 if (list[idx]) { missed.push(list[idx]); addToVault(list[idx]); }
 sfx("bad");
 if (hearts <= 0) finish("Out of hearts!");
 else { idx++; step(); }
 }
 }, 1000);
 } else {
 elapsedTimer = setInterval(() => {
 elapsedSecs++;
 const tEl = stage.querySelector("[data-timer]");
 if (tEl) tEl.textContent = fmtTime(elapsedSecs);
 }, 1000);
 }

 const step = () => {
 stage.innerHTML = "";
 if (!isAttack && (hearts <= 0 || idx >= list.length)) {
 return finish(hearts <= 0 ? "Out of hearts!" : "Session complete!");
 }
 if (isAttack && hearts <= 0) return finish("Out of hearts!");
 if (isAttack && idx >= list.length) { list = shuf(items); idx = 0; }

 if (isAttack) left = attackSecondsForDiff();
 const q = list[idx];
 const stat = el("div", "", "stat", stage);
 stat.innerHTML = `${label} · ⏱️ <span data-timer>${fmtTime(isAttack ? left : elapsedSecs)}</span> · ${"❤️".repeat(hearts)} · ⭐ ${score} · ${idx + 1}/${list.length}`;
 const prog = el("progress", "", "", stage);
 prog.max = list.length || 1;
 prog.value = idx;
 el("p", q.prompt, "big", stage);
 if (q.sub) el("p", q.sub, "muted", stage);
 const grid = el("div", "", "opt-grid", stage);
 const resolve = raw => {
 const ok = norm(raw) === norm(q.answer);
 if (isAttack) {
 if (ok) { score++; markVaultClean(q); awardXP(); }
 else { hearts--; breakStreak(); missed.push(q); addToVault(q); sfx("bad"); }
 idx++;
 step();
 return;
 }
 stage.innerHTML = "";
 if (ok) { score++; markVaultClean(q); awardXP(); }
 else { hearts--; breakStreak(); missed.push(q); addToVault(q); sfx("bad"); }
 el("p", ok ? "Correct!" : `Not quite — answer: ${q.answer}`, "big", stage);
 if (q.why) el("p", q.why, "muted", stage);
 if (!ok) renderLessonCard(q, stage, false);
 btn(idx + 1 < list.length && hearts > 0 ? "Next" : "See results", () => { idx++; step(); }, "primary", stage);
 };
 if (isType) {
 const input = el("input", "", "", stage);
 input.type = "text";
 input.placeholder = "Type the answer, then press Enter…";
 input.setAttribute("aria-label", "Your answer");
 input.autocomplete = "off";
 input.spellcheck = false;
 const submit = btn("Check", () => { if (input.value.trim()) resolve(input.value); }, "primary", stage);
 input.addEventListener("keydown", e => { if (e.key === "Enter") submit.click(); });
 setTimeout(() => input.focus(), 50);
 } else {
 shuf(q.options).forEach(opt => btn(opt, () => resolve(opt), "", grid));
 }
 };
 step();
}

/* ----- Games ----- */
const runWordTwins = () => runQuiz({ items: poolForGame("word-twins"), heartsStart: heartsForDiff(), label: activeMode === "typeit" ? "Word Twins · Type It" : "Word Twins" });
const runSentenceRescue = () => runQuiz({ items: poolForGame("sentence-rescue"), heartsStart: heartsForDiff(), label: "Sentence Rescue" });
const runGrammarDrill = () => runQuiz({ items: poolForGame("grammar-drill"), heartsStart: heartsForDiff(), label: "Grammar Drill" });
const runSurvivalTrip = () => runQuiz({ items: poolForGame("survival-trip"), heartsStart: heartsForDiff(), label: "Survival Trip" });
const runFormLab = () => runQuiz({ items: poolForGame("form-lab"), heartsStart: heartsForDiff(), label: "Form Lab" });

function runParagraphDesk() {
 if (activeMode === "attack") {
 return runQuiz({ items: poolForGame("paragraph-des
