// house: HOME, YOUR OWN MACHINE. One house cut open from front to back, as an architect's
// section: the door with its letter slot and the tray under it, the stairs, the cabinet of
// drawers, the key on its hook, the desk by the one window, the lamp and the sorting table
// upstairs, and the box in the attic. Every room is a keyed group, so a scene can bring one
// forward and leave the rest in pencil. The film draws it once, in frame 02; after that it
// stands.
//
//   node assets/plates/src/house.mjs

import { circle, rect, path_, P, centreLine } from "./lib.mjs";
import { writeSheet, L, Z, many, solid, thin, shade } from "./sheet.mjs";
import { GROUND, WALL, FLOOR, CEIL, UP, EAVES, ATTIC, APEX, LEFT, RIGHT, roofY, CAB, drawer, DOOR, SLOT, TRAY, KEY, DESK, WIN, TABLE, LAMP, BOX, PRESS } from "./house-geo.mjs";

const con = [], main = [], det = [], lbl = [];
/** The hatching of a wall that has been cut through. */
const cut = (x, y, w, h, step = 8, rise = 9) => {
  const d = [];
  for (let t = y + step; t < y + h + rise; t += step) {
    const y0 = Math.min(t, y + h), x0 = x + Math.max(0, (t - (y + h)) * (w / rise));
    const y1 = Math.max(y, t - rise), x1 = x + Math.min(w, ((t - y1) * w) / rise);
    if (x1 - x0 > 2) d.push([x0, y0, x1, y1]);
  }
  return many(d);
};

// ------------------------------------------------------------------ the shell
const { l, li, ri, r } = WALL;
main.push(Z([l, EAVES], [li, EAVES], [li, FLOOR], [l, FLOOR]));
main.push(Z([ri, EAVES], [r, EAVES], [r, WIN.top], [ri, WIN.top]));
main.push(Z([ri, WIN.sill], [r, WIN.sill], [r, FLOOR], [ri, FLOOR]));
main.push(Z([l, FLOOR], [r, FLOOR], [r, GROUND + 22], [l, GROUND + 22]));
main.push(Z([li, CEIL], [li, UP], [302, UP], [302, CEIL])); // the upper floor, left of the stairwell
main.push(Z([420, CEIL], [420, UP], [ri, UP], [ri, CEIL]));
main.push(Z([li, EAVES], [li, ATTIC], [694, ATTIC], [694, EAVES])); // the attic floor, left of the hatch
main.push(Z([738, EAVES], [738, ATTIC], [ri, ATTIC], [ri, EAVES]));
det.push(cut(l, EAVES, li - l, FLOOR - EAVES), cut(ri, EAVES, r - ri, WIN.top - EAVES), cut(ri, WIN.sill, r - ri, FLOOR - WIN.sill));
// joists: the cut ends of beams, crossed, with boards above
const joist = (x, y, w, h) => [[x, y, x + w, y], [x + w, y, x + w, y + h], [x + w, y + h, x, y + h], [x, y + h, x, y], [x, y, x + w, y + h], [x + w, y, x, y + h]];
const beams = [];
for (let x = 206; x < 292; x += 40) beams.push(...joist(x, UP + 4, 13, CEIL - UP - 6));
for (let x = 440; x < 862; x += 42) beams.push(...joist(x, UP + 4, 13, CEIL - UP - 6));
for (let x = 214; x < 684; x += 42) beams.push(...joist(x, ATTIC + 3, 10, EAVES - ATTIC - 4));
for (let x = 752; x < 864; x += 42) beams.push(...joist(x, ATTIC + 3, 10, EAVES - ATTIC - 4));
det.push(many(beams));
// the footing, in stone
const stones = [];
for (let row = 0; row < 3; row++) {
  const y0 = FLOOR + 1 + row * 12, y1 = y0 + 12;
  if (row) stones.push([l, y0, r, y0]);
  for (let x = l + (row % 2 ? 22 : 44); x < r - 8; x += 44) stones.push([x, y0, x, y1]);
}
det.push(many(stones));

