// The reader's corner, measured for the plate and for the scenes that write in its book.
// q(u, v): a point on the sloped board, u from its left edge, v up the slope.
export const BOARD = { x: 1016, y: 560, w: 500, h: 250, lean: 0.17 };
export const q = (u, v) => [BOARD.x + u + BOARD.lean * v, BOARD.y - v];
export const BOOK = { u0: 22, u1: 478, v0: 18, v1: 226, spine: 250 };
/** The right page's ruled lines: where a line of writing starts and ends. */
export const lineAt = (i) => { const v = 172 - i * 46; return [q(BOOK.spine + 26, v), q(BOOK.u1 - 20, v)]; };
/** Where the lantern hangs. */
export const HOOK = { x: 1452, y: 206 };
export const LAMP_ASKED = { x: 560, y: 262, w: 92 };
