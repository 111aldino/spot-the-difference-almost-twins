// Almost Twins — a spot-the-difference postcard hunt.
// Two near-identical painted postcards, twelve planted differences each.
// Click either picture (or steer the crosshair with the keyboard) to mark
// a difference; find all twelve to finish the postcard. Four postcards,
// hints on a cooldown, a magnifier, combos, stars and a final grade.

import { SCENES, PANEL_W, PANEL_H } from './scenes.js';
import { rr, circ, ell, line, txt, star, shade } from './art.js';
import { sfx } from './audio.js';

const W = 1280, H = 720;
const PANELS = [
  { x: 24, y: 92 },
  { x: 656, y: 92 },
];
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

// Offscreen postcards, repainted each frame so the scenes stay alive.
const cards = [0, 1].map(() => {
  const c = document.createElement('canvas');
  c.width = PANEL_W; c.height = PANEL_H;
  return c;
});

const state = {
  scene: 0,
  found: new Set(),
  score: 0,
  sceneScore: 0,
  mistakes: 0,
  sceneMistakes: 0,
  combo: 0,
  bestCombo: 0,
  hintsUsed: 0,
  hintAt: -99,          // clock time the current hint ring expires
  hintIndex: -1,
  hintReadyAt: 0,       // clock time the next hint unlocks
  elapsed: 0,           // seconds on this postcard
  totalTime: 0,
  paused: false,
  complete: false,      // this postcard finished (banner showing)
  allComplete: false,
  stars: [0, 0, 0, 0],
  zoom: false,
  focus: { x: PANEL_W / 2, y: PANEL_H / 2 },   // magnifier centre, scene coords
  cross: { x: PANEL_W / 2, y: PANEL_H / 2 },   // keyboard crosshair, scene coords
  crossShown: false,
  toast: 'Find the 12 differences between the twin postcards!',
  toastAt: 0,
  shake: 0,
  shakePanel: 0,
  clock: 0,
};

const particles = [];
const floaters = [];
const misses = [];       // {x, y, panel, at}
let lastTs = performance.now();

const scene = () => SCENES[state.scene];
const left = () => scene().diffs.length - state.found.size;

function toast(msg) {
  state.toast = msg;
  state.toastAt = state.clock;
}

function startScene(i, keepScore = true) {
  state.scene = ((i % SCENES.length) + SCENES.length) % SCENES.length;
  state.found = new Set();
  state.sceneScore = 0;
  state.sceneMistakes = 0;
  state.combo = 0;
  state.hintsUsed = 0;
  state.hintIndex = -1;
  state.hintAt = -99;
  state.hintReadyAt = 0;
  state.elapsed = 0;
  state.complete = false;
  state.paused = false;
  state.zoom = false;
  state.cross = { x: PANEL_W / 2, y: PANEL_H / 2 };
  state.focus = { ...state.cross };
  particles.length = 0; floaters.length = 0; misses.length = 0;
  if (!keepScore) { state.score = 0; state.mistakes = 0; state.totalTime = 0; state.stars = [0, 0, 0, 0]; state.allComplete = false; }
  toast(`Postcard ${state.scene + 1} of 4 — ${scene().title}: find 12 differences!`);
}

function starsFor() {
  if (state.sceneMistakes <= 2 && state.hintsUsed <= 1) return 3;
  if (state.sceneMistakes <= 6) return 2;
  return 1;
}

function finishScene() {
  state.complete = true;
  const timeBonus = Math.max(0, 600 - Math.floor(state.elapsed) * 2);
  state.score += timeBonus;
  state.sceneScore += timeBonus;
  state.stars[state.scene] = starsFor();
  if (state.scene === SCENES.length - 1) state.allComplete = true;
  sfx.complete();
  for (let i = 0; i < 90; i++) {
    particles.push({
      x: 200 + Math.random() * 880, y: 120 + Math.random() * 120,
      vx: (Math.random() - 0.5) * 130, vy: 40 + Math.random() * 130,
      life: 1.6 + Math.random(), max: 2.4, r: 3 + Math.random() * 4,
      col: ['#f4c95d', '#ef7fa8', '#7fd4a8', '#8fe3f2', '#f49a4a'][i % 5],
    });
  }
  toast(state.allComplete
    ? 'All four postcards solved — you have a postcard eye!'
    : `Postcard complete! +${timeBonus} time bonus. Press N for the next one.`);
}

