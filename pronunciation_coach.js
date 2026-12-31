/* Pronunciation Coach. Scores listening only; recordings are for self-comparison and never saved or sent. */
(() => {
  // name, mouth tip, word pairs
  const SETS = [
    ["th and t", "For “th”, put your tongue tip lightly between your teeth and let air pass. For “t”, tap behind your top teeth.", [["thin", "tin"], ["three", "tree"], ["thank", "tank"]]],
    ["f and p", "For “f”, touch your bottom lip with your top teeth and blow. For “p”, close both lips, then release.", [["fan", "pan"], ["fine", "pine"], ["coffee", "copy"]]],
    ["sh and s", "For “sh”, round your lips and pull your tongue back a little. For “s”, spread your lips.", [["ship", "sip"], ["she", "see"], ["shore", "sore"]]],
    ["Short and long i", "“Ship” is short and relaxed. “Sheep” is longer, with lips spread.", [["ship", "sheep"], ["live", "leave"], ["fill", "feel"]]],
    ["Final sounds", "Finish the word. The vowel is longer before d and g than before t and k.", [["card", "cart"], ["bag", "back"], ["need", "neat"]]]
  ];
  // word, syllables, stressed syllable (from 0)
  const STRESS = [["photograph", ["pho", "to", "graph"], 0], ["photography", ["pho", "tog", "ra", "phy"], 1], ["photographic", ["pho", "to", "graph", "ic"], 2],
    ["banana", ["ba", "na", "na"], 1], ["hotel", ["ho", "tel"], 1], ["develop", ["de", "vel", "op"], 1], ["vegetable", ["vege", "ta", "ble"], 0], ["economy", ["e", "con", "o", "my"], 1], ["economic", ["e", "co", "nom", "ic"], 2]];

  let stream = null, recorder = null, url = null, visit = 0, limit = null;
  const pick = list => list[Math.floor(Math.random() * list.length)];

  function stop() {
    visit++;
    clearTimeout(limit);
    window.speechSynthesis?.cancel();
    if (recorder && recorder.state !== "inactive") recorder.stop();
    stream?.getTracks().forEach(t => t.stop());
    recorder = stream = null;
    if (url) URL.revokeObjectURL(url);
    url = null;
  }

  function say(word) {
    if (!window.speechSynthesis) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(word);
    const voice = speechSynthesis.getVoices().find(v => /^en[-_](GB|US|AU)/i.test(v.lang));
    if (voice) u.voice = voice;
    u.lang = voice ? voice.lang : "en-GB";
    u.rate = 0.8;
    speechSynthesis.speak(u);
  }

  function open(title) {
    stop();
    clearTimers();
    activeGameId = null;
    $("homeView").hidden = true;
    $("floatControls").hidden = true;
    $("playView").hidden = false;
    $("activeTitle").textContent = "Pronunciation Coach";
    const stage = $("stage");
    stage.hidden = false;
    stage.innerHTML = "";
    window.scrollTo(0, 0);
    el("h2", title, "", stage);
    if (!window.speechSynthesis) el("p", "This browser can’t read words aloud. Try Chrome or Safari.", "muted", stage);
    return stage;
  }

  const wide = (label, fn, parent, cls = "") => {
    const b = btn(label, fn, cls, parent);
    b.style.cssText = "display:block;width:100%;margin:8px 0;";
    return b;
  };

  function menu() {
    const stage = open("Pronunciation Coach");
    el("p", "Train your ear, then record yourself and compare. Phone voices vary, and your speech is not graded.", "muted", stage);
    SETS.forEach(set => wide(set[0], () => sound(set), stage));
    wide("Word stress", () => stress(), stage);
  }

  function recording(word, stage) {
    const player = document.createElement("audio");
    player.controls = true;
    player.hidden = true;
    player.style.width = "100%";
    const note = document.createElement("p");
    note.className = "muted";
    let busy = false;
    const record = wide(`Record “${word}”`, async () => {
      if (recorder?.state === "recording") return recorder.stop();
      if (busy) return;
      busy = true;
      window.speechSynthesis?.cancel();
      const here = visit;
      try {
        const s = await navigator.mediaDevices.getUserMedia({ audio: true });
        if (here !== visit || !record.isConnected) return s.getTracks().forEach(t => t.stop());
        stream = s;
        const chunks = [];
        const r = recorder = new MediaRecorder(s);
        r.ondataavailable = e => chunks.push(e.data);
        r.onstop = () => {
          clearTimeout(limit);
          s.getTracks().forEach(t => t.stop());
          if (here !== visit || !record.isConnected) return;
          if (url) URL.revokeObjectURL(url);
          url = URL.createObjectURL(new Blob(chunks, { type: r.mimeType }));
          player.src = url;
          player.hidden = false;
          record.textContent = "Record again";
          note.textContent = "Play the model, then yourself. What sounds different?";
        };
        r.start();
        record.textContent = "Stop";
        limit = setTimeout(() => { if (r.state === "recording") r.stop(); }, 6000);
      } catch (e) {
        note.textContent = "The microphone isn’t available here. Say it aloud after the model.";
      } finally {
        busy = false;
      }
    }, stage);
    stage.append(player, note);
  }

  function quiz(stage, choices, answer, listen, next) {
    wide("▶ Listen", listen, stage, "primary");
    const feedback = document.createElement("p");
    feedback.setAttribute("role", "status");
    const buttons = choices.map((choice, i) => wide(choice, () => {
      buttons.forEach(b => { b.disabled = true; });
      feedback.textContent = i === answer ? "✓ Correct." : `✗ It was “${choices[answer]}”.`;
      wide("Next word", next, stage, "primary");
    }, stage));
    stage.append(feedback);
  }

  function sound(set, tally = { right: 0, total: 0 }) {
    const [name, tip, pairs] = set;
    const stage = open(name);
    el("p", tip, "", stage);
    const pair = pick(pairs), answer = Math.random() < 0.5 ? 0 : 1, word = pair[answer];
    el("h3", "1. Which word do you hear?", "", stage);
    quiz(stage, pair, answer, () => say(word), () => sound(set, tally));
    el("h3", "2. Say it and compare", "", stage);
    pair.forEach(w => wide(`▶ Model: ${w}`, () => say(w), stage));
    pair.forEach(w => recording(w, stage));
    wide("← All sounds", menu, stage);
  }

  function stress() {
    const [word, parts, answer] = pick(STRESS);
    const stage = open("Word stress");
    el("p", "One syllable is louder and longer. Which one?", "", stage);
    el("p", word, "big", stage);
    quiz(stage, parts.map((_, i) => parts.map((p, j) => i === j ? p.toUpperCase() : p).join(" · ")), answer, () => say(word), stress);
    recording(word, stage);
    wide("← All sounds", menu, stage);
  }

  $("backHome")?.addEventListener("click", stop);
  window.addEventListener("pagehide", stop);
  (window.SPEAKING_TILES ||= []).push({ id: "pronounceBtn", title: "Pronunciation Coach", desc: "Hear the difference, then say it", open: menu });
  renderHomeList();
})();
