// gates-land, gate-famous, gate-road: TWO GATES BY ONE SHORE. The film opens on them and ends on
// them. The gates are plates of their own, so that a scene can carry them from the landscape to their
// place beside the map. A drawing, not to scale; the two stand 185 m apart.
//
//   node assets/plates/src/gates.mjs
import { writeBox } from "./box.mjs";
import { cut, d, inside, length, pack } from "./cut.mjs";
import { GATE, LAND } from "./gates-geo.mjs";
import { rand } from "./lib.mjs";
import { great, hill, mirror, plain, sea } from "./torii.mjs";

const { w: W, h: H } = LAND;
const F = great(LAND.famous[0], LAND.famous[1], GATE.famous.s), R = plain(LAND.road[0], LAND.road[1], GATE.road.s);
const join = (l) => (l.length ? `<path d="${l.map((p) => d(p)).join("")}"/>` : "");

// the two gates on their own
for (const [id, make] of [["famous", great], ["road", plain]]) {
  const g = GATE[id], v = make(g.cx, g.base, g.s);
  writeBox(`gate-${id}`, id === "famous" ? "The famous gate" : "The gate on the road", g.w, g.h, { main: pack(v.mainLines, 8), det: [...pack(v.detLines, 4), `<g class="fine">${pack(v.fineLines, 8).join("")}</g>`] });
}

const HZ = 404; // the horizon
const sheet = [[0, 0], [W, 0], [W, H], [0, H]];
const con = [], main = [], det = [];
// ------------------------------------------------------------------ the shore, from the near right round to the far left
const edge = [[948, H], [982, 622], [1020, 572], [1062, 532], [1102, 503], [1136, 480], [1158, 460], [1163, 444], [1146, 431], [1108, 421], [1040, 413], [930, 407], [760, 404], [0, 403]];
const land = [...edge, [0, 0], [W, 0], [W, H]];
const wall = edge.slice(0, 9).map(([x, y], i) => [x - 2, y + 30 - i * 3.1]);
// ------------------------------------------------------------------ pines: a bent trunk and flat pads of needles
const pad = (x, y, w, h, seed) => {
  const n = Math.max(4, Math.round(w / 17)), top = [], step = (2 * w) / n;
  for (let i = 0; i < n; i++) {
    const a = x - w + i * step, lift = (u) => h * Math.sqrt(Math.max(0, 1 - ((u - x) / w) ** 2)), b = a + step;
    for (let t = 0; t <= 1; t += 0.25) top.push([a + step * t, y - lift(a + step * t) * 0.82 - Math.sin(Math.PI * t) * h * (0.2 + 0.14 * rand(i, seed))]);
  }
  const bottom = Array.from({ length: 9 }, (_, i) => [x + w - (2 * w * i) / 8, y + Math.sin((Math.PI * i) / 8) * h * 0.2]);
  return { shape: [...top, ...bottom], needles: Array.from({ length: Math.round(w / 2.6) }, (_, i) => { const u = x - w * 0.9 + 1.8 * w * rand(i, seed + 1), room = h * 0.82 * Math.sqrt(Math.max(0, 1 - ((u - x) / w) ** 2)), v = y - room * rand(i, seed + 2) * 0.9, l = 4 + h * 0.2; return [[u, v], [u + (rand(i, seed + 3) - 0.5) * 7, v - l]]; }) };
};
const pine = (trunk, w0, pads, seed) => {
  const wide = (i) => w0 * (1 - (i / (trunk.length - 1)) * 0.72), left = trunk.map(([x, y], i) => [x - wide(i) / 2, y]), right = trunk.map(([x, y], i) => [x + wide(i) / 2, y]);
  const body = [...left, ...[...right].reverse()];
  // where the trunk is at a given height
  const at = (y) => { for (let i = 0; i + 1 < trunk.length; i++) { const [a, b] = [trunk[i], trunk[i + 1]]; if (y <= a[1] && y >= b[1]) return a[0] + ((b[0] - a[0]) * (a[1] - y)) / (a[1] - b[1]); } return trunk[trunk.length - 1][0]; };
  const boughs = pads.filter(([x, y, w]) => Math.abs(x - at(y)) > w * 0.3).map(([x, y, w, h]) => {
    const y0 = y + h * 0.95, x0 = at(y0), t = w0 * 0.2, s = Math.sign(x - x0), x1 = x + s * w * 0.45;
    return [[x0, y0 - t], [x0 + (x - x0) * 0.45, y + h * 0.5], [x, y + h * 0.16], [x1, y - 1], [x, y + h * 0.16 + t * 0.7], [x0 + (x - x0) * 0.45, y + h * 0.5 + t * 1.5], [x0, y0 + t * 1.6]];
  });
  return { body, boughs, pads: pads.map((p, i) => pad(...p, seed + i * 5)), sides: [left, right], bark: trunk.slice(0, -1).flatMap(([x, y], i) => { const [u, v] = trunk[i + 1]; return [0.2, 0.5, 0.78].map((t, n) => { const a = x + (u - x) * t + (n - 1) * 2, b = y + (v - y) * t; return [[a, b + 8], [a + (u - x) * 0.14, b - 8]]; }); }) };
};
const P1 = pine([[1596, 612], [1586, 552], [1600, 494], [1584, 432], [1592, 372], [1580, 316]], 20, [[1578, 300, 70, 38], [1522, 352, 58, 27], [1644, 366, 56, 28], [1600, 402, 50, 20], [1520, 432, 52, 23], [1652, 450, 50, 23]], 11);
const P2 = pine([[1096, 520], [1089, 492], [1077, 462], [1080, 432], [1070, 404]], 10, [[1066, 388, 42, 21], [1038, 420, 32, 14], [1104, 428, 32, 14]], 47);
const trees = [P1, P2];
const pads = trees.flatMap((t) => t.pads.map((p) => p.shape));
// ------------------------------------------------------------------ a lantern beside the road, and one farther on
const lantern = (x, y, u) => {
  const q = (l) => l.map(([a, b]) => [x + a * u, y - b * u]), s = (w0, w1, a, b) => q([[-w0, a], [w0, a], [w1, b], [-w1, b]]);
  const roof = q([[-1.35, 4.35], [-1.6, 4.62], [-0.95, 4.72], [-0.35, 5.35], [0.35, 5.35], [0.95, 4.72], [1.6, 4.62], [1.35, 4.35]]);
  return { parts: [s(1.15, 0.95, 0, 0.5), s(0.42, 0.36, 0.5, 2.6), s(0.72, 1.05, 2.6, 3.05), s(0.78, 0.82, 3.05, 4.35), roof, s(0.2, 0.3, 5.35, 5.62), q([[-0.28, 5.62], [0.28, 5.62], [0, 6.2]])], window: s(0.4, 0.42, 3.3, 4.12) };
};
const lanterns = [lantern(1520, 652, 17), lantern(1172, 560, 9.5)];
const lampSolid = lanterns.flatMap((l) => l.parts);

