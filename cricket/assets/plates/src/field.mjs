// field: FIELDERS ON A NAVMESH. From above: the rope, an ellipse 62 m by 68 m from the middle
// (pck:scripts/geo.gd:20, :21, :34 to :35), the pitch to scale, and a navigation mesh baked at
// load (ground.gd:595 to :621; live: "navmesh baked in 61 ms: 134 polygons"), drawn here as a
// schematic grid. The fielding plan (fielding.gd:123 to :182): the ball's path is predicted
// 6.5 s ahead in 0.05 s steps; for each fielder, the first point it can reach running 7 m/s
// after 0.3 s to react; the earliest gives chase, the next backs up. Each walks its target
// along a NavigationAgent3D path (cricketer.gd:71 to :143); the mesh triangles the run crosses
// are lit. Fielder positions and the shot are schematic; the chaser and
// the backup are worked out below with the game's own rule.
//
//   node assets/plates/src/field.mjs

import { circle, line, ellipse, rect, path_, arrow, mono, note, writePlate, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const predict = { tone: "main", w: 1.6, items: [], texts: [] }, first = { tone: "main", items: [], texts: [] };
const runs = { tone: "main", w: 3, items: [], texts: [] }, mesh = { tone: "acc", w: 2.4, items: [], texts: [] };

const s = 360 / 68; // px per metre
const O = { x: 700, y: 500 };
const X = (m) => O.x + m * s, Y = (m) => O.y + m * s; // plan metres to px (y down = toward the striker)
const RA = 62, RB = 68;
const inRope = (mx, my, k = 1) => (mx / (RA * k)) ** 2 + (my / (RB * k)) ** 2 < 1;
main.push(ellipse(O.x, O.y, RA * s, RB * s));
lbl.push(mono(372, 100, "FROM ABOVE · THE ROPE, 62 m BY 68 m FROM THE MIDDLE", { size: 22, ls: 4 }));

// the navmesh, schematic: rings of points inside the rope, zipped into triangles
const rnd = (() => { let z = 11; return () => ((z = (z * 16807) % 2147483647) / 2147483647); })();
const TAU = Math.PI * 2;
const ks = [0.18, 0.37, 0.56, 0.74, 0.88, 1.0], ns = [7, 13, 19, 25, 31, 37];
const rings = ks.map((k, r) => {
  const n = ns[r], off = rnd() * TAU / n, ring = [];
  for (let q = 0; q < n; q++) {
    const th = off + (q / n) * TAU + (k < 1 ? (rnd() - 0.5) * (TAU / n) * 0.3 : 0), kk = k < 1 ? k + (rnd() - 0.5) * 0.04 : k;
    ring.push({ x: Math.cos(th) * RA * kk, y: Math.sin(th) * RB * kk, a: ((th % TAU) + TAU) % TAU });
  }
  return ring.sort((u, v) => u.a - v.a);
});
const tris = [];
const C0 = { x: 0, y: 0 };
rings[0].forEach((u, q) => tris.push([C0, u, rings[0][(q + 1) % rings[0].length]]));
for (let r = 0; r < rings.length - 1; r++) {
  const A_ = rings[r], B_ = rings[r + 1], na = A_.length, nb = B_.length;
  const aa = (i) => A_[i % na].a + (i >= na ? TAU : 0), ab = (j) => B_[j % nb].a + (j >= nb ? TAU : 0);
  let i = 0, j = 0;
  while (i < na || j < nb) {
    if (j >= nb || (i < na && aa(i + 1) <= ab(j + 1))) { tris.push([A_[i % na], A_[(i + 1) % na], B_[j % nb]]); i++; }
    else { tris.push([A_[i % na], B_[(j + 1) % nb], B_[j % nb]]); j++; }
  }
}
for (const t of tris) for (let q = 0; q < 3; q++) t[q] = [t[q].x, t[q].y];
const edges = new Set();
const key = (u, v) => { const a = [X(u[0]).toFixed(1), Y(u[1]).toFixed(1)].join(","), b = [X(v[0]).toFixed(1), Y(v[1]).toFixed(1)].join(","); return a < b ? a + "," + b : b + "," + a; };
for (const [u, v, w] of tris) { edges.add(key(u, v)); edges.add(key(v, w)); edges.add(key(w, u)); }
for (const e of edges) { const [a, b, c, d] = e.split(",").map(Number); if (Math.hypot(a - c, b - d) > 0.5) con.push(line(a, b, c, d)); }

// the pitch and both sets of stumps, to scale
main.push(rect(X(-1.525), Y(-11.3), 3.05 * s, 22.6 * s, 2));
det.push(line(X(-0.4), Y(10.06), X(0.4), Y(10.06)), line(X(-0.4), Y(-10.06), X(0.4), Y(-10.06)));
lbl.push(mono(X(-3.2), Y(10.06) + 6, "STRIKER", { size: 15, ls: 3, anchor: "end" }));

// eleven players, schematic positions in metres: keeper, bowler, nine in the field
const players = {
  keeper: [0, 14.5], bowler: [2.5, -15], slip: [-7, 16], point: [-36, 6], cover: [-27, -21], midoff: [-11, -37],
  midon: [13, -38], midwicket: [33, -7], squareleg: [29, 21], fineleg: [27, 55], thirdman: [-30, 52],
};
for (const [x, y] of Object.values(players)) main.push(circle(X(x), Y(y), 8));

// the shot: a mistimed drive along the ground, 18 m/s slowing 3 m/s², predicted every 0.05 s
const b0 = [0.3, 9.0], dir = [0.592, -0.806];
const path = [];
for (let i = 0; i <= 130; i++) {
  const t = i * 0.05, tt = Math.min(t, 6), d = 18 * tt - 1.5 * tt * tt;
  const p = [b0[0] + dir[0] * d, b0[1] + dir[1] * d];
  if (!inRope(p[0], p[1], 0.97)) break;
  path.push({ t, p });
}
path.forEach(({ p }, i) => { if (i >= 3) predict.items.push(circle(X(p[0]), Y(p[1]), 1.8)); });
// the game's rule: the first point each fielder can reach (7 m/s after 0.3 s)
const reach = {};
for (const [name, f] of Object.entries(players)) {
  if (name === "keeper" || name === "bowler") continue;
  for (const { t, p } of path) if (0.3 + Math.hypot(p[0] - f[0], p[1] - f[1]) / 7 <= t) { reach[name] = { t, p }; break; }
}
const order = Object.entries(reach).sort((a, b) => a[1].t - b[1].t);
const [chName, chR] = order[0], [bkName] = order[1];
const ch = players[chName], bk = players[bkName], ip = chR.p;
predict.texts.push(note(1080, 196, "predicted path: a point", { size: 28 }));
predict.texts.push(note(1080, 232, "every 0.05 s, 6.5 s ahead", { size: 28 }));
first.items.push(circle(X(ch[0]), Y(ch[1]), 20), circle(X(ip[0]), Y(ip[1]), 12), circle(X(bk[0]), Y(bk[1]), 20));
first.texts.push(note(1080, 314, "the first who can reach it, at", { size: 28 }));
first.texts.push(note(1080, 350, "7 m/s after 0.3 s, gives chase;", { size: 28 }));
first.texts.push(note(1080, 386, "the next backs up", { size: 28 }));
runs.items.push(arrow(X(ch[0]), Y(ch[1]), X(ip[0]), Y(ip[1]), 12));
runs.texts.push(note(1080, 468, "runs there at 7 m/s", { size: 28 }));
// the corridor of mesh triangles the run crosses, each drawn inset toward its centre
const seg = (t) => [ch[0] + (ip[0] - ch[0]) * t, ch[1] + (ip[1] - ch[1]) * t];
const inTri = ([px, py], [a, b, c]) => {
  const d = (b[1] - c[1]) * (a[0] - c[0]) + (c[0] - b[0]) * (a[1] - c[1]);
  const l1 = ((b[1] - c[1]) * (px - c[0]) + (c[0] - b[0]) * (py - c[1])) / d, l2 = ((c[1] - a[1]) * (px - c[0]) + (a[0] - c[0]) * (py - c[1])) / d;
  return l1 >= 0 && l2 >= 0 && 1 - l1 - l2 >= 0;
};
const hit = new Set();
for (let k = 0; k <= 200; k++) { const q = seg(k / 200); for (const t of tris) if (inTri(q, t)) hit.add(t); }
for (const t of hit) {
  const cx = (t[0][0] + t[1][0] + t[2][0]) / 3, cy = (t[0][1] + t[1][1] + t[2][1]) / 3;
  const pts = t.map(([x, y]) => [X(x + (cx - x) * 0.14), Y(y + (cy - y) * 0.14)]);
  mesh.items.push(path_("M" + pts.map(([x, y]) => P(x, y)).join("L") + "Z"));
}
mesh.texts.push(note(1080, 550, "along a path on the navmesh,", { size: 28 }));
mesh.texts.push(note(1080, 586, "through the polygons it crosses", { size: 28 }));

lbl.push(mono(1530, 884, "NAVMESH BAKED AT LOAD: 134 POLYGONS IN 61 ms, LIVE 10 DEC 2026", { anchor: "end", size: 16, ls: 2 }));
lbl.push(mono(1530, 912, "FIELD POSITIONS AND SHOT SCHEMATIC · CHASER CHOSEN BY THE GAME'S RULE", { anchor: "end", size: 16, ls: 2 }));

writePlate("field", "Fielders predict the ball's path; the first who can reach it gives chase across a navmesh", { con, main, det, acc, lbl });
appendKeyed("field", { predict, first, runs, mesh });
console.log("tris", tris.length, "corridor", hit.size, "path pts", path.length, "chaser", chName, chR.t.toFixed(2), "s backup", bkName, order[1][1].t.toFixed(2), "s");
