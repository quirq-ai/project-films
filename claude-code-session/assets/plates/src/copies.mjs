// copies: A COPY FOR EACH. The first notebook at the left, its copy at the right with the same ten
// beads of talk, and one page between them: only the talk is copied. Keyed: the copy, the two
// lines of talk and what each goes on with, the lamps, the page and its map.
//
//   node assets/plates/src/copies.mjs

import { centreLine, circle, line, path_, ticks, writePlate, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { desk, join, lamp, notebook } from "./objects.mjs";
import { BOOKS, DESK3, LABEL3, LAMPK3, LAMPS3, LINE3, MAP3, PAGE3 } from "./copies-geo.mjs";

const con = [...LAMPS3.map((l) => centreLine(l.x, 250, l.x, 766)), ticks(20, DESK3 + 30, 1580, DESK3 + 30, 78, 4, 5, 1)];
const nb = BOOKS.map((b) => notebook(b.x, b.y, b.w, b.h, { label: LABEL3, mark: false }));
writePlate("copies", "A copy for each", join({ con }, desk(0, 1600, DESK3), nb[0]));

const keyed = { copy: { w: 2.6, items: nb[1].main }, copy2: { w: 1.3, items: nb[1].det } };
BOOKS.forEach((b, i) => {
  const x = b.x + LINE3.dx, ys = LINE3.ys;
  keyed[`talk${i}`] = { w: 2.2, items: [line(x, ys[0], x, ys[9]), ...ys.map((y) => circle(x, y, 5.5)), ...ys.map((y, j) => { const s = j % 2 ? 1 : -1; return line(x + s * 16, y, x + s * (58 + ((j * 37) % 60)), y); })] };
  keyed[`on${i}`] = { w: 2.6, items: [line(x, ys[9], x, LINE3.next - 12), circle(x, LINE3.next, 11), line(x, LINE3.tail[0] - 30, x, LINE3.tail[1]), ...LINE3.tail.map((y) => circle(x, y, 5)), ...LINE3.tail.map((y, j) => line(x + 14, y, x + 70 + j * 26, y))] };
});
const { x, y, w, h, fold: f } = PAGE3;
keyed.page = { w: 2.8, items: [path_(`M${P(x, y)}L${P(x + w - f, y)}L${P(x + w, y + f)}L${P(x + w, y + h)}L${P(x, y + h)}Z`), path_(`M${P(x + w - f, y)}L${P(x + w - f, y + f)}L${P(x + w, y + f)}`)] };
keyed.page2 = { w: 1.3, items: [path_(`M${P(x + w + 5, y + f + 8)}L${P(x + w + 5, y + h + 5)}L${P(x + 12, y + h + 5)}`)] };
// the map: folded in three, a road and a cross
const m = MAP3, t = m.w / 3;
keyed.map = { w: 2.4, items: [
  path_(`M${P(m.x, m.y + 8)}L${P(m.x + t, m.y)}L${P(m.x + 2 * t, m.y + 8)}L${P(m.x + m.w, m.y)}L${P(m.x + m.w, m.y + m.h - 8)}L${P(m.x + 2 * t, m.y + m.h)}L${P(m.x + t, m.y + m.h - 8)}L${P(m.x, m.y + m.h)}Z`),
  line(m.x + t, m.y, m.x + t, m.y + m.h - 8), line(m.x + 2 * t, m.y + 8, m.x + 2 * t, m.y + m.h),
] };
keyed.road = { w: 2.6, items: [path_(`M${P(m.x + 8, m.y + m.h - 20)}C${P(m.x + t, m.y + m.h * 0.3)} ${P(m.x + t * 1.4, m.y + m.h * 0.95)} ${P(m.x + m.w - 26, m.y + 32)}`), path_(`M${P(m.x + m.w - 30, m.y + 20)}L${P(m.x + m.w - 16, m.y + 36)}M${P(m.x + m.w - 16, m.y + 20)}L${P(m.x + m.w - 30, m.y + 36)}`)] };
LAMPS3.forEach((l, i) => {
  const L = lamp(l.x, DESK3, { k: LAMPK3, dir: l.dir, tilt: 44, reach: [-36, 240, 8, 560] }), { a, b, ux, uy } = L.mouth, rays = [];
  for (let j = 0; j < 7; j++) {
    const t = (j + 0.5) / 7, x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t, s = (t - 0.5) * 1.25 * l.dir;
    const dx = ux * Math.cos(s) - uy * Math.sin(s), dy = uy * Math.cos(s) + ux * Math.sin(s), q = j % 2 ? 13 : 23;
    rays.push(line(x + dx * 7, y + dy * 7, x + dx * (7 + q), y + dy * (7 + q)));
  }
  keyed[`lamp${i}`] = { w: 2.6, items: L.main };
  keyed[`lampd${i}`] = { w: 1.3, items: L.det };
  keyed[`rays${i}`] = { w: 3, items: rays };
  console.log("mouth", i, JSON.stringify(a.map(Math.round)), JSON.stringify(b.map(Math.round)));
});
appendKeyed("copies", keyed);