const front = [...F.solid, ...R.solid];
const hide = (lines, over) => lines.flatMap((l) => cut(l, over)).filter((l) => length(l) > 1.5);
main.push(...pack(hide([edge], [...front, ...pads, P1.body, P2.body, ...lampSolid]), 4));
det.push(`<g class="qw">${join(cut(wall, [sheet], "in"))}${join(wall.flatMap(([x, y], i) => (i < wall.length - 1 ? [0.2, 0.55, 0.85].map((t) => { const a = edge[i], b = edge[i + 1], ex = a[0] + (b[0] - a[0]) * t, ey = a[1] + (b[1] - a[1]) * t, u = wall[i], v = wall[i + 1]; return [[ex, ey + 1], [u[0] + (v[0] - u[0]) * t, u[1] + (v[1] - u[1]) * t]]; }) : [])).flatMap((l) => cut(l, [sheet], "in")))}</g>`);
for (const t of trees) {
  const others = t.pads.map((p) => p.shape);
  main.push(`<g class="pn">${join(hide([...t.sides, ...t.boughs], [...others, ...front]))}</g>`);
  t.pads.forEach((p, i) => { const over = t.pads.slice(0, i).map((q) => q.shape); main.push(`<g class="pn">${join(hide([[...p.shape, p.shape[0]]], [...over, ...front]))}</g>`); det.push(`<g class="nd">${join(hide(p.needles, [...over, ...front]))}</g>`); });
  det.push(`<g class="nd">${join(hide(t.bark, [...others, ...front]))}</g>`);
}
for (const l of lanterns) { main.push(`<g class="ln">${join(l.parts.map((p) => [...p, p[0]]))}</g>`); det.push(`<g class="ln">${join([[...l.window, l.window[0]]])}</g>`); }