// One guess in scene coordinates, from either panel, mouse or keyboard.
function guess(x, y, panel = 0) {
  if (state.paused || state.complete) return 'ignored';
  const diffs = scene().diffs;
  let best = -1, bestD = Infinity;
  diffs.forEach((d, i) => {
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist <= d.r && dist < bestD) { best = i; bestD = dist; }
  });
  if (best >= 0 && state.found.has(best)) {
    toast('Already found — that one is ringed in gold.');
    sfx.click();
    return 'already';
  }
  if (best >= 0) {
    state.found.add(best);
    state.combo += 1;
    state.bestCombo = Math.max(state.bestCombo, state.combo);
    const pts = 100 + (state.combo - 1) * 25;
    state.score += pts;
    state.sceneScore += pts;
    if (state.hintIndex === best) state.hintIndex = -1;
    sfx.found(state.combo - 1);
    const d = diffs[best];
    for (const p of PANELS) {
      const sx = p.x + d.x, sy = p.y + d.y;
      for (let i = 0; i < 22; i++) {
        const a = Math.random() * Math.PI * 2, sp = 40 + Math.random() * 130;
        particles.push({
          x: sx, y: sy, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 40,
          life: 0.7 + Math.random() * 0.5, max: 1.1, r: 2.5 + Math.random() * 3.5,
          col: ['#ffd76e', '#fff3b0', '#7fd4a8', '#ef7fa8'][i % 4],
        });
      }
    }
    floaters.push({ x: PANELS[panel].x + x, y: PANELS[panel].y + y - 18, text: `+${pts}`, at: state.clock });
    toast(`Found it — ${d.label}. ${left()} to go!`);
    if (left() === 0) finishScene();
    return 'found';
  }
  // A miss.
  state.mistakes += 1;
  state.sceneMistakes += 1;
  state.combo = 0;
  const penalty = Math.min(25, state.score);
  state.score -= penalty;
  state.sceneScore -= penalty;
  state.shake = 1;
  state.shakePanel = panel;
  misses.push({ x, y, panel, at: state.clock });
  sfx.miss();
  toast(penalty ? `Not there — the twins agree on that spot. −${penalty}` : 'Not there — the twins agree on that spot.');
  return 'miss';
}

function useHint() {
  if (state.paused || state.complete) return false;
  if (state.clock < state.hintReadyAt) {
    toast(`Hint recharging… ${Math.ceil(state.hintReadyAt - state.clock)}s`);
    return false;
  }
  const open = scene().diffs.map((d, i) => i).filter((i) => !state.found.has(i));
  if (!open.length) return false;
  // Point at the unfound difference nearest the crosshair: fair, never random.
  open.sort((a, b) => {
    const da = Math.hypot(scene().diffs[a].x - state.cross.x, scene().diffs[a].y - state.cross.y);
    const db = Math.hypot(scene().diffs[b].x - state.cross.x, scene().diffs[b].y - state.cross.y);
    return da - db;
  });
  state.hintIndex = open[0];
  state.hintAt = state.clock + 3;
  state.hintReadyAt = state.clock + 12;
  state.hintsUsed += 1;
  const penalty = Math.min(50, state.score);
  state.score -= penalty;
  state.sceneScore -= penalty;
  sfx.hint();
  toast(`Hint: watch the pulsing ring${penalty ? ` (−${penalty})` : ''}.`);
  return true;
}

/* ---------------- view transform (magnifier) ---------------- */

