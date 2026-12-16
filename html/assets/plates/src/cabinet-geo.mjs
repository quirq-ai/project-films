// The cabinet of frame 13: 24 columns of 20 drawers, 480 in all, one for each setting Chrome holds
// for the heading (lab 6). Shared by the plate and the scene. OUT is the five drawers that stand
// open, [column, row].
export const CAB = { x: 676, y: 176, cols: 24, rows: 20, cw: 35.35, ch: 31.5 };
export const OUT = [[1, 4], [4, 6], [2, 8], [6, 10], [3, 12]];
export const cell = (c, r) => ({ x: CAB.x + c * CAB.cw, y: CAB.y + r * CAB.ch });
