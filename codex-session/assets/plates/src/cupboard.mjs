// Your disk (frame 07): one cupboard, two places in it. On the left hangs the thread, on the right
// stands the plan. The thread itself is drawn by the scene.
import { rect } from "./lib.mjs";
import * as A from "./art.mjs";
import { BAY, BOARD } from "./places.mjs";
import { shelf } from "./things.mjs";
const { x, y, w, h } = BOARD, m = x + w / 2;
A.writeStage("cupboard", "A cupboard with two places in it", [
  A.cupboard(x, y, w, h),
  A.obj("plaque", { F: [rect(m - 108, y - 11, 216, 46, 5)], main: [rect(m - 108, y - 11, 216, 46, 5)], det: [rect(m - 102, y - 5, 204, 34, 3)] }, { w: { main: 2.2 } }),
  ...shelf(BAY, { iron: false, cloths: false, name: "plan.txt" }),
]);
