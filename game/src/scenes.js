// Almost Twins — the four postcards.
// Each painter draws one 600x520 picture. variant 0 is the original,
// variant 1 is its near-twin: exactly the twelve listed differences change,
// everything else — including animated clouds, leaves and bubbles, which
// share the same clock t in both panels — is painted identically.
// Difference coordinates live in the same 600x520 space as the painting.

import {
  rng, rr, circ, ell, poly, line, curve, txt, grad, shadow, cloud, bird,
  star, leaf, flower, stripes, bricks, speckle, windowPane, shade, pine,
} from './art.js';

export const PANEL_W = 600;
export const PANEL_H = 520;

/* ------------------------------------------------------------------ */
/* 1 · Dawn on Bramble Lane — an Alpine bakery street                  */
/* ------------------------------------------------------------------ */

function paintBakery(c, v, t) {
  grad(c, 0, 0, 600, 330, [[0, '#f7c873'], [0.45, '#f9dc9e'], [1, '#fdeecb']]);
  // sun with a soft halo
  circ(c, 80, 74, 46, 'rgba(255,214,120,.45)');
  circ(c, 80, 74, 30, '#ffd76e');
  circ(c, 80, 74, 24, '#ffe79a');
  cloud(c, 205, 58, 0.9, 'rgba(255,251,240,.92)', t);
  cloud(c, 392, 40, 0.7, 'rgba(255,251,240,.85)', t);
  cloud(c, 540, 118, 0.62, 'rgba(255,248,230,.8)', t);
  // distant peaks with snow caps
  poly(c, [[-20, 300], [110, 128], [235, 300]], '#8fa3bd');
  poly(c, [[74, 176], [110, 128], [146, 176], [126, 162], [110, 178], [94, 162]], '#ffffff');
  poly(c, [[330, 300], [470, 108], [620, 300]], '#7d94b4');
  poly(c, [[428, 162], [470, 108], [512, 162], [490, 146], [470, 166], [450, 146]], '#ffffff');
  poly(c, [[150, 300], [300, 168], [450, 300]], '#a7b8cc');
  poly(c, [[264, 204], [300, 168], [336, 204], [318, 192], [300, 208], [282, 192]], '#ffffff');
  // DIFF 1 — one bird fewer in the twin
  const birds = [[452, 62], [482, 48], [512, 66], [538, 50], [492, 86]];
  birds.forEach(([x, y], i) => {
    if (v === 1 && i === 4) return;
    bird(c, x, y, 1, '#5a4632', t * 6 + i * 1.7);
  });

  // ground: cobbled lane
  grad(c, 0, 408, 600, 112, [[0, '#cbb59a'], [1, '#a98f6f']]);
  const cob = rng(41);
  for (let row = 0; row < 5; row++) {
    for (let x = -10; x < 610; x += 46) {
      const y = 424 + row * 21, off = row % 2 ? 23 : 0;
      ell(c, x + off + cob() * 6, y, 20, 8.5, row % 2 ? '#bfa888' : '#c9b294');
      ell(c, x + off + cob() * 6, y - 2, 15, 5.5, 'rgba(255,246,225,.35)');
    }
  }

  // ---- left cottage ----
  c.fillStyle = '#f3e2c2'; c.fillRect(22, 228, 138, 188);
  bricks(c, 22, 228, 138, 188, 'rgba(180,140,95,.35)', 11);
  poly(c, [[8, 232], [91, 158], [174, 232]], '#9c4a34');
  poly(c, [[8, 232], [91, 158], [174, 232], [160, 232], [91, 172], [22, 232]], '#b25a3e');
  for (let i = 0; i < 6; i++) line(c, 30 + i * 22, 222 - Math.abs(i - 2.5) * 9, 44 + i * 22, 222 - Math.abs(i - 2.5) * 9, 'rgba(90,40,25,.35)', 3);
  // chimney + DIFF 8 — two smoke puffs instead of three
  c.fillStyle = '#a86a52'; c.fillRect(118, 150, 24, 44);
  c.fillStyle = '#8a5138'; c.fillRect(114, 144, 32, 10);
  const puffs = v === 1 ? [[132, 128, 11], [142, 106, 14]] : [[132, 128, 11], [142, 106, 14], [156, 80, 17]];
  puffs.forEach(([x, y, r], i) => {
    const wob = Math.sin(t * 1.4 + i * 2) * 2.5;
    circ(c, x + wob, y, r, 'rgba(255,252,246,.88)');
    circ(c, x + wob + r * 0.6, y + 3, r * 0.7, 'rgba(255,252,246,.8)');
  });
  windowPane(c, 44, 252, 34, 44, '#ffd98a', '#7a4a2c');
  windowPane(c, 104, 252, 34, 44, '#ffe3a1', '#7a4a2c');
  // DIFF 6 — window-box flowers change colour
  c.fillStyle = '#7a4a2c'; rr(c, 38, 300, 110, 16, 4); c.fill();
  const petal = v === 1 ? '#9b6dd6' : '#ef7fa8';
  for (let i = 0; i < 7; i++) {
    const x = 50 + i * 15;
    leaf(c, x, 302, 12, 4, -0.9 + (i % 3) * 0.5, '#5d8a4a');
    flower(c, x + 3, 296, 6.5, petal, '#fff3b0');
  }
  // cottage door + step + pots
  c.fillStyle = '#6d8a52'; rr(c, 68, 336, 44, 80, 18); c.fill();
  circ(c, 102, 378, 4, '#e8c15a');
  windowPane(c, 78, 348, 24, 26, '#ffe3a1', '#55703e');
  c.fillStyle = '#b8a184'; c.fillRect(58, 414, 64, 8);
  flower(c, 40, 402, 8, '#ef7fa8', '#fff3b0');
  c.fillStyle = '#b25a3e'; poly(c, [[30, 408], [50, 408], [46, 426], [34, 426]], '#b25a3e');
  flower(c, 140, 402, 8, '#f4a259', '#fff3b0');
  poly(c, [[130, 408], [150, 408], [146, 426], [134, 426]], '#9c4a34');

  // ---- the bakery ----
  c.fillStyle = '#fbeed3'; c.fillRect(182, 196, 236, 220);
  bricks(c, 182, 196, 236, 220, 'rgba(190,150,100,.3)', 23);
  poly(c, [[166, 200], [300, 118], [434, 200]], '#7a4a63');
  poly(c, [[166, 200], [300, 118], [434, 200], [418, 200], [300, 132], [182, 200]], '#8f5a76');
  circ(c, 300, 162, 17, '#fbeed3'); circ(c, 300, 162, 13, '#ffd98a');
  line(c, 300, 149, 300, 175, '#7a4a2c', 3); line(c, 287, 162, 313, 162, '#7a4a2c', 3);
  // DIFF 2 — the sign promises jam instead of honey
  c.fillStyle = '#5d3a24'; rr(c, 198, 188, 204, 38, 8); c.fill();
  c.strokeStyle = '#e8c15a'; c.lineWidth = 2.5; rr(c, 204, 194, 192, 26, 6); c.stroke();
  txt(c, v === 1 ? 'BREAD & JAM' : 'BREAD & HONEY', 300, 208, 24, '#ffe9b8');
  // DIFF 3 — awning stripes turn teal
  stripes(c, 196, 234, 208, 34, v === 1 ? ['#2e8b84', '#fdf6e3'] : ['#c94f42', '#fdf6e3'], 10, 12);
  for (let i = 0; i < 10; i++) circ(c, 206 + i * 21, 268, 10, i % 2 ? '#fdf6e3' : (v === 1 ? '#2e8b84' : '#c94f42'));
  // shop windows full of loaves and cakes
  windowPane(c, 204, 282, 76, 92, '#ffdf9e', '#5d3a24');
  windowPane(c, 320, 282, 76, 92, '#ffdf9e', '#5d3a24');
  for (const wx of [204, 320]) {
    c.fillStyle = '#8a5a34'; c.fillRect(wx + 4, 322, 68, 5); c.fillRect(wx + 4, 352, 68, 5);
    for (let i = 0; i < 3; i++) {
      ell(c, wx + 16 + i * 23, 314, 10, 7, '#d99a4e');
      line(c, wx + 11 + i * 23, 310, wx + 21 + i * 23, 310, '#a86a2e', 2);
      ell(c, wx + 16 + i * 23, 344, 9, 6.5, i === 1 ? '#ef7fa8' : '#f4c95d');
      circ(c, wx + 16 + i * 23, 338, 3, '#c94f42');
    }
  }
  // bakery door, bell, menu board
  c.fillStyle = '#2e6f6a'; rr(c, 284, 292, 34, 124, 14); c.fill();
  windowPane(c, 291, 302, 20, 34, '#ffe3a1', '#245650');
  circ(c, 312, 362, 4, '#e8c15a');
  c.fillStyle = '#5d3a24'; rr(c, 402, 352, 40, 58, 4); c.fill();
  c.fillStyle = '#fdf6e3'; rr(c, 407, 357, 30, 48, 3); c.fill();
  txt(c, 'MENU', 422, 366, 11, '#5d3a24');
  for (let i = 0; i < 4; i++) line(c, 412, 378 + i * 8, 432 - (i % 2) * 7, 378 + i * 8, '#9a7a55', 2.5);

  // ---- right clock house ----
  c.fillStyle = '#e8d9f2'; c.fillRect(446, 222, 132, 194);
  bricks(c, 446, 222, 132, 194, 'rgba(150,120,175,.3)', 31);
  poly(c, [[434, 226], [512, 140], [590, 226]], '#4a5a7a');
  poly(c, [[434, 226], [512, 140], [590, 226], [576, 226], [512, 154], [448, 226]], '#5a6d92');
  // DIFF 10 — the clock tells a different time
  circ(c, 512, 196, 27, '#5d3a24'); circ(c, 512, 196, 22, '#fdf6e3');
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    circ(c, 512 + Math.cos(a) * 18, 196 + Math.sin(a) * 18, i % 3 === 0 ? 2.4 : 1.3, '#5d3a24');
  }
  const hourA = v === 1 ? (8.5 / 12) * Math.PI * 2 - Math.PI / 2 : (7 / 12) * Math.PI * 2 - Math.PI / 2;
  const minA = v === 1 ? Math.PI / 2 : -Math.PI / 2;
  line(c, 512, 196, 512 + Math.cos(hourA) * 12, 196 + Math.sin(hourA) * 12, '#3a2a1a', 4);
  line(c, 512, 196, 512 + Math.cos(minA) * 17, 196 + Math.sin(minA) * 17, '#3a2a1a', 3);
  circ(c, 512, 196, 3, '#c94f42');
  windowPane(c, 462, 248, 32, 42, '#cfe4ff', '#4a5a7a');
  windowPane(c, 528, 248, 32, 42, '#ffd98a', '#4a5a7a');
  // DIFF 12 — front door repainted
  c.fillStyle = v === 1 ? '#3a6ea8' : '#7a9a4a'; rr(c, 448, 330, 46, 86, 16); c.fill();
  windowPane(c, 459, 342, 24, 28, '#ffe3a1', shade(v === 1 ? '#3a6ea8' : '#7a9a4a', -30));
  circ(c, 486, 378, 4, '#e8c15a');
  // window box + hanging lanterns by the door
  for (let i = 0; i < 4; i++) flower(c, 532 + i * 13, 302, 6, '#f4a259', '#fff3b0');
  c.fillStyle = '#4a5a7a'; rr(c, 524, 306, 58, 12, 4); c.fill();

  // DIFF 9 — bunting across the lane loses its middle flag
  const flagCols = ['#c94f42', '#f4c95d', '#2e8b84', '#ef7fa8', '#f4a259', '#7a9a4a', '#9b6dd6', '#c94f42', '#f4c95d'];
  curve(c, 160, 128, 300, 176, 446, 124, '#7a5a3a', 2.5);
  for (let i = 0; i < 9; i++) {
    if (v === 1 && i === 4) continue;
    const u = (i + 0.5) / 9;
    const x = 160 + (446 - 160) * u;
    const y = (1 - u) * (1 - u) * 128 + 2 * (1 - u) * u * 176 + u * u * 124;
    const sway = Math.sin(t * 2.2 + i) * 2;
    poly(c, [[x - 11, y], [x + 11, y], [x + sway, y + 24]], flagCols[i]);
  }

  // pines framing the lane
  pine(c, 14, 430, 150, '#3f6b46');
  pine(c, 590, 436, 165, '#35603e');
  pine(c, 168, 424, 84, '#4a7a52');

  // DIFF 5 — street lamp lit, or not
  line(c, 548, 438, 548, 262, '#3a3f4a', 6);
  curve(c, 548, 262, 548, 240, 530, 238, '#3a3f4a', 5);
  if (v === 0) circ(c, 526, 252, 24, 'rgba(255,215,110,.4)');
  poly(c, [[512, 240], [540, 240], [534, 266], [518, 266]], v === 1 ? '#9aa4b4' : '#ffd76e');
  poly(c, [[508, 240], [544, 240], [526, 226]], '#3a3f4a');
  c.fillStyle = '#3a3f4a'; rr(c, 536, 430, 24, 10, 3); c.fill();

  // DIFF 11 — one loaf missing from the crate
  shadow(c, 214, 492, 44, 9);
  c.fillStyle = '#a8763e'; rr(c, 178, 458, 74, 34, 4); c.fill();
  for (let i = 0; i < 3; i++) line(c, 178, 468 + i * 9, 252, 468 + i * 9, '#7a5226', 3);
  const loaves = v === 1 ? [196, 218, 240] : [190, 208, 226, 244];
  loaves.forEach((x) => {
    ell(c, x, 454, 12, 9, '#d99a4e');
    line(c, x - 6, 449, x + 6, 449, '#a86a2e', 2.5);
  });
  // barrel + sacks beside the bakery
  c.fillStyle = '#8a5a34'; rr(c, 262, 452, 34, 44, 8); c.fill();
  line(c, 262, 464, 296, 464, '#5d3a24', 4); line(c, 262, 484, 296, 484, '#5d3a24', 4);
  ell(c, 322, 478, 20, 16, '#e5d3ac'); ell(c, 344, 484, 16, 12, '#d9c294');
  txt(c, 'FLOUR', 322, 478, 9, '#8a6a3e');

  // DIFF 4 — the lane cat changes coat
  const cat = v === 1 ? '#8d929e' : '#e8893a';
  shadow(c, 118, 486, 30, 7);
  ell(c, 118, 462, 20, 24, cat);
  circ(c, 118, 432, 15, cat);
  poly(c, [[106, 424], [108, 408], [118, 420]], cat);
  poly(c, [[130, 424], [128, 408], [118, 420]], cat);
  poly(c, [[108, 421], [109, 413], [115, 419]], '#f6c6c6');
  poly(c, [[128, 421], [127, 413], [121, 419]], '#f6c6c6');
  circ(c, 112, 432, 2.6, '#2a2118'); circ(c, 124, 432, 2.6, '#2a2118');
  poly(c, [[115, 438], [121, 438], [118, 442]], '#c94f6e');
  curve(c, 136, 478, 158, 470, 154, 446 + Math.sin(t * 2.4) * 4, cat, 7);
  for (let i = 0; i < 3; i++) line(c, 104 + i * 12, 452, 106 + i * 12, 462, shade(cat, -42), 3.5);
  ell(c, 106, 484, 9, 5, cat); ell(c, 130, 484, 9, 5, cat);

  // DIFF 7 — bicycle basket loses its flowers
  shadow(c, 462, 494, 58, 8);
  circ(c, 424, 472, 21, 'none'); c.strokeStyle = '#3a3f4a'; c.lineWidth = 4;
  c.beginPath(); c.arc(424, 472, 21, 0, Math.PI * 2); c.stroke();
  c.beginPath(); c.arc(502, 472, 21, 0, Math.PI * 2); c.stroke();
  for (const wx of [424, 502]) for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI;
    line(c, wx - Math.cos(a) * 19, 472 - Math.sin(a) * 19, wx + Math.cos(a) * 19, 472 + Math.sin(a) * 19, '#9aa4b4', 1.6);
  }
  line(c, 424, 472, 458, 440, '#c94f42', 5);
  line(c, 458, 440, 496, 442, '#c94f42', 5);
  line(c, 496, 442, 502, 472, '#c94f42', 5);
  line(c, 458, 440, 466, 472, '#c94f42', 5);
  line(c, 466, 472, 424, 472, '#c94f42', 4);
  line(c, 466, 472, 502, 472, '#c94f42', 4);
  circ(c, 466, 472, 6, '#3a3f4a');
  line(c, 450, 438, 466, 436, '#5d3a24', 6);
  curve(c, 496, 442, 504, 428, 514, 430, '#3a3f4a', 4);
  c.fillStyle = '#a8763e'; poly(c, [[498, 438], [528, 438], [522, 462], [504, 462]], '#a8763e');
  for (let i = 0; i < 3; i++) line(c, 500, 446 + i * 6, 526, 446 + i * 6, '#7a5226', 2.5);
  if (v === 0) {
    flower(c, 506, 432, 7, '#ef7fa8', '#fff3b0');
    flower(c, 518, 428, 7, '#f4c95d', '#c94f42');
    flower(c, 512, 438, 6, '#9b6dd6', '#fff3b0');
    leaf(c, 500, 436, 12, 4, -2.6, '#5d8a4a');
  }
  speckle(c, 0, 416, 600, 100, 60, ['rgba(255,246,225,.5)', 'rgba(120,90,60,.35)'], 99, 1.8);
}

