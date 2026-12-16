// street: THE WALK TO SCHOOL. The same house from outside, with its shutters closed, the street,
// and the school with its clock at half past eight. The parent and the child are keyed groups,
// so the scene can walk them; the line they leave is the one thing in the accent.
//
//   node assets/plates/src/street.mjs

import { circle, ellipse, rect, path_, P, r1, rand, mono } from "./lib.mjs";
import { writeSheet, L, Z, many, solid, thin, shade, bumps } from "./sheet.mjs";
import { WALL, EAVES, APEX, LEFT, RIGHT, GROUND, roofY, DOOR } from "./house-geo.mjs";

export const G0 = 838; // the pavement
const con = [], main = [], det = [], G = {};

// ------------------------------------------------------------------ the pavement and the road
main.push(L([112, G0], [1808, G0]));
const kerb = [];
for (let x = 118; x < 1800; x += 46) kerb.push([x, G0 + 1, x - 4, G0 + 10]);
det.push(many(kerb), L([112, G0 + 10], [1808, G0 + 10]));
const dash = [];
for (let x = 130; x < 1790; x += 64) dash.push([x, G0 + 31, x + 30, G0 + 31]);
con.push(many(dash));

// ------------------------------------------------------------------ home, from outside
{
  const s = 0.43, hx = (x) => 122 + (x - LEFT[0]) * s, hy = (y) => G0 + (y - GROUND) * s, p = (x, y) => [hx(x), hy(y)];
  const a = [], b = [];
  a.push(solid(Z(p(WALL.l, GROUND), p(WALL.l, EAVES), p(APEX[0], APEX[1]), p(WALL.r, EAVES), p(WALL.r, GROUND))));
  a.push(solid(path_(`M${P(...p(...LEFT))}L${P(...p(...APEX))}L${P(...p(...RIGHT))}L${P(...p(RIGHT[0], RIGHT[1] + 24))}L${P(...p(APEX[0], APEX[1] + 34))}L${P(...p(LEFT[0], LEFT[1] + 24))}Z`)));
  const tl = [];
  for (let i = 1; i < 22; i++) for (const [e, d] of [[LEFT, 1], [RIGHT, -1]]) { const x = e[0] + ((APEX[0] - e[0]) * i) / 22, y = roofY(x); tl.push([hx(x), hy(y) + 1, hx(x) - d * 1.5, hy(y) + 11.5]); }
  b.push(many(tl));
  // the chimney
  a.unshift(solid(Z(p(786, 340), p(786, 262), p(830, 262), p(830, 364))), Z(p(778, 262), p(838, 262), p(838, 248), p(778, 248)));
  const br = [];
  for (let y = 272; y < 350; y += 18) br.push([hx(786), hy(y), hx(830), hy(y)]);
  for (let y = 272, i = 0; y < 340; y += 18, i++) br.push([hx(800 + (i % 2) * 14), hy(y), hx(800 + (i % 2) * 14), hy(y + 18)]);
  b.push(many(br));
  // boards in the gable, and a round louvre
  const bd = [];
  for (let x = 216; x < 860; x += 34) { const y = roofY(x) + 40; if (y < EAVES - 8 && Math.abs(x - APEX[0]) > 46) bd.push([hx(x), hy(y), hx(x), hy(EAVES - 4)]); }
  b.push(many(bd), L(p(WALL.l, EAVES), p(WALL.r, EAVES)), circle(hx(APEX[0]), hy(338), 12), many([-7, -2.5, 2, 6.5].map((o) => [hx(APEX[0]) - 10, hy(338) + o, hx(APEX[0]) + 10, hy(338) + o])));
  // closed shutters: two floors
  const win = (x, y, w, h) => {
    a.push(rect(hx(x), hy(y), w * s, h * s));
    const t = [[hx(x + w / 2), hy(y), hx(x + w / 2), hy(y + h)]];
    for (let q = y + 12; q < y + h - 4; q += 12) t.push([hx(x + 8), hy(q), hx(x + w / 2 - 7), hy(q)], [hx(x + w / 2 + 7), hy(q), hx(x + w - 8), hy(q)]);
    b.push(many(t), L([hx(x) - 4, hy(y + h) + 3], [hx(x + w) + 4, hy(y + h) + 3]));
  };
  for (const x of [226, 478, 732]) win(x, 468, 104, 112);
  win(478, 670, 104, 112);
  win(732, 670, 104, 112);
  // the door, with its letter slot and a step
  a.push(rect(hx(232), hy(682), 92 * s, 148 * s), rect(hx(258), hy(752), 40 * s, 11 * s));
  b.push(rect(hx(242), hy(694), 72 * s, 136 * s), circle(hx(306), hy(778), 1.6), L([hx(222), hy(834)], [hx(336), hy(834)]), L([hx(216), hy(670)], [hx(342), hy(670)]));
  G.home = { w: 2.4, items: [a.join(""), thin(1.2, ...b)] };
}

