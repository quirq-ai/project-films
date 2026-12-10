// merge: WHEN CORES MEET. Two cores merge when they are close and slow: d² < 170 and
// |Δv|² < 7 (src/engine/sim.ts:492). The merged core takes both masses and the
// mass-weighted position and velocity, so momentum is kept (:493 to :499); the lighter core
// is left with m = 0 and keeps its stars, which now feel the merged core (:500 to :503);
// one merge per step (:505). Drawn to sit left of a live clip: content stays in x 60 to 1180.
//
//   node assets/plates/src/merge.mjs

import { circle, centreLine, arrow, mono, note, writePlate, hatchCircle, rand } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
// keyed parts: the two tests (close, slow), the merged galaxy (after), its core and stars,
// momentum, and the stars that stay
const close = { tone: "det", items: [], texts: [] }, slow = { tone: "det", items: [], texts: [] };
const after = { tone: "main", items: [], texts: [] }, afterStars = { tone: "det", items: [], texts: [] };
const mom = { tone: "main", items: [], texts: [] }, stay = { tone: "det", items: [], texts: [] };

// keep-out boxes for star dots (label areas)
const keep = [];
const clear = (x, y) => !keep.some(([a, b, c, d]) => x > a && x < c && y > b && y < d);

// ---- BEFORE
lbl.push(mono(90, 250, "BEFORE", { size: 22, ls: 4 }));
const H = { x: 270, y: 520, r: 30 }, L = { x: 420, y: 400, r: 20 };
keep.push([90, 690, 560, 900], [430, 420, 600, 520], [352, 452, 398, 500]);
// stars: H's as dots, L's as rings
for (let i = 0; i < 64; i++) {
  const a = rand(i, 3) * Math.PI * 2, r = 48 + Math.pow(rand(i, 5), 0.8) * 125;
  const x = H.x + Math.cos(a) * r, y = H.y + Math.sin(a) * r * 0.86;
  if (clear(x, y) && Math.hypot(x - L.x, y - L.y) > 34) det.push(circle(x, y, 2.6));
}
for (let i = 0; i < 30; i++) {
  const a = rand(i, 7) * Math.PI * 2, r = 32 + Math.pow(rand(i, 9), 0.8) * 70;
  const x = L.x + Math.cos(a) * r, y = L.y + Math.sin(a) * r * 0.86;
  if (clear(x, y) && Math.hypot(x - H.x, y - H.y) > 44) det.push(circle(x, y, 4.2));
}
main.push(circle(H.x, H.y, H.r), circle(L.x, L.y, L.r));
det.push(hatchCircle(H.x, H.y, H.r - 1, 7, -40), hatchCircle(L.x, L.y, L.r - 1, 6, -40));
// close: the distance between the cores
con.push(centreLine(H.x, H.y, L.x, L.y, [8, 6]));
close.texts.push(note(362, 488, "d", { size: 30 }));
// slow: their velocities, nearly the same
main.push(arrow(H.x + 22, H.y + 26, H.x + 92, H.y + 80, 11));
main.push(arrow(L.x + 18, L.y + 16, L.x + 96, L.y + 70, 11));
lbl.push(note(H.x + 100, H.y + 104, "v₁", { size: 30 }));
lbl.push(note(L.x + 104, L.y + 90, "v₂", { size: 30 }));
close.texts.push(note(90, 760, "close:  d² < 170", { size: 32 }));
slow.texts.push(note(90, 812, "slow:  |Δv|² < 7", { size: 32 }));

// ---- the merge (accent)
acc.push(arrow(600, 470, 720, 470, 14));

// ---- AFTER
after.texts.push(mono(740, 250, "AFTER", { size: 22, ls: 4 }));
const M = { x: 900, y: 470, r: 38 };
keep.push([740, 690, 1180, 900], [960, 330, 1180, 420]);
for (let i = 0; i < 64; i++) {
  const a = rand(i, 3) * Math.PI * 2, r = 56 + Math.pow(rand(i, 5), 0.8) * 120;
  const x = M.x + Math.cos(a) * r, y = M.y + Math.sin(a) * r * 0.86;
  if (clear(x, y)) afterStars.items.push(circle(x, y, 2.6));
}
for (let i = 0; i < 30; i++) {
  const a = rand(i, 7) * Math.PI * 2 + 0.9, r = 70 + Math.pow(rand(i, 9), 0.8) * 110;
  const x = M.x + Math.cos(a) * r, y = M.y + Math.sin(a) * r * 0.86;
  if (clear(x, y)) stay.items.push(circle(x, y, 4.2));
}
after.items.push(circle(M.x, M.y, M.r));
afterStars.items.push(hatchCircle(M.x, M.y, M.r - 1, 7, -40));
acc.push(circle(M.x, M.y, M.r + 12));
mom.items.push(arrow(M.x + 30, M.y + 32, M.x + 104, M.y + 90, 11));
mom.texts.push(note(M.x + 112, M.y + 116, "v", { size: 30 }));
after.texts.push(note(970, 380, "m = m₁ + m₂", { size: 32 }));
mom.texts.push(note(760, 760, "mass-weighted v:", { size: 32 }));
mom.texts.push(note(760, 812, "momentum kept", { size: 32 }));
stay.texts.push(mono(760, 870, "LIGHTER CORE m = 0", { size: 20, ls: 3 }));
stay.texts.push(mono(760, 902, "ITS STARS STAY", { size: 20, ls: 3 }));
after.texts.push(mono(90, 902, "ONE MERGE PER STEP", { size: 20, ls: 3 }));

writePlate("merge", "Merge: close and slow cores become one; mass-weighted, momentum kept, every star stays", { con, main, det, acc, lbl });
appendKeyed("merge", { close, slow, after, afterStars, mom, stay });
