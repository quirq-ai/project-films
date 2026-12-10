// layout: SIZE AND PLACE. One worked example run through Quirqy's own rules: a folder holding
// a sub-folder (three files) and four files of its own.
//   Plan (molecule-layout.js:51-98): children pack onto shelves with a gap of 7; the target
//   width is max(widest child, 1.35 x the square root of the area); rows are balanced by
//   occupied width. Here: shelf 1 is the sub-folder (30.4 wide), shelf 2 the four files.
//   A file reserves 2 x 1.40 (the largest element radius); a folder's footprint is its
//   packing plus 8 (molecule-layout.js:132-141).
//   Elevation: every child sits one tier down, drop = max(8, 0.55 x spread + 4): 13.51 here,
//   9.39 under the sub-folder (molecule-layout.js:97, 156). Checked by running buildMolecularTree
//   on this folder (FACTS.md): shelf 2 at z 9.1, drops 13.509 and 9.390.
//   Playing (molecule-enclosures.js:174-183): each folder gets the tightest ellipsoid, round in
//   plan and centred on its carbon, with atoms 0.2 clear and child shells inside in full.
//   Siblings (molecule-enclosure-spacing.js:4-5, 54-61): one uniform scale per parent keeps
//   neighbouring shells 3 apart; a file counts as its radius plus 1.
// Keyed groups: K-shelf (the plan), K-tier (the drops), K-shell (the ellipsoids, accent),
// K-sib (sibling spacing).
//
//   node assets/plates/src/layout.mjs

import { W, H, line, circle, ellipse, rect, path_, centreLine, hatchCircle, ticks, register, mono, note, writePlate, P, dimLine, arrowHead } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the worked example (scene units)
const FILE = 1.4, GAP = 7, CARBON = 1.6;
const files = [-14.7, -4.9, 4.9, 14.7]; // x of the four files on shelf 2 (z 9.1)
const SUB = { x: 0, z: -4.9, w: 30.4, d: 11.2 }; // the sub-folder's footprint on shelf 1
const DROP1 = 13.51, DROP2 = 9.39; // max(8, 0.55 * 17.29 + 4), max(8, 0.55 * 9.8 + 4)
const subFiles = [-9.8, 0, 9.8];

// ---------------------------------------------------------------- panel A: elevation
const EU = 12, PX = 330, PY = 228; // px per unit, the parent carbon
const ex = (u) => PX + u * EU;
const T1 = PY + DROP1 * EU, T2 = T1 + DROP2 * EU;
lbl.push(mono(96, 150, "ELEVATION", { size: 22, ls: 4 }));
lbl.push(note(96, 182, "every child hangs one tier below its folder", { size: 22 }));
for (const y of [PY, T1, T2]) con.push(centreLine(110, y, 600, y, [18, 5, 3, 5]));
con.push(centreLine(PX, 200, PX, 560));
const elevAtoms = [];
// parent carbon
main.push(circle(PX, PY, CARBON * EU));
det.push(hatchCircle(PX, PY, CARBON * EU - 3, 5, -45));
elevAtoms.push([PX, PY, CARBON * EU]);
// shelf children: four files and the sub-folder
for (const u of files) {
  main.push(path_(`M${P(PX, PY + CARBON * EU)}L${P(ex(u), T1 - 1.2 * EU)}`));
  main.push(circle(ex(u), T1, 1.2 * EU));
  elevAtoms.push([ex(u), T1, 1.2 * EU]);
}
main.push(path_(`M${P(PX, PY + CARBON * EU)}L${P(PX, T1 - CARBON * EU)}`));
main.push(circle(PX, T1, CARBON * EU));
det.push(hatchCircle(PX, T1, CARBON * EU - 3, 5, -45));
elevAtoms.push([PX, T1, CARBON * EU]);
const subAtoms = [[PX, T1, CARBON * EU]];
for (const u of subFiles) {
  main.push(path_(`M${P(PX, T1 + CARBON * EU)}L${P(ex(u), T2 - 1.2 * EU)}`));
  main.push(circle(ex(u), T2, 1.2 * EU));
  subAtoms.push([ex(u), T2, 1.2 * EU]);
}
lbl.push(mono(548, PY - 8, "FOLDER", { size: 17, ls: 3 }));
lbl.push(mono(548, T1 - 8, "FILES", { size: 17, ls: 3 }));
lbl.push(mono(548, T2 - 8, "SUB-FOLDER'S FILES", { size: 17, ls: 3 }));

