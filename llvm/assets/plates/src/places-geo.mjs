// The rack of frame 17 (plate units, 1:1 on screen at MOUNT): the chip's 63 places, 31 + 32.
export const MOUNT = { x: 560, y: 100 };
export const FR = { x: 64, y: 108, w: 1152, h: 656 };
const GAP = 28, PAD = 24, BW = (FR.w - 2 * PAD - GAP) / 2;
export const CELL = { w: 126, h: 63, px: BW / 4, py: 73.2, y: FR.y + 54 };
export const BLOCK = { x: FR.x + PAD, v: FR.x + PAD + BW + GAP, w: BW };
/** The cell of a place, by name ("x8", "v0"): eight rows of four in each block. */
export const cell = (name) => { const n = +name.slice(1); return { x: BLOCK[name[0]] + (n % 4) * CELL.px, y: CELL.y + Math.floor(n / 4) * CELL.py, w: CELL.w, h: CELL.h }; };
/** Where the nth value of a place stands in its cell. */
export const token = (name, i) => { const c = cell(name); return { x: c.x + 51 + i * 14.6, y: c.y + 14, w: 10, h: 32 }; };
