// The game's computer, in screen pixels: the same box in the same place in frames 04, 07, 08 and 14.
// A rack: a unit of disks on top, a window in the middle, a unit with the lamp and the power button below.
export const BODY = { x: 118, y: 246, w: 772, h: 612 };
export const WIN = { x: 168, y: 322, w: 672, h: 468 }; // the window: what the server keeps
export const TOPU = { x: 168, y: 264, w: 672, h: 44 };
export const LOWU = { x: 168, y: 804, w: 672, h: 40 };
export const LAMP = { x: 766, y: 824, r: 9 };
export const BUTTON = { x: 812, y: 824, r: 15 };
/** The table in the window: a heading and seven rows. */
export const TABLE = { head: 42, row: 60.5, cols: [192, 242, 400, 526] };
export const rowY = (i) => WIN.y + TABLE.head + TABLE.row * i; // the top of row i (0 to 6)
/** The hourglass in the window: its middle, and its scale. */
export const GLASS = { x: 504, y: 556, k: 1 };
