// biro: HOW THE HAND-DRAWN LOOK IS MADE. doodle.js:3-7: no font or image; every line is a
// jittered polyline drawn twice, seeded by the thing drawn, so it wobbles the same way every
// frame. Left, one real line of the board taken through the four steps: the fourth horizontal
// grid line (app.js:116-119: seed hashSeed('h', 3), a point every 40 px, nudged up to 1.1 px),
// its nudges drawn ten times larger; joined through the midpoints (doodle.js:55-67); drawn
// twice (doodle.js:79-86). Right, the knight as data (doodle.js:140,169-183) drawn with piece
// 26's own seed (white's b1 knight, app.js:39-44,194-196), and that seed's first nudges,
// computed with the app's own doodle.js.
// Keyed: K-nudge, K-curve, K-twice, K-seed, K-same. Accent: the "=" between two frames.
//
//   node assets/plates/src/biro.mjs

import { line, circle, path_, mono, note, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { makeRng, hashSeed, wobble, curveD, penRect, pen, piece, PIECES } from "./pencil.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const K = { nudge: [], curve: [], twice: [], seed: [], same: [] };

// ---------------------------------------------------------------- left: one line, four steps
const X0 = 120, LEN = 566, STEP = 40, AMP = 1.1, BIG = 20; // the grid: cell 70.75 x 8 = 566 px
const SEED = hashSeed("h", 3);
const run = [[X0, 0], [X0 + LEN, 0]];
// the app's own nudges for this line, then drawn BIG times larger
const pts1 = wobble(run, AMP, makeRng(SEED), STEP).map(([x, y]) => [x, y * BIG]);
const pts2 = wobble(run, AMP * 1.5, makeRng(SEED + 7919), STEP).map(([x, y]) => [x, y * BIG]);
const at = (pts, y0) => pts.map(([x, y]) => [x, y + y0]);
const n = Math.round(LEN / STEP);
const ROWS = [206, 356, 506, 656];
const LABELS = [
  "1 · A STRAIGHT RUN, CUT INTO POINTS",
  "2 · EACH POINT NUDGED SIDEWAYS",
  "3 · JOINED THROUGH THE MIDPOINTS",
  "4 · DRAWN TWICE: 0.72 WIDTH, 0.55 INK, 1.5x WOBBLE",
];
ROWS.forEach((y, i) => lbl.push(mono(96, y - 52, LABELS[i], { size: 17, ls: 2 })));
// 1: the run and its points every 40 px
con.push(line(X0, ROWS[0], X0 + LEN, ROWS[0]));
for (let s = 0; s <= n; s++) main.push(circle(X0 + (LEN * s) / n, ROWS[0], 4));
lbl.push(note(X0 + LEN + 14, ROWS[0] + 7, "every 40 px", { size: 22 }));
// 2: each nudged
con.push(line(X0, ROWS[1], X0 + LEN, ROWS[1]));
at(pts1, ROWS[1]).forEach(([x, y], s) => {
  K.nudge.push(circle(x, y, 4));
  if (Math.abs(y - ROWS[1]) > 2) K.nudge.push(path_(`M${x.toFixed(1)} ${ROWS[1]}L${x.toFixed(1)} ${(y - Math.sign(y - ROWS[1]) * 4).toFixed(1)}`));
});
K.nudge.push(note(X0 + LEN + 14, ROWS[1] + 7, "up to 1.1 px", { size: 22 }));
// 3: the curve through the midpoints
con.push(line(X0, ROWS[2], X0 + LEN, ROWS[2]));
K.curve.push(`<path d="${curveD(at(pts1, ROWS[2]))}"/>`);
// 4: twice
con.push(line(X0, ROWS[3], X0 + LEN, ROWS[3]));
K.twice.push(`<path d="${curveD(at(pts1, ROWS[3]))}"/>`);
K.twice.push(`<path d="${curveD(at(pts2, ROWS[3]))}" stroke-width="1.6" opacity="0.55"/>`);
lbl.push(note(96, 742, "the board's fourth line, seed hashSeed('h', 3): its nudges here drawn twenty times larger", { size: 21 }));
lbl.push(mono(96, 776, "doodle.js:31-88 · app.js:116-119", { size: 16, ls: 1 }));

// ---------------------------------------------------------------- right: the knight as data
const KX = 900, KY = 156, KS = 360, u = KS / 100;
for (let i = 0; i <= 10; i++) {
  con.push(line(KX, KY + i * 10 * u, KX + KS, KY + i * 10 * u));
  con.push(line(KX + i * 10 * u, KY, KX + i * 10 * u, KY + KS));
}
con.push(line(KX - 10, KY + 94 * u, KX + KS + 10, KY + 94 * u));
lbl.push(mono(KX, KY - 22, "THE KNIGHT: 20 POINTS IN A 100 x 100 BOX", { size: 17, ls: 2 }));
lbl.push(mono(KX + KS + 18, KY + 94 * u + 5, "BASE, y = 94", { size: 16, ls: 2 }));
const PIECE26 = hashSeed("pc", 26);
const kn = piece("n", KX, KY, KS, { seed: PIECE26, w: 2.6 });
main.push(...kn.main);
det.push(...kn.det, ...kn.dots.map(([cx, cy, r]) => circle(cx, cy, r)));
PIECES.n.outline.forEach(([x, y]) => det.push(circle(KX + x * u, KY + y * u, 3.4)));
lbl.push(mono(KX, KY + KS + 34, "A POINT EVERY 13, NUDGED UP TO 1.0 · doodle.js:169-183, 252", { size: 16, ls: 1 }));

// ---------------------------------------------------------------- the seed
const SX = 880, SY = 616;
const rng = makeRng(PIECE26);
const nudges = Array.from({ length: 5 }, (_, i) => (rng() * 2 - 1) * (i === 0 ? 0.35 : 1));
const fmt = (v) => `${v >= 0 ? "+" : "-"}${Math.abs(v).toFixed(2)}`;
K.seed.push(mono(SX, SY, "PIECE 26, WHITE'S b1 KNIGHT", { size: 17, ls: 2 }));
K.seed.push(mono(SX, SY + 36, `hashSeed('pc', 26) = ${PIECE26.toLocaleString("en-GB")}`, { size: 18, ls: 0 }));
K.seed.push(mono(SX, SY + 70, `first nudges: ${nudges.map(fmt).join(" ")}`, { size: 18, ls: 0 }));
K.seed.push(note(SX, SY + 110, "the same numbers every frame, so it never boils", { size: 23 }));
// two frames of the same piece: identical
const small = (x) => piece("n", x, SY - 18, 92, { seed: PIECE26, w: 2.2 });
for (const [x, label] of [[1384, "FRAME 1"], [1500, "FRAME 2"]]) {
  const p = small(x);
  K.same.push(...p.main, ...p.det, ...p.dots.map(([cx, cy, r]) => circle(cx, cy, r)));
  K.same.push(mono(x + 46, SY + 98, label, { anchor: "middle", size: 15, ls: 2 }));
}
acc.push(...pen([[1476, SY + 26], [1496, SY + 26]], { seed: 70, amp: 0.4, step: 10, second: false }));
acc.push(...pen([[1476, SY + 38], [1496, SY + 38]], { seed: 71, amp: 0.4, step: 10, second: false }));

writePlate("biro", "How the biro look is made: nudged points, a second pass, a seed per piece", { con, main, det, acc, lbl });
appendKeyed("biro", Object.fromEntries(Object.entries(K).map(([k, items]) => [k, { w: k === "twice" || k === "curve" ? 2.6 : 2, items }])));
