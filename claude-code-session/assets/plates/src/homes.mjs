// homes: TWO HOME FOLDERS, drawn as houses cut open. In the left one there is nothing but the
// notebook. In the right one there is everything else, eleven files on their shelves, and the
// empty place of the notebook. Keyed: the notebook, the eleven files, the empty place.
//
//   node assets/plates/src/homes.mjs

import { centreLine, circle, hatch, line, path_, rect, ticks, writePlate, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { dashedBox, notebook, smallFile } from "./objects.mjs";
import { BOOKIN, GROUND, HOME, OTHERS, SMALL } from "./homes-geo.mjs";

const con = [ticks(20, GROUND + 22, 1580, GROUND + 22, 78, 4, 5, 1)], main = [], det = [];
main.push(line(0, GROUND, 1600, GROUND), line(0, GROUND + 9, 1600, GROUND + 9));
for (let i = 0; i < 40; i++) det.push(line(12 + i * 40, GROUND + 9, 2 + i * 40, GROUND + 18));
for (const i of [0, 1]) {
  const { x, w, wall, apex } = HOME(i), cx = x + w / 2, eave = 46;
  con.push(centreLine(cx, apex - 60, cx, apex - 14), centreLine(cx, GROUND + 26, cx, 766));
  // walls, doubled, and the roof with its boards
  main.push(path_(`M${P(x, wall)}L${P(x, GROUND)}`), path_(`M${P(x + w, wall)}L${P(x + w, GROUND)}`));
  main.push(path_(`M${P(x + 11, wall)}L${P(x + 11, GROUND)}`), path_(`M${P(x + w - 11, wall)}L${P(x + w - 11, GROUND)}`));
  det.push(hatch(x + 1, wall + 2, 9, GROUND - wall - 4, 9, -45), hatch(x + w - 10, wall + 2, 9, GROUND - wall - 4, 9, -45));
  main.push(path_(`M${P(x - eave, wall + 10)}L${P(cx, apex)}L${P(x + w + eave, wall + 10)}L${P(x + w + eave - 12, wall + 24)}L${P(cx, apex + 20)}L${P(x - eave + 12, wall + 24)}Z`));
  main.push(line(x + 11, wall + 16, x + w - 11, wall + 16));
  const n = 17;
  for (const s of [-1, 1]) for (let j = 1; j < n; j++) {
    const t = j / n, px = cx + s * t * (w / 2 + eave), py = apex + t * (wall + 10 - apex);
    det.push(line(px, py, px - s * 5, py + 19));
  }
  // the chimney
  const hx = cx + (i ? 1 : -1) * 170, hy = apex + (170 / (w / 2 + eave)) * (wall + 10 - apex);
  main.push(path_(`M${P(hx - 20, hy + (i ? -10 : 10))}L${P(hx - 20, hy - 66)}L${P(hx + 20, hy - 66)}L${P(hx + 20, hy + (i ? 10 : -10))}`), rect(hx - 26, hy - 78, 52, 12, 2));
  det.push(hatch(hx - 18, hy - 62, 36, 46, 8, 0));
}
writePlate("homes", "Two homes", { con, main, det });

const L = HOME(0), R = HOME(1), b = BOOKIN, keyed = {};
const book = notebook(L.x + b.dx, b.y, b.w, b.h, { rows: 8, top: b.y + 74, pitch: 19, label: 38, mark: false });
keyed.book = { w: 2.6, items: book.main };
keyed.book2 = { w: 1.2, items: [...book.det, ...book.con] };
keyed.gap = { w: 2.4, items: [dashedBox(R.x + b.dx, b.y, b.w, b.h, 14, 10)] };
const shelf = [];
for (const [a, z] of [[20, 152], [420, 548]]) for (const y of [452, 540]) shelf.push(line(R.x + a, y, R.x + z, y), line(R.x + a, y + 5, R.x + z, y + 5));
keyed.shelf = { w: 1.8, items: shelf };
OTHERS.forEach(([dx, y], i) => { const q = smallFile(R.x + dx, y - SMALL.h - 1, SMALL.w, SMALL.h, i + 3, 3); keyed[`o${i}`] = { w: 2, items: [...q.main, ...q.det] }; });
appendKeyed("homes", keyed);
void circle;
