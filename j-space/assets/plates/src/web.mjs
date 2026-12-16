// web: AN EMPTY WEB between the tower's wall and a bare branch. The spider is missing, and so is
// the word. Its middle is left open for the card of frame 18.
//
//   node assets/plates/src/web.mjs

import { Q, line, hatch, path_, rand, writePlate, join, M, O, solid } from "./sc.mjs";
import { appendKeyed } from "./keyed.mjs";
import { HUB } from "./web-geo.mjs";

// ------------------------------------------------------------------ the branch
const spline = (pts, n = 14) => {
  const out = [], at = (i) => pts[Math.max(0, Math.min(pts.length - 1, i))];
  for (let i = 0; i < pts.length - 1; i++) for (let j = 0; j < n; j++) {
    const t = j / n, [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    out.push(a.map((_, k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3)));
  }
  out.push(pts[pts.length - 1]);
  return out;
};
const twig = (pts, seed) => {
  const c = spline(pts), L = [], R = [], bark = [];
  c.forEach(([x, y, w], i) => {
    const [x1, y1] = c[Math.min(c.length - 1, i + 1)], [x0, y0] = c[Math.max(0, i - 1)];
    const l = Math.hypot(x1 - x0, y1 - y0) || 1, nx = -(y1 - y0) / l, ny = (x1 - x0) / l, j = (rand(i, seed) - 0.5) * Math.min(2.4, w * 0.12);
    L.push([x + nx * (w / 2 + j), y + ny * (w / 2 + j)]);
    R.push([x - nx * (w / 2 - j), y - ny * (w / 2 - j)]);
    if (w > 5) for (const f of [0.18, 0.3, 0.42]) {
      const s = rand(i, seed + f * 10) * 6, dx = (x1 - x0) / l, dy = (y1 - y0) / l, len = 7 + 9 * rand(i + 3, seed + f);
      if (rand(i + 9, seed + f * 3) < 0.72) bark.push(M(x - nx * w * f + dx * s, y - ny * w * f + dy * s, x - nx * w * f + dx * (s + len), y - ny * w * f + dy * (s + len)));
    }
  });
  const d = (p) => p.map(([x, y], i) => `${i ? "L" : "M"}${Q(x, y)}`).join("");
  return { fill: solid(`${d(L)}${d(R.reverse()).replace("M", "L")}Z`), out: [path_(d(L)), path_(d(R))], bark };
};
const leaf = (x, y, deg, len, wid) => {
  const a = (deg * Math.PI) / 180, p = (u, v) => Q(x + Math.cos(a) * u - Math.sin(a) * v, y + Math.sin(a) * u + Math.cos(a) * v);
  const veins = [0.28, 0.42, 0.56, 0.7].flatMap((t) => [1, -1].map((s) => `M${p(len * t, 0)}L${p(len * (t + 0.14), s * wid * 0.62 * Math.sin(Math.PI * (t + 0.1)))}`));
  return { fill: solid(`M${p(0, 0)}Q${p(len * 0.45, -wid)} ${p(len, 0)}Q${p(len * 0.45, wid)} ${p(0, 0)}Z`), out: [path_(`M${p(0, 0)}Q${p(len * 0.45, -wid)} ${p(len, 0)}`), path_(`M${p(0, 0)}Q${p(len * 0.45, wid)} ${p(len, 0)}`)], rib: path_(`M${p(-12, 0)}L${p(len * 0.94, 0)}`), veins: join(veins) };
};
const stem = twig([[1776, 852, 38], [1752, 720, 32], [1724, 580, 27], [1710, 440, 23], [1682, 322, 19], [1610, 240, 15], [1490, 210, 12], [1340, 203, 8.5], [1160, 207, 5.5], [1010, 200, 2.5]], 1);
const low = twig([[1742, 664, 17], [1672, 734, 13], [1580, 772, 10], [1476, 784, 6.5], [1370, 776, 2.5]], 2);
const spur = twig([[1708, 432, 12], [1752, 376, 8], [1782, 306, 2.5]], 3);
const bud = twig([[1626, 252, 9], [1574, 264, 6], [1530, 294, 2]], 4);
const leaves = [leaf(1768, 340, 74, 88, 25), leaf(1722, 556, 22, 78, 22), leaf(1588, 776, 64, 62, 19), leaf(1740, 396, 208, 62, 18)];

// ------------------------------------------------------------------ the threads
const V = [[706, 322], [1010, 226], [1392, 230], [1628, 420], [1540, 690], [1120, 766], [738, 648]];
const A = [[486, 384], [1042, 202], [1440, 208], [1700, 398], [1596, 766], [1372, 776], [486, 742]];
const sag = (a, b, s) => { const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2; return `M${Q(a[0], a[1])}Q${Q(mx + (HUB.x - mx) * s, my + (HUB.y - my) * s)} ${Q(b[0], b[1])}`; };
const frame = V.map((v, i) => path_(sag(v, V[(i + 1) % V.length], 0.05)));
const anchors = V.map((v, i) => path_(sag(v, A[i], 0)));
const N = 30, rad = [];
for (let i = 0; i < N; i++) {
  const a = ((i + 0.42 * (rand(i, 7) - 0.5)) / N) * Math.PI * 2, dx = Math.cos(a), dy = Math.sin(a);
  let R = 1e9;
  V.forEach((p, j) => { // where the ray meets the frame
    const q = V[(j + 1) % V.length], ex = q[0] - p[0], ey = q[1] - p[1], den = dx * ey - dy * ex;
    if (Math.abs(den) < 1e-6) return;
    const t = ((p[0] - HUB.x) * ey - (p[1] - HUB.y) * ex) / den, u = ((p[0] - HUB.x) * dy - (p[1] - HUB.y) * dx) / den;
    if (t > 0 && u >= 0 && u <= 1) R = Math.min(R, t);
  });
  rad.push({ a, dx, dy, R: R * 0.985 });
}
const at = (i, r) => [HUB.x + rad[i % N].dx * r, HUB.y + rad[i % N].dy * r];
const radials = rad.map((q, i) => path_(`M${Q(...at(i, 22))}L${Q(...at(i, q.R))}`));
// laid from the outside in, as a spider does
const TURNS = 15, spiral = [], drops = [];
const rOf = (turn, i) => { const q = rad[i % N], f = (turn + i / N) / TURNS; return q.R * 0.95 + (Math.min(128, q.R * 0.46) - q.R * 0.95) * f + (rand(i, turn + 20) - 0.5) * 3.4; };
for (let s = 0; s < TURNS; s++) {
  let d = `M${Q(...at(0, rOf(s, 0)))}`;
  for (let i = 1; i <= N; i++) {
    const p = at(i - 1, rOf(s, i - 1)), q = at(i, i === N ? rOf(s + 1, 0) : rOf(s, i)), mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, k = 0.055;
    d += `Q${Q(mx + (HUB.x - mx) * k, my + (HUB.y - my) * k + 1.6)} ${Q(...q)}`;
    if (rand(i, s * 3 + 40) < 0.11) drops.push([mx + (HUB.x - mx) * k * 0.5, my + (HUB.y - my) * k * 0.5 + 2.5, 2.1 + 2.1 * rand(i, s + 60)]);
  }
  spiral.push(path_(d));
}
const hub = [26, 40, 56].map((r, j) => path_(rad.map((_, i) => `${i ? "L" : "M"}${Q(...at(i, r + (rand(i, j) - 0.5) * 7))}`).join("") + "Z"));

writePlate("web", "An empty web", {
  con: [],
  main: [line(1690, 850, 1810, 850), stem.fill, low.fill, spur.fill, bud.fill, ...leaves.map((l) => l.fill), ...stem.out, ...low.out, ...spur.out, ...bud.out, ...leaves.flatMap((l) => l.out)],
  det: [hatch(1690, 850, 116, 12, 8, -55), ...[stem, low, spur, bud].map((t) => join(t.bark)), ...leaves.flatMap((l) => [l.rib, l.veins])],
});
appendKeyed("web", {
  frame: { w: 1.9, items: [...anchors, ...frame] },
  radials: { w: 1.3, items: radials },
  spiral: { w: 1.25, items: spiral },
  hub: { w: 1.1, items: hub },
  drops: { w: 1.3, items: drops.map(([x, y, r]) => `<path class="drop" d="${O(x, y, r)}"/>`) },
});
