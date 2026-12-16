// safe: GUARD THE FILE. A strongbox with the state file standing in it. The door hangs on the left
// and is drawn shut; the scene holds it open and swings it to.
//
//   node assets/plates/src/safe.mjs

import { plate } from "./plate.mjs";
import { box, circ, lines, page, pth } from "./shapes.mjs";
import { BODY, LEAF, OPENING } from "./safe-geo.mjs";

const [x, y, w, h] = BODY, [ox, oy, ow, oh] = OPENING, X = x + w, Y = y + h;
const rivets = (a, b, c, d, nx, ny, r = 4.2) => [...Array(nx).keys()].flatMap((i) => [circ(a + (c * i) / (nx - 1), b, r, "d pf", 1.5), circ(a + (c * i) / (nx - 1), b + d, r, "d pf", 1.5)]).concat([...Array(ny).keys()].slice(1, -1).flatMap((j) => [circ(a, b + (d * j) / (ny - 1), r, "d pf", 1.5), circ(a + c, b + (d * j) / (ny - 1), r, "d pf", 1.5)]));
const feet = [x + 40, X - 120].map((fx) => pth(`M${fx} ${Y}h80l-9 22h-62z`, "m pf", 2.6));
const side = Array.from({ length: 12 }, (_, i) => [X - 7 - i * 2.6, y + 30 + i * 9, X - 7 - i * 2.6, Y - 30 - i * 9]);

const cx = ox + ow / 2, cy = oy + oh / 2, wheel = [];
wheel.push(circ(cx, cy, 92, "m pf", 3), circ(cx, cy, 78, "m", 2.2));
for (let i = 0; i < 5; i++) {
  const a = (Math.PI * 2 * i) / 5 - Math.PI / 2, p = (r, o = 0) => [cx + r * Math.cos(a + o), cy + r * Math.sin(a + o)];
  wheel.push(pth(`M${p(22, 0.3).map((v) => v.toFixed(1))}L${p(79, 0.075).map((v) => v.toFixed(1))}M${p(22, -0.3).map((v) => v.toFixed(1))}L${p(79, -0.075).map((v) => v.toFixed(1))}`, "m", 2.2), circ(...p(108), 11, "m pf", 2.4), pth(`M${p(92).map((v) => v.toFixed(1))}L${p(98).map((v) => v.toFixed(1))}`, "m", 6));
}
wheel.push(circ(cx, cy, 25, "m pf", 2.6), circ(cx, cy, 12, "d", 1.5));
const turn = Array.from({ length: 48 }, (_, i) => { const a = (Math.PI * i) / 24, r = i % 4 ? 137 : 143; return [cx + 130 * Math.cos(a), cy + 130 * Math.sin(a), cx + r * Math.cos(a), cy + r * Math.sin(a)]; });

plate("safe", "A strongbox with the state file standing in it", {}, {
  body: [...feet, box(x, y, w, h, 16, "m pf", 3.2), box(x + 9, y + 9, w - 18, h - 18, 10, "d", 1.4), lines(side, "d", 1.1), ...rivets(x + 30, y + 30, w - 60, h - 60, 8, 7), box(ox - 10, oy - 10, ow + 20, oh + 20, 6, "m pf", 2.6)],
  inside: [box(ox, oy, ow, oh, 3, "m pf", 2.2), lines([[ox, oy, ox + 20, oy + 18], [ox + ow, oy, ox + ow - 20, oy + 18], [ox, oy + oh, ox + 20, oy + oh - 18], [ox + ow, oy + oh, ox + ow - 20, oy + oh - 18]], "d", 1.4), lines(Array.from({ length: 11 }, (_, i) => [ox + 2 + i * 1.7, oy + 4 + i * 1.6, ox + 2 + i * 1.7, oy + oh - 4 - i * 1.6]), "d", 1)],
  leaf: page(LEAF[0], LEAF[1], LEAF[2], LEAF[3], [LEAF[1] + 262], { head: 64, spine: 30, sheets: 1 }),
  door: [
    box(ox, oy, ow, oh, 5, "m pf", 3), box(ox + 14, oy + 14, ow - 28, oh - 28, 4, "d", 1.5), box(ox + 30, oy + 30, ow - 60, oh - 60, 3, "m", 2),
    ...rivets(ox + 22, oy + 22, ow - 44, oh - 44, 7, 6, 3.2),
    circ(cx, cy, 130, "d", 1.4), lines(turn, "d", 1.3), circ(cx, cy, 122, "d", 1.1),
    lines(Array.from({ length: 16 }, (_, i) => [ox + ow - 36 - i * 5, oy + oh - 38, ox + ow - 36 - i * 5, oy + oh - 38 - (16 - i) * 9]), "d", 1),
  ],
  wheel,
  hinge: [0.16, 0.84].map((t) => [box(ox - 17, oy + oh * t - 34, 15, 68, 4, "m pf", 2.4), lines([[ox - 17, oy + oh * t - 11, ox - 2, oy + oh * t - 11], [ox - 17, oy + oh * t + 11, ox - 2, oy + oh * t + 11]], "m", 1.8)]),
});
