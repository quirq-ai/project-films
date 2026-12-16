// Frame 21, in screen pixels: a rack of 32 places for one slow neighbour, 8 across and 4 down.
export const R = { x: 628, y: 292, cw: 88, ch: 66, cols: 8, rows: 4, ground: 856 };
/** The middle of place i (0 to 31), filled row by row. */
export const slot = (i) => [R.x + (i % R.cols + 0.5) * R.cw, R.y + (Math.floor(i / R.cols) + 0.5) * R.ch];
