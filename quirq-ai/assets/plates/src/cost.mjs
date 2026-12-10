// cost: ALL-IN COST. The whitepaper's worked ticket priced in full (lib/whitepaper.ts:121-127
// in the clone): inference $0.077 (38,000 tokens at $2/M plus 4,000 at $0.25/M), compute
// $0.001 (90 CPU-seconds at $0.04/hr), two CRM calls at $0.01, environment amortization
// $0.03, no intervention, no storage named: C_total = $0.128. At B = $4.00 and V = 1,
// Q = 4.00 quirqs and cost per quirq = 0.128 / 4.00 = 0.032. engine.test.mjs reproduces
// both numbers. Each term is a keyed group (K-1 to K-6) drawn on its word; K-sum is the
// total, K-q the mint, K-cpq the result (accent).
//
//   node assets/plates/src/cost.mjs

import { line, circle, ellipse, rect, path_, ticks, mono, note, display, writePlate, P, arrow, arrowHead } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const BX = (i) => 160 + i * 218, BW = 190, BY = 196, BH = 214;

con.push(line(120, 160, 1480, 160));
con.push(ticks(120, 160, 1480, 160, 68, 6, 5, -1));
for (let i = 0; i < 6; i++) con.push(line(BX(i) + BW / 2, BY + BH + 4, BX(i) + BW / 2, 432));
lbl.push(mono(160, 140, "C TOTAL: EVERY TERM THE ENVIRONMENT METERS", { size: 16, ls: 3 }));
for (let i = 0; i < 5; i++) lbl.push(mono(BX(i) + BW + 14, BY + 112, "+", { anchor: "middle", size: 28, ls: 0 }));
lbl.push(mono(160, 848, "WORKED EXAMPLE · WHITEPAPER §4.2 TO §4.3 · ILLUSTRATIVE", { size: 15, ls: 3 }));

writePlate("cost", "All-in cost: six metered terms, then cost per quirq", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- the six terms (keyed)
const T = [
  ["INFERENCE", "$0.077", "38,000 tok at $2/M", "+ 4,000 at $0.25/M"],
  ["COMPUTE", "$0.001", "90 CPU-seconds", "at $0.04 an hour"],
  ["API CALLS", "$0.020", "2 CRM calls", "at $0.01 each"],
  ["STORAGE", "$0", "none named in", "this example"],
  ["ENVIRONMENT", "$0.030", "its fixed cost,", "amortized"],
  ["HUMAN TIME", "$0", "no intervention", "on this ticket"],
];
function glyph(i, cx, cy) {
  const g = [];
  if (i === 0) for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) g.push(circle(cx - 33 + c * 22, cy - 22 + r * 22, 7));
  if (i === 1) {
    g.push(rect(cx - 26, cy - 26, 52, 52, 6), rect(cx - 12, cy - 12, 24, 24, 3));
    let d = "";
    for (let k = -1; k <= 1; k++) d += `M${P(cx + k * 14, cy - 26)}L${P(cx + k * 14, cy - 38)}M${P(cx + k * 14, cy + 26)}L${P(cx + k * 14, cy + 38)}M${P(cx - 26, cy + k * 14)}L${P(cx - 38, cy + k * 14)}M${P(cx + 26, cy + k * 14)}L${P(cx + 38, cy + k * 14)}`;
    g.push(path_(d));
  }
  if (i === 2) {
    g.push(path_(`M${P(cx - 40, cy - 12)}L${P(cx + 40, cy - 12)}` + arrowHead(cx + 40, cy - 12, 0, 11)));
    g.push(path_(`M${P(cx + 40, cy + 14)}L${P(cx - 40, cy + 14)}` + arrowHead(cx - 40, cy + 14, Math.PI, 11)));
  }
  if (i === 3) {
    g.push(ellipse(cx, cy - 26, 34, 11));
    g.push(path_(`M${P(cx - 34, cy - 26)}L${P(cx - 34, cy + 26)}A34 11 0 0 0 ${P(cx + 34, cy + 26)}L${P(cx + 34, cy - 26)}`));
    g.push(path_(`M${P(cx - 34, cy)}A34 11 0 0 0 ${P(cx + 34, cy)}`));
  }
  if (i === 4) {
    g.push(rect(cx - 40, cy - 22, 80, 52, 6), path_(`M${P(cx - 44, cy - 22)}L${P(cx, cy - 44)}L${P(cx + 44, cy - 22)}`), rect(cx - 12, cy + 4, 24, 26, 3));
  }
  if (i === 5) {
    g.push(circle(cx, cy, 34), path_(`M${P(cx, cy)}L${P(cx, cy - 22)}M${P(cx, cy)}L${P(cx + 16, cy + 8)}`), circle(cx, cy, 3));
  }
  return g;
}
const groups = {};
T.forEach(([name, val, a, b], i) => {
  const x = BX(i), cx = x + BW / 2;
  groups[String(i + 1)] = {
    w: 2.4,
    items: [
      rect(x, BY, BW, BH, 14),
      mono(cx, BY + 36, name, { anchor: "middle", size: 16, ls: 2 }),
      ...glyph(i, cx, BY + 98),
      display(cx, BY + 192, val, { anchor: "middle", size: 44 }),
      mono(cx, 458, a, { anchor: "middle", size: 14, ls: 0 }),
      mono(cx, 482, b, { anchor: "middle", size: 14, ls: 0 }),
    ],
  };
});
groups.sum = {
  w: 2.4,
  items: [
    path_(`M${P(160, 506)}L${P(160, 522)}L${P(1450, 522)}L${P(1450, 506)}M${P(805, 522)}L${P(805, 548)}`),
    display(805, 616, "C = $0.128", { anchor: "middle", size: 66 }),
    mono(805, 652, "THE ALL-IN COST OF THE TICKET", { anchor: "middle", size: 15, ls: 3 }),
  ],
};
groups.q = { w: 2.4, items: [mono(805, 712, "Q = V × B = 1 × 4.00 = 4.00 QUIRQS  (BUDGET $4.00, EVERY CHECK PASSED)", { anchor: "middle", size: 17, ls: 1 })] };
groups.cpq = {
  w: 2.6,
  items: [
    display(1010, 800, "cost per quirq = C / Q = 0.128 / 4.00 =", { anchor: "end", size: 42 }),
    display(1034, 806, "0.032", { size: 86 }),
  ],
};
appendKeyed("cost", groups);
