// Floor 67 pulled out of the tower, end to end and to scale: 1200 px stand for all of the floor's
// activity, and the room takes its measured share, 5.0% of it, 60 px.
export const FLOOR = { x: 600, y: 452, w: 1200, h: 128 };
export const SHARE = 0.05;
export const CELL = { x0: FLOOR.x + FLOOR.w * (1 - SHARE), x1: FLOOR.x + FLOOR.w };
export const N = 19;
export const R = 23;
export const dial = (i) => ({ x: FLOOR.x + 30 + i * 60, y: FLOOR.y + 44 });
/** Where the pointers rest (degrees). */
export const LEAN = [31, -47, 66, 12, -24, 55, -63, 8, 38, -15, -52, 44, -8, 60, -34, 22, -58, 48, -20];
