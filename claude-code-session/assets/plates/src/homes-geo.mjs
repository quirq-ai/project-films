// The two homes of frame 12, in plate units.
export const GROUND = 636;
export const HOME = (i) => ({ x: i ? 900 : 100, w: 600, wall: 352, apex: 176, floor: GROUND });
export const BOOKIN = { dx: 205, y: 392, w: 190, h: 236 };       // the notebook, from a home's left wall
// the eleven others: [x from the left wall, y of the shelf they stand on]
export const SMALL = { w: 44, h: 54 };
export const OTHERS = [[28, 452], [88, 452], [28, 540], [88, 540], [28, GROUND], [88, GROUND], [428, 452], [488, 452], [428, 540], [488, 540], [458, GROUND]];
