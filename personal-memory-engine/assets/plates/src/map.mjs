// map: HOW NEAR EACH REMARK STANDS TO THE QUESTION, measured in the lab. Rings every 0.05 of
// likeness; forty remarks, ours in the accent.
//
//   node assets/plates/src/map.mjs        (reads lab/picture.json)

import { circle, path_, P, r1 } from "./lib.mjs";
import { writeSheet, L, many, solid, thin } from "./sheet.mjs";
import { MAP, NEAR, SPOT, ORDER, ringR } from "./map-geo.mjs";

const { x, y, r } = MAP, G = {};
// the instrument: a graduated rim, rings, four axes
{
  const a = [circle(x, y, r + 9)], b = [], t = [];
  for (let i = 0; i < 180; i++) { const q = (i / 180) * Math.PI * 2, l = i % 15 ? (i % 5 ? 4 : 7) : 9; t.push([x + Math.cos(q) * (r + 9), y + Math.sin(q) * (r + 9), x + Math.cos(q) * (r + 9 - l), y + Math.sin(q) * (r + 9 - l)]); }
  b.push(many(t));
  for (const s of [0.95, 0.9, 0.85, 0.8]) {
    const R = ringR(s), n = Math.round((R * 2 * Math.PI) / 11), d = [];
    for (let i = 0; i < n; i++) { const q0 = (i / n) * Math.PI * 2, q1 = ((i + 0.5) / n) * Math.PI * 2; d.push([x + Math.cos(q0) * R, y + Math.sin(q0) * R, x + Math.cos(q1) * R, y + Math.sin(q1) * R]); }
    b.push(many(d));
  }
  b.push(many([[x - r, y, x - 20, y], [x + 20, y, x + r, y], [x, y - r, x, y - 20], [x, y + 20, x, y + r]]));
  G.dial = { w: 2.2, items: [a.join(""), thin(1.05, ...b)] };
}
// the remarks, as small cards with a folded corner, nearest first; ours is the scene's
{
  const card = ([cx, cy], w = 17, h = 12, f = 4.5) => solid(path_(`M${P(cx - w / 2, cy - h / 2)}h${w - f}l${f},${f}v${h - f}h-${w}Z`));
  const rest = ORDER.filter((i) => i !== 0);
  for (let k = 0; k < 3; k++) G["pts" + k] = { w: 1.5, items: rest.slice(k * 13, k * 13 + 13).map((i) => card(SPOT[i])) };
}
// the question, in the middle
G.mid = { w: 2.2, items: [solid(circle(x, y, 15)), path_(`M${P(x - 4.5, y - 3)}q0,-5.5 5,-5.5q5,0 5,4.6q0,3 -5,5.4v2.4M${P(x + 0.5, y + 8.6)}v0.2`)] };
writeSheet("map", "How near each remark stands to the question", {}, G);