// ---------------------------------------------------------------- panel B: plan, the shelves
const BU = 9, BX = 1110, BY = 318; // px per unit, the folder's axis in plan
const bx = (u) => BX + u * BU, by = (u) => BY + u * BU;
lbl.push(mono(700, 150, "PLAN · ONE TIER, SEEN FROM ABOVE", { size: 22, ls: 4 }));
con.push(path_(`M${P(BX - 14, BY)}L${P(BX + 14, BY)}M${P(BX, BY - 14)}L${P(BX, BY + 14)}`));
// the folder's footprint: packing 32.2 x 21.0, plus 8
det.push(rect(bx(-20.1), by(-14.5), 40.2 * BU, 29.0 * BU, 8));

// ---------------------------------------------------------------- panel C: siblings in plan
lbl.push(mono(700, 640, "PLAN · SIBLINGS", { size: 22, ls: 4 }));

// ---------------------------------------------------------------- footer
lbl.push(note(96, 838, "worked example: a folder with a three-file sub-folder and four files of its own · scene units", { size: 20 }));

writePlate("layout", "Size and place: shelves, tiers and shells", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed: the shelves (plan)
{
  const items = [], texts = [];
  items.push(rect(bx(SUB.x - SUB.w / 2), by(SUB.z - SUB.d / 2), SUB.w * BU, SUB.d * BU, 10));
  for (const u of subFiles) items.push(circle(bx(u), by(SUB.z), FILE * BU));
  for (const u of files) items.push(circle(bx(u), by(9.1), FILE * BU));
  // gap 7 between two files, and between the shelves
  items.push(dimLine(bx(-14.7 + FILE), by(9.1) + 21, bx(-4.9 - FILE), by(9.1) + 21));
  items.push(dimLine(bx(16.1) + 30, by(SUB.z + SUB.d / 2), bx(16.1) + 30, by(9.1 - FILE)));
  // target width over the shelves
  items.push(dimLine(bx(-16.1), by(-10.5) - 34, bx(16.1), by(-10.5) - 34));
  texts.push(mono(bx(-4.9 - FILE) + 9, by(9.1) + 29, "GAP 7", { size: 15, ls: 2 }));
  texts.push(mono(bx(16.1) + 44, by(5.6) + 6, "7", { size: 16, ls: 2 }));
  texts.push(mono(BX, by(-10.5) - 46, "WIDTH ≥ MAX(WIDEST, 1.35 × √AREA)", { anchor: "middle", size: 16, ls: 2 }));
  texts.push(mono(bx(-20.1) - 16, by(SUB.z) + 6, "SHELF 1", { anchor: "end", size: 16, ls: 2 }));
  texts.push(mono(bx(-20.1) - 16, by(9.1) + 6, "SHELF 2", { anchor: "end", size: 16, ls: 2 }));
  texts.push(note(bx(20.1) + 16, by(-12), "rows balanced", { size: 20 }));
  texts.push(note(bx(20.1) + 16, by(-12) + 26, "by occupied width", { size: 20 }));
  texts.push(note(bx(20.1) + 16, by(12.5), "footprint =", { size: 20 }));
  texts.push(note(bx(20.1) + 16, by(12.5) + 26, "packing + 8", { size: 20 }));
  appendKeyed("layout", { shelf: { tone: "main", items, texts } });
}

// ---------------------------------------------------------------- keyed: the tiers (elevation)
{
  const items = [], texts = [];
  items.push(dimLine(124, PY, 124, T1));
  items.push(dimLine(124, T1, 124, T2));
  texts.push(mono(112, (PY + T1) / 2 + 6, "13.51", { anchor: "end", size: 16, ls: 1 }));
  texts.push(mono(112, (T1 + T2) / 2 + 6, "9.39", { anchor: "end", size: 16, ls: 1 }));
  texts.push(note(96, 718, "drop = max(8, 0.55 × spread + 4); spread is the", { size: 20 }));
  texts.push(note(96, 744, "farthest child's distance from the folder's axis", { size: 20 }));
  appendKeyed("layout", { tier: { tone: "det", items, texts } });
}

// ---------------------------------------------------------------- keyed: the shells (elevation, accent)
// The tightest ellipse around a set of circles, its centre fixed on x = cx: search the vertical
// centre and half-height, take the half-width the circles need, keep the smallest rx * rx * ry
// (an ellipsoid round in plan). `pad` keeps atoms clear; child shells go in as sampled outlines.
function fit(cx, circles, pad, outlines = []) {
  const pts = [];
  for (const [x, y, r] of circles) for (let a = 0; a < 64; a++) pts.push([x + (r + pad) * Math.cos((a / 64) * 2 * Math.PI), y + (r + pad) * Math.sin((a / 64) * 2 * Math.PI)]);
  pts.push(...outlines);
  const ys = pts.map((p) => p[1]);
  const lo = Math.min(...ys), hi = Math.max(...ys);
  let best = null;
  for (let cy = lo; cy <= hi; cy += 1) {
    for (let ry = Math.max(cy - lo, hi - cy) + 1; ry < (hi - lo) * 1.6; ry += 1) {
      let rx = 0;
      for (const [x, y] of pts) {
        const k = 1 - ((y - cy) / ry) ** 2;
        rx = Math.max(rx, Math.abs(x - cx) / Math.sqrt(k));
      }
      const v = rx * rx * ry;
      if (!best || v < best.v) best = { cy, rx, ry, v };
    }
  }
  return best;
}
const PAD = 0.2 * EU;
const sub = fit(PX, subAtoms, PAD);
const subOutline = Array.from({ length: 96 }, (_, a) => [PX + sub.rx * Math.cos((a / 96) * 2 * Math.PI), sub.cy + sub.ry * Math.sin((a / 96) * 2 * Math.PI)]);
const top = fit(PX, elevAtoms, PAD, subOutline);
{
  const items = [ellipse(PX, sub.cy, sub.rx, sub.ry), ellipse(PX, top.cy, top.rx, top.ry)];
  const texts = [];
  const th = (-25 * Math.PI) / 180, sx = PX + top.rx * Math.cos(th), sy = top.cy + top.ry * Math.sin(th);
  items.push(path_(`M${P(sx + 4, sy)}L${P(540, sy)}`));
  texts.push(mono(548, sy + 6, "SHELL", { size: 17, ls: 3 }));
  texts.push(note(96, top.cy + top.ry + 36, "playing: the tightest ellipsoid, round in plan,", { size: 20 }));
  texts.push(note(96, top.cy + top.ry + 62, "centred on its carbon; atoms keep 0.2 clear,", { size: 20 }));
  texts.push(note(96, top.cy + top.ry + 88, "and a child's shell sits inside in full", { size: 20 }));
  appendKeyed("layout", { shell: { tone: "acc", items, texts } });
  console.log(`shells: sub cy ${sub.cy.toFixed(0)} rx ${sub.rx.toFixed(0)} ry ${sub.ry.toFixed(0)} · folder cy ${top.cy.toFixed(0)} rx ${top.rx.toFixed(0)} ry ${top.ry.toFixed(0)} (bottom ${(top.cy + top.ry).toFixed(0)})`);
}

// ---------------------------------------------------------------- keyed: siblings 3 apart (plan)
{
  const CU = 10, cy = 760;
  const a = { x: 870, r: 72 }, b = { x: 0, r: 96 };
  b.x = a.x + a.r + 3 * CU + b.r;
  const f = { r: 1.2 * CU, ring: 2.2 * CU };
  const fx = b.x + b.r + 3 * CU + f.ring;
  const items = [
    circle(a.x, cy, a.r), circle(b.x, cy, b.r), circle(fx, cy, f.r),
    path_(`M${P(a.x - 8, cy)}L${P(a.x + 8, cy)}M${P(a.x, cy - 8)}L${P(a.x, cy + 8)}`),
    path_(`M${P(b.x - 8, cy)}L${P(b.x + 8, cy)}M${P(b.x, cy - 8)}L${P(b.x, cy + 8)}`),
    dimLine(a.x + a.r, cy - 20, b.x - b.r, cy - 20),
    dimLine(b.x + b.r, cy - 20, fx - f.ring, cy - 20),
  ];
  // the file's reserved ring, radius + 1, dashed
  let d = "";
  for (let i = 0; i < 24; i += 2) {
    const t0 = (i / 24) * 2 * Math.PI, t1 = ((i + 1) / 24) * 2 * Math.PI;
    d += `M${P(fx + f.ring * Math.cos(t0), cy + f.ring * Math.sin(t0))}A${f.ring} ${f.ring} 0 0 1 ${P(fx + f.ring * Math.cos(t1), cy + f.ring * Math.sin(t1))}`;
  }
  items.push(path_(d));
  const texts = [
    mono((a.x + a.r + b.x - b.r) / 2, cy - 34, "3", { anchor: "middle", size: 16, ls: 2 }),
    mono((b.x + b.r + fx - f.ring) / 2, cy - 34, "3", { anchor: "middle", size: 16, ls: 2 }),
    mono(fx - 24, cy + f.ring + 30, "FILE: r + 1", { size: 15, ls: 2 }),
    note(1300, 700, "one uniform scale per parent", { size: 20 }),
    note(1300, 726, "keeps each sibling pair", { size: 20 }),
    note(1300, 752, "rA + rB + 3 apart", { size: 20 }),
  ];
  appendKeyed("layout", { sib: { tone: "det", items, texts } });
  console.log(`siblings: a ${a.x}..${a.x + a.r}, b ${b.x - b.r}..${b.x + b.r}, file ${fx - f.ring}..${fx + f.ring}`);
}
