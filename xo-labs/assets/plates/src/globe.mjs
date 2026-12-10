// globe: A GLOBE OF DOTS. How the site makes and lights one globe (js/scene.js, served unchanged
// at the live URL). drawIcon paints the icon on a 256 px canvas (js/icons.js:43 to :54, the XO
// mark for Products); sampleDots walks latitude rings 0.043 rad apart from -1.3 to 1.3 and keeps
// a dot where the icon, laid head on over the sphere (half-width 0.66), has alpha over 110,
// at two facing longitudes (:71 to :110). The dots are the real ones: the 281 front dots of the
// Products globe, exported from the live page by tools/dots.mjs. Each dot is a 6-sided circle
// of radius R x 0.0155 (:135). The ocean sphere is lit by a rim, pow(1 - facing, 2.6) (:27),
// and a light from (-0.55, 0.65, 0.5) (:28); a back-faced shell at R x 1.6 glows additively
// (:153 to :164); an invisible sphere at R x 1.25 takes the clicks (:166).
//
//   node assets/plates/src/globe.mjs

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { P, line, circle, rect, path_, centreLine, arrow, leader, mono, note, register, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const DOTS = JSON.parse(fs.readFileSync(path.join(here, "data/dots.json"), "utf8")).icons.xo;

const con = [], main = [], det = [], acc = [], lbl = [];
const icon = { tone: "main", items: [], texts: [] };
const dots = { tone: "det", items: [], texts: [] };
const rim = { tone: "acc", items: [], texts: [] };
const glow = { tone: "det", items: [], texts: [] };

for (const [x, y] of [[40, 40], [1560, 40], [40, 960], [1560, 960]]) con.push(register(x, y, 14));

const hexagon = (cx, cy, r) => {
  let d = "";
  for (let k = 0; k <= 6; k++) {
    const a = (k / 6) * Math.PI * 2;
    d += `${k ? "L" : "M"}${P(cx + Math.cos(a) * r, cy + Math.sin(a) * r)}`;
  }
  return path_(d);
};
/** A dashed circle as one path (short arcs), for the invisible hit sphere. */
const dashedCircle = (cx, cy, r, n = 40) => {
  let d = "";
  for (let k = 0; k < n; k++) {
    const a0 = (k / n) * Math.PI * 2, a1 = a0 + (Math.PI * 2) / n / 2;
    d += `M${P(cx + Math.cos(a0) * r, cy + Math.sin(a0) * r)}A${r} ${r} 0 0 1 ${P(cx + Math.cos(a1) * r, cy + Math.sin(a1) * r)}`;
  }
  return path_(d);
};

// ---------------------------------------------------------------- the icon on its canvas
const IX = 100, IY = 340, IS = 280, k = IS / 256;
main.push(rect(IX, IY, IS, IS, 4));
for (let g = 32; g < 256; g += 32) {
  con.push(line(IX + g * k, IY, IX + g * k, IY + IS));
  con.push(line(IX, IY + g * k, IX + IS, IY + g * k));
}
// the four chevrons, stroked 30 wide with butt ends and mitred corners: their outlines
const chevrons = [
  [[14, 70], [66, 128], [14, 186]],
  [[122, 70], [70, 128], [122, 186]],
  [[186, 70], [134, 128], [186, 186]],
  [[190, 70], [242, 128], [190, 186]],
];
const outline = ([A, B, C], h = 15) => {
  const n = (p, q) => { const dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy); return [-dy / L, dx / L]; };
  const n1 = n(A, B), n2 = n(B, C);
  const meet = (s) => {
    // intersect the two offset lines at the corner
    const p1 = [A[0] + s * h * n1[0], A[1] + s * h * n1[1]], d1 = [B[0] - A[0], B[1] - A[1]];
    const p2 = [B[0] + s * h * n2[0], B[1] + s * h * n2[1]], d2 = [C[0] - B[0], C[1] - B[1]];
    const den = d1[0] * d2[1] - d1[1] * d2[0];
    const t = ((p2[0] - p1[0]) * d2[1] - (p2[1] - p1[1]) * d2[0]) / den;
    return [p1[0] + t * d1[0], p1[1] + t * d1[1]];
  };
  const pts = [
    [A[0] + h * n1[0], A[1] + h * n1[1]], meet(1), [C[0] + h * n2[0], C[1] + h * n2[1]],
    [C[0] - h * n2[0], C[1] - h * n2[1]], meet(-1), [A[0] - h * n1[0], A[1] - h * n1[1]],
  ];
  return path_(pts.map((p, i) => `${i ? "L" : "M"}${P(IX + p[0] * k, IY + p[1] * k)}`).join("") + "Z");
};
for (const c of chevrons) icon.items.push(outline(c));
lbl.push(mono(IX, IY - 22, "THE ICON · 256 PX CANVAS", { size: 19, ls: 3 }));
icon.texts.push(mono(IX, IY + IS + 40, "drawIcon('xo')", { size: 19, ls: 1 }));
icon.texts.push(note(IX, IY + IS + 78, "a dot stays where", { size: 25 }));
icon.texts.push(note(IX, IY + IS + 108, "alpha is over 110", { size: 25 }));

// ---------------------------------------------------------------- sampleDots
det.push(arrow(IX + IS + 22, IY + IS / 2, 528, IY + IS / 2, 13));
lbl.push(mono((IX + IS + 22 + 528) / 2, IY + IS / 2 - 18, "sampleDots", { anchor: "middle", size: 19, ls: 1 }));

