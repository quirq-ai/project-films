// ticker: THE MACHINE THAT MAKES THE NUMBERS. The small one under the stairs, close up: a tape
// machine under its glass dome. A card goes in on the left, a tape of numbers comes out on the
// right. Under it, all 512 numbers the lab got for the remark, each one a stroke up or down.
//
//   node assets/plates/src/ticker.mjs        (reads lab/picture.json)

import fs from "node:fs";
import { circle, rect, path_, P, r1 } from "./lib.mjs";
import { writeSheet, L, Z, many, solid, thin, shade } from "./sheet.mjs";
import { TK } from "./ticker-geo.mjs";

const { x, base, r, tape, trace } = TK;
const G = {};
const gear = (cx, cy, r0, n, tooth = 6) => {
  let d = "";
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2, s = Math.PI / n, p = (q, R) => P(cx + Math.cos(a + q) * R, cy + Math.sin(a + q) * R);
    d += `${i ? "L" : "M"}${p(-s * 0.95, r0)}L${p(-s * 0.4, r0 + tooth)}L${p(s * 0.4, r0 + tooth)}L${p(s * 0.95, r0)}`;
  }
  return path_(d + "Z");
};
// ------------------------------------------------------------------ the works, behind glass
{
  const a = [], b = [];
  a.push(L([x - 62, base - 6], [x - 62, base - 128], [x + 62, base - 128], [x + 62, base - 6])); // the frame that carries them
  b.push(L([x - 54, base - 6], [x - 54, base - 120], [x + 54, base - 120], [x + 54, base - 6]));
  // two wheels that mesh, each in a group of its own, so the scene can turn them
  const wheel = (cls, cx, cy, r0, n, tooth, hub, spokes) => {
    const s = [];
    for (let i = 0; i < spokes; i++) { const q = (i / spokes) * Math.PI * 2 + 0.3; s.push(L([cx + Math.cos(q) * (hub + 1), cy + Math.sin(q) * (hub + 1)], [cx + Math.cos(q) * (r0 - 6), cy + Math.sin(q) * (r0 - 6)])); }
    return `<g class="${cls}">${solid(gear(cx, cy, r0, n, tooth))}${circle(cx, cy, hub)}${thin(1.1, ...s, circle(cx, cy, r0 - 6))}</g>`;
  };
  a.push(wheel("gr1", ...TK.gears[0], 34, 22, 6, 9, 5), wheel("gr2", ...TK.gears[1], 19, 13, 5, 5, 3));
  // the wheel of figures that prints, and its arm
  a.push(solid(rect(x + 4, base - 40, 44, 22, 4)), L([x + 48, base - 29], [x + 80, base - 29]));
  b.push(many([11, 18, 25, 32, 39].map((o) => [x + 4 + o, base - 40, x + 4 + o, base - 18])));
  // the glass, with its shine
  a.push(path_(`M${P(x - r, base - 4)}V${r1(base - 124)}C${P(x - r, base - 214)} ${P(x - 60, base - 244)} ${P(x, base - 244)}S${P(x + r, base - 214)} ${P(x + r, base - 124)}V${r1(base - 4)}`), circle(x, base - 254, 9));
  b.push(path_(`M${P(x - r + 15, base - 60)}V${r1(base - 128)}Q${P(x - r + 18, base - 190)} ${P(x - 54, base - 214)}`), path_(`M${P(x - r + 26, base - 96)}V${r1(base - 130)}Q${P(x - r + 30, base - 170)} ${P(x - 62, base - 190)}`));
  G.works = { w: 2.4, items: [a.join(""), thin(1.1, ...b)] };
}
// ------------------------------------------------------------------ the base: a slot on either side
{
  const a = [], b = [];
  a.push(solid(Z([x - 130, base], [x + 130, base], [x + 142, base + 42], [x - 142, base + 42])), solid(rect(x - 118, base - 8, 236, 9, 3)), solid(Z([x - 152, base + 42], [x + 152, base + 42], [x + 152, base + 53], [x - 152, base + 53])));
  a.push(Z([x - 138, base + 53], [x - 100, base + 53], [x - 108, base + 68], [x - 130, base + 68]), Z([x + 100, base + 53], [x + 138, base + 53], [x + 130, base + 68], [x + 108, base + 68]));
  b.push(L([x - 126, base + 8], [x + 126, base + 8]), shade([[x + 60, base + 10], [x + 124, base + 10], [x + 132, base + 40], [x + 72, base + 40]], 6, 70));
  G.base = { w: 2.6, items: [a.join(""), thin(1.1, ...b)] };
}
// ------------------------------------------------------------------ the tape
{
  const a = [], b = [], y = tape.y, h = tape.h, x0 = x + 138;
  let d = `M${P(x0, y)}H${tape.x1 - 10}`;
  const n = 9;
  for (let i = 0; i < n; i++) d += `l${i % 2 ? -9 : 7},${r1(h / n)}`;
  d += `H${x0}Z`;
  a.push(solid(path_(d)));
  const holes = [];
  for (let q = x0 + 14; q < tape.x1 - 20; q += 15) holes.push(`M${P(q, y + h - 8)}h0.1`);
  b.push(`<path stroke-width="3.4" d="${holes.join("")}"/>`);
  G.tape = { w: 2.2, items: [a.join(""), thin(1.1, ...b)] };
}
// ------------------------------------------------------------------ all 512, as strokes
{
  const V = JSON.parse(fs.readFileSync(new URL("../../../lab/picture.json", import.meta.url))).remark;
  const { x0, x1, y, h } = trace, step = (x1 - x0) / V.length, top = 0.16; // strokes longer than this are cut and marked
  const up = [], cutm = [];
  V.forEach((v, i) => { const q = x0 + step * (i + 0.5), c = Math.max(-top, Math.min(top, v)); up.push([q, y, q, y - (c / top) * h]); if (Math.abs(v) > top) cutm.push([q - 4, y - Math.sign(v) * (h + 5), q + 4, y - Math.sign(v) * (h - 1)]); });
  for (let k = 0; k < 8; k++) G["trace" + k] = { w: 1.15, items: [many(up.slice(k * 64, k * 64 + 64))] };
  G.axis = { w: 1.4, items: [L([x0, y], [x1, y])] };
  G.cut = { w: 1.4, items: [many(cutm)] }; // a nick across a stroke that is longer than the drawing
}
writeSheet("ticker", "The machine that makes the numbers", {}, G);
