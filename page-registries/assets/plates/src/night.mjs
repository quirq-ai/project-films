// night: THE FAMOUS GATE, FROM THE WATER. Night, a low moon behind thin cloud, the hills of the other
// shore, and the gate with its feet in the sea and its picture under it. It stands where the plan
// stands (1060 x 668), so the key beside it does not move. Its labels hang from the long beam.
//
//   node assets/plates/src/night.mjs
import { writeBox } from "./box.mjs";
import { cut, d, length, pack } from "./cut.mjs";
import { NIGHT } from "./night-geo.mjs";
import { rand } from "./lib.mjs";
import { great, hill, mirror, sea } from "./torii.mjs";

const { w: W, h: H, cx, base, s, hz: HZ } = NIGHT;
const g = great(cx, base, s);
const hide = (lines, over) => lines.flatMap((l) => cut(l, over)).filter((l) => length(l) > 1.5);
const join = (l) => (l.length ? `<path d="${l.map((p) => d(p)).join("")}"/>` : "");
const det = [];
// the moon: a disc of level strokes, broken where thin cloud passes
const [mx, my, mr] = NIGHT.moon, moon = [], cloud = [];
for (let y = -mr; y <= mr; y += 4.6) {
  const half = Math.sqrt(Math.max(0, mr * mr - y * y));
  if (Math.abs(y - mr * 0.34) < 5) continue;
  moon.push([[mx - half, my + y], [mx + half, my + y]]);
}
const disc = Array.from({ length: 61 }, (_, i) => [mx + mr * Math.cos((i / 60) * 2 * Math.PI), my + mr * Math.sin((i / 60) * 2 * Math.PI)]);
[[-78, 16, 190], [-120, 24, 150], [-30, 33, 170], [-170, 40, 96]].forEach(([x, y, l], n) => { for (let u = 0; u < l; ) { const k = 18 + 40 * rand(n, Math.round(u)); cloud.push([[mx + x + u, my + y + 1.6 * Math.sin(u / 22)], [mx + x + Math.min(l, u + k), my + y + 1.6 * Math.sin((u + k) / 22)]]); u += k + 8; } });
det.push(`<g class="mo">${join(hide([disc], g.solid))}</g><g class="mh">${pack(hide(moon, g.solid), 5, (l) => l[0][1]).join("")}</g><g class="cl">${join(hide(cloud, g.solid))}</g>`);
// the other shore, and the hills behind
const ridge = (x) => HZ - 10 - 78 * Math.exp(-(((x - 120) / 170) ** 2)) - 40 * Math.exp(-(((x - 420) / 150) ** 2)) - 96 * Math.exp(-(((x - 960) / 210) ** 2)) - 5 * Math.sin(x / 29) - 3 * Math.sin(x / 12 + 1);
const R = hill(ridge, 0, W, HZ, 90, 8, 91, g.solid);
det.push(`<g class="h3">${pack(R.top, 4).join("")}</g><g class="h4">${pack(R.slope, 9).join("")}</g>`);
det.push(`<g class="hz">${pack(hide([[[0, HZ], [W, HZ]]], g.solid), 3).join("")}</g>`);
// the water
const glass = [[cx - 345, base + 2], [cx + 345, base + 2], [cx + 360, H], [cx - 360, H]];
det.push(`<g class="mi">${pack(mirror(g.solid, base + 8, H - 2, { squash: 0.6, gap: 5.6, seed: 5 }), 9, (l) => l[0][1]).join("")}</g>`);
det.push(`<g class="se">${pack(hide(sea([0, HZ + 9, W, H - 3], { skip: [glass], seed: 8, gap: 7, dense: 0.36 }), g.solid), 9, (l) => l[0][1]).join("")}</g>`);
// the moon's road on the water
const glint = [];
for (let y = HZ + 8, n = 0; y < H - 4; y += 7 + n * 0.5, n++) { const w = 12 + 34 * rand(n, 4), x = mx - w / 2 + (rand(n, 6) - 0.5) * 26; glint.push([[x, y], [x + w, y]]); }
det.push(`<g class="gl">${pack(hide(glint, [...g.solid, glass]), 5, (l) => l[0][1]).join("")}</g>`);
const rings = g.foot.flatMap((p) => { const xs = p.map((q) => q[0]), y = Math.max(...p.map((q) => q[1])), a = Math.min(...xs) - 6, b = Math.max(...xs) + 6; return [[[a - 5, y + 3], [b + 5, y + 3]], [[a + 4, y + 9], [b + 16, y + 9]], [[a - 16, y + 8], [a - 4, y + 8]]]; });
det.push(`<g class="rg">${join(rings)}</g>`);
writeBox("night", "The famous gate, from the water", W, H, { main: [...pack(g.mainLines, 12)], det: [...det, ...pack(g.detLines, 5), `<g class="fine">${pack(g.fineLines, 10).join("")}</g>`] });
