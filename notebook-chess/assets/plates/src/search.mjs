// search: HOW EACH OPPONENT CHOOSES. chooseMove (engine.js:600-620): skill 0 to 3 sets the
// search depth [1, 2, 3, 4] and the noise [90, 45, 14, 0] (engine.js:601-602). Every legal move
// is searched to that depth (captures followed until quiet, engine.js:553-569), its score gets
// (Math.random() * 2 - 1) * noise (engine.js:614) and the highest wins (engine.js:616). Under
// the trees, the live readouts for each opponent's reply to 1.e4 (10 Dec 2026, FACTS.md).
// Keyed: K-t1..K-t4 (each tree), K-pos (the readouts), K-noise (the bands), K-180 (the note);
// the accent is the doodler's 180-point spread.
//
//   node assets/plates/src/search.mjs

import { W, line, circle, path_, ticks, mono, note, display, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { pen, penCircle, hatchPoly } from "./pencil.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const K = { t1: [], t2: [], t3: [], t4: [], pos: [], noise: [], 180: [] };

const CX = [250, 610, 970, 1330];
const NAMES = ["DOODLER", "CLASSMATE", "CLUB PLAYER", "SHOWS OFF"];
const DEPTH = [1, 2, 3, 4];
const NOISE = [90, 45, 14, 0];
const POS = ["30", "651", "4,216", "40,579"];
const Y0 = 196, DY = 72, HALF = 130;
const levelY = (k) => Y0 + DY * k;

// ---------------------------------------------------------------- construction: turn levels
for (let k = 1; k <= 4; k++) con.push(line(118, levelY(k), 1470, levelY(k)));
for (const x of [430, 790, 1150]) con.push(line(x, 120, x, 636));
for (let k = 1; k <= 4; k++) lbl.push(mono(104, levelY(k) + 5, `TURN ${k}`, { anchor: "end", size: 16, ls: 2 }));

// ---------------------------------------------------------------- names and roots
CX.forEach((cx, i) => {
  lbl.push(mono(cx, 140, NAMES[i], { anchor: "middle", size: 22, ls: 4 }));
  main.push(...penCircle(cx, Y0, 10, { seed: 11 + i, amp: 1.1, w: 2.6 }));
});

// ---------------------------------------------------------------- the trees, one per opponent
CX.forEach((cx, i) => {
  const g = K[`t${i + 1}`];
  let prev = [[cx, Y0]];
  for (let k = 1; k <= DEPTH[i]; k++) {
    const n = 5 * 2 ** (k - 1);
    const cur = Array.from({ length: n }, (_, j) => [cx - HALF + (2 * HALF * (j + 0.5)) / n, levelY(k)]);
    cur.forEach((c, j) => {
      const p = k === 1 ? prev[0] : prev[Math.floor(j / 2)];
      const from = k === 1 ? [p[0] + (c[0] - p[0]) * 0.08, p[1] + 10] : p;
      g.push(...pen([from, c], { seed: 100 * i + 10 * k + j, amp: 1.0, step: 18, second: k === 1, w: 2 }));
      if (k <= 2) g.push(circle(c[0], c[1], k === 1 ? 5 : 2.6));
    });
    prev = cur;
  }
  // then captures only, until the position is quiet (quiescence): a dashed tail under the tree
  const yb = levelY(DEPTH[i]);
  for (let s = 0; s < 3; s++) g.push(path_(`M${cx - 6} ${yb + 12 + s * 12}L${cx + 6} ${yb + 18 + s * 12}`));
});
// one note for all four, under the doodler's short tree
K.t1.push(path_("M250 312L250 350"));
K.t1.push(note(262, 378, "then only captures,", { anchor: "middle", size: 22 }));
K.t1.push(note(262, 404, "until the board is quiet", { anchor: "middle", size: 22 }));

// ---------------------------------------------------------------- the live readouts
CX.forEach((cx, i) => {
  K.pos.push(display(cx, 600, POS[i], { anchor: "middle", size: 58 }));
  K.pos.push(mono(cx, 632, "POSITIONS", { anchor: "middle", size: 16, ls: 4 }));
});
K.pos.push(note(790, 672, "searched for each one's reply to 1.e4, live on 10 Dec 2026", { anchor: "middle", size: 23 }));

// ---------------------------------------------------------------- the noise row
const NY = 738, PX = 1.5; // 1.5 px a point
CX.forEach((cx, i) => {
  con.push(line(cx - 150, NY, cx + 150, NY));
  con.push(ticks(cx - 150, NY + 2, cx + 150, NY + 2, 20, 5, 10, -1));
  con.push(line(cx, NY - 18, cx, NY + 18));
  const r = NOISE[i] * PX;
  if (r) {
    K.noise.push(...pen([[cx - r, NY - 8], [cx + r, NY - 8], [cx + r, NY + 8], [cx - r, NY + 8]], { close: true, seed: 300 + i, amp: 0.9, step: 16, second: false }));
    K.noise.push(...hatchPoly([[cx - r, NY - 8], [cx + r, NY - 8], [cx + r, NY + 8], [cx - r, NY + 8]], { spacing: 6, angle: -45, seed: 310 + i }));
  } else K.noise.push(circle(cx, NY, 4));
  K.noise.push(mono(cx, NY - 26, NOISE[i] ? `± ${NOISE[i]}` : "NO NOISE", { anchor: "middle", size: 20, ls: 2 }));
});
K.noise.push(mono(1470, NY + 46, "RANDOM POINTS ADDED TO EACH MOVE'S SCORE · A PAWN IS 100", { anchor: "end", size: 16, ls: 2 }));

// ---------------------------------------------------------------- accent: the doodler's 180
const bx0 = CX[0] - 135, bx1 = CX[0] + 135, by = NY + 28;
acc.push(...pen([[bx0, by - 8], [bx0, by], [bx1, by], [bx1, by - 8]], { seed: 900, amp: 0.8, step: 20, second: false }));
acc.push(...pen([[CX[0], by], [CX[0], by + 12]], { seed: 901, amp: 0.4, step: 10, second: false }));
K[180].push(note(CX[0], by + 40, "a move up to 180 points worse can win", { anchor: "middle", size: 22 }));

// ---------------------------------------------------------------- the code's own numbers
lbl.push(mono(118, 846, "depth = [1, 2, 3, 4][skill] · noise = [90, 45, 14, 0][skill] · stop at 420,000 positions · engine.js:600-603", { size: 17, ls: 1 }));

writePlate("search", "How each opponent chooses: depth one to four, then random noise", { con, main, det, acc, lbl });
appendKeyed("search", Object.fromEntries(Object.entries(K).map(([k, items]) => [k, { w: k.startsWith("t") ? 2 : 1.6, items }])));
