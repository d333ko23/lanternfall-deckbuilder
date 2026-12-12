// Sound and floating combat text. Sounds are tiny WebAudio synth blips, so
// the game ships no audio files; floaters are DOM nodes over the stage.

let audioCtx = null;
let muted = false;

export function setMuted(value) { muted = value; }
export function isMuted() { return muted; }

function tone(freq, dur, type = 'sine', gain = 0.08, slide = 0) {
  if (muted) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const t = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const amp = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    if (slide) osc.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), t + dur);
    amp.gain.setValueAtTime(gain, t);
    amp.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(amp).connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + dur);
  } catch { /* sound is decoration; never break the game for it */ }
}

export const sfx = {
  play: () => tone(520, 0.09, 'triangle', 0.06, 220),
  hit: () => tone(160, 0.14, 'square', 0.05, -90),
  block: () => tone(300, 0.1, 'triangle', 0.06, -60),
  hurt: () => tone(110, 0.2, 'sawtooth', 0.05, -50),
  coin: () => { tone(880, 0.08, 'sine', 0.06); setTimeout(() => tone(1320, 0.12, 'sine', 0.06), 70); },
  draw: () => tone(700, 0.05, 'sine', 0.03, 150),
  turn: () => tone(440, 0.08, 'triangle', 0.04),
  win: () => [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => tone(f, 0.22, 'triangle', 0.07), i * 130)),
  lose: () => [392, 330, 262, 196].forEach((f, i) => setTimeout(() => tone(f, 0.3, 'triangle', 0.07), i * 170)),
  click: () => tone(640, 0.04, 'sine', 0.03),
};

/** A rising number/label over an element (damage, block, heal...). */
export function floater(anchorEl, text, kind) {
  if (!anchorEl) return;
  const stage = document.getElementById('stage');
  if (!stage) return;
  const a = anchorEl.getBoundingClientRect();
  const s = stage.getBoundingClientRect();
  const el = document.createElement('div');
  el.className = `floater floater-${kind}`;
  el.textContent = text;
  el.style.left = `${a.left - s.left + a.width / 2 + (Math.random() * 36 - 18)}px`;
  el.style.top = `${a.top - s.top + a.height * 0.32}px`;
  stage.appendChild(el);
  setTimeout(() => el.remove(), 1150);
}

export function shake(el) {
  if (!el) return;
  el.classList.remove('shake');
  void el.offsetWidth;
  el.classList.add('shake');
}
