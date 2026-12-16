// fence: A FENCE KEEPS THINGS APART ONLY ABOVE THE GROUND. Everything here stands on one operating system,
// and a hole in it leads under the fence. Frame 03.
//
//   node assets/plates/src/fence.mjs

import { line, path_, rect, circle, mono, P, rand, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { box, files, mail, keys, sheet, hatchIn, thin } from "./parts.mjs";
import { FLOOR as F, B } from "./box-geo.mjs";

const x0 = 6, x1 = 1594, y = F.y, h = F.h, main = [], det = [], lbl = [];
const lx = 1166; // where the floor's name stands, clear of the hatching and of the hole
main.push(rect(x0, y, x1 - x0, h, 3));
det.push(...hatchIn((a, b) => a > x0 + 2 && a < x1 - 2 && b > y + 3 && b < y + h - 3 && !(Math.abs(a - lx) < 244 && b > y + 24 && b < y + h - 24), [x0, y, x1, y + h], { spacing: 11, bands: 12 }));
lbl.push(mono(lx + 3, y + h / 2 + 8, "ONE OPERATING SYSTEM", { anchor: "middle", size: 25, ls: 6.4, weight: 600 }));
// what is yours, standing on it
const t = [files(...F.things[0], F.ts), mail(...F.things[1], F.ts), keys(F.things[2][0], F.things[2][1] - 12, F.ts)];
for (const p of t) { main.push(...p.main); det.push(...p.det); }
// the keys hang from a stand
const [kx, ky] = F.things[2];
main.push(line(kx - 78 * F.ts, ky - 12 - 88 * F.ts, kx - 78 * F.ts, y), line(kx + 78 * F.ts, ky - 12 - 88 * F.ts, kx + 78 * F.ts, y));
["FILES", "MAIL", "PASSWORDS"].forEach((n, i) => lbl.push(mono(F.things[i][0] + 2, y - 222, n, { anchor: "middle", size: 21, ls: 4, weight: 600 })));
writePlate("fence", "One floor under everything", { main, det, lbl });

// the fence: posts, two rails, wire
const [fx, fy, fw] = F.fence, posts = 8, st = fw / (posts - 1), fm = [], fd = [];
for (let i = 0; i < posts; i++) { const px = fx + i * st; fm.push(path_(`M${P(px - 5, y)}L${P(px - 5, fy)}L${P(px, fy - 13)}L${P(px + 5, fy)}L${P(px + 5, y)}`)); }
fm.push(line(fx, fy + 26, fx + fw, fy + 26), line(fx, y - 20, fx + fw, y - 20));
const sh = F.sheet, behind = (a, b) => a > sh[0] - 12 && a < sh[0] + sh[2] + 12 && b > sh[1] - 12;
const post = (a) => Math.abs(((a - fx + st / 2) % st) - st / 2) < 7;
for (const ang of [52, -52]) fd.push(...hatchIn((a, b) => a > fx && a < fx + fw && b > fy + 29 && b < y - 23 && !behind(a, b) && !post(a), [fx, fy, fx + fw, y], { spacing: 21, angle: ang, bands: 6 }));
// the hole: down on this side, along, up on the other; filled with the paper, so that it opens the floor
const [a, b] = F.hole, w = 32, d = y + 58;
const wob = (i) => (rand(i, 9) - 0.5) * 7;
const hole = `M${P(a - w, y)}L${P(a - w + 6 + wob(1), y + 20)}L${P(a - w - 2, y + 38)}L${P(a - w + 12, d + 16)}L${P(a + 30, d + 20 + wob(2))}L${P((a + b) / 2 - 30, d + 14)}L${P((a + b) / 2 + 34, d + 20)}L${P(b - 12, d + 15)}L${P(b + w - 4, d + 6 + wob(3))}L${P(b + w + 4 + wob(4), y + 24)}L${P(b + w, y)}L${P(b - w, y)}L${P(b - w + 4, y + 14)}L${P(b - w - 4 + wob(5), y + 25)}L${P((a + b) / 2, y + 28)}L${P(a + w + 8, y + 26)}L${P(a + w - 3, y + 13)}L${P(a + w, y)}`;
const p = sheet(...sh), o = F.own, c = box(o);
const [, sy, , shh] = B.SYS, foot = o.y + (sy + shh) * o.s;
appendKeyed("fence", {
  fence: { w: 2.6, items: [...fm, ...thin(fd)] },
  hole: { w: 2.6, items: [path_(hole)] },
  // its own computer, on its own legs: there is air between it and the floor
  own: { w: 2.6, items: [...c.main, ...thin(c.det), ...c.lbl, ...[60, 318].map((u) => rect(o.x + u * o.s, foot, 48 * o.s, y - foot, 2))] },
  sheet: { w: 2.6, items: [...p.main, ...thin(p.det)] },
});
