// longarc: THE LONG ARC. How the timeline places and orders the 150 nodes.
// Top: the bent time scale of src/lib/time.ts (yearPosition, lines 14 to 38): nine segments,
// the first logarithmic, with their shares of the width; the accent brackets the two that get
// 0.12 each: 3,290,000 years of deep time and the 50 years from 1950 to 2000. Under it, the ten
// eras of eraDefinitions laid on that scale, with their years and node counts. Bottom: the
// order (TimelineView.tsx:39, year then impact), the lanes (one per domain, sorted), the stack
// of same-domain, same-year nodes (7 px apart, higher impact first, :130 to 145), and the replay
// (128 distinct years, one every 320 ms, :53 and :69).
// Keyed groups: order, bend, deep, late (deep and late in the accent).
//
//   node --experimental-strip-types assets/plates/src/longarc.mjs

import { W, H, line, circle, rect, path_, P, ticks, curveArrow, register, mono, note, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { technologyNodes } from "../../../.src/experiments/src/data/technologyGraph.ts";

const con = [], main = [], det = [], acc = [], lbl = [];
const K = { order: [], bend: [], deep: [], late: [] };
const txt = (x, y, s, { size = 14, ls = 1, anchor = "start" } = {}) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" letter-spacing="${ls}" class="mono" font-family="JetBrains Mono, monospace" fill="currentColor">${String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")}</text>`;
const it = (x, y, s, { size = 21, anchor = "start" } = {}) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" class="serif-i" font-family="Newsreader, serif" font-style="italic" fill="currentColor">${String(s).replace(/&/g, "&amp;")}</text>`;

// the app's scale (src/lib/time.ts:14 to 38)
const SEG = [
  { from: -3300000, to: -10000, start: 0, end: 0.12, log: true },
  { from: -10000, to: -3000, start: 0.12, end: 0.22 },
  { from: -3000, to: 1, start: 0.22, end: 0.33 },
  { from: 1, to: 1500, start: 0.33, end: 0.45 },
  { from: 1500, to: 1800, start: 0.45, end: 0.58 },
  { from: 1800, to: 1900, start: 0.58, end: 0.7 },
  { from: 1900, to: 1950, start: 0.7, end: 0.79 },
  { from: 1950, to: 2000, start: 0.79, end: 0.91 },
  { from: 2000, to: 2025, start: 0.91, end: 1 },
];
function yearPosition(year) {
  const c = Math.max(-3300000, Math.min(2025, year));
  const s = SEG.find(({ from, to }) => c >= from && c <= to) ?? SEG.at(-1);
  const local = s.log
    ? (Math.log10(Math.abs(s.from)) - Math.log10(Math.abs(c))) / (Math.log10(Math.abs(s.from)) - Math.log10(Math.abs(s.to)))
    : (c - s.from) / (s.to - s.from);
  return s.start + local * (s.end - s.start);
}
const X0 = 100, X1 = 1500, AY = 262;
const X = (p) => X0 + p * (X1 - X0);

// ---------------------------------------------------------------- the axis
main.push(line(X0, AY, X1, AY));
main.push(line(X0, AY - 12, X0, AY + 12));
main.push(line(X1, AY - 12, X1, AY + 12));
const TICK = ["3.3M BCE", "10,000 BCE", "3000 BCE", "1 CE", "1500", "1800", "1900", "1950", "2000", "2025"];
const bounds = [0, ...SEG.map((s) => s.end)];
bounds.forEach((b, i) => lbl.push(txt(X(b), AY - 22, TICK[i], { size: 14, ls: 0.5, anchor: i === 0 ? "start" : i === 9 ? "end" : "middle" })));
lbl.push(txt(X0 + 180, AY + 58, "yearPosition(year) · src/lib/time.ts", { size: 13, ls: 1 }));

// the bend (keyed): segment boundaries, each segment's share of the width, the log segment
bounds.slice(1, -1).forEach((b) => K.bend.push(line(X(b), AY - 10, X(b), AY + 10)));
SEG.forEach((s, i) => {
  const m = X((s.start + s.end) / 2);
  K.bend.push(txt(m, AY + 32, `${Math.round((s.end - s.start) * 100)}%`, { size: 15, anchor: "middle" }));
  if (s.log) {
    K.bend.push(txt(m, AY + 52, "LOG SCALE", { size: 12, ls: 2, anchor: "middle" }));
    for (const y of [-1000000, -100000]) K.bend.push(line(X(yearPosition(y)), AY - 6, X(yearPosition(y)), AY + 6)); // 1M and 100K BCE
  } else {
    K.bend.push(ticks(X(s.start), AY, X(s.end), AY, 10, 4, 5, 1));
  }
});
K.bend.push(it(X1, AY + 58, "on a straight scale, 1950 to 2000 would be 0.02 px of this line", { size: 19, anchor: "end" }));

