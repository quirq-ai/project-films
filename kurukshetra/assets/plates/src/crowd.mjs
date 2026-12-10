// crowd: ONE CROWD ON A TILED NAVMESH. The valley from above, north up (field-geo.mjs): the
// seven ridges, the two gates, the keep. Construction: the navmesh's tile grid, 14.4 m tiles
// (nav_world.gd:13 to :24, 48 cells of 0.3 m) over the navmesh bounds, 22 by 26 = 572 (live
// console: "572 tiles x 1 threads, 1190 polys"). Accent: Day 10's first wave, 160 foot,
// 50 horse and 10 elephants (story.gd:71), spawned 55 a second at the two gates in turn
// (main.gd:9, :312 to :318, :384 to :389) and placed 42 s on along shortest paths at their own speeds
// (horde.gd:12 to :14). Their positions are schematic; the numbers are the game's.
// Right: the per-tick pipeline of the GDExtension (extension/src/detour_crowd.h:3 to :11,
// detour_crowd.cpp:1031 to :1091, :1213; horde.gd:68 to :81, :275).
//
//   node assets/plates/src/crowd.mjs

import { circle, line, rect, path_, arrow, mono, note, writePlate, P, rand } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { VALLEY, NAV, TILE, GATES, KEEP, RIDGES, flow, open } from "./field-geo.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const P0 = { tone: "main", items: [], texts: [] }, P1 = { tone: "main", items: [], texts: [] };
const P2 = { tone: "main", items: [], texts: [] }, P3 = { tone: "main", items: [], texts: [] };
const hdr = { tone: "det", items: [], texts: [] };

const s = 2.2, OX = 110 + 150 * s, OY = 112 + 178 * s; // world (0, 0) on the plate
const X = (x) => OX + x * s, Y = (z) => OY + z * s;

// the valley floor and the mountains round it
main.push(rect(X(VALLEY.x0), Y(VALLEY.z0), (VALLEY.x1 - VALLEY.x0) * s, (VALLEY.z1 - VALLEY.z0) * s, 26));
for (let i = 0; i < 64; i++) {
  // hachures outside the valley edge, pointing downhill into it
  const t = i / 64, per = 2 * (VALLEY.x1 - VALLEY.x0 + VALLEY.z1 - VALLEY.z0);
  let d = t * per, x, z, nx = 0, nz = 0;
  const w = VALLEY.x1 - VALLEY.x0, h = VALLEY.z1 - VALLEY.z0;
  if (d < w) { x = VALLEY.x0 + d; z = VALLEY.z0; nz = -1; }
  else if ((d -= w) < h) { x = VALLEY.x1; z = VALLEY.z0 + d; nx = 1; }
  else if ((d -= h) < w) { x = VALLEY.x1 - d; z = VALLEY.z1; nz = 1; }
  else { d -= w; x = VALLEY.x0; z = VALLEY.z1 - d; nx = -1; }
  if (Math.abs(x) > 138 && Math.abs(z) > 166) continue; // rounded corners
  const L = 9 + rand(i, 3) * 8;
  det.push(line(X(x) + nx * 5, Y(z) + nz * 5, X(x) + nx * (5 + L), Y(z) + nz * (5 + L)));
}

// the ridges: rocky walls, clipped to the valley, hatched
for (const [x0, x1, z, hw] of RIDGES) {
  const a = Math.max(x0, VALLEY.x0), b = Math.min(x1, VALLEY.x1), r = (hw + 1.6) * s;
  const ya = Y(z) - r, yb = Y(z) + r;
  const capL = x0 > VALLEY.x0, capR = x1 < VALLEY.x1;
  let d = `M${P(X(a) + (capL ? r : 0), ya)}L${P(X(b) - (capR ? r : 0), ya)}`;
  d += capR ? `A${r} ${r} 0 0 1 ${P(X(b) - r, yb)}` : `L${P(X(b), yb)}`;
  d += `L${P(X(a) + (capL ? r : 0), yb)}`;
  d += capL ? `A${r} ${r} 0 0 1 ${P(X(a) + r, ya)}` : `L${P(X(a), ya)}`;
  main.push(path_(d));
  for (let x = X(a) + 8; x < X(b) - 6; x += 7) det.push(line(x, yb - 3, x + 6, ya + 3));
}

// the navmesh tiles: 14.4 m over the navmesh bounds, 22 by 26
const tx = [], tz = [];
for (let k = 0; k <= 22; k++) tx.push(Math.min(NAV.x0 + k * TILE, NAV.x1));
for (let k = 0; k <= 26; k++) tz.push(Math.min(NAV.z0 + k * TILE, NAV.z1));
for (const x of tx) con.push(line(X(x), Y(NAV.z0), X(x), Y(NAV.z1)));
for (const z of tz) con.push(line(X(NAV.x0), Y(z), X(NAV.x1), Y(z)));

