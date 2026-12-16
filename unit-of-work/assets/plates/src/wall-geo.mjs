// Where the two meters hang, in screen pixels: the plate "wall" is mounted one to one at (0, 0).
// The left meter runs from the first frame to the last. The right place is an empty mount until
// frame 15.
export const M1 = { x: 352, y: 408 };
export const M2 = { x: 1568, y: 408 };
export const R = 178; // the case
export const FACE = 150; // the dial inside it
export const PIPE = { a: 612, b: 638, x0: -260, x1: 2180 };
export const NECK = 84; // the two unions under a meter, left and right of its middle
export const BOARD = { w: 444, y: 206, h: 458 };
/** Couplings along the pipe: [middle, half width]. The words in the pipe pass behind them. */
export const JOINTS = [
  [-120, 17], [M1.x - NECK, 23], [M1.x + NECK, 23], [656, 17], [960, 17], [1264, 17], [M2.x - NECK, 23], [M2.x + NECK, 23], [2040, 17],
];
/** The stretches of pipe between the couplings. */
export const OPEN = JOINTS.map(([x, w], i) => [x + w, i + 1 < JOINTS.length ? JOINTS[i + 1][0] - JOINTS[i + 1][1] : PIPE.x1]);
// On the dial, from its middle.
export const REG = { x: -111, y: -86, w: 37, h: 52 }; // six windows: tokens
export const CENT = { x: 6, y: -24, w: 104, h: 31 }; // and one for what they cost
export const DIAL = { x: 63, y: 55, r: 36 }; // two small dials, read and written
export const DISC = { x: -60, y: 120, w: 120, h: 13 }; // the turning disc, seen from its edge
