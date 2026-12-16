// The hall, seen from a gallery above it: one point perspective. A place is given on the back
// wall's plane and moved toward the viewer by a scale s (1 at the back wall, NEAR at the front).
// 9 rows of 26 cells make 234, and the lab counted 233 processes (lab/out.txt, section 2), so
// the last cell is empty.
export const VX = 800, VY = -187, NEAR = 1.953;
export const BACK = { x0: 400, x1: 1200, top: 118, base: 344 };
export const at = (x, y, s) => [VX + (x - VX) * s, VY + (y - VY) * s];
export const ROWS = 9, COLS = 26, COUNT = 233, KERNEL = 184;
const S0 = 1.062, RATIO = 1.0772, HALF = 374;
export const rowScale = (r) => S0 * RATIO ** r;
/** The cell r, c: [x, y of the feet, scale, figure height]. */
export const cell = (r, c) => {
  const s = rowScale(r), [x, y] = at(VX + ((c - (COLS - 1) / 2) * 2 * HALF) / COLS, BACK.base, s);
  return [x, y, s, 37 * s];
};
export const cellW = (r) => ((2 * HALF) / COLS) * rowScale(r);
/** Your shell's cell, and the two other booths of frame 18. */
export const ME = [6, 15];
export const CABS = { a: ME, b: [6, 9], c: [6, 21] };
export const CAB_W = 152, CAB_H = 176;
/** Where a booth stands: its middle and its floor. */
export const cabAt = (k) => { const [x, y] = cell(...CABS[k]); return [x, y + 13]; };
