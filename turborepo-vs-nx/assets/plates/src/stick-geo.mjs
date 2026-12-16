// A printer's composing stick with one line of type in it: Nx's real setting (frame 16).
// In screen pixels. Each character stands in a cell of its own.
export const LINE = '"inputs": ["src", "^src"]';
export const CELL = 29.6;
export const STICK = { x: 1040, y: 564, h: 74, x0: 1010, x1: 1810, floor: 866 };
/** Which characters belong to which piece, first and one past the last. 16 is the comma, 17 the blank. */
export const PIECE = { own: [11, 16], deps: [18, 24] };
