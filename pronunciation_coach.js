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
    ["banana", ["ba", "na", "na"], 1], ["hotel", ["ho", "tel"], 1], ["develop", ["de", "vel", "op"], 1], ["vegetable", ["veg", "ta", "ble"], 0], ["economy", ["e", "con", "o", "my"], 1], ["economic", ["e", "co", "nom", "ic"], 2]];

  // Received Pronunciation (non-rhotic British English).
  const RP = { thin: "θɪn", tin: "tɪn", three: "θriː", tree: "triː", thank: "θæŋk", tank: "tæŋk", fan: "fæn", pan: "pæn", fine: "faɪn", pine: "paɪn", coffee: "ˈkɒfi", copy: "ˈkɒpi",
    ship: "ʃɪp", sip: "sɪp", she: "ʃiː", see: "siː", shore: "ʃɔː", sore: "sɔː", sheep: "ʃiːp", live: "lɪv", leave: "liːv", fill: "fɪl", feel: "fiːl",
    card: "kɑːd", cart: "kɑːt", bag: "bæɡ", back: "bæk", need: "niːd", neat: "niːt",
    photograph: "ˈfəʊtəɡrɑːf", photography: "fəˈtɒɡrəfi", photographic: "ˌfəʊtəˈɡræfɪk", banana: "bəˈnɑːnə", hotel: "həʊˈtel", develop: "dɪˈveləp", vegetable: "ˈvedʒtəbl", economy: "ɪˈkɒnəmi", economic: "ˌiːkəˈnɒmɪk" };
  let symbols = false;
  try { symbols = localStorage.getItem("riefcourse-ipa") === "on"; } catch (e) {}
  const ipa = word => symbols && RP[word] ? ` /${RP[word]}/` : "";
  // Off by default: students listen first and read symbols when they want them.
  function symbolToggle(stage, redraw) {
    wide(symbols ? "Hide symbols" : "Show symbols (IPA, British RP)", () => {
      symbols = !symbols;
      try { localStorage.setItem("riefcourse-ipa", symbols ? "on" : "off"); } catch (e) {}
      redraw();
    }, stage);
  }

  // A plain link to the publisher's own page: nothing is copied or embedded.
  function lookUp(word, stage) {
    const line = el("p", "", "", stage);
    const a = el("a", `Check “${word}” in Cambridge Dictionary ↗`, "", line);
    a.href = `https://dictionary.cambridge.org/dictionary/english/${encodeURIComponent(word)}`;
    a.target = "_blank"; a.rel = "noopener";
    a.style.cssText = "display:inline-block;padding:10px 0;color:inherit;";
  }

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
    const voices = speechSynthesis.getVoices();
    const voice = voices.find(v => /^en[-_]GB/i.test(v.lang)) || voices.find(v => /^en[-_](AU|US)/i.test(v.lang));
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

  // The 44 sounds of RP: symbol, example word, its transcription.
  const CHART = [
    ["Short vowels", "ɪ sit sɪt,e bed bed,æ cat kæt,ɒ hot hɒt,ʌ cup kʌp,ʊ book bʊk,ə about əˈbaʊt"],
    ["Long vowels", "iː see siː,ɑː car kɑː,ɔː door dɔː,uː food fuːd,ɜː bird bɜːd"],
    ["Diphthongs (two vowels gliding)", "eɪ day deɪ,aɪ my maɪ,ɔɪ boy bɔɪ,əʊ go ɡəʊ,aʊ now naʊ,ɪə near nɪə,eə hair heə,ʊə tour tʊə"],
    ["Consonant pairs: quiet, then voiced", "p pen pen,b bad bæd,t tea tiː,d did dɪd,k key kiː,ɡ get ɡet,tʃ chair tʃeə,dʒ job dʒɒb,f fan fæn,v van væn,θ think θɪŋk,ð this ðɪs,s see siː,z zoo zuː,ʃ shoe ʃuː,ʒ vision ˈvɪʒən"],
    ["Other consonants", "h hat hæt,m man mæn,n no nəʊ,ŋ sing sɪŋ,l leg leɡ,r red red,j yes jes,w we wiː"]
  ];
  function guide() {
    const stage = open("IPA guide (British RP)");
    el("p", "Tap a row to hear the example word. ː means a long sound; ˈ comes before the stressed syllable. In RP, “r” is silent in car and door.", "", stage);
    CHART.forEach(([group, list]) => {
      el("h3", group, "", stage);
      list.split(",").forEach(item => {
        const [sound, word, full] = item.split(" ");
        wide(`/${sound}/  as in  ${word}  /${full}/`, () => say(word), stage);
      });
    });
    el("p", "Tips for Indonesian speakers: practise /θ/ and /ð/ with the tongue tip at the teeth, keep /f/ and /v/ different from /p/, and contrast /ɪ/ with /iː/.", "", stage);
    wide("← Pronunciation Coach", menu, stage);
  }

  function menu() {
    const stage = open("Pronunciation Coach");
    el("p", "Train your ear, then record yourself and compare. Phone voices vary, and your speech is not graded.", "muted", stage);
    symbolToggle(stage, menu);
    wide("IPA guide: 44 sounds with examples", guide, stage, "primary");
    SETS.forEach(set => wide(set[0], () => sound(set), stage));
    wide("Word stress", () => stress(), stage);
    el("h3", "Convert a sentence to IPA", "", stage);
    el("p", "These open another website. Choose British, paste your sentence, then practise it here. Automatic transcriptions can be wrong.", "muted", stage);
    [["Phonetizer", "https://phonetizer.com/"], ["toPhonetics", "https://tophonetics.com/"]].forEach(([name, url]) => {
      const a = el("a", `Open ${name} ↗`, "", el("p", "", "", stage));
      a.href = url; a.target = "_blank"; a.rel = "noopener";
      a.style.cssText = "display:inline-block;padding:10px 0;color:inherit;";
    });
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
      const heard = String(choices[answer]);
      feedback.textContent = (i === answer ? "✓ Correct." : `✗ It was “${heard}”.`) + ipa(heard.toLowerCase().replace(/[ ·]/g, ""));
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
    pair.forEach(w => wide(`▶ Model: ${w}${ipa(w)}`, () => say(w), stage));
    pair.forEach(w => recording(w, stage));
    pair.forEach(w => lookUp(w, stage));
    wide("← All sounds", menu, stage);
  }

  function stress() {
    const [word, parts, answer] = pick(STRESS);
    const stage = open("Word stress");
    el("p", "One syllable is louder and longer. Which one?", "", stage);
    el("p", word + ipa(word).replace(/[ˈˌ]/g, ""), "big", stage); // stress marks would give the answer away
    quiz(stage, parts.map((_, i) => parts.map((p, j) => i === j ? p.toUpperCase() : p).join(" · ")), answer, () => say(word), stress);
    recording(word, stage);
    // Shown only after answering, because the dictionary marks the stress.
    const show = el("div", "", "", stage);
    stage.querySelectorAll("button").forEach(b => { if (b.textContent.includes(" · ")) b.addEventListener("click", () => { if (!show.firstChild) lookUp(word, show); }); });
    wide("← All sounds", menu, stage);
  }

  $("backHome")?.addEventListener("click", stop);
  window.addEventListener("pagehide", stop);
  (window.SPEAKING_TILES ||= []).push({ id: "pronounceBtn", title: "Pronunciation Coach", desc: "Hear the difference, then say it", open: menu });
  renderHomeList();
})();