/* ------------------------------------------------------------------ */
/* 2 · Maple Hour — a Kyoto tea garden in autumn                       */
/* ------------------------------------------------------------------ */

function paintKyoto(c, v, t) {
  grad(c, 0, 0, 600, 520, [[0, '#f6c9a0'], [0.5, '#f9dcbc'], [1, '#e9d9b8']]);
  // DIFF 1 — full sun becomes a crescent moon
  if (v === 0) {
    circ(c, 508, 74, 44, 'rgba(255,220,150,.5)');
    circ(c, 508, 74, 28, '#ffdf9e');
  } else {
    circ(c, 508, 74, 28, '#fdf3d8');
    circ(c, 524, 64, 24, '#f6c9a0');
  }
  cloud(c, 150, 52, 0.8, 'rgba(255,240,220,.85)', t);
  cloud(c, 340, 36, 0.6, 'rgba(255,240,220,.75)', t);
  bird(c, 250, 84, 0.9, '#7a5a44', t * 5);
  bird(c, 282, 70, 0.75, '#7a5a44', t * 5 + 2);
  // far hills + bamboo silhouettes
  poly(c, [[-20, 330], [140, 210], [300, 330]], '#a8b89a');
  poly(c, [[260, 330], [440, 196], [620, 330]], '#93a888');
  const bam = rng(55);
  for (let i = 0; i < 26; i++) {
    const x = 8 + bam() * 584, h = 60 + bam() * 90;
    if (x > 330 && x < 590) continue;
    line(c, x, 340, x + (bam() - 0.5) * 8, 340 - h, 'rgba(90,120,80,.55)', 4);
    leaf(c, x, 340 - h, 20, 5, -0.7 - bam(), 'rgba(90,120,80,.55)');
    leaf(c, x, 340 - h + 14, 17, 4, -2.4 + bam(), 'rgba(90,120,80,.5)');
  }

  // garden ground + raked gravel
  grad(c, 0, 330, 600, 190, [[0, '#cdbb96'], [1, '#b3a07c']]);
  for (let i = 0; i < 7; i++) {
    c.beginPath();
    c.ellipse(150, 470, 60 + i * 26, 14 + i * 7, 0, 0, Math.PI * 2);
    c.strokeStyle = 'rgba(140,118,84,.4)'; c.lineWidth = 2; c.stroke();
  }
  speckle(c, 0, 336, 600, 180, 130, ['rgba(255,248,230,.55)', 'rgba(130,108,76,.4)'], 77, 1.7);
  // moss patches
  ell(c, 70, 392, 62, 16, '#8aa86e'); ell(c, 300, 368, 80, 14, '#93b276');
  ell(c, 520, 386, 70, 15, '#8aa86e');

  // ---- pagoda, left ----
  const px = 104;
  c.fillStyle = '#8a5a44'; c.fillRect(px - 34, 292, 68, 62);
  c.fillStyle = '#a06a4e'; c.fillRect(px - 27, 230, 54, 66);
  c.fillStyle = '#8a5a44'; c.fillRect(px - 20, 174, 40, 62);
  for (const [wy, ww] of [[312, 68], [250, 54], [192, 40]]) {
    windowPane(c, px - 11, wy, 22, 28, '#ffd98a', '#5d3a24');
  }
  for (const [ry, rw] of [[306, 104], [244, 86], [188, 68], [140, 50]]) {
    poly(c, [[px - rw / 2 - 12, ry], [px, ry - 26], [px + rw / 2 + 12, ry], [px + rw / 2, ry + 8], [px - rw / 2, ry + 8]], '#4a4a5e');
    poly(c, [[px - rw / 2 - 12, ry], [px, ry - 26], [px + rw / 2 + 12, ry], [px, ry - 16]], '#5d5d74');
  }
  // DIFF 2 — the finial rings vanish
  line(c, px, 116, px, 92, '#c9a24a', 4);
  if (v === 0) {
    circ(c, px, 106, 7, 'none'); c.strokeStyle = '#c9a24a'; c.lineWidth = 3;
    c.beginPath(); c.arc(px, 106, 7, 0, Math.PI * 2); c.stroke();
    c.beginPath(); c.arc(px, 92, 5, 0, Math.PI * 2); c.stroke();
    circ(c, px, 80, 4, '#c9a24a');
  } else {
    circ(c, px, 88, 4, '#c9a24a');
  }
  // pagoda base stones + shrubs
  ell(c, px - 44, 356, 26, 12, '#7a9a5e'); ell(c, px + 46, 356, 24, 11, '#86a868');
  ell(c, px, 358, 40, 8, '#9a8a74');

  // ---- great maple, centre ----
  curve(c, 252, 368, 244, 290, 236, 218, '#5d4230', 13);
  curve(c, 246, 292, 210, 250, 178, 228, '#5d4230', 8);
  curve(c, 242, 268, 282, 232, 318, 220, '#5d4230', 8);
  curve(c, 238, 232, 236, 196, 224, 168, '#5d4230', 6);
  const canopy = [
    [196, 196, 52, '#c94f42'], [252, 168, 58, '#d95f3a'], [310, 196, 50, '#c94f42'],
    [224, 140, 44, '#e07a3a'], [282, 138, 42, '#d95f3a'], [252, 208, 46, '#b8432f'],
  ];
  canopy.forEach(([x, y, r, col], i) => {
    // DIFF 5 — one crown of leaves is still green in the twin
    const fill = v === 1 && i === 4 ? '#7a9a4a' : col;
    circ(c, x, y, r * 0.72, shade(fill, -14));
    const rr2 = rng(200 + i);
    for (let k = 0; k < 34; k++) {
      const a = rr2() * Math.PI * 2, d = rr2() * r;
      leaf(c, x + Math.cos(a) * d, y + Math.sin(a) * d * 0.72, 15, 6, rr2() * 6.3, shade(fill, (rr2() * 44 - 22) | 0));
    }
  });
  // falling leaves, identical in both panels
  const fl = rng(88);
  for (let i = 0; i < 16; i++) {
    const fx = 160 + fl() * 220;
    const fy = 200 + ((fl() * 190 + t * (14 + i)) % 190);
    leaf(c, fx + Math.sin(t * 2 + i * 2.4) * 9, fy, 11, 4.5, t * 1.6 + i, i % 3 ? '#d95f3a' : '#e8a13a');
  }

  // ---- tea house, right ----
  c.fillStyle = '#f3e6cc'; c.fillRect(372, 232, 200, 124);
  for (let i = 0; i < 6; i++) line(c, 372 + i * 40, 232, 372 + i * 40, 356, '#c9b28a', 3);
  poly(c, [[356, 236], [472, 168], [588, 236]], '#5e4a3a');
  poly(c, [[356, 236], [472, 168], [588, 236], [572, 236], [472, 180], [372, 236]], '#715a46');
  for (let i = 0; i < 8; i++) line(c, 386 + i * 25, 228 - Math.abs(i - 3.5) * 7, 398 + i * 25, 228 - Math.abs(i - 3.5) * 7, 'rgba(40,28,18,.4)', 3);
  // DIFF 3 — matcha becomes mochi
  c.fillStyle = '#4a3a2a'; rr(c, 408, 196, 128, 34, 6); c.fill();
  c.strokeStyle = '#e8c15a'; c.lineWidth = 2; rr(c, 413, 201, 118, 24, 4); c.stroke();
  txt(c, v === 1 ? 'MOCHI' : 'MATCHA', 472, 214, 23, '#ffe9b8');
  // shoji windows
  for (const wx of [386, 506]) {
    c.fillStyle = '#fdf6e3'; c.fillRect(wx, 252, 52, 66);
    c.strokeStyle = '#8a6a4a'; c.lineWidth = 3; c.strokeRect(wx, 252, 52, 66);
    for (let i = 1; i < 3; i++) {
      line(c, wx + i * 17.3, 252, wx + i * 17.3, 318, '#8a6a4a', 2);
      line(c, wx, 252 + i * 22, wx + 52, 252 + i * 22, '#8a6a4a', 2);
    }
    ell(c, wx + 26, 292, 13, 17, 'rgba(217,95,58,.35)');
  }
  // DIFF 4 — noren curtain pattern: dots or stripes
  c.fillStyle = '#31556e'; c.fillRect(448, 248, 48, 58);
  if (v === 0) {
    for (let r2 = 0; r2 < 4; r2++) for (let q = 0; q < 3; q++)
      circ(c, 458 + q * 14, 260 + r2 * 13, 3.4, '#f3e6cc');
  } else {
    for (let q = 0; q < 4; q++) { c.fillStyle = '#f3e6cc'; c.fillRect(452 + q * 12, 248, 5, 58); }
  }
  line(c, 472, 248, 472, 306, '#223c4e', 3);
  c.fillStyle = '#6b5138'; c.fillRect(362, 352, 220, 10);
  // veranda: teapot, cups, cushion
  ell(c, 412, 344, 15, 10, '#31556e');
  curve(c, 424, 340, 436, 334, 438, 342, '#31556e', 4);
  circ(c, 412, 333, 4, '#223c4e');
  ell(c, 448, 348, 7, 4, '#fdf6e3'); ell(c, 532, 348, 7, 4, '#fdf6e3');
  c.fillStyle = '#c94f42'; rr(c, 516, 336, 34, 12, 5); c.fill();

  // DIFF 11 — a bamboo shoot shoots up
  for (let i = 0; i < 4; i++) {
    const x = 578 + i * 0 + (i - 1.5) * 0; // cluster at the right edge
    const bx = 566 + i * 9;
    const h = i === 1 ? (v === 1 ? 118 : 62) : 84 + i * 10;
    line(c, bx, 388, bx + 3, 388 - h, '#6d9a52', 6);
    for (let s = 1; s < 4; s++) line(c, bx - 3, 388 - (h / 4) * s, bx + 6, 388 - (h / 4) * s, '#55703e', 2.5);
    leaf(c, bx + 3, 388 - h, 22, 5, -0.6, '#7aab5e');
    leaf(c, bx + 3, 388 - h + 12, 18, 4, -2.5, '#6d9a52');
  }

  // DIFF 8 — parasol over the garden bench
  shadow(c, 330, 396, 52, 8);
  c.fillStyle = '#8a6a4a'; rr(c, 292, 372, 78, 10, 4); c.fill();
  c.fillStyle = '#715a46'; c.fillRect(298, 382, 8, 18); c.fillRect(356, 382, 8, 18);
  line(c, 330, 378, 330, 306, '#5d4230', 5);
  stripes(c, 272, 282, 116, 30, v === 1 ? ['#31556e', '#fdf6e3'] : ['#c94f42', '#fdf6e3'], 8, 26);
  for (let i = 0; i < 8; i++) circ(c, 282 + i * 14, 312, 7, i % 2 ? '#fdf6e3' : (v === 1 ? '#31556e' : '#c94f42'));
  circ(c, 330, 278, 5, '#c9a24a');

  // DIFF 6 — stone lantern, lit or dark
  shadow(c, 178, 404, 30, 7);
  c.fillStyle = '#9a958c'; rr(c, 164, 384, 28, 18, 3); c.fill();
  c.fillRect(172, 356, 12, 30);
  if (v === 0) circ(c, 178, 342, 26, 'rgba(255,205,110,.45)');
  c.fillStyle = '#a8a29a'; rr(c, 160, 328, 36, 28, 4); c.fill();
  c.fillStyle = v === 1 ? '#4a4a52' : '#ffd76e'; rr(c, 168, 334, 20, 16, 3); c.fill();
  poly(c, [[154, 330], [178, 308], [202, 330]], '#8d8880');
  circ(c, 178, 304, 5, '#8d8880');
  ell(c, 150, 398, 18, 9, '#7a9a5e'); ell(c, 208, 400, 16, 8, '#86a868');

  // ---- pond ----
  grad(c, 0, 404, 600, 116, [[0, '#7fb3b0'], [1, '#4a7a7e']]);
  const rip = rng(66);
  for (let i = 0; i < 22; i++) {
    const x = rip() * 600, y = 414 + rip() * 96;
    c.beginPath(); c.ellipse(x, y, 14 + rip() * 22, 3.5, 0, 0, Math.PI * 2);
    c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 2; c.stroke();
  }
  // lily pads + lotus
  for (const [x, y, r] of [[86, 436, 22], [150, 478, 17], [520, 448, 20], [452, 496, 15]]) {
    c.beginPath(); c.arc(x, y, r, 0.5, Math.PI * 2 - 0.4); c.lineTo(x, y); c.closePath();
    c.fillStyle = '#5d8a52'; c.fill();
    c.strokeStyle = '#4a703e'; c.lineWidth = 2; c.stroke();
  }
  flower(c, 86, 430, 10, '#f6b8cd', '#fff3b0');
  flower(c, 520, 442, 9, '#fdf6e3', '#f4c95d');
  // DIFF 7 — four koi become three
  const koi = [[292, 448, '#e8763a', 0.4], [340, 476, '#fdf6e3', -0.5], [386, 450, '#c94f42', 2.8], [322, 500, '#f4c95d', 0.1]];
  koi.forEach(([x, y, col, a], i) => {
    if (v === 1 && i === 3) return;
    const swim = Math.sin(t * 1.8 + i * 2.2) * 5;
    c.save(); c.translate(x + swim, y); c.rotate(a + Math.sin(t * 2 + i) * 0.12);
    ell(c, 0, 0, 21, 8.5, col);
    poly(c, [[-19, 0], [-32, -10], [-32, 10]], shade(col, -26));
    ell(c, 6, -2, 7, 4.5, 'rgba(255,255,255,.55)');
    circ(c, 14, -3, 2.2, '#2a2118');
    c.restore();
  });
  // DIFF 10 — stepping stones across the pond
  const stones = v === 1 ? [[168, 492], [214, 478], [258, 492]] : [[168, 492], [202, 480], [234, 492], [266, 480]];
  stones.forEach(([x, y]) => {
    ell(c, x, y + 4, 19, 8, 'rgba(30,60,60,.35)');
    ell(c, x, y, 18, 8.5, '#a8a29a');
    ell(c, x - 4, y - 2, 10, 4.5, '#c2bcb2');
  });
  // DIFF 9 — the crane's crown
  shadow(c, 104, 500, 30, 6, 0.25);
  ell(c, 104, 466, 24, 15, '#fdfaf2', -0.25);
  curve(c, 122, 458, 138, 438, 132, 420, '#fdfaf2', 9);
  circ(c, 132, 416, 8.5, '#fdfaf2');
  poly(c, [[139, 414], [158, 419], [139, 422]], '#e8a13a');
  circ(c, 134, 414, 2, '#2a2118');
  if (v === 0) circ(c, 130, 407, 4.5, '#c94f42');
  poly(c, [[86, 458], [58, 444], [70, 470]], '#3a3f4a');
  ell(c, 102, 462, 15, 9, '#e8e2d2', -0.3);
  line(c, 100, 480, 98, 500, '#5d4230', 3.5);
  line(c, 112, 480, 118, 498, '#5d4230', 3.5);
  // DIFF 12 — turtle on the warm rock
  ell(c, 424, 502, 34, 12, '#8d8880'); ell(c, 418, 496, 24, 9, '#a8a29a');
  if (v === 0) {
    ell(c, 424, 486, 17, 10, '#5d7a46');
    ell(c, 424, 484, 12, 7, '#7a9a5e');
    for (let i = 0; i < 3; i++) circ(c, 416 + i * 8, 484, 3, '#55703e');
    circ(c, 443, 486, 5.5, '#7a9a5e');
    circ(c, 445, 484, 1.6, '#2a2118');
    ell(c, 410, 494, 6, 3.5, '#7a9a5e'); ell(c, 436, 494, 6, 3.5, '#7a9a5e');
  }
  // reeds at the water's edge
  const reed = rng(33);
  for (let i = 0; i < 18; i++) {
    const x = 12 + reed() * 576;
    if (x > 150 && x < 290) continue;
    curve(c, x, 420, x + 4, 396, x + (reed() - 0.5) * 16, 382 - reed() * 14, '#5d8a52', 3.5);
  }
}

