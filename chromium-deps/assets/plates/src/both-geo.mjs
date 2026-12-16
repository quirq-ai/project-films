// Frame 10: the shelf stands in the middle (moved by SHIFT, shelf-geo.mjs); a desk computer on the
// left and a laptop on the right, each with its file, its label and its jar.
export const COL = { a: 116, b: 1412, w: 392 };                    // the two columns
export const FILE = { y: 214, h: 92, w: 300 };
export const CARD = { y: 408, h: 106, w: 296 };                     // the label each machine holds up
export const JAR = { w: 74, h: 116, y: 398 };
export const PLANK = 514;
export const cardX = { a: COL.a, b: COL.b + COL.w - CARD.w };
export const jarX = { a: COL.a + CARD.w + 18, b: COL.b + 4 };
export const MACH = { desk: { x: COL.a + 36, y: 560, s: 1 }, lap: { x: COL.b + 34, y: 562, s: 1.08 } };