function viewRect() {
  if (!state.zoom) return { x: 0, y: 0, w: PANEL_W, h: PANEL_H };
  const w = 300, h = 260;
  return {
    x: Math.max(0, Math.min(PANEL_W - w, state.focus.x - w / 2)),
    y: Math.max(0, Math.min(PANEL_H - h, state.focus.y - h / 2)),
    w, h,
  };
}
const toPanel = (sx, sy) => {
  const v = viewRect();
  return { x: ((sx - v.x) / v.w) * PANEL_W, y: ((sy - v.y) / v.h) * PANEL_H };
};
const toScene = (px, py) => {
  const v = viewRect();
  return { x: v.x + (px / PANEL_W) * v.w, y: v.y + (py / PANEL_H) * v.h };
};

/* ---------------- rendering ---------------- */

function fmtTime(s) {
  const m = Math.floor(s / 60), sec = Math.floor(s % 60);
  return `${m}:${String(sec).padStart(2, '0')}`;
}

function drawHeader() {
  txt(ctx, 'ALMOST TWINS', 26, 30, 30, '#ffe9b8', 'left');
  txt(ctx, `Postcard ${state.scene + 1}/4 · ${scene().title} — ${scene().place}`, 27, 58, 16.5, '#d8c9ae', 'left', 'normal');
  // The big remaining counter, centre stage.
  const n = left();
  ctx.fillStyle = n === 0 ? '#2e7a52' : '#8a3324';
  rr(ctx, 520, 10, 240, 58, 29); ctx.fill();
  ctx.strokeStyle = '#ffe9b8'; ctx.lineWidth = 2.5; rr(ctx, 520, 10, 240, 58, 29); ctx.stroke();
  txt(ctx, n === 0 ? 'ALL FOUND!' : `${n} LEFT`, 640, 40, 37, '#fff6e0');
  // progress dots under the counter
  for (let i = 0; i < 12; i++) {
    const x = 640 + (i - 5.5) * 21;
    circ(ctx, x, 77, 5.5, i < state.found.size ? '#7fd4a8' : 'rgba(255,246,224,.28)');
    if (i < state.found.size) txt(ctx, '✓', x, 77.5, 9, '#173d2a');
  }
  // score block, right
  txt(ctx, `SCORE ${state.score}`, 1254, 26, 25, '#ffe9b8', 'right');
  const bits = [`⏱ ${fmtTime(state.elapsed)}`, `✗ ${state.sceneMistakes}`];
  if (state.combo >= 2) bits.push(`🔥 combo ×${state.combo}`);
  txt(ctx, bits.join('    '), 1254, 56, 18, '#d8c9ae', 'right', 'normal');
}

