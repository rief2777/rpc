/* Skill estimates built from every answer, across sessions. */
const EVIDENCE_MAX = 200;      // answers kept per skill
const HALF_LIFE = 40;          // an answer counts half as much after 40 newer ones
const REPEAT_WEIGHT = 0.25;    // a question answered before counts a quarter
const MIN_EVIDENCE = 8;        // weighted answers needed before showing a level
const MIN_SUPPORT = 3;         // different new questions right before a level is shown
const BANDS = ["A1-A2", "B1-B2", "C1-C2"];
const bandIndex = t => t < 1.35 ? 0 : t < 2 ? 1 : 2;

const itemId = q => {
  const s = `${q.sub || ""}|${q.prompt}|${q.answer}`;
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0;
  return h.toString(36);
};

function skillOfGame(gameId) {
  const skill = SKILL_META.find(s => s.ids.includes(gameId));
  return skill ? skill.key : null;
}

function recordEvidence(gameId, q, chance, ok) {
  // Quick Play and Vault items remember which game they came from.
  const source = q.game || (q.vaultKey || "").split("::")[0] || gameId;
  const key = skillOfGame(source) || skillOfGame(gameId);
  if (!key) return;
  passport.evidence = passport.evidence || {};
  passport.answered = passport.answered || {};
  const id = itemId(q);
  const list = passport.evidence[key] || [];
  list.push({ id, b: estimateDifficulty(q), c: chance, ok: ok ? 1 : 0, first: passport.answered[id] ? 0 : 1 });
  passport.answered[id] = 1;
  passport.evidence[key] = list.slice(-EVIDENCE_MAX);
  savePassport();
}

function skillEstimate(key) {
  const list = (passport.evidence || {})[key] || [];
  if (!list.length) return null;
  const rows = list.map((r, i) => ({ ...r, w: Math.pow(0.5, (list.length - 1 - i) / HALF_LIFE) * (r.first ? 1 : REPEAT_WEIGHT) }));
  const total = rows.reduce((s, r) => s + r.w, 0);
  const accuracy = rows.reduce((s, r) => s + r.w * r.ok, 0) / total;

  // Posterior over ability, same guessing model as the adaptive picker.
  const mass = [0, 0, 0];
  const grid = Array.from({ length: 45 }, (_, i) => 0.5 + i * 0.05);
  const logs = grid.map(t => rows.reduce((sum, r) => {
    const p = r.c + (1 - r.c) / (1 + Math.exp(-2.5 * (t - r.b)));
    return sum + r.w * Math.log(r.ok ? p : 1 - p);
  }, -((t - 1.6) ** 2) / (2 * 0.7 ** 2)));
  const max = Math.max(...logs);
  grid.forEach((t, i) => { mass[bandIndex(t)] += Math.exp(logs[i] - max); });
  const sum = mass[0] + mass[1] + mass[2];
  let band = mass.indexOf(Math.max(...mass));

  // A level needs correct answers to different new questions at that level or above.
  const supported = level => new Set(rows.filter(r => r.ok && r.first && bandIndex(r.b) >= level).map(r => r.id)).size >= MIN_SUPPORT;
  let limited = false;
  while (band > 0 && !supported(band)) { band--; limited = true; }

  const p = mass[band] / sum;
  return {
    count: list.length,
    accuracy,
    enough: total >= MIN_EVIDENCE,
    band: BANDS[band],
    limited,
    confidence: limited ? "low" : p >= 0.85 && total >= 30 ? "high" : p >= 0.6 ? "moderate" : "low"
  };
}

function estimateBadge(e) {
  if (!e) return "Not tested yet";
  if (!e.enough) return `Gathering data (${e.count} answer${e.count === 1 ? "" : "s"})`;
  if (e.limited || e.confidence === "low") return `Early estimate: ${e.band} (provisional)`;
  if (e.confidence === "moderate") return `Estimate: ${e.band} (moderate confidence)`;
  return `Estimate: ${e.band} (high confidence)`;
}

function estimateCaption(e) {
  if (!e || !e.enough) return "";
  if (e.limited) return `Based on ${e.count} recent answers · try more new questions`;
  if (e.confidence === "low") return `Based on ${e.count} recent answers · provisional`;
  return `Based on ${e.count} recent answers`;
}

function describeEstimate(key) {
  const e = skillEstimate(key);
  if (!e) return "Not tested yet";
  if (!e.enough) return `Gathering data (${e.count} answer${e.count === 1 ? "" : "s"})`;
  return estimateBadge(e);
}