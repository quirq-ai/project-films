// stroke: A STROKE, AS STORED. Everything here is real data from this film's own session
// (tools/session/paper-backup.json, FACTS.md). Top: the paper plane, its first stroke in ink
// and the other four faint; the first stroke's 26 points (element 0, x and y in Paper's
// 1600 x 1000 world, app.js:7, :200-202, :270, :283) and its record as the backup holds it.
// Below: the I of LET IT FLI (element 45) with F and L beside it, and the eraser stroke drawn
// over it (element 46, tool "eraser", 25 points). app.js:213-215 draws an eraser stroke with
// destination-out at 6 x its width: a cut through the ink below.
//
// Keyed groups the scene reveals on its words: K-i (the I, drawn early and dimmed by the cut),
// K-pts (the points, on "points"), K-er (the eraser's band and record, on "eraser"), K-cut
// (the cut, in the accent, on "cut").
//
//   node assets/plates/src/stroke.mjs

import fs from "node:fs";
import { W, H, line, rect, path_, polyline, circle, hatch, leader, register, mono, note, writePlate, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const B = JSON.parse(fs.readFileSync(new URL("../../../tools/session/paper-backup.json", import.meta.url), "utf8"));
const E = B.notes[0].elements;
const r1 = (n) => (Math.round(n * 10) / 10).toFixed(1);

const con = [], main = [], det = [], acc = [], lbl = [];

// ---------------------------------------------------------------- the plane (world to plate)
const k = 1.2, T0 = E[0].points[0];
const px = (p) => [170 + (p.x - T0.x) * k, 330 + (p.y - T0.y) * k];
for (let i = 1; i <= 4; i++) con.push(polyline(E[i].points.map(px)));
main.push(polyline(E[0].points.map(px)));
const pts = E[0].points.map((p) => circle(...px(p), 4.6));

// the points' leader
const mid = px(E[0].points[5]);
const [ld, lx, ly] = leader(mid[0], mid[1] - 7, 290, 118, 36);
det.push(ld);
lbl.push(mono(lx, ly, `${E[0].points.length} POINTS, x AND y`, { size: 20, ls: 3 }));
lbl.push(mono(lx, ly + 30, "ON A 1600 × 1000 PAGE", { size: 16, ls: 3 }));

// ---------------------------------------------------------------- the record
const X = 720;
let y = 196;
// mono 22 px advances 13.2 px a character; indent by position (SVG drops leading spaces)
const row = (s, size = 22) => { const ind = s.length - s.trimStart().length; lbl.push(mono(X + ind * 13.2, y, s.trimStart(), { size, ls: 0 })); y += 36; };
lbl.push(mono(X, 150, "ELEMENT 0, AS THE BACKUP HOLDS IT", { size: 18, ls: 3 }));
con.push(line(X, 166, X + 620, 166));
const p = E[0].points, n = p.length;
row(`{ "id": "${E[0].id.slice(0, 8)}…",`);
row(`  "type": "${E[0].type}",`);
row(`  "tool": "${E[0].tool}",`);
row(`  "color": "${E[0].color}",`);
row(`  "width": ${E[0].width},`);
row(`  "points": [`);
row(`    { "x": ${r1(p[0].x)}, "y": ${r1(p[0].y)} },`);
row(`    { "x": ${r1(p[1].x)}, "y": ${r1(p[1].y)} },`);
row(`    … ${n - 4} more …`);
row(`    { "x": ${r1(p[n - 2].x)}, "y": ${r1(p[n - 2].y)} },`);
row(`    { "x": ${r1(p[n - 1].x)}, "y": ${r1(p[n - 1].y)} } ] }`);
// a bracket tying the points to the list
det.push(path_(`M${P(X - 26, 412)}L${P(X - 40, 412)}L${P(X - 40, 556)}L${P(X - 26, 556)}`));

// ---------------------------------------------------------------- the eraser band (below)
const q = (pt) => [200 + (pt.x - 489) * 1.8, 700 + (pt.y - 678) * 1.8];
con.push(line(150, 642, 1540, 642));
for (const i of [40, 41, 42, 43, 44]) con.push(polyline(E[i].points.map(q)));
const letterI = [polyline(E[45].points.map(q))];
const er = E[46].points.map(q);
const half = (E[46].width * 6 * 1.8) / 2; // app.js:215, at this scale
const ex = er.reduce((a, b) => a + b[0], 0) / er.length;
const top = er[0][1] - half, bot = er[er.length - 1][1] + half;
const band = [rect(ex - half, top, half * 2, bot - top, half), polyline(er)];
const cut = [hatch(ex - half + 3, top + 10, half * 2 - 6, bot - top - 20, 7, -45)];

const XE = 560;
const er_lbl = [
  mono(XE, 700, `ELEMENT 46`, { size: 18, ls: 3 }),
  mono(XE, 742, `{ "type": "stroke",`, { size: 22, ls: 0 }),
  mono(XE + 26.4, 778, `"tool": "eraser",`, { size: 22, ls: 0 }),
  mono(XE + 26.4, 814, `"points": [ … ${E[46].points.length} … ] }`, { size: 22, ls: 0 }),
];
const cut_lbl = [
  note(1110, 760, "drawn with destination-out,", { size: 26 }),
  note(1110, 796, "six times as wide:", { size: 26 }),
  note(1110, 832, "a cut through the ink", { size: 26 }),
];

for (const [x, yy] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, yy, 14));

writePlate("stroke", "A stroke, as stored: a list of points; the eraser is a stroke drawn as a cut", { con, main, det, acc, lbl });
appendKeyed("stroke", {
  i: { w: 2.6, items: letterI },
  pts: { w: 1.6, items: pts },
  er: { w: 2.2, items: [...band, ...er_lbl] },
  cut: { w: 1.4, items: [...cut, ...cut_lbl] },
});