// ------------------------------------------------------------------ the houses between, in outline
{
  const a = [], b = [];
  const house = (x, w, h, roof, seed) => {
    const y = G0 - h;
    a.push(solid(Z([x, G0], [x, y], [x + w, y], [x + w, G0])));
    if (roof === "gable") a.push(solid(Z([x - 7, y], [x + w / 2, y - w * 0.36], [x + w + 7, y])));
    else { a.push(solid(Z([x - 6, y], [x + 12, y - 40], [x + w - 12, y - 40], [x + w + 6, y]))); b.push(shade([[x - 2, y - 2], [x + 14, y - 38], [x + w - 14, y - 38], [x + w + 2, y - 2]], 7, 90)); }
    const cols = Math.round(w / 46), gap = w / cols, rows = Math.floor((h - 60) / 52);
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const wx = x + gap * (c + 0.5) - 10, wy = y + 16 + r * 52;
      b.push(rect(wx, wy, 20, 28), many([[wx + 10, wy, wx + 10, wy + 28], [wx, wy + 12, wx + 20, wy + 12]]));
    }
    const dc = Math.floor(rand(seed, 3) * cols), dx = x + gap * (dc + 0.5) - 11;
    b.push(Z([dx, G0], [dx, G0 - 42], [dx + 22, G0 - 42], [dx + 22, G0]), circle(dx + 17, G0 - 20, 1.4));
  };
  house(600, 116, 150, "gable", 1);
  house(720, 150, 120, "hip", 2);
  house(1000, 108, 168, "hip", 3);
  house(1112, 128, 132, "gable", 4);
  G.mid = { w: 1.7, items: [a.join(""), thin(1.1, ...b)] };
}

// ------------------------------------------------------------------ trees and a street lamp
{
  const a = [], b = [];
  const tree = (x, top, r, seed) => {
    const cy = top + r, c = bumps(x, cy, r * 0.88, r, 11, -Math.PI / 2, Math.PI * 1.5, seed);
    a.push(solid(path_(`M${P(x - 5, G0)}Q${P(x - 4, cy + r * 1.3)} ${P(x - 3, cy + r * 0.6)}L${P(x + 3, cy + r * 0.6)}Q${P(x + 4, cy + r * 1.3)} ${P(x + 6, G0)}Z`)), solid(path_(c.d + "Z")));
    const half = [[x + r * 0.05, cy - r * 0.2], [x + r * 0.78, cy - r * 0.5], [x + r * 0.86, cy + r * 0.2], [x + r * 0.5, cy + r * 0.78], [x - r * 0.1, cy + r * 0.86]];
    b.push(shade(half, 6.5, 48), path_(`M${P(x - r * 0.5, cy - r * 0.1)}q${P(r * 0.12, -r * 0.2)} ${P(r * 0.3, -r * 0.14)}M${P(x - r * 0.3, cy + r * 0.34)}q${P(r * 0.14, -r * 0.2)} ${P(r * 0.34, -r * 0.08)}`));
  };
  tree(524, 662, 52, 2);
  tree(934, 640, 60, 5);
  tree(1306, 654, 54, 9);
  a.push(L([568, G0], [568, 700]), path_(`M568,704q0,-16 14,-16h10`), Z([586, 688], [604, 688], [600, 700], [590, 700]));
  b.push(L([562, G0], [574, G0]), L([564, 812], [572, 812]));
  G.trees = { w: 2, items: [a.join(""), thin(1.1, ...b)] };
}

