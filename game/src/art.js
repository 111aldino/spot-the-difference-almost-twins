// Almost Twins — tiny vector-painting toolkit.
// Every scene is painted fresh each frame from these primitives; a seeded
// generator keeps textures (cobbles, leaves, stars) identical in both
// panels and from run to run, so the only differences are the planted ones.

export function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function rr(c, x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
}

export function circ(c, x, y, r, fill) {
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { c.fillStyle = fill; c.fill(); }
}

export function ell(c, x, y, rx, ry, fill, rot = 0) {
  c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  if (fill) { c.fillStyle = fill; c.fill(); }
}

export function poly(c, pts, fill) {
  c.beginPath();
  c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.closePath();
  if (fill) { c.fillStyle = fill; c.fill(); }
}

export function line(c, x1, y1, x2, y2, stroke, w = 2, cap = 'round') {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2);
  c.strokeStyle = stroke; c.lineWidth = w; c.lineCap = cap; c.stroke();
}

export function curve(c, x1, y1, cx, cy, x2, y2, stroke, w = 2) {
  c.beginPath(); c.moveTo(x1, y1); c.quadraticCurveTo(cx, cy, x2, y2);
  c.strokeStyle = stroke; c.lineWidth = w; c.lineCap = 'round'; c.stroke();
}

export function txt(c, s, x, y, size, fill, align = 'center', weight = 'bold', font = 'Georgia, serif') {
  c.font = `${weight} ${size}px ${font}`;
  c.textAlign = align; c.textBaseline = 'middle';
  c.fillStyle = fill; c.fillText(s, x, y);
}

export function grad(c, x, y, w, h, stops) {
  const g = c.createLinearGradient(x, y, x, y + h);
  for (const [o, col] of stops) g.addColorStop(o, col);
  c.fillStyle = g; c.fillRect(x, y, w, h);
  return g;
}

export function shadow(c, x, y, rx, ry, a = 0.18) {
  ell(c, x, y, rx, ry, `rgba(30,20,10,${a})`);
}

// A puffy cloud built from overlapping ellipses, drifting with time t.
export function cloud(c, x, y, s, fill, t = 0, drift = 6) {
  const dx = Math.sin(t * 0.12 + x * 0.01) * drift;
  ell(c, x + dx, y, 34 * s, 15 * s, fill);
  ell(c, x + dx - 24 * s, y + 5 * s, 24 * s, 12 * s, fill);
  ell(c, x + dx + 26 * s, y + 5 * s, 26 * s, 12 * s, fill);
  ell(c, x + dx + 2 * s, y - 9 * s, 22 * s, 13 * s, fill);
}

// One little bird: two arcs. flap shifts the wing tips.
export function bird(c, x, y, s, col, flap = 0) {
  const f = Math.sin(flap) * 3 * s;
  curve(c, x - 10 * s, y + f, x - 4 * s, y - 5 * s, x, y, col, 2.2 * s);
  curve(c, x, y, x + 4 * s, y - 5 * s, x + 10 * s, y + f, col, 2.2 * s);
}

// Five-point star (also used for score stars).
export function star(c, x, y, r, fill, rot = -Math.PI / 2) {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = rot + (i * Math.PI) / 5;
    pts.push([x + Math.cos(a) * rad, y + Math.sin(a) * rad]);
  }
  poly(c, pts, fill);
}

// Leaf / petal shape pointing along angle a.
export function leaf(c, x, y, len, wid, a, fill) {
  c.save(); c.translate(x, y); c.rotate(a);
  c.beginPath();
  c.moveTo(0, 0);
  c.quadraticCurveTo(len * 0.5, -wid, len, 0);
  c.quadraticCurveTo(len * 0.5, wid, 0, 0);
  c.fillStyle = fill; c.fill();
  c.restore();
}

// Flower: five petals around a heart.
export function flower(c, x, y, r, petal, heart) {
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    ell(c, x + Math.cos(a) * r * 0.72, y + Math.sin(a) * r * 0.72, r * 0.62, r * 0.42, petal, a);
  }
  circ(c, x, y, r * 0.42, heart);
}

// Striped awning / umbrella canopy clipped to a trapezoid.
export function stripes(c, x, y, w, h, cols, n = 8, skew = 0) {
  c.save();
  c.beginPath();
  c.moveTo(x, y); c.lineTo(x + w, y);
  c.lineTo(x + w - skew, y + h); c.lineTo(x + skew, y + h);
  c.closePath(); c.clip();
  const sw = w / n;
  for (let i = 0; i < n; i++) {
    c.fillStyle = cols[i % cols.length];
    c.fillRect(x + i * sw, y, sw + 1, h);
  }
  c.restore();
}

// Brick courses inside a rect, offset every other row.
export function bricks(c, x, y, w, h, mortar, seed = 7) {
  const r = rng(seed);
  c.strokeStyle = mortar; c.lineWidth = 1.4;
  const bh = 13, bw = 34;
  for (let row = 0, yy = y; yy < y + h; row++, yy += bh) {
    line(c, x, yy, x + w, yy, mortar, 1.2);
    const off = row % 2 ? bw / 2 : 0;
    for (let xx = x + off; xx < x + w; xx += bw) {
      if (r() > 0.25) line(c, xx, yy, xx, Math.min(yy + bh, y + h), mortar, 1.2);
    }
  }
}

// Scattered dots (texture): gravel, sparkle, plankton, confetti.
export function speckle(c, x, y, w, h, n, cols, seed, rMax = 2.4) {
  const r = rng(seed);
  for (let i = 0; i < n; i++) {
    circ(c, x + r() * w, y + r() * h, 0.8 + r() * rMax, cols[(r() * cols.length) | 0]);
  }
}

// Window with frame, cross muntins, warm glass and a sill.
export function windowPane(c, x, y, w, h, glass, frame) {
  c.fillStyle = frame; rr(c, x - 3, y - 3, w + 6, h + 6, 4); c.fill();
  grad(c, x, y, w, h, [[0, glass], [1, shade(glass, -28)]]);
  line(c, x + w / 2, y, x + w / 2, y + h, frame, 3);
  line(c, x, y + h / 2, x + w, y + h / 2, frame, 3);
  c.fillStyle = 'rgba(255,255,255,.35)';
  poly(c, [[x + 4, y + h - 6], [x + w * 0.42, y + 4], [x + w * 0.62, y + 4], [x + 16, y + h - 6]], 'rgba(255,255,255,.28)');
}

// Darken/lighten a #rrggbb colour by amt (-255..255).
export function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  const cl = (v) => Math.max(0, Math.min(255, v));
  const r = cl((n >> 16) + amt), g = cl(((n >> 8) & 255) + amt), b = cl((n & 255) + amt);
  return `rgb(${r},${g},${b})`;
}

// Pine / fir tree with layered boughs.
export function pine(c, x, y, h, col, trunk = '#6b4a2f') {
  c.fillStyle = trunk; c.fillRect(x - 4, y - h * 0.14, 8, h * 0.14);
  for (let i = 0; i < 4; i++) {
    const w = h * (0.42 - i * 0.085), yy = y - h * 0.1 - i * h * 0.21;
    poly(c, [[x - w / 2, yy], [x + w / 2, yy], [x, yy - h * 0.34]], shade(col, i * 10));
  }
}
