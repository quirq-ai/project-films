// The long file of frame 04 as a paper roll between two rollers.
export const X = 120, RW = 1150, TOP = 262, BOT = 842, R = 15;          // the paper and its rollers
export const PITCH = 38, TX = X + 24, NUM = 64, CH = 12.6, MID = 554;    // text: 21 px mono, 12.6 a character; MID: the resting line's middle
export const LINE = 347, LINES = 4996;
/** Where a character of a line starts, on the screen. */
export const col = (n) => TX + NUM + n * CH;
export const DESK = { x: 1500, y: 322, s: 0.96 }, LAP = { x: 1494, y: 650, s: 1.05 }, CODE = { x: 1332, y: MID - 46 };
