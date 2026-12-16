// floor: FLOOR 67, END TO END. Nineteen of its dials and, at the far end, the one small room,
// drawn to the scale the paper measured: 5.0% of the floor. The pointers belong to the scenes,
// so that they can turn in frame 14.
//
//   node assets/plates/src/floor.mjs

import { line, rect, path_, hatch, writePlate, join, M, O, solid, box } from "./sc.mjs";
import { appendKeyed } from "./keyed.mjs";
import { FLOOR, CELL, N, R, dial } from "./floor-geo.mjs";

const { x, y, w, h } = FLOOR, main = [], det = [];
main.push(solid(box(x, y - 12, w, h + 24), "solid sheet"));
for (const yy of [y - 12, y + h]) {
  main.push(line(x, yy, x + w, yy), line(x, yy + 12, x + w, yy + 12));
  det.push(hatch(x, yy, w, 12, 7, -50));
}
main.push(line(x, y - 12, x, y + h + 12), line(x + w, y - 12, x + w, y + h + 12));
for (let i = 0; i < N; i++) {
  const c = dial(i), t = [];
  main.push(path_(O(c.x, c.y, R)));
  for (let a = -135; a <= 135; a += 27) {
    const q = (a * Math.PI) / 180;
    t.push(M(c.x + (R - 3) * Math.sin(q), c.y - (R - 3) * Math.cos(q), c.x + (R - 7) * Math.sin(q), c.y - (R - 7) * Math.cos(q)));
  }
  det.push(join(t));
  // a window for the number, and an empty label holder
  det.push(rect(c.x - 23, c.y + 32, 46, 15, 1.5), rect(c.x - 18, c.y + 55, 36, 10, 1));
  det.push(join([M(c.x - 23, c.y + 60, c.x - 18, c.y + 60), M(c.x + 18, c.y + 60, c.x + 23, c.y + 60)]));
}
// the room: its partition, its door, its shelves of twenty-five places
const a = CELL.x0, b = CELL.x1;
main.push(line(a, y, a, y + 62), line(a, y + 112, a, y + h), rect(a + 9, y + 10, b - a - 18, 92, 1));
for (let i = 1; i < 5; i++) det.push(line(a + 9 + (i * (b - a - 18)) / 5, y + 10, a + 9 + (i * (b - a - 18)) / 5, y + 102), line(a + 9, y + 10 + i * 18.4, b - 9, y + 10 + i * 18.4));
det.push(path_(O(a + 4, y + 88, 1.6)), line(a, y + 62, a, y + 112));
writePlate("floor", "Floor 67, end to end", { con: [], main, det, acc: [], lbl: [] });
appendKeyed("floor", { tint: { w: 0, items: [solid(box(a, y, b - a, h), "tint")] } });