// the two 12% segments (keyed, accent): deep time and the half century after 1950
const bracket = (a, b, y, label, sub) => [
  path_(`M${P(X(a) + 2, y + 14)}L${P(X(a) + 2, y)}L${P(X(b) - 2, y)}L${P(X(b) - 2, y + 14)}`),
  txt((X(a) + X(b)) / 2, y - 26, label, { size: 15, ls: 1, anchor: "middle" }),
  txt((X(a) + X(b)) / 2, y - 8, sub, { size: 12, ls: 2, anchor: "middle" }),
];
K.deep.push(...bracket(0, 0.12, 212, "3,290,000 YEARS", "0.12 OF THE WIDTH"));
K.late.push(...bracket(0.79, 0.91, 212, "50 YEARS", "0.12 OF THE WIDTH"));
K.late.push(curveArrow(X(0.06), 158, X(0.48), 112, X(0.85), 158, 10));
K.late.push(it(X(0.48), 116, "the same width", { size: 22, anchor: "middle" }));

// ---------------------------------------------------------------- the ten eras on that scale
const ERA = [
  ["DEEP PREHISTORY", -3300000, "3.3M TO 10,000 BCE", 10],
  ["NEOLITHIC TRANSITIONS", -10000, "10,000 TO 3401 BCE", 10],
  ["ANCIENT NETWORKS", -3400, "3400 BCE TO 600 CE", 17],
  ["MEDIEVAL EXCHANGE", 600, "600 TO 1450", 14],
  ["PRINT & EXPERIMENT", 1450, "1450 TO 1750", 15],
  ["INDUSTRIAL TRANSFORMATION", 1750, "1750 TO 1900", 26],
  ["MACHINE AGE", 1900, "1900 TO 1946", 15],
  ["INFORMATION AGE", 1946, "1946 TO 1990", 20],
  ["NETWORKED WORLD", 1990, "1990 TO 2010", 13],
  ["CONVERGENT FRONTIERS", 2010, "2010 TO 2025", 10],
];
const RY = 348, RH = 26;
ERA.forEach(([name, from, years, n], i) => {
  const a = X(yearPosition(from)), b = i < ERA.length - 1 ? X(yearPosition(ERA[i + 1][1])) : X1;
  det.push(rect(a + 1.5, RY, b - a - 3, RH, 3));
  lbl.push(txt((a + b) / 2, RY + 18, String(i + 1), { size: 14, anchor: "middle" }));
  const col = i < 5 ? 0 : 1, row = i % 5, lx = col ? 830 : X0, lyy = 420 + row * 30;
  lbl.push(txt(lx, lyy, `${String(i + 1).padStart(2, " ")}  ${name} · ${years} · ${n}`, { size: 15, ls: 0.5 }));
});
con.push(line(X0, 392, X1, 392));
con.push(line(X0, 578, X1, 578));

// ---------------------------------------------------------------- the order (keyed)
{
  const y = 612;
  K.order.push(txt(X0, y, "ORDER", { size: 15, ls: 3 }));
  K.order.push(txt(X0 + 100, y, "sort((a, b) => a.year - b.year || b.impact - a.impact)", { size: 16, ls: 0.3 }));
  K.order.push(txt(X1, y, "TimelineView.tsx:39", { size: 13, ls: 1, anchor: "end" }));
  // three of the thirteen lanes, every node at its real place on the same bent scale as the
  // axis above; the one same-year pair among them (Computing & AI, 1999: Graphics Processing
  // Unit, impact 5, over Internet of Things, impact 4) stacks, higher impact on top
  const lanes = [["COMMUNICATION", "communication"], ["COMPUTING & AI", "computing"], ["ENERGY", "energy"]];
  let stack = null;
  lanes.forEach(([name, d], li) => {
    const ly = 680 + li * 42;
    K.order.push(line(X0, ly, X1, ly));
    K.order.push(txt(X0, ly - 11, name, { size: 12, ls: 1 }));
    const nodes = technologyNodes.filter((n) => n.domain === d).sort((a, b) => a.year - b.year || b.impact - a.impact);
    const groups = new Map();
    for (const n of nodes) (groups.get(n.year) ?? groups.set(n.year, []).get(n.year)).push(n);
    for (const [year, g] of groups) {
      g.forEach((n, i) => {
        const off = (i - (g.length - 1) / 2) * 11;
        K.order.push(circle(X(yearPosition(year)), ly + off, g.length > 1 && i === 0 ? 5.5 : 4.5));
      });
      if (g.length > 1) stack = { x: X(yearPosition(year)), y: ly };
    }
  });
  K.order.push(path_(`M${P(stack.x + 8, stack.y + 10)}L${P(stack.x + 26, stack.y + 62)}`));
  K.order.push(it(X1, stack.y + 82, "same domain, same year: stacked 7 px apart, higher impact first", { size: 18, anchor: "end" }));
  K.order.push(txt(X0, 834, "ONE LANE PER DOMAIN, 13 · REPLAY STEPS THROUGH 128 DISTINCT YEARS, ONE EVERY 320 MS", { size: 14, ls: 1 }));
}

// ---------------------------------------------------------------- construction
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));
con.push(line(X0, 636, X1, 636));

writePlate("longarc", "The long arc: the bent time scale, the eras on it, and the order of the timeline", { con, main, det, acc, lbl });
appendKeyed("longarc", {
  order: { w: 1.8, items: K.order },
  bend: { w: 1.6, items: K.bend },
  deep: { w: 2.6, items: K.deep },
  late: { w: 2.6, items: K.late },
});
