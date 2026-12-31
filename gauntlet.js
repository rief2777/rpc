/* Gauntlet: 5 stages of 6 mixed questions, harder each stage, with shared lives. */
(() => {
  const STAGES = [
    { name: "Warm-up", levels: ["A1-A2"] },
    { name: "Climb", levels: ["A1-A2", "B1-B2"] },
    { name: "Deep water", levels: ["B1-B2"] },
    { name: "Pressure", levels: ["B1-B2", "C1-C2"] },
    { name: "Final gate", levels: ["C1-C2"] }
  ];
  const BANKS = ["grammarDrill", "formLab", "tenseLab", "sentenceRescue", "survivalTrip"];
  // Which game each bank belongs to, so answers count toward the right skill.
  const GAME_OF = { grammarDrill: "grammar-drill", formLab: "form-lab", tenseLab: "tense-lab", sentenceRescue: "sentence-rescue", survivalTrip: "survival-trip" };
  const PER_STAGE = 6, MAX_LIVES = 5;
  const BEST = "riefcourse-gauntlet-best";
  const readBest = () => { try { return Number(localStorage.getItem(BEST)) || 0; } catch (e) { return 0; } };
  const wide = "display:block;width:100%;margin:8px 0;";

  function open() {
    clearTimers();
    activeGameId = "gauntlet";
    $("homeView").hidden = true;
    $("floatControls").hidden = true;
    $("playView").hidden = false;
    $("activeTitle").textContent = "Gauntlet";
    const stage = $("stage");
    stage.hidden = false;
    stage.innerHTML = "";
    window.scrollTo(0, 0);
    return stage;
  }
  const big = (label, fn, cls, parent) => { const b = btn(label, fn, cls, parent); b.style.cssText = wide; return b; };

  function intro() {
    const view = open();
    el("h2", "The Gauntlet", "", view);
    el("p", `${STAGES.length} stages, ${PER_STAGE} questions each. You have ${MAX_LIVES} lives for the whole run, and get one back after each stage. It takes about 10 to 15 minutes.`, "", view);
    el("p", `Best: ${readBest()} of ${STAGES.length * PER_STAGE} correct`, "muted", view);
    big("Start", run, "primary", view);
  }

  function run() {
    let level = 0, index = 0, lives = MAX_LIVES, score = 0, queue = [];
    const used = new Set();
    const missed = [];

    // Questions for this stage, rotating through the skills so they stay mixed.
    function deal() {
      const { levels } = STAGES[level];
      const pools = shuf(BANKS).map(b => shuf((window.GAME_DATA[b] || []).filter(q => levels.includes(q.level) && q.options && q.answer && !used.has(q.prompt)).map(q => ({ ...q, game: GAME_OF[b] }))));
      queue = [];
      for (let i = 0; queue.length < PER_STAGE && pools.some(p => p.length); i++) {
        const q = pools[i % pools.length].pop();
        if (q && !used.has(q.prompt)) { used.add(q.prompt); queue.push(q); }
      }
      index = 0;
    }

    function ask() {
      const q = queue[index];
      const view = open();
      el("p", `Stage ${level + 1} of ${STAGES.length}: ${STAGES[level].name} · ${index + 1}/${queue.length}`, "muted", view);
      const hearts = el("p", "", "", view);
      const showLives = () => { hearts.textContent = `Lives: ${lives}`; };
      showLives();
      if (q.sub) el("p", q.sub, "muted", view);
      el("p", q.prompt, "big", view);
      const box = el("div", "", "", view);
      let answered = false;
      shuf(q.options).forEach(option => big(option, () => {
        if (answered) return;
        answered = true;
        const ok = option === q.answer;
        recordEvidence(q.game, q, 1 / q.options.length, ok);
        if (ok) { score++; awardXP(); markVaultClean(q); sfx("good"); }
        else { lives--; missed.push(q); addToVault(q); sfx("bad"); }
        showLives();
        box.querySelectorAll("button").forEach(b => { b.disabled = true; });
        el("p", `${ok ? "Correct." : `Not quite. Answer: ${q.answer}`} ${q.why || ""}`, "", view);
        big("Continue", advance, "primary", view);
      }, "", box));
    }

    function advance() {
      if (lives <= 0) return end(false);
      if (++index < queue.length) return ask();
      if (level === STAGES.length - 1) return end(true);
      const healed = lives < MAX_LIVES;
      if (healed) lives++;
      const view = open();
      el("h2", `Stage ${level + 1} cleared`, "", view);
      el("p", `${score} correct so far. Lives: ${lives}${healed ? " (+1)" : ""}`, "big", view);
      big(`Next: ${STAGES[level + 1].name}`, () => { level++; deal(); ask(); }, "primary", view);
    }

    function end(won) {
      const best = Math.max(readBest(), score);
      try { localStorage.setItem(BEST, String(best)); } catch (e) {}
      sfx("stamp");
      const view = open();
      el("h2", won ? "You beat the Gauntlet!" : `You reached stage ${level + 1}: ${STAGES[level].name}`, "", view);
      el("p", `${score} correct · Best ${best}`, "big", view);
      if (missed.length) {
        el("h3", "Review your mistakes", "", view);
        missed.forEach(q => el("p", `${q.prompt} → ${q.answer}`, "", view));
      }
      big("Run it again", run, "primary", view);
      big("Home", showHome, "", view);
    }

    deal();
    ask();
  }

  const entry = document.createElement("button");
  entry.type = "button";
  entry.className = "quick-play";
  entry.id = "gauntletBtn";
  entry.innerHTML = `<div>Gauntlet<small>Long play: 5 stages, shared lives</small></div><span aria-hidden="true">→</span>`;
  entry.onclick = intro;
  $("quickPlayBtn")?.after(entry);
})();
