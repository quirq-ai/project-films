// pair: A SECOND DESK BESIDE THE SAME HISTORY. The folder that was there, next to the cabinet,
// and the new one under the login column: its own papers, tray and sign, and a note on its edge.
//
//   node assets/plates/src/pair.mjs

import { TOP } from "./stage-geo.mjs";
import { P, board, circle, cls, papers, part, path_, plate, poly, post, table, tray, writeStage } from "./stage.mjs";

const Y = TOP.front - 7, under = TOP.front + TOP.slab;
/** A desk from x0 to x1, with its things at the given places. */
const desk = (k, x0, x1, at, name, folder, seed) => ({
  [`${k}-table`]: table(x0, x1, [x0 + 62, x1 - 62], { inset: 24, splay: 30, seed }),
  [`${k}-papers`]: papers(at.papers, TOP.front - 10, 1.95, 4),
  [`${k}-tray`]: tray(at.tray, TOP.front - 8, 2.2),
  [`${k}-post`]: post(at.sign, Y, 48, { foot: 12, up: 12 }),
  [`${k}-board`]: board(at.sign, Y, 162, 48, { foot: 12, size: 25, names: [name] }),
  [`${k}-folder`]: plate((x0 + x1) / 2, under, folder, { w: 124, h: 34, size: 22, hook: 12 }),
});
// the note: a slip of paper held to the table's edge by a pin
const n = { x: 500, y: 481, w: 62, h: 52 };
const note = part({
  m: [cls("f", poly([[n.x, n.y], [n.x + n.w, n.y - 3], [n.x + n.w + 3, n.y + n.h - 3], [n.x + 3, n.y + n.h]]))],
  d: [path_([0.34, 0.54, 0.74].map((t, i) => `M${P(n.x + 10, n.y + n.h * t)}l${[40, 43, 24][i]},-2`).join(""))],
  a: [circle(n.x + n.w / 2, n.y + 7, 3.4)],
  w: 2,
});
writeStage("pair", "The folder that was there, and a worktree: a second desk beside the same history", {
  ...desk("s", 800, 1384, { papers: 846, tray: 1036, sign: 1266 }, "main", "shop/", 4),
  ...desk("l", 112, 696, { papers: 272, tray: 416, sign: 612 }, "login", "login/", 7),
  "l-note": note,
});
