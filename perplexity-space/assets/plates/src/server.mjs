// server: ONE MACHINE OF STEEL, MANY COMPUTERS OF SOFTWARE. The small computer gets its wall and its name
// here; from this frame on it is always the same drawing. Frame 04.
//
//   node assets/plates/src/server.mjs

import { line, path_, rect, circle, mono, P, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { box, dashed, ground, nameplate, layers, thin } from "./parts.mjs";
import { STEEL as S, B } from "./box-geo.mjs";

const [x, y, w, h] = S.body, main = [], det = [], lbl = [];
main.push(rect(x, y, w, h, 12), line(x, y + 78, x + w, y + 78));
main.push(rect(x + 50, y + h, 120, S.g - y - h), rect(x + w - 170, y + h, 120, S.g - y - h));
for (const [a, b] of [[18, 18], [w - 18, 18], [18, h - 18], [w - 18, h - 18]]) det.push(circle(x + a, y + b, 6), line(x + a - 4, y + b - 4, x + a + 4, y + b + 4));
for (let i = 0; i < 12; i++) det.push(line(x + w - 320 + i * 14, y + 24, x + w - 320 + i * 14, y + 60));
det.push(circle(x + w - 96, y + 42, 9), circle(x + w - 66, y + 42, 9), circle(x + w - 66, y + 42, 4));
// what they stand on
main.push(line(x + 34, S.box.y + 414 * S.box.s, x + w - 34, S.box.y + 414 * S.box.s));
writePlate("server", "A machine of steel", layers(ground(6, 1594, S.g, 7)));

const c = box(S.shop), o = S.shop, [, sy, , sh] = B.SYS, foot = o.y + (sy + sh) * o.s;
const bx = o.x + 470 * o.s, ty = o.y + 108 * o.s;
const whole = (b, labels) => { const q = box(b, { labels }); return [...q.wall.main, ...q.main, ...thin(q.wall.det), ...thin(q.det), ...q.lbl]; };
appendKeyed("server", {
  mach: { w: 2.6, items: [...main, ...thin(det), ...lbl] },
  shop: { w: 2.6, items: [...c.main, ...thin(c.det), ...c.lbl, line(o.x + 30, foot + 2, o.x + 490 * o.s, foot + 2), ...[70, 400].map((u) => rect(o.x + u * o.s, foot, 48 * o.s, S.g - foot, 2))] },
  box: { w: 2.6, items: whole(S.box, true) },
  name: { w: 2.6, items: [...nameplate(S.box).main, ...nameplate(S.box).lbl] },
  wait: { w: 1.8, items: S.more.map((m) => dashed([m.x, m.y, B.W * m.s, B.H * m.s], 9, 8)) },
  shelf: { w: 2.6, items: [line(S.more[0].x - 30, S.more[0].y + 414 * 0.46, x + w - 34, S.more[0].y + 414 * 0.46)] },
  more1: { w: 2, items: whole(S.more[0], false) },
  more2: { w: 2, items: whole(S.more[1], false) },
});
