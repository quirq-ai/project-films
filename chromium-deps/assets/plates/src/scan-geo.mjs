// Frame 05: the letter, the loupe, two rows of dots and two bars.
export const LET = { x: 120, y: 322, s: 1.3 };                       // the letter's corner and its scale
export const LOUPE = { x: 432, y: 560, r: 62 };
export const DOT = 18, COLS = 64, ROWS = 5, PX = 604, LANE = [352, 502]; // the dots, and the two lanes' tops
export const BAR = { x: 604, s: 600, y: [664, 738], h: 46 };            // s: pixels a second
export const STRIP = { x: 120, y: 200, w: 900, h: 46 };
// A made-up piece of a scan, five rows of dots: # is ink. The last row is the one being read.
const ink = [[[20, 21], [25, 27], [44, 45]], [[19, 20], [24, 27], [44, 45]], [[19, 20], [23, 24], [26, 27], [43, 44]], [[19, 20], [22, 23], [26, 27], [43, 44]], [[19, 22], [26, 27], [42, 43]]];
export const black = (r, c) => c >= 0 && c < COLS && ink[r].some(([a, b]) => c >= a && c <= b);
/** PDFium's rule since c74b4220: eight dots are taken at once when they are white and everything the
 *  decoder looks at around them is white too (two rows above, and the four dots before). It tries at
 *  every eighth dot. Returns the steps as [first dot, how many]. */
export function steps(eight) {
  const out = [], y = ROWS - 1;
  for (let x = 0; x < COLS; ) {
    const clear = (r, a, b) => { for (let c = a; c <= b; c++) if (black(r, c)) return false; return true; };
    if (eight && x % 8 === 0 && clear(y - 2, x - 2, x + 9) && clear(y - 1, x - 3, x + 10) && clear(y, x - 4, x + 7)) { out.push([x, 8]); x += 8; } else { out.push([x, 1]); x += 1; }
  }
  return out;
}