// gates and keep
for (const [gx, gz] of GATES) {
  main.push(path_(`M${P(X(gx) - 16, Y(gz) + 9)}L${P(X(gx) - 16, Y(gz) - 9)}A16 16 0 0 1 ${P(X(gx) + 16, Y(gz) - 9)}L${P(X(gx) + 16, Y(gz) + 9)}`));
}
main.push(circle(X(KEEP[0]), Y(KEEP[1]), 15), circle(X(KEEP[0]), Y(KEEP[1]), 7));
lbl.push(mono(X(0), Y(-150) + 6, "TWO GATES", { anchor: "middle", size: 17, ls: 4 }));
lbl.push(mono(X(0), Y(KEEP[1]) + 42, "THE PANDAVA CAMP", { anchor: "middle", size: 17, ls: 4 }));

// the army, 30 s into the wave: shortest paths from where each one spawned
const F = flow({ cell: 1 });
const kinds = [];
for (let i = 0; i < 160; i++) kinds.push("padati");
for (let i = 0; i < 50; i++) kinds.push("ashva");
for (let i = 0; i < 10; i++) kinds.push("gaja");
for (let i = kinds.length - 1; i > 0; i--) { const j = Math.floor(rand(i, 7) * (i + 1)); [kinds[i], kinds[j]] = [kinds[j], kinds[i]]; }
const SPEED = { padati: 3.4, ashva: 6.0, gaja: 2.2 }, R = { padati: 1.7, ashva: 2.6, gaja: 4.6 };
const T = 42;
const paths = new Map();
const placed = [];
kinds.forEach((k, i) => {
  const g = GATES[i % 2], a = rand(i, 11) * Math.PI * 2, rr = Math.sqrt(rand(i, 12)) * 9;
  const sx = g[0] + Math.cos(a) * rr, sz = g[1] + Math.sin(a) * rr + 2;
  const key = `${Math.round(sx)},${Math.round(sz)}`;
  if (!paths.has(key)) paths.set(key, F.path(sx, sz));
  const pts = paths.get(key);
  let left = Math.max(0, SPEED[k] * (T - i / 55));
  let q = 0;
  while (q < pts.length - 1) {
    const L = Math.hypot(pts[q + 1][0] - pts[q][0], pts[q + 1][1] - pts[q][1]);
    if (left <= L) break;
    left -= L; q++;
  }
  const p0 = pts[q], p1 = pts[Math.min(q + 1, pts.length - 1)];
  const dx = p1[0] - p0[0], dz = p1[1] - p0[1], n = Math.hypot(dx, dz) || 1;
  const off = (rand(i, 13) - 0.5) * 6;
  placed.push({ x: p0[0] + (dx / n) * left - (dz / n) * off, z: p0[1] + (dz / n) * left + (dx / n) * off, r: R[k], k });
});
// bodies push apart (a few relaxation passes, never onto a ridge): a crowd, not a pile
for (let it = 0; it < 160; it++) {
  for (let a = 0; a < placed.length; a++) for (let b = a + 1; b < placed.length; b++) {
    const A = placed[a], B = placed[b];
    const need = (A.r + B.r) / s + 2.6, dx = B.x - A.x, dz = B.z - A.z, d = Math.hypot(dx, dz);
    if (d >= need) continue;
    const ux = d > 1e-6 ? dx / d : Math.cos(a + b), uz = d > 1e-6 ? dz / d : Math.sin(a + b), m = (need - d) / 2;
    if (open(A.x - ux * m, A.z - uz * m)) { A.x -= ux * m; A.z -= uz * m; }
    if (open(B.x + ux * m, B.z + uz * m)) { B.x += ux * m; B.z += uz * m; }
  }
}
for (const o of placed) acc.push(circle(X(o.x), Y(o.z), o.r));
lbl.push(mono(1010, 846, "DAY 10, WAVE 1, 42 s IN: 160 FOOT,", { size: 15, ls: 2 }));
lbl.push(mono(1010, 872, "50 HORSE, 10 ELEPHANTS · SCHEMATIC", { size: 15, ls: 2 }));

// the pipeline, one physics tick (60 a second, project.godot:23)
const bx = 1010, bw = 470, bh = 92;
const stages = [
  ["TERRAIN3D", "the ground's faces go to Recast"],
  ["TILED NAVMESH", "572 tiles; an obstacle rebuilds its tiles"],
  ["DTCROWD", "up to 1,600 agents steer together"],
  ["MULTIMESH", "one per kind, filled in C++"],
];
const G = [P0, P1, P2, P3];
stages.forEach(([h, t], i) => {
  const y = 150 + i * 178, g = G[i];
  if (i > 0) g.items.push(arrow(bx + bw / 2, y - 178 + bh + 10, bx + bw / 2, y - 10, 10));
  g.items.push(rect(bx, y, bw, bh, 10));
  g.texts.push(mono(bx + 26, y + 38, h, { size: 21, ls: 4 }));
  g.texts.push(note(bx + 26, y + 74, t, { size: 25 }));
});
hdr.texts.push(mono(bx, 118, "HORDE_NAV · A C++ GDEXTENSION", { size: 17, ls: 4 }));

writePlate("crowd", "One crowd of up to 1,600 agents steering on a tiled navmesh", { con, main, det, acc, lbl });
appendKeyed("crowd", { hdr, p0: P0, p1: P1, p2: P2, p3: P3 });
console.log("soldiers", placed.length, "paths", paths.size);
