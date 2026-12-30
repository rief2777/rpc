/* Speaking Coach, scene 1. Recordings stay in this page's memory: never saved or uploaded. */
(() => {
  const DONE = "riefcourse-coach-meet";
  const TURNS = [
    { maya: "Hi, I’m Maya. What’s your name?", starters: ["I’m …", "My name is …"], example: "I’m Sinta." },
    { maya: "Nice to meet you. Where do you live?", starters: ["I live in …"], example: "I live in Bekasi." },
    { maya: "What do you like doing?", starters: ["I like …ing.", "I enjoy …ing."], example: "I like cooking." }
  ];
  let recorder = null, stream = null, clips = [];

  const hush = () => window.speechSynthesis?.cancel();
  const micOff = () => {
    if (recorder && recorder.state !== "inactive") recorder.stop();
    stream?.getTracks().forEach(t => t.stop());
    recorder = stream = null;
  };
  const forget = () => { micOff(); hush(); clips.forEach(URL.revokeObjectURL); clips = []; };

  function say(text) {
    if (!window.speechSynthesis) return;
    hush();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-US";
    u.rate = 0.85;
    speechSynthesis.speak(u);
  }

  function open() {
    clearTimers();
    hush();
    micOff();
    activeGameId = null;
    $("homeView").hidden = true;
    $("floatControls").hidden = true;
    $("playView").hidden = false;
    $("activeTitle").textContent = "Speaking Coach";
    const stage = $("stage");
    stage.hidden = false;
    stage.innerHTML = "";
    window.scrollTo(0, 0);
    return stage;
  }

  const wide = "display:block;width:100%;margin:8px 0;";
  const big = (label, fn, cls, parent) => { const b = btn(label, fn, cls, parent); b.style.cssText = wide; return b; };

  function intro() {
    forget();
    const stage = open();
    el("h2", "Scene 1: Meet someone", "", stage);
    el("p", "Practise with Maya. No score and no timer. Try each line as often as you like.", "", stage);
    el("p", "Your voice stays on this phone and is not saved or sent. You can also type.", "muted", stage);
    big("Start", () => turn(0, true), "primary", stage);
  }

  // Record / stop button with play-back underneath.
  function recorderControls(parent) {
    const status = el("p", "", "muted", parent);
    const player = document.createElement("audio");
    player.controls = true;
    player.hidden = true;
    player.style.width = "100%";
    let busy = false;
    const button = big("Record my answer", async () => {
      if (recorder?.state === "recording") return recorder.stop();
      if (busy) return;
      busy = true;
      hush();
      try {
        const s = await navigator.mediaDevices.getUserMedia({ audio: true });
        if (!button.isConnected) return s.getTracks().forEach(t => t.stop()); // left while being asked
        stream = s;
        const chunks = [];
        const r = recorder = new MediaRecorder(s);
        r.ondataavailable = e => chunks.push(e.data);
        r.onstop = () => {
          s.getTracks().forEach(t => t.stop());
          if (!button.isConnected) return;
          const url = URL.createObjectURL(new Blob(chunks, { type: r.mimeType }));
          clips.push(url);
          player.src = url;
          player.hidden = false;
          button.textContent = "Try again";
          status.textContent = "Listen to yourself. Did you say what you meant?";
        };
        r.start();
        button.textContent = "Stop";
        status.textContent = "Recording…";
      } catch (e) {
        status.textContent = "The microphone isn’t available here. Type your answer, or open this page in Chrome or Safari.";
      } finally {
        busy = false;
      }
    }, "primary", parent);
    parent.append(player);
  }

  function turn(i, withHelp) {
    const t = TURNS[i];
    const stage = open();
    el("p", `${withHelp ? "Practice" : "Now without help"} · ${i + 1} of ${TURNS.length}`, "muted", stage);
    el("h2", `Maya: “${t.maya}”`, "", stage);
    big("Listen to Maya", () => say(t.maya), "", stage);

    if (withHelp) {
      const help = el("div", "", "", stage);
      const show = big("Help me", () => {
        show.remove();
        t.starters.forEach(s => el("p", s, "big", help));
        el("p", `Example: ${t.example}`, "muted", help);
        big("Listen to the example", () => say(t.example), "", help);
      }, "", help);
    }

    recorderControls(stage);
    const typed = el("input", "", "", stage);
    typed.placeholder = "Or type your answer";
    typed.style.cssText = wide + "box-sizing:border-box;padding:12px;font:inherit;";

    big(i + 1 < TURNS.length ? "Next line" : "Finish", () => {
      if (i + 1 < TURNS.length) return turn(i + 1, withHelp);
      withHelp ? again() : finish();
    }, "", stage);
  }

  function again() {
    const stage = open();
    el("h2", "Nice work. You answered all of Maya’s questions.", "", stage);
    el("p", "Want to try once more without the sentence starters?", "", stage);
    big("Try without help", () => turn(0, false), "primary", stage);
    big("Skip to my mission", finish, "", stage);
  }

  function finish() {
    forget();
    try { localStorage.setItem(DONE, "1"); } catch (e) {}
    const stage = open();
    el("h2", "Your mission", "", stage);
    el("p", "Introduce yourself to one classmate: your name, where you live and one thing you like.", "big", stage);
    el("p", "Small mistakes are fine. The goal is to be understood.", "muted", stage);
    big("Practise again", intro, "primary", stage);
    big("Home", showHome, "", stage);
  }

  // Release the microphone and stop the voice when the player leaves.
  $("backHome")?.addEventListener("click", forget);
  window.addEventListener("pagehide", forget);

  // A "Speaking" heading with its own tiles, above the games.
  const heading = document.createElement("h2");
  heading.textContent = "Speaking";
  heading.style.fontSize = "1.05rem";
  const list = document.createElement("ul");
  list.className = "game-list";
  list.id = "speakingList";
  list.style.cssText = "grid-template-columns:1fr 1fr;margin-bottom:18px;";
  $("gameList")?.before(heading, list);
  const item = el("li", "", "", list);
  item.dataset.lane = "speaking";
  const entry = el("button", "", "", item);
  entry.type = "button";
  entry.id = "coachBtn";
  const pill = el("small", "", "lane-pill", entry);
  el("span", "", "lane-dot", pill);
  pill.append("Speaking");
  el("strong", "Speaking Coach", "", entry);
  el("span", "Practise introducing yourself", "", entry);
  entry.onclick = intro;
})();