// the roof: a slab, its rafters' ends and a course of tiles on top
const apexIn = [APEX[0], APEX[1] + 18];
main.push(path_(`M${P(...LEFT)}L${P(...APEX)}L${P(...RIGHT)}L${P(RIGHT[0], RIGHT[1] + 10)}L${P(r, EAVES + 10)}M${P(l, EAVES + 10)}L${P(LEFT[0], LEFT[1] + 10)}L${P(...LEFT)}`));
main.push(L([li - 10, EAVES], apexIn, [ri + 10, EAVES]));
const raft = [], tiles = [];
for (let i = 1; i < 34; i++) {
  const t = i / 34;
  for (const [a, s] of [[LEFT, 1], [RIGHT, -1]]) {
    const x = a[0] + (APEX[0] - a[0]) * t, y = roofY(x);
    if (i > 2) raft.push([x, y + 2, x - s * 5, y + 17 + 2.6]);
    // tiles: each a short lip above the line, the next one under it
    const x2 = a[0] + (APEX[0] - a[0]) * (t + 0.9 / 34);
    tiles.push([x, y - 7, x2, roofY(x2) - 2.5], [x, y - 7, x - s * 1.5, y - 1]);
  }
}
det.push(many(raft), many(tiles));
main.push(path_(`M${P(APEX[0] - 11, APEX[1] - 1)}Q${P(APEX[0], APEX[1] - 15)} ${P(APEX[0] + 11, APEX[1] - 1)}`)); // the ridge tile
// the chimney, behind the ridge
const c0 = 786, c1 = 830, ct = 262;
main.push(L([c0, roofY(c0) - 7], [c0, ct], [c1, ct], [c1, roofY(c1) - 7]));
main.push(Z([c0 - 6, ct], [c1 + 6, ct], [c1 + 6, ct - 9], [c0 - 6, ct - 9]));
main.push(L([c0 + 8, ct - 9], [c0 + 10, ct - 24], [c0 + 20, ct - 24], [c0 + 22, ct - 9]), L([c0 + 26, ct - 9], [c0 + 28, ct - 20], [c0 + 36, ct - 20], [c0 + 38, ct - 9]));
const brick = [];
for (let y = ct + 10, i = 0; y < roofY(c1) - 8; y += 10, i++) {
  brick.push([c0, y, c1, y]);
  for (let x = c0 + (i % 2 ? 7 : 15); x < c1; x += 15) if (y < roofY(x) - 8) brick.push([x, y - 10, x, y]);
}
det.push(many(brick));
// the beams under the roof
det.push(L([APEX[0] - 5, ATTIC], [APEX[0] - 5, APEX[1] + 22]), L([APEX[0] + 5, ATTIC], [APEX[0] + 5, APEX[1] + 22]));
det.push(L([APEX[0] - 5, 316], [372, ATTIC]), L([APEX[0] - 5, 326], [384, ATTIC]), L([APEX[0] + 5, 316], [690, ATTIC]), L([APEX[0] + 5, 326], [678, ATTIC]));

// the ground it stands on
main.push(L([120, GROUND], [l, GROUND]), L([r, GROUND], [950, GROUND]));
const earth = [];
for (let x = 124; x < 952; x += 13) if (x < l - 4 || x > r + 4) earth.push([x, GROUND + 4, x - 7, GROUND + 13]);
det.push(many(earth));
det.push(path_(`M128,${GROUND - 1}q2,-12 -3,-17M131,${GROUND - 1}q1,-14 4,-20M135,${GROUND - 1}q2,-8 8,-12`));
// skirting and picture rails, with gaps where the furniture stands
con.push(centreLine(APEX[0], 196, APEX[0], 232));
con.push(L([li, FLOOR - 9], [DOOR.x - 8, FLOOR - 9]), L([li, CEIL + 14], [ri, CEIL + 14]), L([li, EAVES + 13], [ri, EAVES + 13]), L([li, UP - 9], [226, UP - 9]), L([700, UP - 9], [ri, UP - 9]));