// ---------------------------------------------------------------- the globe, head on
const CX = 800, CY = 480, R = 250;
main.push(circle(CX, CY, R));
// latitude rings, seen head on: the code's own loop (61 rings)
let rings = 0;
for (let lat = -1.3; lat <= 1.3; lat += 0.043) {
  const y = CY - Math.sin(lat) * R, half = Math.cos(lat) * R;
  con.push(line(CX - half, y, CX + half, y));
  rings++;
}
// the icon's half-width on the sphere, 0.66
const S = 0.66 * R;
for (const [a, b, c, d] of [[CX - S, CY - S, CX + S, CY - S], [CX + S, CY - S, CX + S, CY + S], [CX + S, CY + S, CX - S, CY + S], [CX - S, CY + S, CX - S, CY - S]]) con.push(centreLine(a, b, c, d, [14, 8]));
lbl.push(mono(CX + S - 4, CY - S - 12, "±0.66", { anchor: "end", size: 17, ls: 1 }));
lbl.push(mono(CX, 172, "THE GLOBE, HEAD ON", { anchor: "middle", size: 19, ls: 3 }));
lbl.push(mono(CX, 776, `${rings} RINGS · 0.043 RAD APART`, { anchor: "middle", size: 18, ls: 3 }));

// the 281 front dots of the Products globe, each a hexagon of radius R x 0.0155
const hr = R * 0.0155;
const pts = DOTS.pts.map(([x, y]) => [CX + x * R, CY - y * R]).sort((a, b) => a[1] - b[1] || a[0] - b[0]);
for (const [x, y] of pts) dots.items.push(hexagon(x, y, hr));
dots.texts.push(note(CX, 820, `${DOTS.front} in front, ${DOTS.back} behind: ${DOTS.kept} dots`, { anchor: "middle", size: 26 }));
// one dot, enlarged
const [dx, dy] = pts.reduce((m, p) => (p[1] - p[0] > m[1] - m[0] ? p : m), pts[0]); // the lowest, leftmost dot
const ZX = 610, ZY = 700;
dots.items.push(path_(`M${P(dx - 6, dy + 6)}L${P(ZX + 22, ZY - 22)}`));
dots.items.push(circle(ZX, ZY, 30));
dots.items.push(hexagon(ZX, ZY, 18));
dots.texts.push(note(ZX - 44, ZY + 8, "R × 0.0155", { anchor: "end", size: 24 }));
dots.texts.push(mono(ZX - 44, ZY + 38, "6 SIDES", { anchor: "end", size: 16, ls: 3 }));

// ---------------------------------------------------------------- the rim (the accent)
acc.push(circle(CX, CY, R));
for (let i = 0; i < 24; i++) {
  const a = (i / 24) * Math.PI * 2;
  acc.push(line(CX + Math.cos(a) * (R + 10), CY + Math.sin(a) * (R + 10), CX + Math.cos(a) * (R + 26), CY + Math.sin(a) * (R + 26)));
}
{
  const a = (-122 * Math.PI) / 180;
  const [d, lx, ly] = leader(CX + Math.cos(a) * (R + 30), CY + Math.sin(a) * (R + 30), 560, 232, 26);
  rim.items.push(d);
  rim.texts.push(note(lx, ly, "rim: pow(1 - facing, 2.6)", { anchor: "end", size: 26 }));
}

// ---------------------------------------------------------------- the layers, side on
const LX = 1335, LY = 480, LR = 100;
lbl.push(mono(LX, 172, "THE LAYERS, SIDE ON", { anchor: "middle", size: 19, ls: 3 }));
main.push(circle(LX, LY, LR));
con.push(dashedCircle(LX, LY, LR * 1.25));
glow.items.push(circle(LX, LY, LR * 1.6));
for (let i = 0; i < 16; i++) {
  const a = (i / 16) * Math.PI * 2 + 0.1;
  glow.items.push(line(LX + Math.cos(a) * LR * 1.34, LY + Math.sin(a) * LR * 1.34, LX + Math.cos(a) * LR * 1.52, LY + Math.sin(a) * LR * 1.52));
}
// the light, from up and to the left: (-0.55, 0.65, 0.5)
{
  const L = Math.hypot(0.55, 0.65), ux = -0.55 / L, uy = -0.65 / L;
  det.push(arrow(LX + ux * LR * 2.45, LY + uy * LR * 2.45, LX + ux * LR * 1.72, LY + uy * LR * 1.72, 12));
  lbl.push(mono(LX + ux * LR * 2.45 - 6, LY + uy * LR * 2.45 - 14, "LIGHT (-0.55, 0.65, 0.5)", { anchor: "middle", size: 16, ls: 2 }));
}
// a legend under it
const GY = 700;
const legend = (y, key, text, to) => {
  to.texts ? to.texts.push(mono(1170, y, key, { size: 18, ls: 1 })) : lbl.push(mono(1170, y, key, { size: 18, ls: 1 }));
  to.texts ? to.texts.push(note(1300, y, text, { size: 24 })) : lbl.push(note(1300, y, text, { size: 24 }));
};
legend(GY, "R", "the ocean sphere", lbl);
legend(GY + 38, "R × 1.25", "hit sphere, invisible", lbl);
legend(GY + 76, "R × 1.6", "glow, additive", glow);

writePlate("globe", "A globe of dots: an icon sampled onto latitude rings, lit by a rim and a glow", { con, main, det, acc, lbl });
appendKeyed("globe", { icon, dots, rim, glow });
console.log(`  rings ${rings}, dots ${DOTS.front} front of ${DOTS.kept}`);
