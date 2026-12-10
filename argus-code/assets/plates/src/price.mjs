// price: ONE TURN, PRICED. Exactly as python/argus/pricing/compute.py:47-63 prices a turn:
// each count times the model's rate in USD per million tokens, summed, over 1,000,000. The
// rates are claude-opus-5-5's in the newest table bundled with the fork's commit,
// pricing/2026-10-04.json:5 (input 4, output 20, cache_write_5m 5, cache_write_1h 8,
// cache_read 0.20). The counts are turn 5 of the made-up LOCAL RUN session
// (localrun/make-sessions.py); Argus stored cost_usd 0.042 for it (FACTS.md). The header and
// the formula engrave first; each row is a keyed group drawn on its word (K-1 fresh input,
// K-2 output, K-3 cache read, K-4 cache write); K-5, the sum, is the accent.
//
//   node assets/plates/src/price.mjs

import { line, rect, path_, ticks, register, mono, note, display, writePlate, P, hatch } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const XL = 120, XT = 640, XX = 680, XR = 880, XB = 960, XC = 1480;
const PX = 16667; // bar length per dollar: $0.018 is 300 px

// ---------------------------------------------------------------- construction and frame
for (const [x, y] of [[40, 40], [40, 960], [1560, 960]]) con.push(register(x, y, 14));
con.push(line(XL, 236, XC, 236));
for (const y of [338, 428, 518, 608]) con.push(line(XL, y, XC, y));
con.push(line(XB, 250, XB, 640));
con.push(ticks(XB, 622, XB + 0.018 * PX, 622, 18, 5, 6, 1));
main.push(line(XL, 650, XC, 650));

// ---------------------------------------------------------------- header, columns, formula
lbl.push(mono(XL, 124, "ONE TURN  ·  claude-opus-5-5", { size: 24, ls: 2 }));
lbl.push(mono(XC, 124, "PRICE TABLE 2026-10-04", { size: 24, ls: 2, anchor: "end" }));
lbl.push(note(XL, 164, "turn 5 of the made-up session", { size: 25 }));
lbl.push(note(XC, 164, "rates in US dollars per million tokens", { size: 25, anchor: "end" }));
for (const [x, s, a] of [[XL, "COUNT", "start"], [XT, "TOKENS", "end"], [XR, "RATE", "end"], [XB + 4, "SHARE", "start"], [XC, "COST", "end"]]) {
  lbl.push(mono(x, 222, s, { size: 18, ls: 4, anchor: a }));
}

writePlate("price", "One turn, priced: counts times rates per million tokens", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- rows (keyed)
const ROWS = [
  ["fresh input", "1,500", "$4", 0.006, "$0.0060", 0],
  ["output", "900", "$20", 0.018, "$0.0180", -45],
  ["cache read", "40,000", "$0.20", 0.008, "$0.0080", 45],
  ["cache write, 5 min", "2,000", "$5", 0.01, "$0.0100", 90],
];
const groups = {};
let bx = 300;
const stack = [];
ROWS.forEach(([name, tok, rate, usd, cost, ang], i) => {
  const y = 300 + i * 90;
  const w = usd * PX;
  const items = [
    mono(XL, y, name, { size: 27, ls: 0 }),
    display(XT, y + 6, tok, { size: 56, anchor: "end" }),
    mono(XX, y - 2, "×", { size: 30, ls: 0 }),
    display(XR, y + 6, rate, { size: 56, anchor: "end" }),
    rect(XB, y - 30, w, 34, 3),
    hatch(XB, y - 30, w, 34, 7, ang || 30),
    display(XC, y + 6, cost, { size: 56, anchor: "end" }),
  ];
  if (i === 3) items.push(mono(XL, y + 29, "cache write, 1 h:  0 × $8 = $0", { size: 17, ls: 0 }));
  groups[i + 1] = { w: 2.2, items };
  stack.push(rect(bx, 676, w, 40, 3), hatch(bx, 676, w, 40, 7, ang || 30));
  bx += w;
});
groups[5] = {
  w: 3.0,
  items: [
    mono(XL, 704, "THE TURN", { size: 22, ls: 4 }),
    ...stack,
    display(XC, 758, "$0.042", { size: 108, anchor: "end" }),
    path_(`M${P(XC - 300, 776)}L${P(XC, 776)}`),
  ],
};
groups.f = {
  w: 1.4,
  items: [
    mono(XL, 806, "pricing/compute.py:  ( fresh × input + output × output + read × cache_read", { size: 18, ls: 0 }),
    mono(XL + 230, 832, "+ 5 min writes × cache_write_5m + 1 h writes × cache_write_1h ) ÷ 1,000,000", { size: 18, ls: 0 }),
  ],
};
appendKeyed("price", groups);
