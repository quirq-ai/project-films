// night: the same street after dark. Two houses stand behind the two stacks of work, and in each
// a window: one session in the left one, a second session in the right one. The wire is strung
// from window to window, as washing lines were, and it passes through the gantry of "line".
// The glass is a group of its own, so that the scene can light it.
//
//   node assets/plates/src/night.mjs

import { P, r1, line, path_, rect, circle, hatch, writePlate, rand } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { filled, solid, wheel, PAPER, SHEET } from "./parts.mjs";
import { HOUSE, EAVES, RIDGE, GY, WIN, MID, WHEEL, WIRE } from "./night-geo.mjs";

const K = {};
const add = (key, w, items) => { K[key] = { w, items }; };
const poly = (pts) => path_("M" + pts.map(([a, b]) => P(a, b)).join("L") + "Z");

const main = [], mid = [], det = [], frame = [], framed = [], sil = [[], []], glass = [], mun = [];
HOUSE.forEach(([a, b], n) => {
  const w = b - a, m = MID[n], s = n ? -1 : 1;
  // chimney, roof, cornice, wall
  const cx = n ? b - 74 : a + 34;
  main.push(filled(rect(cx, RIDGE - 22, 40, 52), PAPER), filled(rect(cx - 5, RIDGE - 28, 50, 9, 1.5), PAPER));
  det.push(hatch(cx + 26, RIDGE - 18, 13, 17, 5));
  main.push(filled(rect(a, EAVES, w, GY - EAVES), PAPER));
  main.push(filled(poly([[a - 16, EAVES - 6], [a + 22, RIDGE], [b - 22, RIDGE], [b + 16, EAVES - 6]]), PAPER));
  main.push(filled(rect(a - 18, EAVES - 8, w + 36, 12, 2), SHEET));
  // slates: rows of short uprights, each row set off by half a slate
  let sl = "", rows = "";
  for (let r = 0; r < 4; r++) {
    const y0 = RIDGE + 2 + r * 13.2, y1 = y0 + 13.2, u0 = (y0 - RIDGE) / (EAVES - 6 - RIDGE), xl = a + 22 - 38 * u0, xr = b - 22 + 38 * u0;
    if (r) rows += `M${P(xl, y0)}H${r1(xr)}`;
    for (let x = xl + 8 + (r % 2) * 8; x < xr - 4; x += 16) sl += `M${P(x, y0 + 1)}V${r1(y1 - 1)}`;
  }
  det.push(path_(sl)); mid.push(path_(rows));
  // dentils under the cornice, quoins at the corners, a few bricks
  let dn = "";
  for (let x = a + 6; x < b - 8; x += 14) dn += `M${P(x, EAVES + 4)}v7h7v-7`;
  det.push(path_(dn));
  let q = "";
  for (let y = EAVES + 18, i = 0; y < GY - 18; y += 21, i++) { const l = i % 2 ? 16 : 26; q += `M${P(a, y)}h${l}v21h${-l}M${P(b, y)}h${-l}v21h${l}`; }
  mid.push(path_(q));
  let br = "";
  for (let i = 0; i < 30; i++) {
    const x = a + 34 + rand(i, n + 3) * (w - 92), y = EAVES + 24 + Math.floor(rand(i + 50, n + 3) * 22) * 9;
    if (Math.abs(x + 9 - m) < WIN.w / 2 + 24 && y > WIN.y - 22 && y < WIN.y + WIN.h + 26) continue;
    if (y > WIN.y + WIN.h + 18) continue; // leave the wall under the window bare, for its name
    br += `M${P(x, y)}h18v7h-18Z`;
  }
  det.push(path_(br));
  mid.push(path_(`M${P(a + 30, GY - 182)}H${r1(b - 30)}M${P(a + 30, GY - 176)}H${r1(b - 30)}`));
  // the window: lintel with its keystone, frame, sill; the glass and its bars apart
  const x = m - WIN.w / 2, y = WIN.y;
  frame.push(filled(rect(x - 12, y - 12, WIN.w + 24, WIN.h + 24, 2), SHEET), filled(rect(x - 22, y + WIN.h + 10, WIN.w + 44, 12, 2), SHEET));
  frame.push(filled(poly([[m - 11, y - 12], [m - 16, y - 28], [m + 16, y - 28], [m + 11, y - 12]]), SHEET));
  framed.push(hatch(x - 20, y + WIN.h + 16, WIN.w + 40, 5, 6), rect(x - 6, y - 6, WIN.w + 12, WIN.h + 12, 1));
  glass.push(filled(rect(x, y, WIN.w, WIN.h), "currentColor"));
  mun.push(path_(`M${P(m, y)}V${y + WIN.h}M${P(x, y + WIN.h / 2)}H${r1(x + WIN.w)}`));
  // what stands in the window: curtains drawn aside, and a lamp on the desk
  sil[n].push(
    path_(`M${P(x, y)}H${r1(x + 34)}C${P(x + 34, y + 50)} ${P(x + 26, y + 84)} ${P(x + 8, y + 104)}L${P(x + 12, y + WIN.h)}H${r1(x)}Z`),
    path_(`M${P(x + WIN.w, y)}H${r1(x + WIN.w - 34)}C${P(x + WIN.w - 34, y + 50)} ${P(x + WIN.w - 26, y + 84)} ${P(x + WIN.w - 8, y + 104)}L${P(x + WIN.w - 12, y + WIN.h)}H${r1(x + WIN.w)}Z`),
    path_(`M${P(m + s * 30 - 26, y + WIN.h)}v-7h52v7ZM${P(m + s * 30 - 2.6, y + WIN.h - 7)}v-40h5.2v40ZM${P(m + s * 30 - 30, y + WIN.h - 46)}l14,-26h32l14,26Z`),
  );
  // the bracket and the wheel the wire ends on
  const wx = WHEEL[n], ex = n ? a : b;
  main.push(path_(`M${P(ex, WIRE)}H${r1(wx)}M${P(ex, WIRE + 34)}L${P(wx - s * 8, WIRE + 6)}`));
});
add("wall", 2.3, main); add("wallm", 1.5, mid); add("walld", 1, det);
add("frame", 2.2, frame); add("framed", 1, framed);
add("glassa", 0, [glass[0]]); add("glassb", 0, [glass[1]]);
add("sila", 0, sil[0].map((s) => solid(s))); add("silb", 0, sil[1].map((s) => solid(s)));
add("bars", 3, mun);
add("cord", 2.6, [line(WHEEL[0], WIRE, WHEEL[1], WIRE)]);
const ws = WHEEL.map((x) => wheel(x, WIRE, 21));
add("reels", 2.2, ws.flatMap((w) => w.main)); add("reelsd", 1.1, ws.flatMap((w) => [...w.det, ...w.hub]));
// a thin moon and some stars, in the space between the houses
let stars = "";
for (let i = 0; i < 26; i++) {
  const x = 330 + rand(i, 5) * 940, y = 158 + rand(i + 30, 5) * 78, r = 2.2 + rand(i + 60, 5) * 2.4;
  if (Math.abs(x - 800) < 190 || Math.hypot(x - 1196, y - 176) < 46) continue;
  stars += i % 3 ? `M${P(x - r, y)}h${r1(2 * r)}M${P(x, y - r)}v${r1(2 * r)}` : `M${P(x - 0.6, y)}h1.2`;
}
add("stars", 1.5, [path_(stars)]);
add("moon", 2, [filled(path_(`M${P(1196, 150)}a27,27 0 1 0 22,40a23,23 0 0 1 -22,-40Z`), SHEET)]);

writePlate("night", "Two windows after dark, and one wire between them", { con: [] });
appendKeyed("night", K);
console.log(Object.keys(K).join(" "));
