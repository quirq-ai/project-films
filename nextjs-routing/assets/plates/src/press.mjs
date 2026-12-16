// press: TWELVE PAGES, MADE ONCE. The build as a press: names go in at the left, pages come out at the
// right. Keyed: "platen" is the part that comes down (frame 08 moves it), and "screw" is the same screw once
// more, which stays: so the platen never hangs in the air, and nothing of it is drawn over the head.
//
//   node assets/plates/src/press.mjs

import { line, circle, rect, path_, hatch, ticks, mono, P, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

export const PRESS = { x0: 250, x1: 662, bed: 452, out: [676, 470], in: [262, 452] };

const con = [], main = [], det = [];
// the base and its feet
main.push(rect(262, 540, 388, 46, 5));
det.push(hatch(268, 566, 376, 18, 8, -45), line(268, 552, 644, 552));
con.push(line(220, 592, 700, 592), hatch(228, 593, 464, 8, 9, -30));
// two columns
for (const x of [288, 588]) {
  main.push(rect(x, 214, 36, 326, 2));
  det.push(line(x + 8, 220, x + 8, 534), line(x + 28, 220, x + 28, 534), hatch(x + 28, 220, 8, 314, 7, -45));
  main.push(rect(x - 8, 528, 52, 12, 2), rect(x - 8, 214, 52, 10, 2));
}
// the head, with its name
main.push(path_("M262 214L262 152Q262 136 278 136L634 136Q650 136 650 152L650 214Z"));
det.push(rect(330, 150, 252, 50, 6), circle(344, 175, 4), circle(568, 175, 4), line(272, 206, 640, 206), hatch(266, 142, 56, 60, 8, -45), hatch(590, 142, 56, 60, 8, -45));
main.push(path_("M392 136Q392 112 456 112Q520 112 520 136"));
det.push(circle(456, 125, 5));
// the bed, with the two trays
main.push(rect(324, PRESS.bed, 264, 24, 3), path_(`M${P(340, PRESS.bed + 24)}L${P(352, 540)}M${P(572, PRESS.bed + 24)}L${P(560, 540)}`));
det.push(hatch(328, PRESS.bed + 13, 256, 10, 7, -45), ticks(336, PRESS.bed, 576, PRESS.bed, 20, 4, 5));
main.push(path_(`M324 ${PRESS.bed + 6}L250 ${PRESS.bed + 6}L242 ${PRESS.bed - 8}`), path_(`M588 ${PRESS.bed + 6}L676 ${PRESS.bed + 22}L684 ${PRESS.bed + 8}`));

writePlate("press", "Twelve pages, made once", { con, main, det, acc: [], lbl: [mono(456, 185, "next build", { anchor: "middle", size: 31, ls: 0, weight: 600 })] });

const thread = [];
for (let y = 2; y < 9; y++) thread.push(line(440, 196 + y * 11, 472, 203 + y * 11));
const screw = [line(440, 215, 440, 300), line(472, 215, 472, 300), ...thread];
appendKeyed("press", {
  screw: { w: 2.6, items: screw },
  platen: { w: 2.6, items: [...screw, rect(426, 300, 60, 16, 3), path_("M346 336L346 324Q346 316 356 316L556 316Q566 316 566 324L566 336Z"), rect(338, 336, 236, 16, 2)] },
});
