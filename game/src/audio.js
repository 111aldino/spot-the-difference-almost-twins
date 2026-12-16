// Almost Twins — tiny procedural sound kit (WebAudio, no assets).
// A soft marimba-ish pluck for finds, a dull thud for misses, a little
// arpeggio for a finished postcard. Created lazily on first interaction
// so browsers never block it; M mutes.

let ctx = null;
let muted = false;

function ensure() {
  if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return ctx; }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  return ctx;
}

function tone(freq, at, dur, type = 'sine', gain = 0.16) {
  const c = ensure();
  if (!c || muted) return;
  const t0 = c.currentTime + at;
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  g.gain.setValueAtTime(0, t0);
  g.gain.linearRampToValueAtTime(gain, t0 + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g).connect(c.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

export const sfx = {
  get muted() { return muted; },
  toggleMute() { muted = !muted; return muted; },
  unlock() { ensure(); },
  found(combo = 0) {
    const base = 523.25 * Math.pow(2, Math.min(combo, 8) / 12);
    tone(base, 0, 0.32, 'triangle', 0.2);
    tone(base * 1.5, 0.07, 0.36, 'triangle', 0.16);
    tone(base * 2, 0.14, 0.4, 'sine', 0.1);
  },
  miss() {
    tone(146.83, 0, 0.22, 'sawtooth', 0.06);
    tone(110, 0.02, 0.26, 'triangle', 0.12);
  },
  hint() { tone(880, 0, 0.3, 'sine', 0.12); tone(1174.66, 0.12, 0.34, 'sine', 0.1); },
  click() { tone(659.25, 0, 0.12, 'triangle', 0.08); },
  complete() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, i * 0.13, 0.55, 'triangle', 0.17));
    tone(1318.5, 0.55, 0.8, 'sine', 0.12);
  },
};