/* ------------------------------------------------------------------ */
/* 3 · Reef Lab — a research dome on the coral shelf                   */
/* ------------------------------------------------------------------ */

function paintReef(c, v, t) {
  grad(c, 0, 0, 600, 520, [[0, '#3f9db8'], [0.55, '#2a7a9e'], [1, '#1d5a7e']]);
  // god rays
  for (let i = 0; i < 6; i++) {
    const x = 40 + i * 105 + Math.sin(t * 0.5 + i) * 8;
    poly(c, [[x, 0], [x + 34, 0], [x + 90, 430], [x + 30, 430]], 'rgba(255,246,200,.10)');
  }
  speckle(c, 0, 0, 600, 460, 90, ['rgba(255,255,255,.5)', 'rgba(190,230,240,.45)'], 17, 1.6);
  // far reef silhouettes
  poly(c, [[-20, 470], [80, 360], [180, 470]], 'rgba(24,80,105,.55)');
  poly(c, [[420, 470], [530, 340], [630, 470]], 'rgba(24,80,105,.5)');
  // sandy floor
  grad(c, 0, 452, 600, 68, [[0, '#e8d9a8'], [1, '#cdb37e']]);
  speckle(c, 0, 456, 600, 60, 110, ['rgba(255,248,220,.7)', 'rgba(160,130,80,.5)'], 29, 2);
  for (let i = 0; i < 5; i++) {
    c.beginPath(); c.ellipse(70 + i * 125, 492 + (i % 2) * 12, 52, 7, 0, 0, Math.PI);
    c.strokeStyle = 'rgba(160,130,80,.45)'; c.lineWidth = 2.5; c.stroke();
  }

  // DIFF 5 — the fish school loses a member
  const fish = [[296, 66], [332, 52], [366, 70], [314, 92], [352, 96], [388, 48]];
  fish.forEach(([x, y], i) => {
    if (v === 1 && i === 5) return;
    const fx = x + Math.sin(t * 1.6 + i * 1.9) * 6;
    ell(c, fx, y, 15, 7, i % 2 ? '#f4c95d' : '#f49a4a');
    poly(c, [[fx - 14, y], [fx - 25, y - 8], [fx - 25, y + 8]], '#e07a3a');
    line(c, fx + 2, y - 6, fx + 2, y + 6, 'rgba(160,80,30,.6)', 3);
    circ(c, fx + 9, y - 2, 2, '#1d3a4a');
  });

  // DIFF 4 — turtle spots
  const tx = 512 + Math.sin(t * 0.7) * 7, ty = 104 + Math.sin(t * 1.1) * 4;
  ell(c, tx - 30, ty + 12, 15, 7, '#6d9a6e', 0.6);
  ell(c, tx + 26, ty + 16, 15, 7, '#6d9a6e', -0.5);
  ell(c, tx, ty, 38, 24, '#7aab7e');
  ell(c, tx, ty - 3, 30, 18, '#8fbc8a');
  if (v === 0) {
    for (const [dx, dy, r] of [[-16, -8, 7], [2, -12, 8], [16, -4, 6], [-6, 4, 6], [12, 8, 5]])
      circ(c, tx + dx, ty + dy, r, '#5d8a5e');
  }
  circ(c, tx + 44, ty - 4, 10, '#8fbc8a');
  circ(c, tx + 48, ty - 7, 2.2, '#1d3a4a');
  curve(c, tx + 46, ty + 2, tx + 50, ty + 4, tx + 53, ty + 1, '#4a703e', 2);

  // kelp forest, both edges
  for (const baseX of [26, 52, 556, 582]) {
    for (let k = 0; k < 3; k++) {
      const x = baseX + k * 9 - 9;
      c.beginPath(); c.moveTo(x, 470);
      for (let s = 1; s <= 5; s++) {
        c.quadraticCurveTo(x + Math.sin(t * 1.3 + s + k) * 12, 470 - s * 52 + 26,
          x + Math.sin(t * 1.3 + s * 1.4 + k) * 14, 470 - s * 52);
      }
      c.strokeStyle = k % 2 ? '#3f8a5e' : '#357a50'; c.lineWidth = 7; c.lineCap = 'round'; c.stroke();
      for (let s = 1; s < 5; s++) leaf(c, x + Math.sin(t * 1.3 + s * 1.4 + k) * 14, 470 - s * 52, 20, 6, -0.8 + (s % 2) * 1.9, '#4a9a6a');
    }
  }

  // ---- the research dome ----
  shadow(c, 196, 462, 140, 13, 0.3);
  c.fillStyle = '#dfe9ec'; rr(c, 76, 300, 240, 158, 16); c.fill();
  bricks(c, 76, 300, 240, 158, 'rgba(120,150,160,.35)', 43);
  c.save();
  c.beginPath(); c.arc(196, 302, 122, Math.PI, 0); c.closePath(); c.clip();
  grad(c, 74, 180, 244, 124, [[0, '#bfe6f2'], [1, '#7fc4dc']]);
  c.restore();
  c.beginPath(); c.arc(196, 302, 122, Math.PI, 0);
  c.strokeStyle = '#e8f2f4'; c.lineWidth = 9; c.stroke();
  for (const a of [0.35, 0.8, 1.25, 1.9, 2.35, 2.8]) {
    line(c, 196, 302, 196 + Math.cos(Math.PI + a) * -122 * Math.cos(a) * 0 + Math.cos(Math.PI - a) * 122, 302 - Math.sin(a) * 122, 'rgba(232,242,244,.85)', 5);
  }
  ell(c, 150, 228, 34, 16, 'rgba(255,255,255,.5)', -0.6);
  // inside the dome: plants, desk, lamp
  pine(c, 128, 302, 74, '#4a8a52');
  pine(c, 262, 302, 60, '#5d9a62');
  c.fillStyle = '#8a6a4a'; c.fillRect(168, 276, 58, 8);
  c.fillRect(174, 284, 6, 18); c.fillRect(214, 284, 6, 18);
  c.fillStyle = '#31556e'; rr(c, 182, 254, 30, 22, 3); c.fill();
  c.fillStyle = '#bfe6f2'; rr(c, 186, 258, 22, 14, 2); c.fill();
  line(c, 190, 268, 204, 262, '#2e8b84', 2.5);
  // DIFF 1 — dome number changes
  c.fillStyle = '#1d4a5e'; rr(c, 122, 318, 148, 34, 8); c.fill();
  c.strokeStyle = '#f4c95d'; c.lineWidth = 2.5; rr(c, 127, 323, 138, 24, 6); c.stroke();
  txt(c, v === 1 ? 'REEF LAB 8' : 'REEF LAB 3', 196, 336, 23, '#ffe9b8');
  // portholes; DIFF 2 — one goes dark
  for (let i = 0; i < 3; i++) {
    const x = 112 + i * 64;
    circ(c, x, 392, 24, '#9ab8c2');
    const dark = v === 1 && i === 0;
    circ(c, x, 392, 18, dark ? '#22485e' : '#ffd98a');
    if (!dark) { ell(c, x - 5, 386, 7, 4, 'rgba(255,255,255,.65)', -0.6); }
    for (let b = 0; b < 6; b++) {
      const a = (b / 6) * Math.PI * 2;
      circ(c, x + Math.cos(a) * 21, 392 + Math.sin(a) * 21, 2, '#5e7e8a');
    }
  }
  // airlock door + steps + crates
  c.fillStyle = '#e8763a'; rr(c, 268, 368, 40, 90, 18); c.fill();
  circ(c, 288, 396, 11, '#bfe6f2'); circ(c, 288, 396, 11, 'none');
  c.strokeStyle = '#b85a28'; c.lineWidth = 3;
  c.beginPath(); c.arc(288, 396, 11, 0, Math.PI * 2); c.stroke();
  circ(c, 300, 420, 4, '#5d3a24');
  c.fillStyle = '#a8763e'; rr(c, 84, 424, 36, 32, 3); c.fill();
  line(c, 84, 424, 120, 456, '#7a5226', 3); line(c, 120, 424, 84, 456, '#7a5226', 3);
  // antenna + beacon
  line(c, 196, 182, 196, 140, '#dfe9ec', 5);
  circ(c, 196, 134, 7, Math.sin(t * 4) > 0 ? '#ff6b5e' : '#c94f42');
  circ(c, 196, 134, 13, 'rgba(255,107,94,.3)');
  // DIFF 11 — bubble column thins out
  const bubbleN = v === 1 ? 3 : 6;
  for (let i = 0; i < bubbleN; i++) {
    const by = 300 - ((t * 34 + i * 38) % 150);
    const bx = 322 + Math.sin(t * 2.4 + i * 2) * 6;
    circ(c, bx, by, 4 + (i % 3) * 2, 'rgba(220,245,255,.35)');
    c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 1.6;
    c.beginPath(); c.arc(bx, by, 4 + (i % 3) * 2, 0, Math.PI * 2); c.stroke();
  }
  line(c, 316, 306, 316, 330, '#9ab8c2', 7);

  // DIFF 3 — diver's tank repainted
  const dx = 452, dy = 216 + Math.sin(t * 1.5) * 6;
  curve(c, dx - 6, dy + 26, dx - 34, dy + 48, dx - 52, dy + 38 + Math.sin(t * 5) * 6, '#31556e', 11);
  curve(c, dx + 8, dy + 28, dx - 16, dy + 56, dx - 38, dy + 58 + Math.cos(t * 5) * 6, '#2a4a62', 11);
  poly(c, [[dx - 52, dy + 38], [dx - 72, dy + 28], [dx - 68, dy + 50]], '#f4c95d');
  poly(c, [[dx - 38, dy + 58], [dx - 58, dy + 58], [dx - 46, dy + 74]], '#f4c95d');
  ell(c, dx, dy, 19, 30, '#e8763a', 0.35);
  c.fillStyle = v === 1 ? '#ef7fa8' : '#f4c95d';
  rr(c, dx - 30, dy - 26, 17, 46, 8); c.fill();
  line(c, dx - 30, dy - 8, dx - 13, dy - 8, 'rgba(90,60,20,.5)', 3);
  line(c, dx - 30, dy + 8, dx - 13, dy + 8, 'rgba(90,60,20,.5)', 3);
  circ(c, dx + 10, dy - 34, 15, '#f2c49b');
  c.beginPath(); c.arc(dx + 10, dy - 34, 16, Math.PI * 0.95, Math.PI * 2.05);
  c.strokeStyle = '#31556e'; c.lineWidth = 7; c.stroke();
  rr(c, dx - 2, dy - 42, 26, 15, 7); c.fillStyle = 'rgba(140,210,235,.9)'; c.fill();
  circ(c, dx + 15, dy - 35, 2.4, '#1d3a4a');
  curve(c, dx + 14, dy - 20, dx - 8, dy - 14, dx - 20, dy - 24, '#3a3f4a', 4);
  curve(c, dx + 16, dy + 2, dx + 40, dy + 12, dx + 52, dy + 2 + Math.sin(t * 3) * 4, '#e8763a', 10);
  circ(c, dx + 54, dy + 2 + Math.sin(t * 3) * 4, 6, '#f2c49b');
  for (let i = 0; i < 4; i++) {
    const by = dy - 52 - ((t * 26 + i * 22) % 66);
    circ(c, dx + 22 + Math.sin(t * 3 + i * 2) * 4, by, 3 + i, 'rgba(220,245,255,.4)');
  }
  // camera flash box in the diver's other hand
  c.fillStyle = '#3a3f4a'; rr(c, dx + 38, dy - 16, 22, 16, 3); c.fill();
  circ(c, dx + 49, dy - 8, 5, '#bfe6f2');

  // DIFF 10 — seahorse turns around
  const sx = 362, sy = 338 + Math.sin(t * 1.8) * 5, dir = v === 1 ? -1 : 1;
  c.save(); c.translate(sx, sy); c.scale(dir, 1);
  curve(c, 0, -26, 16, -10, 8, 10, '#f4a259', 11);
  curve(c, 8, 10, 2, 30, -12, 26, '#f4a259', 8);
  curve(c, -12, 26, -22, 20, -16, 10, '#e8893a', 6);
  circ(c, 2, -30, 10, '#f4a259');
  poly(c, [[10, -34], [26, -30], [10, -25]], '#f4a259');
  for (let i = 0; i < 4; i++) poly(c, [[-4 + i * 2, -38 + i * 3], [2 + i * 2, -48 + i * 3], [6 + i * 2, -37 + i * 3]], '#e07a3a');
  ell(c, -8, -8, 12, 7, 'rgba(244,201,93,.85)', -0.7);
  circ(c, 6, -32, 2.4, '#1d3a4a');
  ell(c, 8, 2, 8, 13, '#f7bc7e');
  c.restore();

  // coral garden; DIFF 7 — the fan coral changes colour
  const fan = v === 1 ? '#e8763a' : '#9b6dd6';
  for (let i = 0; i < 9; i++) {
    const a = -Math.PI / 2 + (i - 4) * 0.24;
    curve(c, 262, 468, 262 + Math.cos(a) * 26, 468 + Math.sin(a) * 30, 262 + Math.cos(a) * 44, 468 + Math.sin(a) * 52, fan, 5);
    circ(c, 262 + Math.cos(a) * 44, 468 + Math.sin(a) * 52, 4, shade(fan, 34));
  }
  // branching coral, anemone, tube sponges
  for (const [bx, col] of [[150, '#ef7fa8'], [420, '#f49a4a']]) {
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + (i - 2) * 0.42;
      curve(c, bx, 472, bx + Math.cos(a) * 18, 472 + Math.sin(a) * 22, bx + Math.cos(a) * 32, 472 + Math.sin(a) * 40, col, 7);
      circ(c, bx + Math.cos(a) * 32, 472 + Math.sin(a) * 40, 5, shade(col, 30));
    }
  }
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    curve(c, 340, 478, 340 + Math.cos(a) * 12, 470 + Math.sin(a) * 6, 340 + Math.cos(a) * 19, 462 + Math.sin(a) * 8 + Math.sin(t * 3 + i) * 2, '#7fd4c1', 4);
  }
  circ(c, 340, 474, 9, '#5db8a4');
  for (const [x, h, col] of [[196, 34, '#f4c95d'], [214, 24, '#e8a13a'], [478, 30, '#9b6dd6']]) {
    c.fillStyle = col; rr(c, x, 472 - h, 15, h, 6); c.fill();
    ell(c, x + 7.5, 472 - h, 7.5, 3.5, shade(col, -36));
  }

  // DIFF 6 — octopus wears a sailor hat, or not
  shadow(c, 92, 494, 42, 8, 0.3);
  for (let i = 0; i < 6; i++) {
    const x = 62 + i * 12;
    curve(c, x, 472, x - 8 + (i % 2) * 16, 488, x - 12 + (i % 2) * 22, 492 + Math.sin(t * 3 + i * 1.6) * 3, '#d95f7e', 9);
  }
  ell(c, 92, 446, 30, 28, '#e8769a');
  ell(c, 92, 438, 22, 18, '#ef8fab');
  circ(c, 80, 448, 4.5, '#2a1a22'); circ(c, 104, 448, 4.5, '#2a1a22');
  circ(c, 81.5, 446.5, 1.6, '#fff'); circ(c, 105.5, 446.5, 1.6, '#fff');
  curve(c, 86, 460, 92, 465, 98, 460, '#a83a5e', 3);
  ell(c, 70, 458, 6, 4, 'rgba(244,140,170,.8)'); ell(c, 114, 458, 6, 4, 'rgba(244,140,170,.8)');
  if (v === 0) {
    ell(c, 92, 418, 20, 7, '#fdf6e3');
    c.fillStyle = '#fdf6e3'; rr(c, 78, 402, 28, 17, 6); c.fill();
    c.fillStyle = '#31556e'; c.fillRect(78, 414, 28, 5);
  }
  // DIFF 12 — crab raises a claw
  const crabY = 492;
  ell(c, 168, crabY, 19, 12, '#e85f3a');
  line(c, 160, crabY - 10, 156, crabY - 20, '#c94f2e', 3.5);
  line(c, 176, crabY - 10, 180, crabY - 20, '#c94f2e', 3.5);
  circ(c, 156, crabY - 22, 4, '#2a1a12'); circ(c, 180, crabY - 22, 4, '#2a1a12');
  for (let i = 0; i < 3; i++) {
    curve(c, 152, crabY + 2 + i * 4, 138, crabY + 6 + i * 4, 132, crabY + 14 + i * 3, '#c94f2e', 4);
    curve(c, 184, crabY + 2 + i * 4, 198, crabY + 6 + i * 4, 204, crabY + 14 + i * 3, '#c94f2e', 4);
  }
  circ(c, 140, crabY - 8, 9, '#e85f3a');
  poly(c, [[134, crabY - 14], [126, crabY - 24], [142, crabY - 18]], '#e85f3a');
  if (v === 0) {
    circ(c, 198, crabY - 26, 10, '#e85f3a');
    poly(c, [[204, crabY - 32], [214, crabY - 44], [196, crabY - 36]], '#e85f3a');
    curve(c, 184, crabY - 4, 194, crabY - 14, 198, crabY - 18, '#c94f2e', 6);
  } else {
    circ(c, 198, crabY - 6, 10, '#e85f3a');
    poly(c, [[204, crabY - 12], [214, crabY - 20], [196, crabY - 14]], '#e85f3a');
  }
  curve(c, 162, crabY + 4, 168, crabY + 8, 174, crabY + 4, '#8a3220', 2.5);
  // DIFF 8 — starfish on the sand
  if (v === 0) star(c, 392, 484, 17, '#f49a4a', -Math.PI / 2 + 0.3);
  if (v === 0) { circ(c, 392, 484, 3.5, '#c96a28'); speckle(c, 380, 472, 24, 24, 8, ['#ffd9a8'], 5, 1.6); }
  star(c, 92, 506, 11, '#ef7fa8', 0.4);
  // DIFF 9 — pearl in the clam
  ell(c, 486, 486, 30, 13, '#c9a8d8');
  c.beginPath(); c.ellipse(486, 478, 30, 14, 0, Math.PI, 0); c.closePath();
  c.fillStyle = '#b894cc'; c.fill();
  for (let i = 0; i < 5; i++) line(c, 486, 478, 462 + i * 12, 466 + Math.abs(i - 2) * 3, '#9a74b4', 2.5);
  ell(c, 486, 482, 20, 7, '#f6d8e8');
  if (v === 0) {
    circ(c, 486, 476, 8, '#ffffff');
    ell(c, 483, 473, 3, 2, 'rgba(190,220,240,.9)', -0.6);
  }
  // shells + pebbles
  for (const [x, y, col] of [[240, 502, '#f6c6c6'], [318, 506, '#f9dcbc'], [440, 504, '#f6c6c6'], [540, 498, '#e8d9f2']]) {
    c.beginPath(); c.arc(x, y, 9, Math.PI, 0); c.closePath(); c.fillStyle = col; c.fill();
    for (let i = 0; i < 3; i++) line(c, x, y, x - 7 + i * 7, y - 8, 'rgba(160,110,110,.6)', 1.8);
  }
}

