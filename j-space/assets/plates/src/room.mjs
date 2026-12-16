// room: THE SMALL ROOM, ENLARGED. A wall of twenty-five pigeonholes on floor 67, between the last
// dial of the floor and the tower's outer wall.
//
//   node assets/plates/src/room.mjs

import { Q, line, circle, rect, path_, hatch, writePlate, join, M, O, solid, box } from "./sc.mjs";
import { appendKeyed } from "./keyed.mjs";
import { ROOMBOX, HOLE, hole } from "./room-geo.mjs";

const main = [], det = [], { x: RX, y: RY, w: RW, h: RH } = ROOMBOX;
const left = 594, wall = 1340, top = 250, floor = 812;
main.push(solid(box(left, RY, 1372 - left, RH), "solid sheet"));
// slabs above and below, cut
for (const y of [RY, floor + 18]) {
  main.push(line(left, y, 1372, y), line(left, y + 14, 1372, y + 14));
  det.push(hatch(left, y, 1372 - left, 14, 7, -50));
}
// the tower's outer wall, cut, with a window in it
main.push(rect(wall, top, 32, 168), rect(wall, 600, 32, floor + 18 - 600));
det.push(hatch(wall, top, 32, 168, 7, -50), hatch(wall, 600, 32, floor + 18 - 600, 7, -50));
main.push(line(wall + 10, 418, wall + 10, 600), line(wall + 22, 418, wall + 22, 600), line(wall - 6, 600, wall + 38, 600), line(wall - 6, 418, wall + 38, 418));
det.push(line(wall + 10, 509, wall + 22, 509));
// the partition to the floor, with its door standing open
main.push(rect(RX - 8, top, 12, 300));
det.push(hatch(RX - 8, top, 12, 300, 6, 50));
main.push(path_(`M${Q(RX - 8, 550)}H${Q(RX + 4, 0).split(",")[0]}M${Q(RX - 2, 550)}L${Q(left + 8, 566)}V${812 - 90}L${Q(RX - 2, floor)}`));
det.push(path_(O(left + 15, 694, 3)), line(left + 14, 584, left + 14, 660), line(RX - 12, 572, RX - 12, 656), line(left + 14, 584, RX - 12, 572), line(left + 14, 660, RX - 12, 656));
// floor boards
main.push(line(left, floor, wall, floor));
det.push(join(Array.from({ length: 13 }, (_, i) => M(left + 30 + i * 58, floor + 1, left + 22 + i * 58, floor + 18))));
// one last dial of the floor, beyond the door
main.push(path_(O(613, 446, 16)));
det.push(path_(O(613, 446, 12.6)), path_(`M${Q(613, 448)}L${Q(606, 437)}`), rect(599, 470, 28, 11, 2));
// the wall of places
main.push(rect(HOLE.x - 8, HOLE.y - 8, HOLE.w * 5 + 16, HOLE.h * 5 + 16, 2));
det.push(rect(HOLE.x - 14, HOLE.y - 14, HOLE.w * 5 + 28, HOLE.h * 5 + 28, 3));
for (let i = 0; i < 25; i++) {
  const p = hole(i), a = 5, w = HOLE.w - 2 * a, h = HOLE.h - 2 * a;
  main.push(rect(p.x + a, p.y + a, w, h, 1));
  // depth: the top and the left side, in shade
  det.push(path_(`M${Q(p.x + a, p.y + a)}l9,8h${w - 18}l9,-8M${Q(p.x + a + 9, p.y + a + 8)}v${h - 8}`));
  det.push(join(Array.from({ length: 11 }, (_, n) => M(p.x + a + 12 + n * 9.4, p.y + a + 1.5, p.x + a + 12 + n * 9.4 + (n - 5) * 0.2, p.y + a + 7))));
}
writePlate("room", "The small room, enlarged", { con: [], main, det, acc: [], lbl: [] });
// the light: a tint over the wall and the floor, switched by the scenes
appendKeyed("room", { tint: { w: 0, items: [solid(box(RX + 4, top, wall - RX - 4, floor - top), "tint")] } });
void circle; void RW;
