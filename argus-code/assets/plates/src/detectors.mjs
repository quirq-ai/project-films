// detectors: KEEPING WATCH. The three detectors and their two windows, from the code: every
// 600 seconds (collector/scheduler.py:84, core/runtime.py:143) each detector compares the
// last 7 days with the 28 days before them (detectors/*.py, _WINDOW_DAYS and _BASELINE_DAYS):
// a tool's error rate (2x warns, 5x is critical; tool_error_rate_spike.py:31-36), a
// project's spend per week (2x and 5x; cost_spike.py:43-49, the baseline only over the weeks
// the project existed) and the share of input read from cache (15 and 30 points down;
// cache_hit_drop.py:42-47). The bar heights are illustrative. Content sits in plate y 100 to
// 500 so the scene can mount the README's alert rows below. Keyed: K-hand (the clock's hand),
// K-win (the last 7 days, accent), K-base (the 28 days before), K-1 to K-3 (the lanes).
//
//   node assets/plates/src/detectors.mjs

import { line, circle, rect, path_, centreLine, ticks, register, mono, note, writePlate, P, hatch } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const X0 = 120, X1 = 1480, AY = 236;
const day = (X1 - X0) / 35, XW = X1 - 7 * day;
const CX = 156, CY = 136;

// ---------------------------------------------------------------- construction
for (const [x, y] of [[40, 40], [40, 960], [1560, 960]]) con.push(register(x, y, 14));
con.push(centreLine(XW, 304, XW, 512, [18, 6, 3, 6]));
con.push(ticks(X0, AY, X1, AY, 35, 5, 5, 1));
for (const ly of [300, 376, 452]) con.push(line(X0, ly + 44, X1, ly + 44));

// ---------------------------------------------------------------- the clock and the axis
main.push(circle(CX, CY, 34));
for (let i = 0; i < 12; i++) {
  const a = (i / 12) * Math.PI * 2, r = i % 3 === 0 ? 24 : 28;
  det.push(path_(`M${P(CX + Math.cos(a) * r, CY + Math.sin(a) * r)}L${P(CX + Math.cos(a) * 32, CY + Math.sin(a) * 32)}`));
}
det.push(circle(CX, CY, 3));
lbl.push(mono(214, 130, "EVERY 10 MINUTES", { size: 24, ls: 4 }));
lbl.push(note(214, 164, "each detector weighs two windows", { size: 24 }));
lbl.push(mono(X1, 130, "3 DETECTORS", { size: 20, ls: 4, anchor: "end" }));
main.push(line(X0, AY, X1, AY));
for (let i = 0; i <= 35; i += 7) main.push(line(X0 + i * day, AY - 9, X0 + i * day, AY + 9));
lbl.push(mono(X0, AY + 28, "35 DAYS AGO", { size: 16, ls: 3 }));
lbl.push(mono(XW, AY + 28, "7 DAYS AGO", { size: 16, ls: 3, anchor: "middle" }));
lbl.push(mono(X1, AY + 28, "NOW", { size: 16, ls: 3, anchor: "end" }));

writePlate("detectors", "Keeping watch: three detectors, the last week against the four before", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed
const hand = [path_(`M${P(CX, CY)}L${P(CX, CY - 26)}`)];
const win = [
  path_(`M${P(XW, AY - 34)}L${P(X1, AY - 34)}`),
  path_(`M${P(XW, AY - 42)}L${P(XW, AY - 26)}M${P(X1, AY - 42)}L${P(X1, AY - 26)}`),
  mono((XW + X1) / 2, AY - 48, "LAST 7 DAYS", { size: 19, ls: 4, anchor: "middle" }),
];
const base = [
  path_(`M${P(X0, AY - 34)}L${P(XW - 6, AY - 34)}`),
  path_(`M${P(X0, AY - 42)}L${P(X0, AY - 26)}M${P(XW - 6, AY - 42)}L${P(XW - 6, AY - 26)}`),
  mono((X0 + XW) / 2, AY - 48, "THE 28 DAYS BEFORE", { size: 19, ls: 4, anchor: "middle" }),
];
const LANES = [
  ["tool_error_rate_spike", "a tool's error rate:  2x warns, 5x is critical", 12, 34],
  ["cost_spike", "a project's spend per week:  2x warns, 5x is critical", 14, 38],
  ["cache_hit_drop", "share of input read from cache:  15 points down warns, 30 is critical", 36, 16],
];
const lanes = LANES.map(([name, rule, hb, hw], i) => {
  const ly = 300 + i * 76, top = ly + 10, H = 34;
  return [
    mono(X0, ly, name, { size: 19, ls: 0.5 }),
    mono(420, ly, rule, { size: 17, ls: 0 }),
    rect(X0, top + H - hb * (H / 40), XW - 6 - X0, hb * (H / 40), 2),
    hatch(X0, top + H - hb * (H / 40), XW - 6 - X0, hb * (H / 40), 9, -45),
    `<g class="w">${rect(XW, top + H - hw * (H / 40), X1 - XW, hw * (H / 40), 2)}${hatch(XW, top + H - hw * (H / 40), X1 - XW, hw * (H / 40), 6, 45)}</g>`,
  ];
});

appendKeyed("detectors", {
  hand: { w: 3, items: hand },
  win: { w: 3, items: win },
  base: { w: 2.2, items: base },
  1: { w: 1.8, items: lanes[0] },
  2: { w: 1.8, items: lanes[1] },
  3: { w: 1.8, items: lanes[2] },
});
