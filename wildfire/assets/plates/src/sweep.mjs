// sweep: ONE SWEEP. The landscape the model solves (264 by 180 cells of 30 m, 7.92 by 5.40 km,
// src/field.js:4-6) with the ignition (cell 96, 108; src/app.js:26), magnified to the real
// arrival minutes the app showed around it (patch.mjs). Keyed groups land on the words:
// the two dimensions (K-w, K-h), the 30 m cell (K-cell), the ignition and its zoom (K-ig), the
// 16-neighbour stencil (K-st, src/fire.js:11-22), then the minutes in the order the sweep
// settles them, earliest first (K-b0 to K-b5).
//
//   node assets/plates/src/sweep.mjs

import { line, circle, rect, path_, dimLine, register, mono, note, writePlate, P, arrowHead, W, H } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { PATCH, IG } from "./patch.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the landscape, 264 x 180
const L = { x: 70, y: 210, w: 580 };
L.k = L.w / 264;
L.h = 180 * L.k;
main.push(rect(L.x, L.y, L.w, L.h));
for (let i = 6; i < 264; i += 6) con.push(line(L.x + i * L.k, L.y, L.x + i * L.k, L.y + L.h));
for (let j = 6; j < 180; j += 6) con.push(line(L.x, L.y + j * L.k, L.x + L.w, L.y + j * L.k));
lbl.push(mono(L.x, 165, "THE LANDSCAPE", { size: 19, ls: 4 }));

// ---------------------------------------------------------------- the patch, 9 x 7 cells
const Q = { x: 800, y: 210, s: 76 };
const R = PATCH.length, C = PATCH[0].length;
main.push(rect(Q.x, Q.y, C * Q.s, R * Q.s));
for (let c = 1; c < C; c++) con.push(line(Q.x + c * Q.s, Q.y, Q.x + c * Q.s, Q.y + R * Q.s));
for (let r = 1; r < R; r++) con.push(line(Q.x, Q.y + r * Q.s, Q.x + C * Q.s, Q.y + r * Q.s));
lbl.push(mono(Q.x, 165, "EARLIEST MINUTE, AFTER 14:00", { size: 19, ls: 4 }));
writePlate("sweep", "One sweep: 264 by 180 cells of 30 m, each given the earliest minute fire can reach it", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed groups
const groups = {};
groups.w = { w: 1.4, items: [dimLine(L.x, 186, L.x + L.w, 186), mono(L.x + L.w, 165, "264 CELLS · 7.92 KM", { anchor: "end", size: 19, ls: 2 })] };
groups.h = { w: 1.4, items: [dimLine(44, L.y, 44, L.y + L.h), `<text x="30" y="${(L.y + L.h / 2).toFixed(1)}" text-anchor="middle" font-size="19" letter-spacing="2" class="mono" font-family="JetBrains Mono, ui-monospace, monospace" fill="currentColor" transform="rotate(-90 30 ${(L.y + L.h / 2).toFixed(1)})">180 CELLS · 5.40 KM</text>`] };
// one cell of the patch measured: 30 m
groups.cell = { w: 1.4, items: [dimLine(Q.x, Q.y + R * Q.s + 22, Q.x + Q.s, Q.y + R * Q.s + 22), mono(Q.x + Q.s + 14, Q.y + R * Q.s + 29, "ONE CELL = 30 M", { size: 19, ls: 2 })] };

// the ignition on the landscape, the zoom box and the zoom lines to the patch
{
  const gx = 96, gy = 108;
  const ix = L.x + (gx + 0.5) * L.k, iy = L.y + (gy + 0.5) * L.k;
  const bx0 = L.x + 92 * L.k, bx1 = L.x + 101 * L.k, by0 = L.y + 105 * L.k, by1 = L.y + 112 * L.k;
  groups.ig = {
    w: 1.6,
    items: [
      rect(bx0, by0, bx1 - bx0, by1 - by0),
      path_(`M${P(bx1, by0)}L${P(Q.x, Q.y)}`),
      path_(`M${P(bx1, by1)}L${P(Q.x, Q.y + R * Q.s)}`),
      path_(`M${P(ix - 9, iy)}L${P(ix + 9, iy)}M${P(ix, iy - 9)}L${P(ix, iy + 9)}`),
      path_(`M${P(ix, iy + 12)}L${P(ix, L.y + L.h + 14)}`),
      note(ix + 12, L.y + L.h + 34, "ignition, 14:00", { size: 25 }),
    ],
  };
}

// the 16-neighbour stencil: a 5 x 5 inset with arrows from the centre
{
  const s = 30, x0 = 92, y0 = 668, cx = x0 + 2.5 * s, cy = y0 + 2.5 * s;
  const items = [rect(x0, y0, 5 * s, 5 * s)];
  for (let i = 1; i < 5; i++) items.push(line(x0 + i * s, y0, x0 + i * s, y0 + 5 * s), line(x0, y0 + i * s, x0 + 5 * s, y0 + i * s));
  const steps = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1], [2, 1], [2, -1], [-2, 1], [-2, -1], [1, 2], [1, -2], [-1, 2], [-1, -2]];
  for (const [dx, dy] of steps) {
    const ex = cx + dx * s, ey = cy + dy * s, a = Math.atan2(dy, dx);
    const sx = cx + Math.cos(a) * 6, sy = cy + Math.sin(a) * 6;
    const tx = ex - Math.cos(a) * 5, ty = ey - Math.sin(a) * 5;
    items.push(path_(`M${P(sx, sy)}L${P(tx, ty)}` + arrowHead(tx, ty, a, 6)));
  }
  items.push(circle(cx, cy, 4));
  items.push(mono(x0 + 5 * s + 36, y0 + 30, "16 NEIGHBOURS EACH STEP", { size: 19, ls: 2 }));
  items.push(mono(x0 + 5 * s + 36, y0 + 64, "30 M · 42.4 M · 67.1 M", { size: 19, ls: 2 }));
  items.push(note(x0 + 5 * s + 36, y0 + 118, "a min-heap settles the earliest cell first", { size: 25 }));
  groups.st = { w: 1.5, items };
}

// the minutes, in the order the sweep settles them
const bands = [[0, 0], [1, 15], [16, 45], [46, 100], [101, 220], [221, 999]];
bands.forEach(([lo, hi], b) => {
  const items = [];
  for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
    const v = PATCH[r][c];
    if (v < lo || v > hi) continue;
    const x = Q.x + (c + 0.5) * Q.s, y = Q.y + (r + 0.5) * Q.s;
    if (r === IG.r && c === IG.c) items.push(circle(x, y, 27));
    items.push(mono(x, y + 9, String(v), { anchor: "middle", size: 26, ls: 0 }));
  }
  groups["b" + b] = { w: 2.2, items };
});
appendKeyed("sweep", groups);
