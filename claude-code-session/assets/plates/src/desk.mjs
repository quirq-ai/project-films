// desk: THE FILE AND THE PROGRAM. A window on an easel, a lamp, and a notebook. The lamp is the
// program: it comes and goes. The notebook is the file: it lies where it lies. Keyed: the lamp,
// its short rays, the three wheels of the check with their frame, and the easel, so that a scene
// can draw, turn or leave out each of them; the desk and the notebook are the plate itself.
//
//   node assets/plates/src/desk.mjs

import { centreLine, line, path_, rect, ticks, writePlate, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { desk, easel, gears, join, lamp, notebook } from "./objects.mjs";
import { BOOK, DESK, EASEL, LAMP, ROW, WHEELS } from "./desk-geo.mjs";

const book = notebook(BOOK.x, BOOK.y, BOOK.w, BOOK.h, { rows: ROW.n, top: ROW.top + 9, pitch: ROW.pitch, label: BOOK.label, mark: false });
const top = desk(0, 1600, DESK.y, DESK.th);
const con = [centreLine(LAMP.x, 104, LAMP.x, 766), ticks(20, DESK.y + DESK.th + 6, 1580, DESK.y + DESK.th + 6, 78, 4, 5, 1)];
// the little ledge the notebook stands on
const ledge = { main: [path_(`M${P(BOOK.x + 34, DESK.y)}L${P(BOOK.x + 52, BOOK.y + BOOK.h + 2)}L${P(BOOK.x + BOOK.w - 30, BOOK.y + BOOK.h + 2)}L${P(BOOK.x + BOOK.w - 12, DESK.y)}`)] };
writePlate("desk", "The file and the program", join({ con }, top, ledge, book));

const L = lamp(LAMP.x, LAMP.y, { tilt: LAMP.tilt, reach: LAMP.reach });
const E = easel(EASEL.cx, EASEL.top, DESK.y, EASEL.spread, EASEL.ledge, EASEL.half);
const g = gears(WHEELS.x, WHEELS.y, WHEELS.r, { n: WHEELS.n });
const { a, b, ux, uy } = L.mouth;
const rays = [];
for (let i = 0; i < 7; i++) {
  const t = (i + 0.5) / 7, x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t, s = (t - 0.5) * 1.25;
  const dx = ux * Math.cos(s) - uy * Math.sin(s), dy = uy * Math.cos(s) + ux * Math.sin(s), q = i % 2 ? 20 : 34;
  rays.push(line(x + dx * 10, y + dy * 10, x + dx * (10 + q), y + dy * (10 + q)));
}
const x0 = WHEELS.x - WHEELS.r - 16, x1 = WHEELS.x + WHEELS.r * 5 + 16;
const frame = [
  path_(`M${P(x0, DESK.y)}L${P(x0, WHEELS.y + 4)}M${P(x1, DESK.y)}L${P(x1, WHEELS.y + 4)}`),
  rect(x0 - 12, DESK.y - 22, x1 - x0 + 24, 22, 4),
  line(x0 - 6, WHEELS.y, x0 + 12, WHEELS.y), line(x1 - 12, WHEELS.y, x1 + 6, WHEELS.y),
];
appendKeyed("desk", {
  easel: { w: 2.4, items: E.main }, easel2: { w: 1.3, items: E.det },
  frame: { w: 2.4, items: frame },
  ...Object.fromEntries(g.map((q, i) => [`g${i}`, { w: 2.2, items: [...q.main, ...q.det] }])),
  lamp: { w: 2.6, items: L.main }, lamp2: { w: 1.3, items: L.det },
  rays: { w: 3, items: rays },
});
console.log("mouth", JSON.stringify(L.mouth.a.map(Math.round)), JSON.stringify(L.mouth.b.map(Math.round)), "bulb", JSON.stringify(L.mouth.bulb.map(Math.round)));
