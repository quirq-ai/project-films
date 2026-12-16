// desks: FIVE WORKTREES. A trestle table for each job, under its own column, each with its own
// papers, tray and sign, and the folder's name on a plate under its edge.
//
//   node assets/plates/src/desks.mjs

import { CX, JOBS, TOP } from "./stage-geo.mjs";
import { board, papers, plate, post, table, tray, writeStage } from "./stage.mjs";

const Y = TOP.front - 6;
const all = {};
JOBS.forEach((j, i) => {
  const x = CX[i];
  all["k-" + j] = [
    table(x - 109, x + 109, [x - 76, x + 76], { splay: 22, seed: 10 + i }),
    papers(x - 93, TOP.front - 11, 0.92),
    tray(x - 34, TOP.front - 8, 0.9),
    post(x + 58, Y, 30, { foot: 8, up: 8 }),
    `<g class="bd">${board(x + 58, Y, 98, 30, { foot: 8, size: 16, names: [j] })}</g>`,
  ];
});
JOBS.forEach((j, i) => (all["p-" + j] = plate(CX[i], TOP.front + TOP.slab, `${j}/`, { w: 112, h: 28, size: 18, hook: 8 })));
writeStage("desks", "Five worktrees: a desk for each job", all);
