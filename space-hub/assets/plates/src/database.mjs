// database: ONE DATABASE. The hub as one SpacetimeDB database (README:78-80) holding four of
// its tables (README:1328-1340, module/src/index.ts:78, 92, 156, 227): git_object, git_ref,
// activity and presence. The cylinder engraves first; each table is a keyed group (K-1 to
// K-4) the scene draws on the word that names it; K-5, one row lit in every table, is the
// accent, on "rows".
//
//   node assets/plates/src/database.mjs

import { W, H, line, rect, path_, centreLine, ticks, writing, register, mono, note, writePlate, P, hatch } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const CX = 800, TOP = 130, RX = 650, RY = 52, BOT = 770;

// ---------------------------------------------------------------- construction
con.push(centreLine(CX, 40, CX, 870));
con.push(line(110, BOT + RY + 26, 1490, BOT + RY + 26));
con.push(ticks(110, BOT + RY + 26, 1490, BOT + RY + 26, 46, 5, 5, -1));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));
// ---------------------------------------------------------------- the cylinder
const arc = (cy, from, to) => {
  // ellipse arc around (CX, cy), angles in radians, as one path
  let d = "";
  const n = 40;
  for (let i = 0; i <= n; i++) {
    const a = from + ((to - from) * i) / n;
    d += `${i ? "L" : "M"}${P(CX + RX * Math.cos(a), cy + RY * Math.sin(a))}`;
  }
  return path_(d);
};
main.push(arc(TOP, Math.PI, 2 * Math.PI)); // top rim, back
main.push(arc(TOP, 0, Math.PI)); // top rim, front
main.push(line(CX - RX, TOP, CX - RX, BOT));
main.push(line(CX + RX, TOP, CX + RX, BOT));
main.push(arc(BOT, 0, Math.PI)); // base, front
// engraved shading down the right flank
det.push(hatch(CX + RX - 34, TOP + 70, 30, BOT - TOP - 70, 7, -60));
lbl.push(mono(CX, TOP + 9, "SPACETIMEDB · THE HUB'S ONE DATABASE", { anchor: "middle", size: 21, ls: 4 }));

writePlate("database", "One SpacetimeDB database holds the hub: git objects, branches, activity, presence", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- the four tables (keyed)
const TW = 540, TH = 236, ROW = 47;
const SLOTS = [
  [1, 220, 236, "git_object", "git objects", [0.42, 0.62]],
  [2, 840, 236, "git_ref", "branches", [0.5]],
  [3, 220, 518, "activity", "the activity feed", [0.22, 0.44, 0.7]],
  [4, 840, 518, "presence", "who is here", [0.36, 0.66]],
];
const LIT = 2; // the row each table lights on "rows"
const groups = {};
for (const [n, x, y, name, gloss, cols] of SLOTS) {
  const items = [rect(x, y, TW, TH, 9), line(x, y + 46, x + TW, y + 46)];
  for (let r = 1; r < 4; r++) items.push(line(x, y + 46 + r * ROW, x + TW, y + 46 + r * ROW));
  for (const c of cols) items.push(line(x + TW * c, y + 46, x + TW * c, y + TH));
  // the cells' contents, engraved as ruled strokes
  const edges = [0, ...cols, 1];
  for (let r = 0; r < 4; r++)
    for (let c = 0; c < edges.length - 1; c++) {
      const x0 = x + TW * edges[c] + 14, w0 = TW * (edges[c + 1] - edges[c]) - 28;
      items.push(writing(x0, y + 46 + r * ROW + 25, w0 * (0.55 + 0.4 * (((r + 1) * (c + 3) * 7) % 10) / 10), 1, 0, n * 10 + r * 3 + c));
    }
  items.push(mono(x + 20, y + 31, name, { size: 21, ls: 1.5, weight: 600 }));
  items.push(note(x + TW - 18, y + 32, gloss, { anchor: "end", size: 25 }));
  groups[n] = { w: 2.2, items };
}
// K-5: one row lit in every table
groups[5] = {
  w: 3.2,
  items: [
    ...SLOTS.map(([, x, y]) => rect(x - 8, y + 46 + LIT * ROW - 2, TW + 16, ROW + 4, 7)),
    mono(CX, 806, "EVERY ONE OF THEM KEPT AS ROWS", { anchor: "middle", size: 19, ls: 4 }),
  ],
};
appendKeyed("database", groups);
