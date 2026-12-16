// Where the folders stand under the address in frame 05 (plate units). The plate is mounted at (160, 100)
// at its own size, and the address is set in a 84 px monospace, 50.4 wide, its first letter at x 12.
export const CH = 50.4, AX = 12;
const part = (from, n) => AX + (from + n / 2) * CH; // the middle of n letters from the given one
export const PART = { app: part(0, 1), stars: part(1, 5), name: part(7, 5) };
export const BAR = { x: -30, y: 104, w: 930, h: 106 };
export const APP = { x: -22, y: 262, w: 922, h: 424, tab: 150 };
export const STARS = { x: 118, y: 352, w: 758, h: 314, tab: 176 };
export const NAME = { x: 318, y: 442, w: 534, h: 204, tab: 196 };
export const SLOT = { x: NAME.x + 26, y: NAME.y + 78, w: 336, h: 72 };
export const SHEET = { x: NAME.x + 400, y: NAME.y + 64, w: 96, h: 112 };
