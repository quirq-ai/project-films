// Where things stand, in screen pixels, shared by the plates and the scenes.

/** A thread. x: the cord. Its slips hang to the left of it, w wide. t1, t2: the upper edges of the
 *  slips of each turn; h1, h: how tall a slip is; knot: the end of the first turn. x2: the new cord,
 *  whose slips hang to the right. */
export const TH = {
  x: 740, w: 640, top: 222,
  t1: [252, 296, 340], h1: 38, knot: 400,
  t2: [424, 476, 528, 580], h: 44, tail: 654,
  x2: 812, t3: [440, 492, 544, 596], knot2: 653, t4: [668, 720, 772, 824], end2: 846,
  // the same day, run again: the third turn on the same cord
  kb: 637, tb: [652, 704, 756, 808], endB: 846,
};
/** Lower, because the question stands over it (frames 01 and 20). */
export const TH1 = { x: 740, w: 640, top: 330, t1: [364, 402, 440], h1: 34, knot: 494, t2: [510, 556, 602, 648], h: 40, tail: 704 };
/** In the left half of the cupboard (frame 07). */
export const TH7 = { x: 826, w: 600, top: 302, t1: [336, 376, 416], h1: 34, knot: 470, t2: [486, 532, 578, 624], h: 40, tail: 678 };
/** In the middle, with its three names around it (frame 08). */
export const TH8 = { x: 980, w: 750, top: 222, t1: [254, 305, 356], h1: 45, knot: 426, t2: [454, 516, 578, 640], h: 53, tail: 716 };

/** Three clocks alone on a shelf (frames 01, 09 and 20). */
export const TRIO = { x0: 1000, x1: 1790, y: 600, R: 92, cx: [1148, 1395, 1642] };
/** Three clocks and friends.txt (frames 02 to 05, and 18). */
export const SHELF = { x0: 980, x1: 1810, y: 600, R: 84, cx: [1085, 1290, 1495], card: { x: 1618, y: 366, w: 176, h: 234 } };
/** The same in the right half of the cupboard (frame 07). */
export const BAY = { x0: 969, x1: 1762, y: 610, R: 76, cx: [1068, 1254, 1440], card: { x: 1558, y: 386, w: 170, h: 224 } };
/** The same, one under the other, beside a thread with two ends (chapters II and III). */
export const COL = { x0: 1480, x1: 1630, x: 1555, R: 48, ys: [292, 442, 592], tx: 1656, card: { x: 1480, y: 692, w: 176, h: 176 } };
/** The cupboard. */
export const BOARD = { x: 140, y: 218, w: 1640, h: 640 };