function drawPanel(panelIdx, t) {
  const p = PANELS[panelIdx];
  const shakeX = state.shake > 0 && state.shakePanel === panelIdx
    ? Math.sin(state.clock * 70) * 7 * state.shake : 0;
  // postcard frame
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,.55)'; ctx.shadowBlur = 22; ctx.shadowOffsetY = 8;
  ctx.fillStyle = '#fdf6e3';
  rr(ctx, p.x - 8 + shakeX, p.y - 8, PANEL_W + 16, PANEL_H + 16, 12); ctx.fill();
  ctx.restore();
  const v = viewRect();
  ctx.save();
  rr(ctx, p.x + shakeX, p.y, PANEL_W, PANEL_H, 6); ctx.clip();
  ctx.drawImage(cards[panelIdx], v.x, v.y, v.w, v.h, p.x + shakeX, p.y, PANEL_W, PANEL_H);
  ctx.restore();

  const place = (sx, sy) => {
    const q = toPanel(sx, sy);
    return { x: p.x + shakeX + q.x, y: p.y + q.y };
  };
  const scale = PANEL_W / v.w;

  // hint pulse on both panels
  if (state.hintIndex >= 0 && state.clock < state.hintAt && !state.found.has(state.hintIndex)) {
    const d = scene().diffs[state.hintIndex];
    const q = place(d.x, d.y);
    const pulse = 1 + Math.sin(state.clock * 7) * 0.16;
    ctx.beginPath(); ctx.arc(q.x, q.y, d.r * 0.95 * scale * pulse, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,90,90,.95)'; ctx.lineWidth = 4.5;
    ctx.setLineDash([10, 7]); ctx.stroke(); ctx.setLineDash([]);
    circ(ctx, q.x, q.y, 5, 'rgba(255,90,90,.95)');
  }

  // found markers: gold ring + check badge, mirrored on both postcards
  for (const i of state.found) {
    const d = scene().diffs[i];
    const q = place(d.x, d.y);
    const r = Math.max(19, d.r * 0.62) * scale;
    ctx.beginPath(); ctx.arc(q.x, q.y, r, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,214,110,.95)'; ctx.lineWidth = 5; ctx.stroke();
    ctx.beginPath(); ctx.arc(q.x, q.y, r + 4.5, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(90,50,10,.55)'; ctx.lineWidth = 2; ctx.stroke();
    const bx = q.x + r * 0.78, by = q.y - r * 0.78;
    circ(ctx, bx, by, 13, '#2e7a52');
    ctx.beginPath(); ctx.arc(bx, by, 13, 0, Math.PI * 2);
    ctx.strokeStyle = '#fdf6e3'; ctx.lineWidth = 2.5; ctx.stroke();
    txt(ctx, '✓', bx, by + 1, 16, '#ffffff');
  }

  // fading miss crosses
  for (const m of misses) {
    if (m.panel !== panelIdx) continue;
    const age = state.clock - m.at;
    if (age > 0.9) continue;
    const q = place(m.x, m.y);
    const a = 1 - age / 0.9;
    line(ctx, q.x - 13, q.y - 13, q.x + 13, q.y + 13, `rgba(220,60,50,${a})`, 6);
    line(ctx, q.x + 13, q.y - 13, q.x - 13, q.y + 13, `rgba(220,60,50,${a})`, 6);
  }

  // keyboard crosshair, mirrored
  if (state.crossShown && !state.complete) {
    const q = place(state.cross.x, state.cross.y);
    ctx.beginPath(); ctx.arc(q.x, q.y, 17, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,255,255,.95)'; ctx.lineWidth = 3; ctx.stroke();
    ctx.beginPath(); ctx.arc(q.x, q.y, 17, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(20,30,50,.6)'; ctx.lineWidth = 1.4;
    ctx.setLineDash([4, 5]); ctx.stroke(); ctx.setLineDash([]);
    line(ctx, q.x - 26, q.y, q.x - 9, q.y, '#ffffff', 3);
    line(ctx, q.x + 9, q.y, q.x + 26, q.y, '#ffffff', 3);
    line(ctx, q.x, q.y - 26, q.x, q.y - 9, '#ffffff', 3);
    line(ctx, q.x, q.y + 9, q.x, q.y + 26, '#ffffff', 3);
    circ(ctx, q.x, q.y, 2.6, '#ff5a5a');
  }

  // ORIGINAL / TWIN label
  ctx.fillStyle = 'rgba(23,19,16,.72)';
  rr(ctx, p.x + shakeX + 12, p.y + 12, panelIdx === 0 ? 104 : 66, 28, 14); ctx.fill();
  txt(ctx, panelIdx === 0 ? 'ORIGINAL' : 'TWIN', p.x + shakeX + 12 + (panelIdx === 0 ? 52 : 33), p.y + 27, 15, '#ffe9b8');
  if (state.zoom) {
    ctx.fillStyle = 'rgba(23,19,16,.72)';
    rr(ctx, p.x + shakeX + PANEL_W - 92, p.y + 12, 80, 28, 14); ctx.fill();
    txt(ctx, '🔍 ×2', p.x + shakeX + PANEL_W - 52, p.y + 27, 15, '#ffe9b8');
  }
}

const BUTTONS = [
  { id: 'hint', label: 'Hint (H)' },
  { id: 'zoom', label: 'Zoom (Z)' },
  { id: 'pause', label: 'Pause (P)' },
  { id: 'restart', label: 'Restart (R)' },
  { id: 'next', label: 'Next (N)' },
  { id: 'sound', label: 'Sound (M)' },
];
const buttonRects = [];

function drawFooter() {
  // scene tabs
  SCENES.forEach((s, i) => {
    const x = 24 + i * 58, y = 632;
    ctx.fillStyle = i === state.scene ? '#e8c15a' : 'rgba(253,246,227,.14)';
    rr(ctx, x, y, 50, 38, 10); ctx.fill();
    txt(ctx, `${i + 1}`, x + 25, y + 15, 19, i === state.scene ? '#4a3410' : '#ffe9b8');
    const st = state.stars[i];
    txt(ctx, st ? '★'.repeat(st) : '· · ·', x + 25, y + 30, 11, i === state.scene ? '#8a5a10' : '#a89878');
  });
  txt(ctx, scene().title, 24, 690, 16, '#d8c9ae', 'left', 'italic');

  // toast line, centre
  const age = state.clock - state.toastAt;
  ctx.globalAlpha = age > 6 ? Math.max(0.45, 1 - (age - 6) / 4) : 1;
  txt(ctx, state.toast, 640, 644, 19, '#fff6e0');
  ctx.globalAlpha = 1;
  txt(ctx, 'Click either postcard · Arrows/WASD + Enter · H hint · Z zoom',
    266, 692, 15.5, '#a89878', 'left', 'normal');

  // buttons, right
  buttonRects.length = 0;
  let bx = 1256;
  for (let i = BUTTONS.length - 1; i >= 0; i--) {
    const b = BUTTONS[i];
    const w = b.id === 'restart' ? 104 : b.id === 'sound' ? 104 : 92;
    bx -= w;
    const active = (b.id === 'zoom' && state.zoom) || (b.id === 'pause' && state.paused)
      || (b.id === 'sound' && sfx.muted);
    const cooling = b.id === 'hint' && state.clock < state.hintReadyAt;
    ctx.fillStyle = active ? '#e8c15a' : 'rgba(253,246,227,.14)';
    rr(ctx, bx, 672, w - 8, 38, 10); ctx.fill();
    ctx.strokeStyle = 'rgba(255,233,184,.4)'; ctx.lineWidth = 1.5;
    rr(ctx, bx, 672, w - 8, 38, 10); ctx.stroke();
    const label = cooling ? `Hint ${Math.ceil(state.hintReadyAt - state.clock)}s`
      : b.id === 'sound' && sfx.muted ? 'Muted (M)' : b.label;
    txt(ctx, label, bx + (w - 8) / 2, 692, 15.5, active ? '#4a3410' : '#ffe9b8');
    buttonRects.push({ id: b.id, x: bx, y: 672, w: w - 8, h: 38 });
  }
}

function drawOverlayCard(title, lines, starsN) {
  ctx.fillStyle = 'rgba(18,14,10,.62)';
  ctx.fillRect(0, 0, W, H);
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 34; ctx.shadowOffsetY = 12;
  ctx.fillStyle = '#fdf6e3';
  rr(ctx, 390, 196, 500, 328, 20); ctx.fill();
  ctx.restore();
  ctx.strokeStyle = '#e8c15a'; ctx.lineWidth = 3; rr(ctx, 390, 196, 500, 328, 20); ctx.stroke();
  txt(ctx, title, 640, 248, 36, '#5d3a24');
  if (starsN !== null) {
    for (let i = 0; i < 3; i++) {
      star(ctx, 640 + (i - 1) * 74, 306, 30, i < starsN ? '#f4c95d' : '#d8cdb4');
      if (i < starsN) star(ctx, 640 + (i - 1) * 74, 306, 30, 'rgba(0,0,0,0)');
    }
  }
  lines.forEach((s, i) => txt(ctx, s, 640, 362 + i * 34, 20, '#6b5138', 'center', i === lines.length - 1 ? 'bold' : 'normal'));
}

function draw() {
  const t = state.clock;
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#2c2118'); g.addColorStop(1, '#171310');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // faint tabletop speckle
  ctx.fillStyle = 'rgba(255,233,184,.05)';
  for (let i = 0; i < 60; i++) {
    const x = (i * 173) % W, y = (i * 97) % H;
    ctx.fillRect(x, y, 3, 3);
  }
  // paint the twins (same clock, so animation can never betray a difference)
  for (let v = 0; v < 2; v++) {
    const c = cards[v].getContext('2d');
    c.clearRect(0, 0, PANEL_W, PANEL_H);
    scene().paint(c, v, t);
  }
  drawHeader();
  drawPanel(0, t);
  drawPanel(1, t);
  drawFooter();

  // particles + floaters above everything
  for (const p of particles) {
    ctx.globalAlpha = Math.max(0, Math.min(1, p.life / p.max));
    circ(ctx, p.x, p.y, p.r, p.col);
  }
  ctx.globalAlpha = 1;
  for (const f of floaters) {
    const age = state.clock - f.at;
    ctx.globalAlpha = Math.max(0, 1 - age / 1.15);
    txt(ctx, f.text, f.x, f.y - age * 46, 26, '#ffd76e');
  }
  ctx.globalAlpha = 1;

  if (state.paused && !state.complete) {
    drawOverlayCard('Paused', [
      `${scene().title} — ${left()} differences still hiding`,
      `Score ${state.score} · time ${fmtTime(state.elapsed)}`,
      'Press P or click Pause to keep hunting',
    ], null);
  } else if (state.complete && state.allComplete) {
    const totalStars = state.stars.reduce((a, b) => a + b, 0);
    const grade = totalStars >= 11 ? 'S — Postcard Master' : totalStars >= 9 ? 'A — Eagle Eye'
      : totalStars >= 7 ? 'B — Sharp Observer' : totalStars >= 5 ? 'C — Keen Tourist' : 'D — Happy Wanderer';
    drawOverlayCard('All Postcards Solved!', [
      `Final score ${state.score} · ${totalStars}/12 stars`,
      `Grade: ${grade}`,
      'Press R to play the whole album again',
    ], Math.min(3, Math.ceil(totalStars / 4)));
  } else if (state.complete) {
    drawOverlayCard(`${scene().title} — Solved!`, [
      `Score ${state.score} · time ${fmtTime(state.elapsed)} · mistakes ${state.sceneMistakes}`,
      `Best combo ×${state.bestCombo} · hints used ${state.hintsUsed}`,
      'Press N (or Next) for the next postcard',
    ], state.stars[state.scene]);
  }
}

function frame(now) {
  const dt = Math.min(0.05, (now - lastTs) / 1000);
  lastTs = now;
  state.clock += dt;
  if (!state.paused && !state.complete) {
    state.elapsed += dt;
    state.totalTime += dt;
  }
  state.shake = Math.max(0, state.shake - dt * 3.2);
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 190 * dt;
    if (p.life <= 0) particles.splice(i, 1);
  }
  for (let i = floaters.length - 1; i >= 0; i--) {
    if (state.clock - floaters[i].at > 1.15) floaters.splice(i, 1);
  }
  draw();
  requestAnimationFrame(frame);
}

