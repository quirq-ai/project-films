// The tower, the one building of this film, in SCREEN coordinates (1920x1080). Plates are drawn
// at 1:1 and mounted at OX, OY, so a scene and a plate can use the same numbers.
//
// The floors stand at the paper's true depths: 25 layers were read, from 0 (the question) to
// 100 (the answer). The lit room is on floor 67 and takes 5.0% of its floor, the share measured
// there.

export const OX = 160, OY = 90;
export const MOUNT = { s: 1, x: OX, y: OY, w: 1600, h: 1000 };
export const box = (m) => `left:${m.x}px;top:${m.y}px;width:${m.w}px;height:${m.h}px`;

export const DEPTHS = [0, 4, 8, 13, 17, 21, 25, 29, 33, 38, 42, 46, 50, 54, 58, 63, 67, 71, 75, 79, 83, 88, 92, 96, 100];
export const T = { in0: 148, in1: 468, out0: 130, out1: 486, top: 206, ceil: 212, ground: 850, shaft: [296, 320] };
/** The top of the slab at a depth. */
export const yd = (d) => 836 - 6 * d;
/** The space of a floor: from its slab up to the one above. */
export const floorOf = (d) => {
  const i = DEPTHS.indexOf(d);
  return { y1: yd(d), y0: i < DEPTHS.length - 1 ? yd(DEPTHS[i + 1]) + 4 : T.ceil + 2 };
};
// 5.0% of 320 px is 16 px
export const ROOM = { x0: 452, x1: 468, ...floorOf(67) };
/** Where the answer hangs, and where the question goes in. */
export const SIGN = { x: 505, y: 236, w: 78, h: 88 };
export const INTAKE = { x: 486, y: 792, w: 36, h: 58 };
export const STRIP = { x: 522, y: 802, h: 42 };
/** Dials of a floor: centres. Floor 67 gives its last one to the room. */
export const dialsOf = (d) => {
  const { y0, y1 } = floorOf(d), y = y1 - 10.6;
  const xs = [159, 180.5, 202, 223.5, 245, 266.5, 285.5 + 0, 333, 354.5, 376, 397.5, 419, 440.5, 459];
  return xs.filter((x) => !(d === 67 && x > 450)).map((x) => [x, Math.max(y, y0 + 8.4)]);
};
