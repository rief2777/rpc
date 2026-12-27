let _sfxCtx = null;
let _sfxMuted = false;
try { _sfxMuted = localStorage.getItem("riefcourse-mute") === "1"; } catch (e) {}

function sfxSetMuted(muted) {
  _sfxMuted = !!muted;
  try { localStorage.setItem("riefcourse-mute", _sfxMuted ? "1" : "0"); } catch (e) {}
}

function sfxIsMuted() {
  return _sfxMuted;
}

function _ctx() {
  if (!_sfxCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    _sfxCtx = new AC();
  }
  if (_sfxCtx.state === "suspended") _sfxCtx.resume();
  return _sfxCtx;
}

function _tone(ctx, freq, start, dur, type = "sine", vol = 0.09, freqEnd = null) {
  const now = ctx.currentTime + start;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (freqEnd) osc.frequency.exponentialRampToValueAtTime(freqEnd, now + dur);
  gain.gain.setValueAtTime(vol, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
  osc.connect(gain).connect(ctx.destination);
  osc.start(now);
  osc.stop(now + dur + 0.02);
}

function _noiseBurst(ctx, dur = 0.45, vol = 0.28) {
  const now = ctx.currentTime;
  const size = Math.floor(ctx.sampleRate * dur);
  const buf = ctx.createBuffer(1, size, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < size; i++) {
    data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / size, 2.2);
  }
  const src = ctx.createBufferSource();
  src.buffer = buf;

  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(650, now);
  filter.frequency.exponentialRampToValueAtTime(90, now + dur);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(vol, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

  src.connect(filter).connect(gain).connect(ctx.destination);
  src.start(now);
}

function sfx(kind) {
  if (_sfxMuted) return;
  const ctx = _ctx();
  if (!ctx) return;

  switch (kind) {
    case "click":
      _tone(ctx, 720, 0, 0.04, "triangle", 0.05);
      break;

    case "good":
      _tone(ctx, 587.33, 0, 0.09, "sine", 0.09);       // D5
      _tone(ctx, 880.00, 0.07, 0.14, "sine", 0.09);    // A5
      break;

    case "bad":
      _tone(ctx, 220, 0, 0.16, "sawtooth", 0.08, 140);
      _tone(ctx, 150, 0.06, 0.2, "sawtooth", 0.07, 95);
      break;

    case "tick":
      _tone(ctx, 920, 0, 0.03, "square", 0.04);
      break;

    case "defuse":
      _tone(ctx, 440, 0, 0.07, "triangle", 0.09);
      _tone(ctx, 660, 0.06, 0.09, "triangle", 0.09);
      _tone(ctx, 880, 0.13, 0.16, "sine", 0.09);
      break;

    case "explode":
      _noiseBurst(ctx, 0.6, 0.35);
      _tone(ctx, 110, 0, 0.55, "sine", 0.32, 28);
      break;

    case "stamp":
      _tone(ctx, 392.00, 0, 0.09, "triangle", 0.08);   // G4
      _tone(ctx, 523.25, 0.08, 0.09, "triangle", 0.08); // C5
      _tone(ctx, 659.25, 0.16, 0.18, "triangle", 0.09); // E5
      break;

    case "levelup":
      [523.25, 659.25, 783.99, 1046.50].forEach((f, i) => {
        _tone(ctx, f, i * 0.08, 0.2, "triangle", 0.09);
      });
      break;

    default:
      _tone(ctx, 600, 0, 0.06, "sine", 0.06);
  }
}

window.sfx = sfx;
window.sfxSetMuted = sfxSetMuted;
window.sfxIsMuted = sfxIsMuted;