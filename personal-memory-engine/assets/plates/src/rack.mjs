// rack: FIRST PLACE, SECOND PLACE. A letter rack with two shelves, drawn once large (K-big) and
// once as a row of ten (K-ten).
//
//   node assets/plates/src/rack.mjs

import { circle, rect, path_, P } from "./lib.mjs";
import { writeSheet, L, Z, many, solid, thin, shade } from "./sheet.mjs";
import { RACK, TEN, bay } from "./rack-geo.mjs";

const G = {};
const frame = (x0, x1, top, boards, deep, w, grainStep) => {
  const a = [], b = [], bot = boards[boards.length - 1];
  a.push(Z([x0 - 4, top - deep], [x1 + 4, top - deep], [x1 + 4, top], [x0 - 4, top]));
  for (const y of boards) { a.push(solid(Z([x0, y], [x1, y], [x1, y + deep], [x0, y + deep]))); }
  a.push(L([x0, top], [x0, bot + deep]), L([x1, top], [x1, bot + deep]));
  const g = [];
  for (const y of [top - deep, ...boards]) for (let x = x0 + 8; x < x1 - grainStep * 0.9; x += grainStep) g.push([x, y + deep * 0.36, x + grainStep * 0.62, y + deep * 0.36], [x + grainStep * 0.4, y + deep * 0.7, x + grainStep * 0.86, y + deep * 0.7]);
  b.push(many(g));
  return [a, b];
};
{
  const { x0, x1, top, board } = RACK, [a, b] = frame(x0, x1, top, board, 11, 0, 74);
  // two feet, and the shadow under each shelf
  a.push(Z([x0 + 14, board[1] + 11], [x0 + 54, board[1] + 11], [x0 + 48, board[1] + 22], [x0 + 20, board[1] + 22]), Z([x1 - 54, board[1] + 11], [x1 - 14, board[1] + 11], [x1 - 20, board[1] + 22], [x1 - 48, board[1] + 22]));
  const sh = [];
  for (const y of [top, board[0] + 11]) for (let i = 0; i < 4; i++) sh.push([x0 + 4, y + 3 + i * 3.4, x1 - 4, y + 3 + i * 3.4]);
  b.push(thin(0.7, many(sh)));
  G.big = { w: 2.4, items: [a.join(""), thin(1.1, ...b)] };
}
{
  const { x0, w, top, board } = TEN, x1 = x0 + w * 10, [a, b] = frame(x0, x1, top + 40, board, 9, 0, 81);
  const up = [];
  for (let i = 1; i < 10; i++) up.push([bay(i), top + 40, bay(i), board[1]]);
  a.push(thin(1.8, many(up)));
  G.ten = { w: 2.3, items: [a.join(""), thin(1.05, ...b)] };
}
writeSheet("rack", "First place, second place", {}, G);
