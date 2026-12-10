// draw: A FAIR DRAW. How the double slit turns a wave into one dot (src/core/math.js:88 to
// :106, used at src/stations/double-slit.js:464 and :474). Each of the 520 screen rows
// (PAD 40 to NY - PAD) gets a weight, the current through it, max(0, J) (double-slit.js:452
// to :454). M.cdf keeps the running sum; M.sample takes u from Math.random(), multiplies by
// the total, binary-searches the running sum and returns a fractional row. Bright stripes
// own the long flat runs of the sum, so most picks land there. The weights drawn are the
// bench's stripe shape with its 6.3 nm spacing (about 100 rows), not a saved frame.
//
//   node assets/plates/src/draw.mjs

import { line, circle, rect, polyline, mono, note, writePlate, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const sum = { tone: "main", items: [], texts: [] };
const pick = { tone: "acc", items: [], texts: [] };
const lands = { tone: "acc", items: [], texts: [] };

const R0 = 40, R1 = 560, Y = (r) => 200 + (r - R0) * 1.22;
const w = (r) => {
  const env = Math.exp(-(((r - 300) / 175) ** 2));
  return env * Math.cos((Math.PI * (r - 300)) / 100) ** 2;
};
// running sum, as the code builds it
const c = [0];
for (let r = R0; r < R1; r++) c.push(c[c.length - 1] + w(r));
const total = c[c.length - 1];

// ---- A: the weights, one per row (bars every 8 rows, the outline every row)
const AX = 200, AW = 210;
con.push(line(AX, Y(R0), AX, Y(R1)));
for (let r = R0; r < R1; r += 8) if (w(r) > 0.02) det.push(line(AX, Y(r), AX + AW * w(r), Y(r)));
const out = [];
for (let r = R0; r <= R1; r += 2) out.push([AX + AW * w(r), Y(r)]);
main.push(polyline(out));
lbl.push(mono(AX - 20, Y(R0) - 52, "WEIGHTS", { size: 21, ls: 4 }));
lbl.push(mono(AX - 20, Y(R0) - 22, "w = max(0, J)", { size: 18, ls: 1 }));
lbl.push(note(AX - 20, Y(R1) + 50, "the current through", { size: 26 }));
lbl.push(note(AX - 20, Y(R1) + 84, "each of 520 rows", { size: 26 }));

// ---- B: the running sum (keyed on "sum")
const BX = 590, BW = 520, X = (v) => BX + (BW * v) / total;
con.push(line(BX, Y(R0), BX + BW, Y(R0)));
con.push(line(BX, Y(R0), BX, Y(R1)));
con.push(line(BX + BW, Y(R0) - 6, BX + BW, Y(R0) + 6));
lbl.push(mono(BX, Y(R0) - 22, "0", { anchor: "middle", size: 18, ls: 1 }));
lbl.push(mono(BX + BW, Y(R0) - 22, "TOTAL", { anchor: "middle", size: 18, ls: 3 }));
const cs = [];
for (let r = R0; r <= R1; r += 1) cs.push([X(c[r - R0]), Y(r)]);
sum.items.push(polyline(cs));
sum.texts.push(mono(BX + 40, Y(R1) + 50, "RUNNING SUM", { size: 21, ls: 4 }));
sum.texts.push(note(BX + 40, Y(R1) + 84, "bright rows own most of the sum", { size: 26 }));

// ---- the pick: u from Math.random(), times the total (keyed on "random")
const u = 0.63, target = u * total;
let hit = R0;
while (hit < R1 && c[hit - R0 + 1] <= target) hit++;
const frac = (target - c[hit - R0]) / (c[hit - R0 + 1] - c[hit - R0] || 1);
const hy = Y(hit + frac), hx = X(target);
pick.items.push(line(hx, Y(R0) - 4, hx, hy - 4));
pick.items.push(circle(hx, Y(R0), 6));
pick.texts.push(mono(hx, Y(R0) - 52, "u × TOTAL", { anchor: "middle", size: 21, ls: 3 }));
pick.texts.push(note(hx + 16, Y(R0) + 70, "u = Math.random()", { size: 25 }));

// ---- where it lands: binary search, a fractional row, one dot (keyed on "lands")
const CX = 1330;
lands.items.push(line(hx + 4, hy, CX - 16, hy));
lands.items.push(circle(hx, hy, 7));
lands.items.push(circle(CX, hy, 11));
lands.texts.push(note(hx + 24, hy - 18, "binary search, then the fraction", { size: 25 }));

// ---- C: the screen and the dots so far
main.push(rect(CX - 26, Y(R0), 52, Y(R1) - Y(R0), 4));
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
for (let i = 0; i < 170; i++) {
  const t = rnd() * total;
  let r = R0;
  while (r < R1 - 1 && c[r - R0 + 1] <= t) r++;
  det.push(circle(CX - 18 + rnd() * 36, Y(r + rnd()), 2.2));
}
lbl.push(mono(CX, Y(R0) - 52, "THE SCREEN", { anchor: "middle", size: 21, ls: 4 }));
lbl.push(note(CX, Y(R1) + 50, "one more dot", { anchor: "middle", size: 26 }));

writePlate("draw", "A fair draw: weights per row, their running sum, a random number, a fractional row", { con, main, det, acc, lbl });
appendKeyed("draw", { sum, pick, lands });
