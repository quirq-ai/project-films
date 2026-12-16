// Frame 16 (plate units: mounted at (160, 100) at its own size): the part that all twelve pages share, with
// the opening where each page's own lines go, and the same scale in milliseconds as in frame 13.
export const FRAME = { x: 222, y: 102, w: 280, h: 362, head: 44 };
export const HOLE = { x: FRAME.x + 24, y: FRAME.y + FRAME.head + 22, w: FRAME.w - 48, h: FRAME.h - FRAME.head - 46 };
export const MS = 5.5;
export const CLICK = 800;
export const AXIS = 634;
export const TRIP = { y: 522, h: 98, w: 100 * MS };
