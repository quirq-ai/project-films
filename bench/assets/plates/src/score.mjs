// score: AGAINST THE BEST. Frame 09. One metric worked through: Speed for one user (tok/s,
// balanced, 10 Dec 2026, tools/metrics.mjs) on two scales of the same length, tok/s above
// and score below, so the best run sits at 100 and every other run drops straight down to
// its share of it. Below, the rules of src/scoring.js (README:47-55) worked for gpt-oss-20b:
// value ÷ best, best ÷ value, the log rule for counts, a category's mean, and the overall.
//
// Scene-owned groups: X-best (the best run's line and ring, on "best"), X-shift (the
// arrow and note: a better run moves the 100, on "better").
//
//   node assets/plates/src/score.mjs

import { W, H, line, circle, rect, path_, P, arrow, mono, note, register } from "./lib.mjs";
import { writePlateX } from "./more.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const best = [], shift = [], ex = [];

for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the two scales
const L0 = 80, LEN = 1400, BEST = 255.1, YT = 300, YB = 400;
const xv = (v) => L0 + (v / BEST) * LEN;
const xs = (s) => L0 + (s / 100) * LEN;
const RUNS = [
  ["Qwen3.5-9B", 84.9, 33],
  ["Gemma-4-26B-A4B", 134.5, 53],
  ["Qwen3.5-4B", 145.1, 57],
  ["Inkling 2 Mini", 159.5, 63],
  ["gpt-oss-120b", 184.2, 72],
  ["Qwen4-35B-A3B", 194.7, 76],
  ["Qwen3.6-35B-A3B", 209.8, 82],
  ["PhoneLLM Mini Alpha 2", 237.2, 93],
  ["gpt-oss-20b", 255.1, 100],
];

lbl.push(mono(L0, 150, "SPEED FOR ONE USER · BALANCED · 10 DEC 2026", { size: 16, ls: 3 }));
main.push(line(L0, YT, L0 + LEN, YT));
main.push(line(L0, YB, L0 + LEN, YB));
con.push(line(L0, YT - 40, L0, YB + 40));
let tt = "";
for (let v = 0; v <= 250; v += 10) tt += `M${P(xv(v), YT)}L${P(xv(v), YT + (v % 50 === 0 ? 14 : 7))}`;
det.push(path_(tt));
let tb = "";
for (let s = 0; s <= 100; s += 5) tb += `M${P(xs(s), YB)}L${P(xs(s), YB - (s % 50 === 0 ? 14 : s % 10 === 0 ? 9 : 5))}`;
det.push(path_(tb));
for (const v of [50, 100, 150, 200, 250]) lbl.push(mono(xv(v), YT + 32, String(v), { anchor: "middle", size: 13, ls: 0.5 }));
lbl.push(mono(L0 + 12, YT - 22, "TOK/S", { size: 15, ls: 3 }));
lbl.push(mono(L0 + 12, YB + 32, "SCORE", { size: 15, ls: 3 }));

RUNS.forEach(([name, v, s]) => {
  const x = xv(v);
  main.push(circle(x, YT, 5));
  main.push(circle(x, YB, 5));
  let d = "";
  for (let y = YT + 44; y < YB - 8; y += 12) d += `M${P(x, y)}L${P(x, Math.min(y + 6, YB - 8))}`;
  det.push(path_(d));
  lbl.push(mono(x, YT - 22, v.toFixed(1), { anchor: "middle", size: 15, ls: 0.5 }));
  lbl.push(mono(x, YB + 34, String(s), { anchor: "middle", size: 20, ls: 0.5, weight: 600 }));
});
// three of them named
for (const [name, v, anchor, dx, y] of [["Qwen3.5-9B", 84.9, "middle", 0, 204], ["Qwen3.6-35B-A3B", 209.8, "end", 9, 204], ["gpt-oss-20b", 255.1, "end", 18, 196]]) {
  const x = xv(v);
  det.push(path_(`M${P(x, y === 196 ? 240 : 214)}L${P(x, 258)}`));
  lbl.push(mono(x + dx, y, name, { anchor, size: 17, ls: 0.5, weight: 600 }));
}
ex.push(note(xv(209.8), YB + 74, "209.8 ÷ 255.1 = 82", { anchor: "middle", size: 24 }));

// ---------------------------------------------------------------- the best run, = 100
const xb = xv(BEST);
best.push(path_(`M${P(xb, YT)}L${P(xb, YB)}`));
best.push(circle(xb, YT, 15));
best.push(circle(xb, YB, 15));
best.push(mono(xb + 18, 228, "THE BEST RUN = 100", { anchor: "end", size: 15, ls: 3, weight: 600 }));

// ---------------------------------------------------------------- a better run moves the 100
shift.push(arrow(xb + 22, YB, xb + 92, YB, 11));
shift.push(note(1570, 512, "a better run moves the 100,", { anchor: "end", size: 23 }));
shift.push(note(1570, 540, "and every other score falls", { anchor: "end", size: 23 }));

// ---------------------------------------------------------------- the rules, worked
const TX = 660, C2 = 900, C3 = 1270, TY = 588, RH = 46;
lbl.push(mono(TX, 556, "THE RULES, WORKED FOR gpt-oss-20b", { size: 14, ls: 2.5 }));
main.push(line(TX, 566, 1570, 566));
const ROWS = [
  ["HIGHER IS BETTER", "value ÷ best", "255.1 ÷ 255.1 = 100", "speed for one user"],
  ["LOWER IS BETTER", "best ÷ value", "15 ms ÷ 25 ms = 60", "first token, one user"],
  ["COUNTS", "log2(1+value) ÷ log2(1+best)", "130,816 tokens → 85", "longest prompt"],
  ["A CATEGORY", "the mean of its metrics", "(100 + 60) ÷ 2 = 80", "responsiveness"],
  ["OVERALL", "weighted mean × success", "88.2 × 100% = 88", "balanced weights"],
];
ROWS.forEach(([kind, rule, ex, what], i) => {
  const y = TY + i * RH;
  lbl.push(mono(TX, y + 14, kind, { size: 14, ls: 2 }));
  lbl.push(mono(C2, y + 14, rule, { size: 17, ls: 0, weight: 600 }));
  lbl.push(mono(C3, y + 8, ex, { size: 17, ls: 0 }));
  lbl.push(mono(C3, y + 28, what, { size: 12, ls: 1.5 }));
  con.push(line(TX, y + RH - 8, 1570, y + RH - 8));
});

writePlateX("score", "Against the best", { con, main, det, acc, lbl }, [
  { name: "ex", w: 1, items: ex },
  { name: "best", w: 3.2, items: best },
  { name: "shift", w: 2.4, items: shift },
]);
