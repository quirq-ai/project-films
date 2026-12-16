// The frame that tries an address against the rows of the table (frame 07), in plate units: mounted at
// (160, 100) at its own size. The letters are 62 px monospace, 37.2 wide, and line up in every row.
export const CH = 37.2;
export const POST = { l: 312, r: 1112, w: 24, y0: 106, y1: 660 };
export const ROW = { x: 346, w: 756, h: 120, y: [222, 362, 502] };
export const TX = ROW.x + 40; // where the letters begin
export const HOPPER = { x: ROW.x, y: 112, w: ROW.w, h: 82 };
export const WINDOW = { x: TX + 7 * CH + 2, y: ROW.y[2] + 20, w: 408, h: 80 };
export const FOLD = { x: 1186, w: 158, h: 106, dy: 8 };
