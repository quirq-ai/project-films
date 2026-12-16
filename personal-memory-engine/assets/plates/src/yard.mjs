// yard: WHAT STANDS OUTSIDE THE ONE WINDOW. On a cloud, the model: an open stand with a table
// and not one drawer, because it keeps nothing. On the ground, the easy place to keep a remark:
// a plain building of another company, with no name on it. In frame 17 the same plot is empty.
//
//   node assets/plates/src/yard.mjs

import { circle, rect, path_, P, r1, mono } from "./lib.mjs";
import { writeSheet, L, Z, many, solid, thin, shade, bumps } from "./sheet.mjs";
import { GROUND, WALL } from "./house-geo.mjs";
import { MODEL, BLD } from "./yard-geo.mjs";

const con = [], main = [], det = [], G = {};
// ------------------------------------------------------------------ the ground goes on
{
  const a = [], b = [], x0 = 950, x1 = 1808;
  a.push(L([x0, GROUND], [x1, GROUND]));
  const earth = [];
  for (let x = x0 + 6; x < x1; x += 13) earth.push([x, GROUND + 4, x - 7, GROUND + 13]);
  b.push(many(earth));
  for (const [x, s] of [[1016, 1], [1372, -1]]) b.push(path_(`M${x},${GROUND - 1}q${2 * s},-12 ${-3 * s},-17M${x + 3 * s},${GROUND - 1}q${s},-14 ${4 * s},-20M${x + 7 * s},${GROUND - 1}q${2 * s},-8 ${8 * s},-12`));
  G.ground = { w: 2.6, items: [a.join(""), thin(1.3, ...b)] };
}
// ------------------------------------------------------------------ the cloud
{
  const { x, floor } = MODEL, a = [], b = [], y = floor + 44;
  const top = bumps(x, y, 206, 46, 9, Math.PI, Math.PI * 2, 4), bot = bumps(x, y, 206, 30, 8, 0, Math.PI, 7);
  a.push(solid(path_(top.d + bot.d.replace(/^M[^A]+/, "") + "Z")));
  const lines = [];
  for (let i = 0; i < 7; i++) { const t = i / 6, w = 150 - Math.abs(t - 0.45) * 130, o = (i % 2 ? 16 : -10); lines.push([x - w + o, y - 8 + i * 6.2, x + w + o, y - 8 + i * 6.2]); }
  b.push(many(lines));
  G.cloud = { w: 2.2, items: [a.join(""), thin(1.1, ...b)] };
}
// ------------------------------------------------------------------ the model: a stand, a table, no drawers
{
  const { x, floor, table } = MODEL, a = [], b = [], eave = floor - 176;
  // the floor and its step
  a.push(solid(Z([x - 136, floor], [x + 136, floor], [x + 136, floor - 11], [x - 136, floor - 11])), solid(Z([x - 122, floor - 11], [x + 122, floor - 11], [x + 122, floor - 21], [x - 122, floor - 21])));
  // posts, and a low rail on either side
  for (const o of [-108, -52, 52, 108]) a.push(L([x + o - 3, floor - 21], [x + o - 3, eave]), L([x + o + 3, floor - 21], [x + o + 3, eave]));
  const rail = [];
  for (const s of [-1, 1]) { for (let i = 1; i < 6; i++) rail.push([x + s * (55 + i * 9), floor - 21, x + s * (55 + i * 9), floor - 50]); rail.push([x + s * 55, floor - 50, x + s * 105, floor - 50], [x + s * 55, floor - 45, x + s * 105, floor - 45]); }
  b.push(many(rail));
  // the frieze with its name, and a roof of eight ribs
  a.push(solid(Z([x - 128, eave], [x + 128, eave], [x + 128, eave - 28], [x - 128, eave - 28])));
  a.push(solid(path_(`M${P(x - 140, eave - 28)}Q${P(x - 60, eave - 50)} ${P(x, eave - 88)}Q${P(x + 60, eave - 50)} ${P(x + 140, eave - 28)}Z`)), circle(x, eave - 95, 6));
  let ribs = "";
  for (const o of [-92, -46, 0, 46, 92]) ribs += `M${P(x, eave - 88)}Q${P(x + o * 0.36, eave - 56)} ${P(x + o, eave - 28)}`;
  b.push(path_(ribs));
  const scal = [];
  for (let i = -6; i < 6; i++) scal.push(`M${P(x + i * 20, eave)}q10,12 20,0`);
  b.push(path_(scal.join("")));
  // the table, bare
  a.push(L([x - 40, table], [x + 40, table]), L([x - 40, table + 5], [x + 40, table + 5]), L([x - 30, table + 5], [x - 34, floor - 21]), L([x + 30, table + 5], [x + 34, floor - 21]));
  G.model = { w: 2.2, items: [a.join(""), thin(1.1, ...b)] };
}
// ------------------------------------------------------------------ the easy place: a plain building
{
  const { x0, x1, top } = BLD, a = [], b = [];
  a.push(solid(Z([x0, GROUND], [x0, top], [x1, top], [x1, GROUND])), solid(Z([x0 - 7, top], [x0 - 7, top - 10], [x1 + 7, top - 10], [x1 + 7, top])));
  // the machines on its roof
  for (const o of [26, 112, 198]) {
    a.push(solid(rect(x0 + o, top - 44, 62, 34)), circle(x0 + o + 20, top - 27, 10), circle(x0 + o + 43, top - 27, 10));
    b.push(many([20, 43].flatMap((q) => [[x0 + o + q - 7, top - 34, x0 + o + q + 7, top - 20], [x0 + o + q + 7, top - 34, x0 + o + q - 7, top - 20]])));
  }
  // panels, and rows of vents where windows would be
  const seam = [], vent = [];
  for (let x = x0 + 48; x < x1 - 10; x += 48) seam.push([x, top, x, GROUND]);
  for (let c = 0; c < 6; c++) for (const y of [top + 26, top + 92, top + 158]) { if (y > top + 100 && (c === 2 || c === 3)) continue; for (let i = 0; i < 6; i++) vent.push([x0 + c * 48 + 9, y + i * 6, x0 + c * 48 + 39, y + i * 6]); }
  b.push(many(seam), many(vent));
  // one wide shutter, shut, with a slot for what is delivered
  a.push(solid(rect(x0 + 100, GROUND - 106, 88, 106)), solid(rect(x0 + 116, GROUND - 74, 56, 13, 2)));
  const sl = [];
  for (let y = GROUND - 98; y < GROUND - 4; y += 9) if (y < GROUND - 80 || y > GROUND - 56) sl.push([x0 + 104, y, x0 + 184, y]);
  b.push(many(sl), L([x0 + 122, GROUND - 67.5], [x0 + 166, GROUND - 67.5]));
  G.bld = { w: 2.4, items: [a.join(""), thin(1.1, ...b)] };
  // the same plot, with nothing on it: four pegs and a line
  const d = [];
  const run = (xa, ya, xb, yb) => { const len = Math.hypot(xb - xa, yb - ya), n = Math.round(len / 20); for (let i = 0; i < n; i++) { const t0 = i / n, t1 = (i + 0.55) / n; d.push([xa + (xb - xa) * t0, ya + (yb - ya) * t0, xa + (xb - xa) * t1, ya + (yb - ya) * t1]); } };
  run(x0, GROUND - 2, x0, top - 10); run(x0, top - 10, x1, top - 10); run(x1, top - 10, x1, GROUND - 2);
  G.plot = { w: 2, items: [many(d)] };
}
writeSheet("yard", "Outside the one window", { con, main, det }, G);