/* ---------------- input ---------------- */

function canvasPos(ev) {
  const r = canvas.getBoundingClientRect();
  return {
    x: ((ev.clientX - r.left) / r.width) * W,
    y: ((ev.clientY - r.top) / r.height) * H,
  };
}

function pressButton(id) {
  sfx.unlock();
  if (id === 'hint') useHint();
  else if (id === 'zoom') { state.zoom = !state.zoom; state.focus = { ...state.cross }; sfx.click(); }
  else if (id === 'pause') { state.paused = !state.paused; sfx.click(); }
  else if (id === 'restart') restart();
  else if (id === 'next') nextScene();
  else if (id === 'sound') { sfx.toggleMute(); toast(sfx.muted ? 'Sound off.' : 'Sound on.'); }
}

function restart() {
  if (state.allComplete) { startScene(0, false); return; }
  state.score -= state.sceneScore;
  state.mistakes -= state.sceneMistakes;
  startScene(state.scene);
  toast(`${scene().title} reshuffled — 12 differences, fresh eyes!`);
}

function nextScene() {
  if (state.allComplete) { startScene(0, false); return; }
  startScene(state.scene + 1);
}

canvas.addEventListener('pointermove', (ev) => {
  const pos = canvasPos(ev);
  for (const p of PANELS) {
    if (pos.x >= p.x && pos.x <= p.x + PANEL_W && pos.y >= p.y && pos.y <= p.y + PANEL_H) {
      const s = toScene(pos.x - p.x, pos.y - p.y);
      if (state.zoom) state.focus = { x: s.x, y: s.y };
      else state.cross = { x: s.x, y: s.y };
    }
  }
});