/* ------------------------------------------------------------------ */
/* 4 · Orbit Greens — a retro space-station greenhouse                 */
/* ------------------------------------------------------------------ */

function paintOrbit(c, v, t) {
  grad(c, 0, 0, 600, 520, [[0, '#141c3a'], [0.6, '#1e2a52'], [1, '#2a3560']]);
  // starfield (seeded, same both panels)
  const st = rng(1234);
  for (let i = 0; i < 130; i++) {
    const x = st() * 600, y = st() * 380, r = 0.7 + st() * 1.7;
    const tw = 0.55 + 0.45 * Math.sin(t * 2.4 + i * 1.7);
    circ(c, x, y, r, `rgba(255,250,230,${0.45 * tw + 0.3})`);
  }
  // DIFF 2 — two bright stars missing from the little constellation
  const cons = [[52, 52], [82, 38], [112, 58], [96, 88], [64, 92], [128, 84], [44, 78]];
  cons.forEach(([x, y], i) => {
    if (v === 1 && (i === 2 || i === 5)) return;
    star(c, x, y, 7, '#ffe9b8');
  });
  // DIFF 1 — ringed planet loses its ring
  circ(c, 502, 88, 52, 'rgba(150,190,240,.16)');
  circ(c, 502, 88, 36, '#7fb3d9');
  c.save();
  c.beginPath(); c.arc(502, 88, 36, 0, Math.PI * 2); c.clip();
  for (let i = 0; i < 5; i++) {
    c.fillStyle = ['#93c2e2', '#6d9ec9', '#a8cfe8', '#5e8fbc', '#93c2e2'][i];
    c.fillRect(466, 58 + i * 13, 72, 8);
  }
  ell(c, 488, 76, 13, 7, 'rgba(255,255,255,.5)', -0.3);
  c.restore();
  if (v === 0) {
    c.beginPath(); c.ellipse(502, 92, 62, 15, -0.18, 0, Math.PI * 2);
    c.strokeStyle = '#f4c95d'; c.lineWidth = 7; c.stroke();
    c.beginPath(); c.ellipse(502, 92, 62, 15, -0.18, 0.15, Math.PI - 0.15);
    c.strokeStyle = '#d9a83e'; c.lineWidth = 7; c.stroke();
  }
  circ(c, 414, 52, 11, '#e8e2d2'); circ(c, 410, 48, 3, '#c9c2ae'); circ(c, 418, 56, 2.4, '#c9c2ae');
  // distant rocket
  c.save(); c.translate(196 + Math.sin(t * 0.6) * 5, 66); c.rotate(0.7);
  ell(c, 0, 0, 9, 20, '#e8e2d2');
  poly(c, [[-9, 12], [-18, 24], [-6, 20]], '#c94f42');
  poly(c, [[9, 12], [18, 24], [6, 20]], '#c94f42');
  circ(c, 0, -6, 5, '#7fc4dc');
  poly(c, [[-5, 20], [0, 34 + Math.sin(t * 9) * 4], [5, 20]], '#f4a259');
  c.restore();

  // greenhouse floor
  grad(c, 0, 428, 600, 92, [[0, '#4a5a72'], [1, '#333f55']]);
  for (let i = 0; i < 9; i++) line(c, i * 75, 428, i * 75 - 40, 520, 'rgba(20,28,48,.55)', 3);
  line(c, 0, 462, 600, 462, 'rgba(20,28,48,.55)', 3);
  line(c, 0, 494, 600, 494, 'rgba(20,28,48,.55)', 3);
  speckle(c, 0, 432, 600, 84, 50, ['rgba(190,215,240,.35)'], 61, 1.6);
  // soil beds along the back
  c.fillStyle = '#5d4230'; rr(c, 18, 402, 564, 30, 8); c.fill();
  speckle(c, 24, 406, 552, 22, 90, ['#7a5a3e', '#4a3424', '#8a6a4a'], 71, 2.4);

  // glass dome ribs
  c.beginPath(); c.arc(300, 432, 292, Math.PI, 0);
  c.strokeStyle = 'rgba(190,225,245,.85)'; c.lineWidth = 8; c.stroke();
  for (const a of [0.32, 0.72, 1.12, 1.57, 2.02, 2.42, 2.82]) {
    line(c, 300, 432, 300 + Math.cos(Math.PI - a) * 292, 432 - Math.sin(a) * 292, 'rgba(190,225,245,.4)', 4);
  }
  for (const r of [120, 205]) {
    c.beginPath(); c.arc(300, 432, r, Math.PI, 0);
    c.strokeStyle = 'rgba(190,225,245,.28)'; c.lineWidth = 3.5; c.stroke();
  }
  ell(c, 168, 190, 60, 20, 'rgba(255,255,255,.13)', -0.65);
  ell(c, 452, 150, 40, 13, 'rgba(255,255,255,.1)', -0.65);

  // DIFF 3 — grow-lamp colour
  line(c, 300, 142, 300, 108, '#9ab8c2', 4);
  circ(c, 300, 128, 30, v === 1 ? 'rgba(110,220,240,.35)' : 'rgba(255,205,110,.4)');
  poly(c, [[272, 122], [328, 122], [314, 100], [286, 100]], '#3a4a66');
  ell(c, 300, 124, 24, 8, v === 1 ? '#8fe3f2' : '#ffd76e');
  // DIFF 4 — the sign's crop changes
  c.fillStyle = '#22304e'; rr(c, 196, 152, 208, 38, 9); c.fill();
  c.strokeStyle = '#7fd4a8'; c.lineWidth = 2.5; rr(c, 202, 158, 196, 26, 6); c.stroke();
  txt(c, v === 1 ? 'ORBIT BEANS' : 'ORBIT GREENS', 300, 172, 24, '#c8f2d8');
  leaf(c, 216, 172, 14, 5, -0.5, '#7fd4a8');
  leaf(c, 384, 172, 14, 5, Math.PI + 0.5, '#7fd4a8');

  // DIFF 12 — hanging planter vanishes
  line(c, 96, 210, 96, 238, '#9ab8c2', 3);
  poly(c, [[76, 238], [116, 238], [108, 264], [84, 264]], '#c96a4a');
  for (let i = 0; i < 7; i++) leaf(c, 96, 238, 24, 7, -2.6 + i * 0.42, i % 2 ? '#5d9a62' : '#4a8a52');
  flower(c, 84, 224, 6, '#ef7fa8', '#fff3b0'); flower(c, 110, 220, 6, '#f4c95d', '#c94f42');
  if (v === 0) {
    line(c, 428, 196, 428, 224, '#9ab8c2', 3);
    poly(c, [[408, 224], [448, 224], [440, 250], [416, 250]], '#7a6ab8');
    for (let i = 0; i < 7; i++) leaf(c, 428, 224, 24, 7, -2.6 + i * 0.42, i % 2 ? '#6db87e' : '#57a06a');
    flower(c, 416, 210, 6, '#f6b8cd', '#fff3b0'); flower(c, 442, 206, 6, '#fdf6e3', '#f4c95d');
  }

  // DIFF 5 — tomato vine: one tomato still green
  curve(c, 104, 410, 92, 330, 108, 252, '#4a7a46', 6);
  curve(c, 104, 410, 128, 340, 122, 272, '#557f4e', 5);
  line(c, 96, 410, 96, 246, '#8a6a4a', 4); line(c, 128, 410, 128, 262, '#8a6a4a', 4);
  const lv = rng(91);
  for (let i = 0; i < 22; i++) {
    leaf(c, 84 + lv() * 62, 258 + lv() * 140, 20, 7, lv() * 6.3, i % 2 ? '#5d9a52' : '#4a8a46');
  }
  const toms = [[92, 282], [124, 306], [98, 338], [128, 366], [104, 392]];
  toms.forEach(([x, y], i) => {
    const col = v === 1 && i === 2 ? '#8fbc6a' : '#e04a3a';
    circ(c, x, y, 12, col);
    ell(c, x - 4, y - 4, 4, 2.6, 'rgba(255,255,255,.55)', -0.6);
    star(c, x, y - 12, 6, '#4a7a46');
  });
  // lettuce + carrot bed, centre-left
  for (let i = 0; i < 4; i++) {
    const x = 168 + i * 34;
    for (let k = 0; k < 6; k++) leaf(c, x, 408, 17, 7, -2.7 + k * 0.45, k % 2 ? '#8fbc6a' : '#7aab5e');
    circ(c, x, 404, 8, '#a8cc84');
  }
  // sunflowers right bed
  for (const [x, h] of [[512, 108], [548, 88]]) {
    curve(c, x, 410, x - 4, 410 - h / 2, x, 410 - h, '#4a7a46', 5);
    leaf(c, x, 410 - h / 2, 22, 8, -0.4, '#5d9a52');
    leaf(c, x, 410 - h / 3, 20, 7, Math.PI + 0.4, '#4a8a46');
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      ell(c, x + Math.cos(a) * 15, 410 - h + Math.sin(a) * 15, 10, 5, '#f4c95d', a);
    }
    circ(c, x, 410 - h, 11, '#7a5226');
    speckle(c, x - 8, 402 - h, 16, 16, 12, ['#5d3a1a'], x, 1.6);
  }

  // DIFF 7 — control panel gauge needle
  c.fillStyle = '#2c3a58'; rr(c, 424, 252, 96, 118, 10); c.fill();
  c.strokeStyle = '#5e7e9e'; c.lineWidth = 3; rr(c, 424, 252, 96, 118, 10); c.stroke();
  circ(c, 472, 292, 27, '#fdf6e3');
  for (let i = 0; i <= 6; i++) {
    const a = Math.PI * 0.75 + (i / 6) * Math.PI * 1.5;
    line(c, 472 + Math.cos(a) * 20, 292 + Math.sin(a) * 20, 472 + Math.cos(a) * 24, 292 + Math.sin(a) * 24, i > 4 ? '#c94f42' : '#5d6a7e', 3);
  }
  const needleA = v === 1 ? Math.PI * 0.75 + Math.PI * 1.32 : Math.PI * 0.75 + Math.PI * 0.55;
  line(c, 472, 292, 472 + Math.cos(needleA) * 19, 292 + Math.sin(needleA) * 19, '#c94f42', 4);
  circ(c, 472, 292, 4, '#3a3f4a');
  txt(c, 'O2', 472, 330, 14, '#bfe6f2');
  for (let i = 0; i < 4; i++) {
    circ(c, 442 + i * 20, 350, 6, ['#ff6b5e', '#f4c95d', '#7fd4a8', '#8fe3f2'][i]);
    if (i === 2 && Math.sin(t * 4) > 0) circ(c, 442 + i * 20, 350, 10, 'rgba(127,212,168,.35)');
  }
  // pipes from panel to floor
  curve(c, 448, 370, 448, 404, 430, 428, '#5e7e9e', 8);
  curve(c, 496, 370, 496, 404, 514, 428, '#4a6a8a', 8);

  // DIFF 6 — robot gardener's antenna light
  shadow(c, 300, 486, 52, 10, 0.35);
  ell(c, 276, 476, 17, 9, '#3a4a66'); ell(c, 324, 476, 17, 9, '#3a4a66');
  c.fillStyle = '#dfe9ec'; rr(c, 262, 356, 76, 112, 22); c.fill();
  c.fillStyle = '#bfe0d8'; rr(c, 276, 380, 48, 52, 10); c.fill();
  // heart-meter on the chest
  poly(c, [[300, 420], [284, 402], [292, 392], [300, 400], [308, 392], [316, 402]], '#e85f7e');
  for (let i = 0; i < 3; i++) circ(c, 284 + i * 16, 446, 5, ['#f4c95d', '#7fd4a8', '#8fe3f2'][i]);
  curve(c, 264, 380, 232, 400, 222, 430, '#b8ccd4', 13);
  curve(c, 336, 380, 366, 396, 374, 424, '#b8ccd4', 13);
  circ(c, 222, 434, 10, '#8aa4b4'); circ(c, 376, 428, 10, '#8aa4b4');
  // head
  c.fillStyle = '#eef4f6'; rr(c, 258, 286, 84, 66, 24); c.fill();
  c.fillStyle = '#22304e'; rr(c, 270, 300, 60, 40, 16); c.fill();
  circ(c, 288, 318, 7, '#8fe3f2'); circ(c, 312, 318, 7, '#8fe3f2');
  circ(c, 290, 316, 2.4, '#fff'); circ(c, 314, 316, 2.4, '#fff');
  curve(c, 292, 332, 300, 337, 308, 332, '#8fe3f2', 3);
  ell(c, 276, 330, 5, 3.4, 'rgba(244,160,180,.8)'); ell(c, 324, 330, 5, 3.4, 'rgba(244,160,180,.8)');
  circ(c, 254, 319, 9, '#f4c95d'); circ(c, 346, 319, 9, '#f4c95d');
  line(c, 300, 286, 300, 258, '#8aa4b4', 5);
  if (v === 0) {
    circ(c, 300, 250, 12, 'rgba(255,215,110,.4)');
    star(c, 300, 250, 10, '#ffd76e');
  } else {
    circ(c, 300, 252, 6, '#5e7e9e');
  }
  // sprout the robot is holding out
  c.fillStyle = '#c96a4a'; poly(c, [[360, 428], [392, 428], [386, 452], [366, 452]], '#c96a4a');
  curve(c, 376, 428, 376, 412, 376, 404, '#4a8a52', 4);
  leaf(c, 376, 406, 16, 6, -2.5, '#5d9a62'); leaf(c, 376, 404, 16, 6, -0.6, '#6db87e');

  // DIFF 10 — watering can droplets
  c.fillStyle = '#e8763a'; rr(c, 176, 440, 44, 34, 8); c.fill();
  curve(c, 220, 448, 244, 436, 252, 424, '#c95f28', 8);
  poly(c, [[246, 414], [262, 420], [252, 434]], '#c95f28');
  curve(c, 176, 446, 156, 440, 158, 458, '#c95f28', 6);
  ell(c, 198, 440, 14, 5, '#b85a28');
  if (v === 0) {
    for (let i = 0; i < 7; i++) {
      const dropY = 436 + ((t * 60 + i * 13) % 34);
      ell(c, 256 + (i % 3) * 7 - 6, dropY, 3, 5, 'rgba(140,210,240,.9)');
    }
    ell(c, 258, 478, 22, 5, 'rgba(140,210,240,.4)');
  }
  // DIFF 8 — flower bed colour
  const bedPetal = v === 1 ? '#8fe3f2' : '#ef7fa8';
  c.fillStyle = '#5d4230'; rr(c, 52, 462, 150, 34, 8); c.fill();
  for (let i = 0; i < 6; i++) {
    const x = 72 + i * 24;
    line(c, x, 466, x, 446, '#4a8a52', 4);
    leaf(c, x, 458, 13, 5, -0.5 + (i % 2), '#5d9a62');
    flower(c, x, 440, 9, bedPetal, '#fff3b0');
  }
  // DIFF 11 — crate number flips
  shadow(c, 404, 500, 40, 8, 0.35);
  c.fillStyle = '#a8763e'; rr(c, 368, 458, 74, 42, 4); c.fill();
  for (let i = 0; i < 3; i++) line(c, 368, 470 + i * 11, 442, 470 + i * 11, '#7a5226', 3);
  c.fillStyle = '#fdf6e3'; rr(c, 388, 466, 34, 26, 3); c.fill();
  txt(c, v === 1 ? '70' : '07', 405, 480, 20, '#5d3a24');
  ell(c, 384, 454, 11, 8, '#e04a3a'); ell(c, 406, 450, 11, 8, '#e8763a'); ell(c, 426, 454, 11, 8, '#e04a3a');
  // DIFF 9 — helmet cat's stripe
  shadow(c, 508, 500, 42, 8, 0.35);
  ell(c, 508, 472, 24, 20, '#e8e2d2');
  circ(c, 508, 444, 17, '#f2c49b');
  poly(c, [[495, 436], [497, 420], [506, 432]], '#e8893a');
  poly(c, [[521, 436], [519, 420], [510, 432]], '#e8893a');
  circ(c, 508, 444, 26, 'rgba(180,225,245,.28)');
  c.beginPath(); c.arc(508, 444, 26, 0, Math.PI * 2);
  c.strokeStyle = 'rgba(220,242,252,.9)'; c.lineWidth = 3.5; c.stroke();
  ell(c, 496, 430, 8, 4, 'rgba(255,255,255,.7)', -0.7);
  if (v === 0) {
    c.save();
    c.beginPath(); c.arc(508, 444, 17, 0, Math.PI * 2); c.clip();
    c.fillStyle = '#e8893a'; c.fillRect(491, 427, 34, 11);
    c.restore();
  }
  circ(c, 501, 446, 2.6, '#2a2118'); circ(c, 515, 446, 2.6, '#2a2118');
  poly(c, [[505, 452], [511, 452], [508, 456]], '#c94f6e');
  curve(c, 530, 484, 550, 476, 546, 454 + Math.sin(t * 2.6) * 4, '#e8893a', 7);
  ell(c, 494, 490, 10, 5, '#e8e2d2'); ell(c, 522, 490, 10, 5, '#e8e2d2');
  circ(c, 508, 466, 5, '#f4c95d');
  // string lights along the dome base
  curve(c, 30, 402, 300, 446, 570, 402, 'rgba(160,190,215,.6)', 2.5);
  for (let i = 0; i < 13; i++) {
    const u = (i + 0.5) / 13;
    const x = 30 + 540 * u;
    const y = (1 - u) * (1 - u) * 402 + 2 * (1 - u) * u * 446 + u * u * 402;
    circ(c, x, y + 7, 5, ['#ffd76e', '#ef7fa8', '#8fe3f2', '#7fd4a8'][i % 4]);
    circ(c, x, y + 7, 9, 'rgba(255,230,170,.18)');
  }
}

