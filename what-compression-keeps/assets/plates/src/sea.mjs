// sea: THAT NIGHT. The lighthouse with no light in it, a small boat leaning on the rocks, and her
// skipper ashore, pointing at the lamp. The boat and the skipper are made up for the film.
//
//   node assets/plates/src/sea.mjs

import { Sheet, writeSheet, hatch, arc, bez, circ } from "./engrave.mjs";
import { rand } from "./lib.mjs";
import { tower, rocks, SEA } from "./tower-geo.mjs";

const sh = new Sheet(), HZ = 574, X0 = -144, X1 = 1130;

// the sky: a few stars, long thin clouds
const stars = [];
for (let i = 0; i < 26; i++) { const x = X0 + 30 + (X1 - X0 - 120) * rand(i, 11), y = 84 + 330 * rand(i, 12), r = 1.6 + 2.6 * rand(i, 13); if (Math.abs(x - 196) > 130) stars.push([[x - r, y], [x + r, y]], [[x, y - r], [x, y + r]]); }
sh.add("det", stars);
for (const [x, y, w] of [[486, 486, 300], [560, 498, 360], [520, 510, 210], [-120, 470, 150], [-96, 482, 170]]) sh.add("det", [bez([x, y], [x + w * 0.3, y - 5], [x + w * 0.7, y + 4], [x + w, y], 10)]);
sh.add("con", [[[X0, HZ], [X1, HZ]]], 1.5);

// the sea: swell that grows towards us
const sea = [], crest = [];
for (let j = 0; j < 11; j++) {
  const Y = HZ + 9 + j * 7 + j * j * 1.55, len = 22 + j * 11, gap = 26 + j * 11, b = 1.6 + j * 0.9;
  for (let X = X0 + 60 * rand(j, 21); X < X1 - len; X += len + gap * (0.5 + 1.1 * rand(Math.round(X) + 50, j + 5))) {
    const L = len * (0.6 + 0.8 * rand(Math.round(X) + 9, j)), e = Math.min(X1, X + L);
    (j > 5 && rand(Math.round(X), j + 9) > 0.62 ? crest : sea).push(bez([X, Y], [X + L * 0.28, Y - 2.2 * b], [X + L * 0.6, Y + b], [e, Y - b * 0.4], 8));
  }
}
sh.add("det", sea); sh.add("main", crest, 1.8);

// the lighthouse on its rock
tower(sh, SEA.tower);
rocks(sh, 20, 380, 652, 46, 3);

// the reef behind the boat
rocks(sh, 560, 800, 716, 58, 8);

// the boat: she leans on the rocks, bow up
const [bx, by] = SEA.boat, A = (-13 * Math.PI) / 180, q = 1.06;
const at = (X, Z) => { const x = X * q, z = -Z * q; return [bx + x * Math.cos(A) - z * Math.sin(A), by + x * Math.sin(A) + z * Math.cos(A)]; };
const P = (pts) => pts.map(([X, Z]) => at(X, Z));
const sheer = bez([-142, 66], [-70, 46], [60, 42], [164, 92], 18), stem = bez([164, 92], [150, 40], [128, 10], [92, 2], 10), keel = [[92, 2], [-122, 6]], stern = [[-122, 6], [-142, 66]];
// mast, boom and stays stand behind the hull
const box = (x0, x1, z0, z1, layer = "main", w) => { const r = P([[x0, z0], [x1, z0], [x1, z1], [x0, z1]]); sh.face(r); sh.stroke(layer, r, true, w); };
box(38, 44, 40, 232, "main", 1.9);
sh.add("det", [P([[41, 228], [160, 92]]), P([[41, 228], [-136, 68]]), P([[41, 170], [150, 86]])]);
sh.add("main", [P([[41, 74], [-58, 150]])], 1.9);
sh.add("det", [P([[41, 196], [-58, 150]])]);
// the wheelhouse
box(-84, -14, 48, 116); sh.add("det", hatch(P([[-30, 50], [-15, 50], [-15, 115], [-30, 115]]), 4.5, -50));
for (const [a, b] of [[-76, -56], [-50, -32]]) box(a, b, 82, 104, "det");
const top = P([[-92, 116], [-6, 116], [-8, 124], [-90, 124]]); sh.face(top); sh.stroke("main", top, true, 1.9);
// the hull
const hull = P([...sheer, ...stem.slice(1), ...keel.slice(1), ...stern.slice(1)]);
sh.face(hull); sh.stroke("main", hull, true);
for (const d of [9, 24, 40]) sh.add("det", [P(sheer.map(([X, Z], i) => [X * (1 - d * 0.0011), Z - d * (0.85 + 0.2 * (i / 18))]).filter(([X, Z]) => Z > 5))]);
sh.add("det", hatch(P([[-118, 8], [90, 4], [108, 16], [-124, 20]]), 5, 60));
sh.stroke("det", circ(...at(126, 62), 4, 2));
// a lifebelt on the wheelhouse side, a coil of rope
sh.stroke("main", circ(...at(-44, 64), 10, 2), false, 1.9); sh.stroke("det", circ(...at(-44, 64), 5.5, 2));

// the rocks she sits on, in front of her
rocks(sh, 590, 900, 736, 62, 12);
rocks(sh, 880, 1060, 728, 74, 15);

// her skipper, on the last rock, pointing at the lamp
const [sx, sy] = SEA.skipper, S = (pts) => pts.map(([X, Z]) => [sx + X * 1.12, sy - Z * 1.12]);
const part = (pts, w) => { const r = S(pts); sh.face(r); sh.stroke("main", r, true, w); };
part([[-13, 0], [-3, 0], [-2, 32], [-13, 32]], 1.9); part([[3, 0], [13, 0], [13, 32], [2, 32]], 1.9);
part([[-12, 76], [12, 76], [19, 46], [20, 22], [-20, 22], [-18, 46]], 2.1);
sh.add("det", [S([[0, 74], [0, 24]]), S([[-9, 70], [-13, 26]])]);
sh.add("det", hatch(S([[8, 74], [12, 75], [18, 46], [19, 23], [10, 23]]), 4, -55));
part([[-8, 75], [-11, 65], [-50, 85], [-52, 93]], 1.9);
part([[12, 74], [16, 50], [9, 48], [7, 72]], 1.9);
const head = circ(sx, sy - 88 * 1.12, 9.5, 2); sh.face(head); sh.stroke("main", head, false, 1.9);
part([[-13, 91], [-8, 93], [-7, 101], [7, 101], [8, 93], [16, 88]], 1.9);

// the water breaking along the rocks
const foam = [];
for (let i = 0; i < 17; i++) { const x = 548 + i * 33 + 9 * rand(i, 31), r = 11 + 8 * rand(i, 32); foam.push(arc(x, 744 + 5 * rand(i, 33), r, Math.PI * 1.08, Math.PI * 1.9, 3)); }
for (let i = 0; i < 12; i++) { const x = 26 + i * 32 + 8 * rand(i, 41), r = 9 + 7 * rand(i, 42); foam.push(arc(x, 660 + 4 * rand(i, 43), r, Math.PI * 1.08, Math.PI * 1.9, 3)); }
sh.add("main", foam, 1.8);

writeSheet("sea", "A small boat on the rocks below a dark lighthouse, her skipper pointing at the lamp", sh);
