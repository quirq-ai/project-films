// split: TWO WINDOWS, ONE FILE. One notebook between two lamps. The talk is a line of beads that
// runs down the page; two programs write on from the same bead, so the line parts in two. Keyed:
// each lamp with its rays, the line of the talk, the two branches with their beads, and the way
// the next program takes (the accent).
//
//   node assets/plates/src/split.mjs

import { centreLine, circle, line, path_, ticks, writePlate, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { desk, join, lamp, notebook } from "./objects.mjs";
import { BEADS, BOOK2, DESK2, DROP, FORK, LAMPK, LAMPS, MID } from "./split-geo.mjs";

const B = BOOK2;
const book = notebook(B.x, B.y, B.w, B.h, { label: B.label, mark: false });
const ledge = { main: [path_(`M${P(B.x + 34, DESK2)}L${P(B.x + 52, B.y + B.h + 2)}L${P(B.x + B.w - 30, B.y + B.h + 2)}L${P(B.x + B.w - 12, DESK2)}`)] };
const con = [...LAMPS.map((l) => centreLine(l.x, 348, l.x, 766)), ticks(20, DESK2 + 30, 1580, DESK2 + 30, 78, 4, 5, 1)];
writePlate("split", "Two windows, one file", join({ con }, desk(0, 1600, DESK2), ledge, book));

const keyed = {};
LAMPS.forEach((l, i) => {
  const L = lamp(l.x, DESK2, { k: LAMPK, dir: l.dir, tilt: 36, reach: [-42, 246, 26, 500] }), { a, b, ux, uy } = L.mouth, rays = [];
  for (let j = 0; j < 7; j++) {
    const t = (j + 0.5) / 7, x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t, s = (t - 0.5) * 1.25 * l.dir;
    const dx = ux * Math.cos(s) - uy * Math.sin(s), dy = uy * Math.cos(s) + ux * Math.sin(s), q = j % 2 ? 15 : 26;
    rays.push(line(x + dx * 8, y + dy * 8, x + dx * (8 + q), y + dy * (8 + q)));
  }
  keyed[`lamp${i}`] = { w: 2.6, items: L.main };
  keyed[`lampd${i}`] = { w: 1.3, items: L.det };
  keyed[`rays${i}`] = { w: 3, items: rays };
  console.log("mouth", i, JSON.stringify(a.map(Math.round)), JSON.stringify(b.map(Math.round)));
});
// the talk so far: ten beads, and a stroke of writing beside each
const bead = (x, y, r) => circle(x, y, r), stroke = (y, i) => { const s = i % 2 ? 1 : -1, n = 46 + ((i * 37) % 60); return line(MID + s * 16, y, MID + s * (16 + n), y); };
keyed.spine = { w: 2.6, items: [line(MID, BEADS[0], MID, BEADS[9])] };
keyed.beads = { w: 2.2, items: BEADS.map((y) => bead(MID, y, 5.5)) };
keyed.said = { w: 1.8, items: BEADS.map((y, i) => stroke(y, i)) };
const F = FORK, way = (x) => `M${P(MID, BEADS[9])}C${P(MID, F.turn)} ${P(x, F.y)} ${P(x, F.next - 12)}`;
for (const [k, x] of [["left", F.left], ["right", F.right]]) {
  keyed[`${k}`] = { w: 2.6, items: [path_(way(x)), circle(x, F.next, 11)] };
  keyed[`${k}2`] = { w: 2, items: [line(x, F.tail[0] - 32, x, F.tail[2]), ...F.tail.map((y) => bead(x, y, 5)), ...F.tail.map((y, i) => line(x + 14, y, x + 60 + ((i * 41) % 48), y))] };
}
keyed.follow = { w: 6, items: [path_(`M${P(MID, BEADS[0])}L${P(MID, BEADS[9])}`), path_(way(F.left)), path_(`M${P(F.left, F.tail[0] - 32)}L${P(F.left, F.tail[2])}`)] };
const d = DROP, hang = [path_(`M${P(d.x, 58)}L${P(d.x, d.y)}`), path_(`M${P(d.x - 11, d.y)}L${P(d.x + 11, d.y)}L${P(d.x + 15, d.y + 13)}L${P(d.x - 15, d.y + 13)}Z`), path_(`M${P(d.x - 15, d.y + 13)}C${P(d.x - 46, d.y + 17)} ${P(d.x - 74, d.y + 34)} ${P(d.x - 80, d.y + 58)}L${P(d.x + 80, d.y + 58)}C${P(d.x + 74, d.y + 34)} ${P(d.x + 46, d.y + 17)} ${P(d.x + 15, d.y + 13)}Z`)];
const ribs = [-5, -4, -3, -2, -1, 1, 2, 3, 4, 5].map((i) => line(d.x + i * 3.4, d.y + 18, d.x + i * 13.5, d.y + 54));
keyed.drop = { w: 2.6, items: hang };
keyed.drop2 = { w: 1.3, items: [...ribs, path_(`M${P(d.x - 12, d.y + 58)}C${P(d.x - 13, d.y + 76)} ${P(d.x + 13, d.y + 76)} ${P(d.x + 12, d.y + 58)}`)] };
appendKeyed("split", keyed);