export const SCENES = [
  {
    id: 'bramble-lane',
    title: 'Dawn on Bramble Lane',
    place: 'Alpine bakery street',
    paint: paintBakery,
    diffs: [
      { x: 498, y: 66, r: 42, label: 'a bird is missing from the morning flock' },
      { x: 300, y: 208, r: 52, label: 'the bakery sign now promises jam, not honey' },
      { x: 300, y: 252, r: 54, label: 'the awning stripes turned teal' },
      { x: 118, y: 450, r: 40, label: 'the lane cat changed its coat' },
      { x: 526, y: 252, r: 32, label: 'the street lamp went out' },
      { x: 93, y: 298, r: 40, label: 'the window-box flowers changed colour' },
      { x: 513, y: 440, r: 36, label: 'the bicycle basket lost its flowers' },
      { x: 148, y: 98, r: 40, label: 'one smoke puff fewer from the chimney' },
      { x: 303, y: 150, r: 40, label: 'the middle bunting flag is gone' },
      { x: 512, y: 196, r: 34, label: 'the clock tells a different time' },
      { x: 217, y: 456, r: 42, label: 'a loaf is missing from the crate' },
      { x: 471, y: 373, r: 40, label: 'the front door was repainted blue' },
    ],
  },
  {
    id: 'maple-hour',
    title: 'Maple Hour',
    place: 'Kyoto tea garden',
    paint: paintKyoto,
    diffs: [
      { x: 508, y: 74, r: 40, label: 'the sun became a crescent moon' },
      { x: 104, y: 94, r: 34, label: 'the pagoda finial rings vanished' },
      { x: 472, y: 214, r: 50, label: 'matcha became mochi on the sign' },
      { x: 472, y: 277, r: 40, label: 'the noren curtain pattern changed' },
      { x: 282, y: 138, r: 50, label: 'one crown of maple is still green' },
      { x: 178, y: 342, r: 38, label: 'the stone lantern went dark' },
      { x: 330, y: 472, r: 50, label: 'one koi fewer in the pond' },
      { x: 330, y: 297, r: 46, label: 'the parasol changed colour' },
      { x: 130, y: 410, r: 30, label: 'the crane lost its red crown' },
      { x: 215, y: 487, r: 44, label: 'a stepping stone is missing' },
      { x: 575, y: 300, r: 44, label: 'a bamboo shoot shot up' },
      { x: 424, y: 486, r: 38, label: 'the turtle left its warm rock' },
    ],
  },
  {
    id: 'reef-lab',
    title: 'Reef Lab',
    place: 'coral-shelf research dome',
    paint: paintReef,
    diffs: [
      { x: 196, y: 336, r: 54, label: 'the dome number changed' },
      { x: 112, y: 392, r: 34, label: 'a porthole went dark' },
      { x: 430, y: 216, r: 42, label: "the diver's tank was repainted pink" },
      { x: 512, y: 104, r: 50, label: 'the turtle lost its spots' },
      { x: 345, y: 72, r: 54, label: 'the fish school lost a member' },
      { x: 92, y: 418, r: 40, label: 'the octopus lost its sailor hat' },
      { x: 262, y: 440, r: 48, label: 'the fan coral changed colour' },
      { x: 392, y: 484, r: 32, label: 'the starfish wandered off' },
      { x: 486, y: 478, r: 40, label: 'the clam lost its pearl' },
      { x: 362, y: 338, r: 42, label: 'the seahorse turned around' },
      { x: 322, y: 235, r: 46, label: 'the bubble column thinned out' },
      { x: 196, y: 470, r: 40, label: 'the crab lowered its claw' },
    ],
  },
  {
    id: 'orbit-greens',
    title: 'Orbit Greens',
    place: 'space-station greenhouse',
    paint: paintOrbit,
    diffs: [
      { x: 502, y: 90, r: 64, label: 'the planet lost its ring' },
      { x: 88, y: 64, r: 52, label: 'two stars left the little constellation' },
      { x: 300, y: 118, r: 38, label: 'the grow-lamp turned cyan' },
      { x: 300, y: 172, r: 58, label: 'the sign now grows beans, not greens' },
      { x: 108, y: 338, r: 52, label: 'one tomato is still green' },
      { x: 300, y: 252, r: 34, label: "the robot's antenna star went out" },
      { x: 472, y: 292, r: 40, label: 'the oxygen gauge needle jumped' },
      { x: 127, y: 446, r: 52, label: 'the flower bed changed colour' },
      { x: 508, y: 440, r: 40, label: "the helmet cat lost its stripe" },
      { x: 252, y: 450, r: 42, label: 'the watering can stopped dripping' },
      { x: 405, y: 478, r: 42, label: 'the crate number flipped' },
      { x: 428, y: 224, r: 44, label: 'a hanging planter vanished' },
    ],
  },
];