canvas.addEventListener('pointerdown', (ev) => {
  sfx.unlock();
  const pos = canvasPos(ev);
  for (const b of buttonRects) {
    if (pos.x >= b.x && pos.x <= b.x + b.w && pos.y >= b.y && pos.y <= b.y + b.h) {
      pressButton(b.id);
      return;
    }
  }
  // scene tabs
  for (let i = 0; i < 4; i++) {
    const x = 24 + i * 58;
    if (pos.x >= x && pos.x <= x + 50 && pos.y >= 632 && pos.y <= 670) {
      if (i !== state.scene) { state.score -= state.sceneScore; startScene(i); }
      return;
    }
  }
  if (state.complete) { nextScene(); return; }
  if (state.paused) { state.paused = false; return; }
  for (let i = 0; i < 2; i++) {
    const p = PANELS[i];
    if (pos.x >= p.x && pos.x <= p.x + PANEL_W && pos.y >= p.y && pos.y <= p.y + PANEL_H) {
      const s = toScene(pos.x - p.x, pos.y - p.y);
      state.cross = { x: s.x, y: s.y };
      guess(s.x, s.y, i);
      return;
    }
  }
});

window.addEventListener('keydown', (ev) => {
  const k = ev.key.toLowerCase();
  const step = ev.shiftKey ? 4 : 16;
  const move = (dx, dy) => {
    state.crossShown = true;
    state.cross.x = Math.max(6, Math.min(PANEL_W - 6, state.cross.x + dx));
    state.cross.y = Math.max(6, Math.min(PANEL_H - 6, state.cross.y + dy));
    if (state.zoom) state.focus = { ...state.cross };
    ev.preventDefault();
  };
  if (k === 'arrowleft' || k === 'a') move(-step, 0);
  else if (k === 'arrowright' || k === 'd') move(step, 0);
  else if (k === 'arrowup' || k === 'w') move(0, -step);
  else if (k === 'arrowdown' || k === 's') move(0, step);
  else if (k === 'enter' || k === ' ') {
    sfx.unlock();
    state.crossShown = true;
    if (state.complete) nextScene();
    else if (state.paused) state.paused = false;
    else guess(state.cross.x, state.cross.y, 0);
    ev.preventDefault();
  }
  else if (k === 'h') { sfx.unlock(); useHint(); }
  else if (k === 'z') pressButton('zoom');
  else if (k === 'p') pressButton('pause');
  else if (k === 'r') pressButton('restart');
  else if (k === 'n') pressButton('next');
  else if (k === 'm') pressButton('sound');
  else if (['1', '2', '3', '4'].includes(k)) {
    const i = Number(k) - 1;
    if (i !== state.scene) { state.score -= state.sceneScore; startScene(i); }
  }
});

startScene(0, false);
requestAnimationFrame(frame);

// Small handle for automated play-testing (same code paths as real input).
window.AlmostTwins = {
  snapshot: () => ({
    scene: state.scene, title: scene().title, found: state.found.size,
    left: left(), score: state.score, mistakes: state.mistakes,
    combo: state.combo, paused: state.paused, complete: state.complete,
    allComplete: state.allComplete, zoom: state.zoom,
    hintIndex: state.hintIndex, hintActive: state.clock < state.hintAt,
    cross: { ...state.cross }, toast: state.toast,
  }),
  diffs: () => scene().diffs.map((d) => ({ ...d })),
  panels: PANELS.map((p) => ({ ...p, w: PANEL_W, h: PANEL_H })),
  guessAt: (x, y, panel = 0) => guess(x, y, panel),
  gotoScene: (i) => startScene(i),
  useHint,
};