// ------------------------------------------------------------------ the road, through the gate and on along the shore
const behindRoad = [...R.solid, ...pads, P1.body, P2.body, ...lampSolid];
const roadL = [[1036, H], [1180, 566], [1262, 500], [1300, 462], [1312, 446], [1300, 436], [1262, 428], [1180, 420]], roadR = [[1668, H], [1498, 566], [1408, 500], [1364, 462], [1346, 444], [1328, 430], [1290, 421], [1206, 414]];
main.push(`<g class="ro">${pack(hide([roadL, roadR], behindRoad), 2).join("")}</g>`);
const roadway = [...roadL, ...[...roadR].reverse()];
const ground = [], stones = [];
for (let i = 0; i < 420; i++) {
  const t = rand(i, 61), y = 424 + (H - 424) * t * t, x = 960 + 740 * rand(i, 62), l = 3 + 16 * t * t;
  const seg = [[x, y], [x + l, y]];
  if (!inside([x, y], [...edge, [W, 300], [W, H]]) || x + l > W - 2) continue;
  (inside([x, y], roadway) ? stones : ground).push(seg);
}
det.push(`<g class="gd">${pack(hide(ground.filter((_, i) => i % 2), behindRoad), 6).join("")}${pack(hide(stones, behindRoad), 4).join("")}</g>`);

// ------------------------------------------------------------------ hills
const near = (x) => 404 - 232 * Math.exp(-(((x - 1650) / 330) ** 2)) - 92 * Math.exp(-(((x - 1250) / 170) ** 2)) - 7 * Math.sin(x / 41) - 5 * Math.sin(x / 17 + 1) - 34 * Math.exp(-(((x - 980) / 130) ** 2));
const far = (x) => 404 - 62 * Math.exp(-(((x - 160) / 210) ** 2)) - 88 * Math.exp(-(((x - 640) / 230) ** 2)) - 58 * Math.exp(-(((x - 900) / 150) ** 2)) - 5 * Math.sin(x / 33) - 3 * Math.sin(x / 13 + 2);
const treesOver = [...front, ...pads, P1.body, P2.body];
const N = hill(near, 840, W, HZ, 150, 8.5, 71, treesOver), A = hill(far, 0, 1010, HZ, 70, 8, 81, [...treesOver, N.body]);
det.push(`<g class="h1">${pack(N.top, 3).join("")}</g><g class="h2">${pack(N.slope, 10).join("")}</g><g class="h3">${pack(A.top, 4).join("")}</g><g class="h4">${pack(A.slope, 9).join("")}</g>`);

// ------------------------------------------------------------------ the water: the gate upside down, and the waves
const glass = [[LAND.famous[0] - 250, LAND.famous[1] + 2], [LAND.famous[0] + 250, LAND.famous[1] + 2], [LAND.famous[0] + 262, H], [LAND.famous[0] - 262, H]];
const wet = [[0, HZ + 2], ...[...edge].reverse().filter((p) => p[1] > 404), ...wall.slice().reverse(), [940, H], [0, H]];
const inSea = (lines) => lines.flatMap((l) => cut(l, [[[0, HZ + 4], [900, HZ + 8], [1000, 418], [1100, 432], [1128, 448], [1104, 486], [1040, 528], [980, 590], [930, H], [0, H]]], "in"));
det.push(`<g class="mi">${pack(inSea(mirror(F.solid, LAND.famous[1] + 6, H - 2, { squash: 0.62, gap: 5.4 })), 8, (l) => l[0][1]).join("")}</g>`);
det.push(`<g class="se">${pack(hide(inSea(sea([0, HZ + 9, 1140, H - 3], { skip: [glass], gap: 7, dense: 0.34 })), front), 10, (l) => l[0][1]).join("")}</g>`);
// rings where the pillars stand in the water
const rings = F.foot.flatMap((p, n) => { const xs = p.map((q) => q[0]), y = Math.max(...p.map((q) => q[1])), x0 = Math.min(...xs) - 5, x1 = Math.max(...xs) + 5; return [[[x0 - 5, y + 3], [x1 + 5, y + 3]], [[x0 + 4, y + 8], [x1 + 14, y + 8]], [[x0 - 14, y + 7], [x0 - 3, y + 7]]]; });
det.push(`<g class="rg">${join(hide(rings, []))}</g>`);
writeBox("gates-land", "Two gates by one shore", W, H, { con, main, det });
