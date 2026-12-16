// The one place every drawing and every scene of this film takes its measures from. All numbers are
// screen pixels (1920x1080): every plate has the whole screen for its viewBox, so what is drawn at
// 822 is seen at 822.
//
// The stage: your file on the left, the headset and its notepad in the middle, the board on the right.
// They stand in the same three places from frame 01 to frame 19. The band under them (y 636 to 880) is
// for what the frame is about: the airfield, the parser's books and slips, the number and its ruler.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const TOP = 196, BOTTOM = 576; // the three places
export const SMALL = 592; // the strip for small print under them
export const LOW = { y: 636, b: 880, l: 110, r: 1810 }; // the band below

// Your file: a sheet with a title strip and up to eight lines of type.
export const FILE = { x: 110, y: TOP, w: 672, h: BOTTOM - TOP, head: 48, tx: 170, ty: 251, lh: 40, adv: 18, font: 30 };
/** The left edge of column c and the top of line l, as the file prints them. */
export const col = (c) => FILE.tx + c * FILE.adv;
export const row = (l) => FILE.ty + l * FILE.lh;

// The headset and the notepad under it.
export const READER = { x: 822, w: 340, cx: 992, pad: 354, page: 372, b: BOTTOM, lh: 62 };
export const note = (n) => READER.page + 12 + n * READER.lh; // the top of the nth line of notes

// The board: four rows of sixteen flaps, five for the name, a gap, ten for what it says about it.
export const BOARD = { x: 1204, y: TOP, w: 606, h: BOTTOM - TOP, cx: 1507, c0: 1223, pitch: 35.6, cell: 33, ch: 64, rows: [262, 336, 410, 494] };

// The airfield in the band below: its ground, and the cafe with the opening its shutter closes.
export const GROUND = 846;
export const CAFE = { x: 490, w: 252, top: 742, win: [506, 636], door: [658, 722], sh: { x: 498, y: 784, w: 236, h: 62 } };

// Frame 04: three trays to sort a word into. x: the left edge of each; front: the top of its face.
export const TRAY = { xs: [110, 700, 1290], w: 520, front: 762, b: 872, back: 728 };

// Frames 05 and 06: the parser's list of words, an open book. The second edition is the same book,
// EDITION pixels to the right.
export const BOOK = { x: 110, w: 800, top: 664, b: 878, mid: 510, rows: [742, 775, 808, 841] };
export const EDITION = 900;

// Frames 10 and 11: the account on seventeen wheels, and under it the rail with a notch for each number
// that JavaScript has here. Two whole numbers are STEP * 2 apart, everywhere on the rail.
export const WHEEL = { x: 150, pitch: 57, w: 51, top: 654, h: 76, n: 17, l: 110, r: 1158 };
export const RAIL = { l: 120, r: 1148, y: 822, b: 848, deep: 17, at566: 290, step: 172 };
// Frame 10: the strongbox the airport is paid into. slot: the middle of the slit on its lid.
export const SAFE = { x: 1310, y: 734, w: 396, h: 142, dx: 44, dy: 36, slot: [1534, 715] };
export const railX = (n) => RAIL.at566 + (n - 566) * RAIL.step;

/** Give a written 1600x1000 plate the screen for its viewBox. */
export function onScreen(id) {
  const f = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", `${id}.svg`);
  fs.writeFileSync(f, fs.readFileSync(f, "utf8").replace('viewBox="0 0 1600 1000"', 'viewBox="0 0 1920 1080"'));
}
