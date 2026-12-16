// The trunk, measured. One unit is one pixel of the film. The trunk is 780 by 476: two halves of
// 384 with a hinge of 12 between them. At the left the code, in folded sheets. At the right the
// rules, on three shelves: who may approve, the jobs, the tests.
export const TR = { w: 780, h: 476, half: 384, rx: 396, top: 26, bot: 460 };
/** The back wall of a half, from the half's own left edge. */
export const BACK = { x: 30, w: 324, y0: 56, y1: 430 };
/** The three shelves of the right half: y and height of the room over them, and of their front. */
export const ROOMS = {
  list: { y: 56, h: 86, s: 142 },
  jobs: { y: 168, h: 130, s: 298 },
  tests: { y: 324, h: 80, s: 404 },
};
export const SHELF = 26;
/** The pile of sheets in the left half: its floor, its edges, and the height of one sheet. */
export const PILE = { x: 35, w: 314, y: 439, step: 7.2 };
/** The box a plate is written in, so that 1 unit stays 1 pixel. */
export const VL = { x: -52, y: -10, w: 448, h: 500 };
export const VR = { x: 396, y: -10, w: 440, h: 500 };