// ------------------------------------------------------------------ the school
{
  const x0 = 1392, x1 = 1794, top = 694, cx = (x0 + x1) / 2, a = [], b = [], t = [];
  // the tower, behind
  a.push(solid(Z([cx - 37, top], [cx - 37, 566], [cx + 37, 566], [cx + 37, top])), solid(Z([cx - 45, 566], [cx + 45, 566], [cx + 45, 558], [cx - 45, 558])));
  a.push(solid(path_(`M${P(cx - 34, 558)}Q${P(cx - 30, 526)} ${P(cx, 520)}Q${P(cx + 30, 526)} ${P(cx + 34, 558)}Z`)), L([cx, 520], [cx, 486]), path_(`M${P(cx, 488)}q12,-6 22,0t22,0v15q-11,6 -22,0t-22,0`));
  b.push(shade([[cx + 6, 556], [cx + 4, 524], [cx + 24, 532], [cx + 32, 556]], 6, 78));
  a.push(circle(cx, 606, 25));
  for (let i = 0; i < 12; i++) { const q = (i / 12) * Math.PI * 2; t.push([cx + Math.cos(q) * 18, 606 + Math.sin(q) * 18, cx + Math.cos(q) * 22, 606 + Math.sin(q) * 22]); }
  b.push(many(t));
  const hand = (deg, len) => [cx + Math.sin((deg * Math.PI) / 180) * len, 606 - Math.cos((deg * Math.PI) / 180) * len];
  a.push(L([cx, 606], hand(255, 11)), L([cx, 606], hand(180, 17))); // half past eight
  b.push(many([[cx - 37, 650, cx + 37, 650], [cx - 37, 657, cx + 37, 657]]));
  // the block: a cornice, two rows of tall windows
  a.push(solid(Z([x0, G0], [x0, top], [x1, top], [x1, G0])), solid(Z([x0 - 8, top], [x0 - 8, top - 11], [x1 + 8, top - 11], [x1 + 8, top])));
  b.push(L([x0, top + 12], [x1, top + 12]), L([x0, 770], [x1, 770]));
  for (let r = 0; r < 2; r++) for (const o of [26, 66, 106, 296, 336, 376]) {
    const wx = x0 + o - 13, wy = r ? 784 : 716, wh = r ? 40 : 44;
    b.push(path_(`M${P(wx, wy + wh)}V${r1(wy + 8)}a13,8 0 0 1 26,0V${r1(wy + wh)}Z`), many([[wx + 13, wy, wx + 13, wy + wh], [wx, wy + 18, wx + 26, wy + 18]]));
  }
  // the middle: a porch with two columns under a pediment
  a.push(solid(Z([cx - 62, G0], [cx - 62, 744], [cx + 62, 744], [cx + 62, G0])), solid(Z([cx - 72, 744], [cx, 706], [cx + 72, 744])));
  a.push(path_(`M${P(cx - 21, G0 - 4)}V786a21,16 0 0 1 42,0V${G0 - 4}Z`));
  b.push(L([cx, 771], [cx, G0 - 4]), many([[cx - 50, 750, cx - 50, G0 - 4], [cx - 42, 750, cx - 42, G0 - 4], [cx + 42, 750, cx + 42, G0 - 4], [cx + 50, 750, cx + 50, G0 - 4], [cx - 62, 750, cx + 62, 750], [cx - 70, G0 - 4, cx + 70, G0 - 4]]), shade([[cx - 50, 740], [cx, 713], [cx + 50, 740]], 7, 90));
  G.school = { w: 2.3, items: [a.join(""), thin(1.15, ...b)] };
}

// ------------------------------------------------------------------ the two who walk it, on the spot
// feet at the origin; the scene places and moves them, the child a step behind, hand in hand
{
  const adult = [solid(path_("M-9,-52Q-11,-26 -13,-20H13Q10,-30 9,-52Q0,-59 -9,-52Z")), solid(circle(0.5, -66, 8)), path_("M-5,-48Q-13,-39 -18,-30"), path_("M6,-48Q11,-38 8,-29")];
  const child = [solid(path_("M-6,-32Q-8,-18 -9,-13H9Q7,-20 6,-32Q0,-37 -6,-32Z")), solid(circle(0.5, -43, 7)), path_("M4,-29Q9,-31 13,-31"), solid(rect(-12.5, -33, 7, 14, 3)), path_("M6,-46q-6,-7 -13,-1l-3,6")];
  G.adult = { w: 2.3, items: [adult.join("")] };
  G.child = { w: 2.2, items: [child.join("")] };
  G.legsA1 = { w: 2.5, items: [path_("M-5,-20L-12,-1h6"), path_("M4,-20L11,-2h5")] };
  G.legsA2 = { w: 2.5, items: [path_("M-3,-20L-3,-1h6"), path_("M3,-20L6,-6l-5,3")] };
  G.legsC1 = { w: 2.3, items: [path_("M-4,-13L-8,-1h5"), path_("M3,-13L7,-1h4")] };
  G.legsC2 = { w: 2.3, items: [path_("M-2,-13L-2,-1h5"), path_("M2,-13L3,-5l-4,2")] };
}

writeSheet("street", "The walk to school, half past eight", { con, main, det }, G);
