// Plate "dial": the sundial on the keep's wall, close up. The stones around it, the stone slab, the
// hours from six to six for a wall that faces south at 47 degrees north, and the rod. Nothing on it
// moves: the shadow belongs to the stage, and so does the pin.
// Keyed groups: stones (the wall), slab, hours, names (the numerals), rod.
import { P, r1, rand, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { BIG as D, onDial, shadowAt } from "./castle-geo.mjs";
import { NAMES, hourLines, rod } from "./dial-art.mjs";
import { C, L } from "./stone.mjs";

const S = [D.x - 424, D.y - 64, 848, 500]; // the slab
const [sx, sy, sw, sh] = S;
// ---------------------------------------------------------------- the wall: large stones that fade out at the edges
const rows = [];
let joints = "", grain = "", chips = "";
const X0 = 92, X1 = 1030, Y0 = 202, Y1 = 884, RH = 58;
const inSlab = (x, y, m = 12) => x > sx - m && x < sx + sw + m && y > sy - m && y < sy + sh + m + 12;
const edge = (x, y) => Math.min(1, Math.min(x - X0, X1 - x, (y - Y0) * 2.2, (Y1 - y) * 2.2) / 90);
for (let r = 0; Y0 + r * RH < Y1; r++) {
  const y = Y0 + r * RH + 6, bw = 128;
  for (let i = -1; X0 + i * bw < X1; i++) {
    const x = X0 + i * bw + (r % 2) * bw * 0.5 + (rand(i + 9, r) - 0.5) * 22;
    // level joint, in pieces, broken where the edge is near
    for (let a = x; a < x + bw; a += 16) if (a > X0 && a < X1 - 14 && !inSlab(a + 8, y) && rand(Math.round(a), r) < edge(a, y) * 1.25) joints += `M${P(a, y + (rand(a, 3) - 0.5) * 1.6)}h${r1(14.500)}`;
    for (let b = y + 2; b < y + RH - 2; b += 14) if (x > X0 && x < X1 && !inSlab(x, b + 6) && rand(Math.round(b * 3 + x), 7) < edge(x, b) * 1.3 && b + 12 < Y1) joints += `M${P(x + (rand(b, 5) - 0.5) * 1.6, b)}v12.500`;
    // the stone's own surface: short strokes, more of them low on the right
    for (let j = 0; j < 12; j++) {
      const gx = x + 8 + rand(j, r * 7 + i) * (bw - 26), gy = y + 8 + rand(j, r * 5 + i + 40) * (RH - 14), w = 5 + rand(j, r + i + 80) * 15;
      if (gx > X0 && gx + w < X1 && !inSlab(gx + w / 2, gy) && rand(j, i + r) < edge(gx, gy)) grain += `M${P(gx, gy)}l${P(w, (rand(j, 9) - 0.5) * 1.4)}`;
    }
    if (rand(i + r, 60) > 0.5) { const cx = x + bw - 12, cy = y + RH - 10; if (cx < X1 - 30 && cx > X0 && !inSlab(cx, cy) && edge(cx, cy) > 0.6) chips += `M${P(cx, cy)}l8,-9M${P(cx - 7, cy)}l12,-13M${P(cx - 14, cy)}l9,-9`; }
  }
}
rows.push(L(joints, 1.7), L(grain, 0.9), L(chips, 0.9));

// ---------------------------------------------------------------- the slab
let side = "";
for (let y = sy + 12; y < sy + sh + 6; y += 7) side += `M${P(sx + sw, y)}l9,${P(0, 7).split(",")[1]}`;
const slab = [
  L(`M${P(sx + 10, sy + sh)}h${sw}l0,12h${-sw}Z`, 0, "cast"), L(`M${P(sx + sw, sy + 12)}l10,10v${sh}h${-sw}l-10,-10`, 1.6, "stone"), L(side, 0.9),
  L(`M${P(sx, sy)}h${sw}v${sh}h${-sw}Z`, 3, "plain"), L(`M${P(sx + 14, sy + 14)}h${sw - 28}v${sh - 28}h${-sw + 28}Z`, 1.3), L(`M${P(sx + 20, sy + 20)}h${sw - 40}v${sh - 40}h${-sw + 40}Z`, 0.9),
];
for (const [x, y] of [[sx + 33, sy + 33], [sx + sw - 33, sy + 33], [sx + 33, sy + sh - 33], [sx + sw - 33, sy + sh - 33]]) slab.push(C(x, y, 5.5, 1.5, "stone"), L(`M${P(x - 3.6, y + 3.6)}l7.2,-7.2`, 1.2));
// the sun over the rod, as dials have it: a half circle of short rays
let rays = "";
for (let i = 0; i <= 12; i++) { const a = (i / 12) * Math.PI, q = i % 2 ? 33 : 41; rays += `M${P(D.x - 24 * Math.cos(a), D.y - 24 * Math.sin(a) * 0.96)}L${P(D.x - q * Math.cos(a), D.y - q * Math.sin(a) * 0.96)}`; }
slab.push(L(rays, 1.2), L(`M${P(D.x - 18, D.y)}A18,17.500 0 0 1 ${P(D.x + 18, D.y)}`, 1.4));

// ---------------------------------------------------------------- the hours
const hours = hourLines(D, { rim: 0.82, ring: 2.2, hour: 2.2, half: 1.3, quarter: 0.9, from: 0.12 });
const names = NAMES.map((n, i) => {
  const h = i - 6, [x, y] = onDial(h, D.R * 0.91, D), five = h === 5;
  const turn = -shadowAt(h), up = Math.abs(h) === 6 ? (h > 0 ? -90 : 90) : turn; // the numerals stand on the rim
  return `<text class="display nm${five ? " five" : ""}" x="0" y="0" transform="translate(${r1(x)} ${r1(y)}) rotate(${r1(up)}) translate(0 13)" text-anchor="middle" font-size="${five ? 41 : 37}" font-family="Instrument Serif, serif" fill="currentColor">${n}</text>`;
});
writePlate("dial", "A sundial on the castle's wall", {});
appendKeyed("dial", { stones: { w: 1.5, items: rows }, slab: { w: 2, items: slab }, hours: { w: 2, items: hours }, names: { w: 0, items: names }, rod: { w: 2, items: rod(D, 2.2) } });
