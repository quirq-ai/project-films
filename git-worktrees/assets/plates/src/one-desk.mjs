// one-desk: THE FOLDER. One long trestle table for all five, with one set of papers, one tray
// and one sign on it, and the folder's name on a plate under its edge.
//
//   node assets/plates/src/one-desk.mjs

import { CX, JOBS, LEFT, RIGHT, TOP } from "./stage-geo.mjs";
import { board, papers, plate, post, table, tray, writeStage } from "./stage.mjs";

const mid = (a, b) => (CX[a] + CX[b]) / 2;
const X = mid(3, 4), Y = TOP.front - 7;
writeStage("one-desk", "One folder: one set of papers, one tray, one sign", {
  table: table(LEFT, RIGHT, [LEFT + 96, RIGHT - 96], { inset: 26, splay: 34, seed: 4 }),
  papers: papers(mid(0, 1) - 58, TOP.front - 10, 1.95, 4),
  tray: tray(CX[2] - 53, TOP.front - 8, 2.2),
  post: post(X, Y, 48, { foot: 12, up: 12 }),
  board: board(X, Y, 168, 48, { foot: 12, size: 25, names: ["main", ...JOBS] }),
  folder: plate(CX[2], TOP.front + TOP.slab, "shop/", { w: 124, h: 34, size: 22, hook: 12 }),
});
