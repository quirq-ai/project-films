// names: A PHOTOGRAPH OF THE LIGHTHOUSE, with a glass over its wall. The finest lines are in two
// layers of their own (fine, gfine), because frame 20 takes them out: that is what a JPEG does.
//
//   node assets/plates/src/names.mjs

import { Sheet, writeSheet, hatch, bez, circ, arc } from "./engrave.mjs";
import { rand } from "./lib.mjs";
import { tower, rocks, PHOTO, GLASS } from "./tower-geo.mjs";

const sh = new Sheet(), { x, y, w, h } = PHOTO, m = 20;
const rect = (a, b, c, d) => [[a, b], [c, b], [c, d], [a, d]];
// print and its white border
sh.stroke("main", rect(x, y, x + w, y + h), true, 2.6);
const [ix, iy, iX, iY] = [x + m, y + m, x + w - m, y + h - m - 14], hz = 596;
// the sky, in the engraver's even lines, broken by two clouds
const cloud = (cx, cy, r) => [...arc(cx - r * 1.5, cy, r * 0.62, Math.PI, Math.PI * 1.62, 4), ...arc(cx - r * 0.4, cy - r * 0.36, r * 0.86, Math.PI * 1.15, Math.PI * 1.86, 4), ...arc(cx + r * 0.95, cy - r * 0.05, r * 0.66, Math.PI * 1.35, Math.PI * 2, 4)];
const clouds = [cloud(40, 392, 46), cloud(368, 350, 40)];
sh.add("fine", Array.from({ length: Math.floor((hz - iy - 8) / 8) }, (_, i) => [[ix + 3, iy + 8 + i * 8], [iX - 3, iy + 8 + i * 8]]));
for (const c of clouds) { sh.face(c); sh.stroke("det", c, true, 1.8); }
for (const [a, b, q] of [[116, 468, 0.8], [330, 440, 0.6]]) sh.add("det", [bez([a - 26 * q, b - 7 * q], [a - 17 * q, b - 15 * q], [a - 7 * q, b - 11 * q], [a, b], 8), bez([a, b], [a + 7 * q, b - 12 * q], [a + 18 * q, b - 15 * q], [a + 27 * q, b - 5 * q], 8)], 1.8);
// the sea
sh.add("main", [[[ix, hz], [iX, hz]]], 1.7);
const sea = [];
for (let j = 0; j < 8; j++) for (let X = ix + 4 + 26 * rand(j, 2); X < iX - 24; X += 34 + j * 9 + 20 * rand(Math.round(X), j)) sea.push(bez([X, hz + 7 + j * 8], [X + 8, hz + 5 + j * 8], [X + 17, hz + 9 + j * 8], [Math.min(iX - 3, X + 24 + j * 4), hz + 7 + j * 8], 6));
sh.add("fine", sea);
tower(sh, { ...PHOTO.tower, stone: "fine" });
rocks(sh, 88, 350, 652, 40, 6);
sh.add("main", [[[ix, iy], [iX, iy], [iX, iY], [ix, iY], [ix, iy]]], 1.7);

// the glass, with the wall behind it drawn large
const big = new Sheet(), g = GLASS;
tower(big, { ...g.tower, stone: "gfine" });
const by = big.out(), clip = (items) => `<g clip-path="url(#glass-clip)">${(items ?? []).join("")}</g>`;
const ring = circ(g.x, g.y, g.r, 4);
sh.face(circ(g.x, g.y, g.r + 5, 4));
sh.stroke("main", ring, true, 4.5); sh.stroke("det", circ(g.x, g.y, g.r - 8, 4));
// its handle
const a0 = 0.74, c = Math.cos(a0), s = Math.sin(a0), H = (d, o) => [g.x + c * d - s * o, g.y + s * d + c * o];
sh.stroke("main", [H(g.r + 3, -6), H(g.r + 22, -6), H(g.r + 22, 6), H(g.r + 3, 6)], false, 2.2);
const hd = [H(g.r + 22, -10), H(g.r + 112, -12), H(g.r + 118, 0), H(g.r + 112, 12), H(g.r + 22, 10)];
sh.stroke("main", hd, true, 2.2); sh.add("det", hatch(hd, 6, (a0 * 180) / Math.PI));

writeSheet("names", "A photograph of the lighthouse, with a magnifying glass over its wall", sh, {
  weights: { fine: 1.1 },
  under: { defs: { w: 1, items: [`<clipPath id="glass-clip"><circle cx="${g.x}" cy="${g.y}" r="${g.r - 8}"/></clipPath>`] } },
  over: { glass: { w: 2.6, items: [clip(by.main), `<g stroke-width="1.5">${clip(by.det)}</g>`] }, gfine: { w: 1.7, items: [clip(by.gfine)] } },
});