// ------------------------------------------------------------------ the rooms
const G = {};
// the door, its letter slot, and the mat
{
  const { x, y, w, h } = DOOR, a = [];
  a.push(rect(x, y, w, h, 2), rect(x + 8, y + 8, w - 16, h - 8, 1));
  a.push(rect(SLOT[0] - 19, SLOT[1] - 5, 38, 10, 2));
  const b = [rect(x + 16, y + 16, 22, 40), rect(x + w - 38, y + 16, 22, 40), rect(x + 16, y + 118, w - 32, 18), circle(x + w - 14, y + 92, 3.2), L([SLOT[0] - 14, SLOT[1]], [SLOT[0] + 14, SLOT[1]]), L([x - 6, y - 6], [x + w + 6, y - 6]), L([x - 2, FLOOR - 4], [x + w + 14, FLOOR - 4])];
  G.door = { w: 2.3, items: [a.join(""), `<g stroke-width="1.2">${b.join("")}</g>`] };
  // the tray: a wire basket on the door, under the slot
  const t = TRAY, wires = [];
  for (let i = -3; i <= 3; i++) wires.push([t[0] + i * 8.2, t[1] + 1, t[0] + i * 7, t[1] + 18]);
  G.tray = { w: 2.3, items: [L([t[0] - 31, t[1]], [t[0] + 31, t[1]]), L([t[0] - 27, t[1]], [t[0] - 23, t[1] + 19], [t[0] + 23, t[1] + 19], [t[0] + 27, t[1]]), `<g stroke-width="1.2">${many(wires)}${L([t[0] - 25, t[1] + 9], [t[0] + 25, t[1] + 9])}</g>`] };
}
// the stairs: up to the landing, and back
{
  const x0 = 412, y0 = FLOOR, xl = 314, yl = 716, n = 7, a = [], b = [];
  const step = (xa, ya, xb, yb, k) => { const p = [[xa, ya]]; for (let i = 0; i < k; i++) { const y = ya + ((yb - ya) * (i + 1)) / k; p.push([xa + ((xb - xa) * i) / k, y], [xa + ((xb - xa) * (i + 1)) / k, y]); } return p; };
  a.push(L(...step(x0, y0, xl, yl, n)), L([x0 - 18, y0], [xl + 2, yl + 14], [288, yl + 14], [288, yl], [xl, yl]));
  a.push(L(...step(xl, yl, x0, UP, n)), L([xl + 12, yl], [x0 + 8, CEIL + 2]));
  a.push(L([288, yl + 14], [288, FLOOR]), L([294, yl + 14], [294, FLOOR]));
  const rail = [];
  for (let i = 0; i < n; i++) {
    const x = xl + ((x0 - xl) * (i + 0.5)) / n, y = yl + ((UP - yl) * (i + 1)) / n;
    rail.push([x, y, x, y - 34]);
    const xb = x0 + ((xl - x0) * (i + 0.5)) / n, yb = y0 + ((yl - y0) * (i + 1)) / n;
    if (i < n - 1) rail.push([xb, yb, xb, yb - 30]);
  }
  b.push(many(rail), L([xl + 4, yl - 49], [x0 + 2, UP - 43]), L([x0 + 2, y0 - 39], [xl + 10, yl - 22]));
  // the banister round the stairwell, upstairs
  const post = [];
  for (let x = 232; x <= 300; x += 11) post.push([x, UP, x, UP - 38]);
  b.push(many(post), L([228, UP - 38], [304, UP - 38]));
  G.stairs = { w: 2, items: [a.join(""), `<g stroke-width="1.1">${b.join("")}</g>`] };
}
// the machine that makes the numbers, under the stairs: a tape machine under its glass dome
{
  const [x, y] = PRESS;
  G.press = { w: 2, items: [
    path_(`M${P(x - 18, y + 8)}v-18a18,18 0 0 1 36,0v18`), circle(x, y - 31, 2.6), Z([x - 23, y + 8], [x + 23, y + 8], [x + 23, y + 14], [x - 23, y + 14]),
    L([x - 9, y + 14], [x - 7, FLOOR - 7], [x - 17, FLOOR]), L([x + 9, y + 14], [x + 7, FLOOR - 7], [x + 17, FLOOR]), L([x - 17, FLOOR], [x + 17, FLOOR]),
    thin(1.1, circle(x - 5, y - 9, 6.5), circle(x - 5, y - 9, 1.6), circle(x + 8, y - 5, 4), rect(x - 12, y, 24, 5), path_(`M${P(x + 12, y + 3)}h14q8,0 8,7q0,7 -6,9q7,1 7,11`), path_(`M${P(x + 12, y - 1)}h15q12,0 12,11q0,6 -4,9q5,3 5,11`)),
  ] };
}
// the cabinet: 45 drawers, each with a place for a label and a knob
{
  const { x, y, w, h, cols, rows } = CAB, W = w * cols, H = h * rows, a = [], b = [];
  a.push(rect(x - 6, y - 4, W + 12, H + 8), Z([x - 13, y - 4], [x - 9, y - 13], [x + W + 9, y - 13], [x + W + 13, y - 4]), L([x - 2, y + H + 4], [x - 2, FLOOR], [x + 24, FLOOR], [x + 24, y + H + 4]), L([x + W - 24, y + H + 4], [x + W - 24, FLOOR], [x + W + 2, FLOOR], [x + W + 2, y + H + 4]));
  const grid = [];
  for (let c = 1; c < cols; c++) grid.push([x + c * w, y, x + c * w, y + H]);
  for (let k = 1; k < rows; k++) grid.push([x, y + k * h, x + W, y + k * h]);
  a.push(`<g stroke-width="1.6">${many(grid)}</g>`);
  for (let k = 0; k < rows; k++) {
    let hold = "", knob = "";
    for (let c = 0; c < cols; c++) {
      const [dx, dy] = drawer(k * cols + c);
      hold += `M${P(dx + 8, dy + 6)}h16v7h-16Z`;
      knob += `M${P(dx + 13.6, dy + 21)}a2.4,2.4 0 1 0 4.8,0a2.4,2.4 0 1 0 -4.8,0`;
    }
    b.push(path_(hold), path_(knob));
  }
  G.cab = { w: 2.3, items: [a.join(""), `<g stroke-width="1">${b.join("")}</g>`] };
  // the labels, a row at a time, as they are filled in: forty by the seventh night
  for (let k = 0; k < rows; k++) {
    const marks = [];
    for (let c = 0; c < cols; c++) { const i = k * cols + c; if (i >= 1 && i < 40) { const [dx, dy] = drawer(i); marks.push([dx + 10.5, dy + 9.5, dx + 21.5, dy + 9.5]); } }
    if (marks.length) G["row" + k] = { w: 3, items: [many(marks)] };
  }
}
// the key on its hook
{
  const [x, y] = KEY;
  G.key = { w: 2.2, items: [path_(`M${P(x - 7, y - 8)}h14M${P(x, y - 8)}v7q0,5 5,3`), circle(x, y + 11, 8), circle(x, y + 11, 3), L([x, y + 19], [x, y + 52]), L([x, y + 51], [x + 9, y + 51]), L([x, y + 43], [x + 7, y + 43])] };
}
// the desk by the window, and the program that talks to you
{
  const { x, y, w } = DESK, a = [], b = [];
  a.push(rect(x, y, w, 6), L([x + 6, y + 6], [x + 6, FLOOR]), L([x + w - 6, y + 6], [x + w - 6, FLOOR]));
  a.push(rect(x + 14, y - 44, 50, 36, 3), L([x + 34, y - 8], [x + 32, y]), L([x + 44, y - 8], [x + 46, y]), L([x + 26, y], [x + 52, y]));
  b.push(rect(x + 19, y - 39, 40, 26), path_(`M${P(x + 24, y - 32)}l6,5l-6,5M${P(x + 34, y - 21)}h9`), rect(x + 10, y + 12, 34, 13), circle(x + 27, y + 18.5, 1.8));
  G.desk = { w: 2, items: [a.join(""), `<g stroke-width="1.2">${b.join("")}</g>`] };
}
// the one window: its sill, and the shutter propped open over it
{
  const t = WIN.top, s = WIN.sill, a = [], b = [];
  a.push(Z([ri - 8, s], [r + 16, s], [r + 16, s + 7], [ri - 8, s + 7]), Z([r, t + 2], [r + 34, t + 28], [r + 31, t + 33], [r, t + 10]));
  b.push(L([r + 2, t + 44], [r + 24, t + 25]), L([r + 8, t + 11], [r + 5, t + 16]), L([r + 16, t + 17], [r + 13, t + 22]), L([r + 24, t + 23], [r + 21, t + 28]), L([ri + 4, t + 2], [ri + 4, s - 2]), L([r - 4, t + 2], [r - 4, s - 2]));
  G.win = { w: 2.2, items: [a.join(""), `<g stroke-width="1.2">${b.join("")}</g>`] };
}
// upstairs: the sorting table and its lamp, a clock, shelves of ledgers, the ladder to the attic
{
  const { x, y, w } = TABLE, [lx, ly] = LAMP, a = [], b = [];
  // the light it throws, and its edges
  G.light = { w: 1.2, items: [solid(Z([lx - 29, ly + 2], [lx + 29, ly + 2], [x + w + 8, y - 1], [x - 8, y - 1])), many([[lx - 44, ly + 4, lx - 60, ly + 12], [lx + 44, ly + 4, lx + 60, ly + 12], [lx - 42, ly - 12, lx - 58, ly - 16], [lx + 42, ly - 12, lx + 58, ly - 16]])] };
  a.push(rect(x, y, w, 7), L([x + 10, y + 7], [x + 4, UP]), L([x + w - 10, y + 7], [x + w - 4, UP]));
  a.push(L([lx, EAVES], [lx, ly - 24]), path_(`M${P(lx - 31, ly)}Q${P(lx - 25, ly - 23)} ${P(lx - 7, ly - 25)}h14Q${P(lx + 25, ly - 23)} ${P(lx + 31, ly)}Z`));
  b.push(path_(`M${P(lx - 8, ly)}a8,8 0 0 0 16,0`), L([x + 16, y + 7], [x + w - 16, y + 7]), L([x + 12, UP - 14], [x + w - 12, UP - 14]));
  G.up = { w: 2.1, items: [a.join(""), `<g stroke-width="1.2">${b.join("")}</g>`] };
  const c = [], d = [];
  const cx = 446, cy = 474;
  c.push(circle(cx, cy, 23));
  const t = [];
  for (let i = 0; i < 12; i++) { const q = (i / 12) * Math.PI * 2; t.push([cx + Math.cos(q) * 17, cy + Math.sin(q) * 17, cx + Math.cos(q) * 20, cy + Math.sin(q) * 20]); }
  d.push(many(t));
  for (const sy of [488, 526, 564]) c.push(L([770, sy + 22], [862, sy + 22]));
  c.push(L([770, 476], [770, UP]), L([862, 476], [862, UP]));
  const books = [];
  [[775, 9, 17], [784, 7, 20], [791, 11, 15], [803, 7, 19], [811, 8, 18]].forEach(([bx, bw, bh]) => books.push([bx, 510, bx, 510 - bh], [bx, 510 - bh, bx + bw, 510 - bh], [bx + bw, 510 - bh, bx + bw, 510]));
  [[800, 12, 16], [812, 7, 20], [819, 9, 18], [828, 8, 20], [836, 11, 15]].forEach(([bx, bw, bh]) => books.push([bx, 548, bx, 548 - bh], [bx, 548 - bh, bx + bw, 548 - bh], [bx + bw, 548 - bh, bx + bw, 548]));
  d.push(many(books));
  const rung = [];
  for (let i = 1; i < 11; i++) { const q = i / 11; rung.push([704 + 12 * q, UP - (UP - 400) * q, 722 + 12 * q, UP - (UP - 400) * q]); }
  c.push(L([704, UP], [716, 394]), L([722, UP], [734, 394]));
  d.push(many(rung));
  G.room = { w: 1.9, items: [c.join(""), `<g stroke-width="1.1">${d.join("")}</g>`] };
  G.hands3 = { w: 2.2, items: [L([cx, cy], [cx + 12, cy + 1]), L([cx, cy], [cx + 1, cy - 16])] }; // three at night
  G.hands10 = { w: 2.2, items: [L([cx, cy], [cx - 10, cy - 6]), L([cx, cy], [cx + 12, cy - 8])] }; // a little after ten
}
// the attic: one box for what has been set aside, and a trunk
{
  const [x, y] = BOX, a = [], b = [];
  a.push(solid(rect(x - 36, y - 6, 72, 40, 1)), Z([x - 36, y - 6], [x - 46, y - 20], [x - 4, y - 20], [x, y - 6]), Z([x + 36, y - 6], [x + 46, y - 20], [x + 4, y - 20], [x, y - 6]));
  b.push(rect(x - 14, y + 8, 28, 12), L([x - 9, y + 14], [x + 9, y + 14]));
  G.box = { w: 2, items: [a.join(""), `<g stroke-width="1.1">${b.join("")}</g>`] };
  G.trunk = { w: 1.8, items: [solid(path_(`M428,406v-28q0,-12 12,-12h44q12,0 12,12v28Z`)), `<g stroke-width="1.1">${L([428, 382], [496, 382])}${rect(456, 377, 12, 10)}${L([440, 366], [440, 406])}${L([484, 366], [484, 406])}</g>`] };
}
// the night outside
{
  const star = (x, y, s) => `M${P(x - s, y)}L${P(x + s, y)}M${P(x, y - s)}L${P(x, y + s)}`;
  G.night = { w: 1.5, items: [path_(`M${P(892, 232)}a30,30 0 1 0 20,48a24,24 0 0 1 -20,-48Z`), path_([[700, 226, 5], [746, 250, 3.5], [856, 320, 4], [932, 352, 4], [640, 212, 3], [926, 214, 3], [150, 344, 4], [188, 320, 3]].map((s) => star(...s)).join(""))] };
}
writeSheet("house", "Home: your own machine, cut open", { con, main, det, lbl }, G);
