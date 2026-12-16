// rack: ONE FLOOR, ENLARGED. Twelve dials with a window for a number and a label holder with no
// label in it. The floor goes on to both sides, so its ends are break lines. The pointers and
// the numbers belong to the scenes.
//
//   node assets/plates/src/rack.mjs

import { Q, line, circle, rect, path_, hatch, writePlate, join, M, O, solid, box } from "./sc.mjs";
import { appendKeyed } from "./keyed.mjs";
import { RACK, DIAL, cell } from "./rack-geo.mjs";

const { x, y, w, h } = RACK, con = [], main = [], det = [];
const brk = (bx) => `M${Q(bx, y - 12)}L${Q(bx, y + h * 0.44)}L${Q(bx - 13, y + h * 0.47)}L${Q(bx + 13, y + h * 0.53)}L${Q(bx, y + h * 0.56)}L${Q(bx, y + h + 12)}`;
main.push(solid(box(x, y - 12, w, h + 24), "solid sheet"));
// the two slabs, cut
for (const yy of [y - 12, y + h]) {
  main.push(line(x, yy, x + w, yy), line(x, yy + 12, x + w, yy + 12));
  det.push(hatch(x, yy, w, 12, 7, -50));
}
main.push(path_(brk(x)), path_(brk(x + w)));
det.push(line(x + 24, y + h / 2 - 5, x + w - 24, y + h / 2 - 5), line(x + 24, y + h / 2 - 1, x + w - 24, y + h / 2 - 1));
const holders = [];
for (let i = 0; i < 12; i++) {
  const c = cell(i), R = DIAL;
  main.push(circle(c.x, c.y, R));
  det.push(circle(c.x, c.y, R - 6), circle(c.x, c.y, 7));
  const t = [];
  for (let a = -140; a <= 140; a += 14) {
    const q = (a * Math.PI) / 180, big = a % 70 === 0, r0 = R - 10, r1 = R - (big ? 24 : 17);
    t.push(M(c.x + r0 * Math.sin(q), c.y - r0 * Math.cos(q), c.x + r1 * Math.sin(q), c.y - r1 * Math.cos(q)));
  }
  det.push(join(t));
  // the window for the number
  det.push(rect(c.x - 64, c.y + 70, 128, 37, 3));
  // the label holder: a frame with ears and screws, and nothing in it
  const ly = c.y + 115;
  main.push(`<path class="hold" d="M${Q(c.x - 52, ly)}h104v22h-104ZM${Q(c.x - 52, ly + 4)}h-11v14h11M${Q(c.x + 52, ly + 4)}h11v14h-11"/>`);
  det.push(path_(O(c.x - 58, ly + 11, 2.2) + O(c.x + 58, ly + 11, 2.2)));
  holders.push(`<path d="M${Q(c.x - 52, ly)}h104v22h-104Z"/>`);
}
writePlate("rack", "One floor, enlarged", { con, main, det, acc: [], lbl: [] });
appendKeyed("rack", { holders: { w: 3.4, items: holders } });
