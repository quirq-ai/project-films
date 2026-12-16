// Geometry the memory cabinet shares with frames 09 and 10 (plate units; mounted at 0.9 at 370,114).
export const MOUNT = { s: 0.9, x: 370, y: 114 };
export const CAB = { x: 1040, y: 212, w: 520, h: 632, d: 24 };
export const DRAWERS = [
  { id: "a", y: 226, what: "where the numbers start" },
  { id: "n", y: 322, what: "how many there are" },
  { id: "s", y: 418, what: "the total so far" },
  { id: "i", y: 514, what: "which one is next" },
].map((d) => ({ ...d, x: 1056, w: 488, h: 88 }));
export const SHELF = { x: 1056, y: 618, w: 488, h: 212 };
// the numbers 1 to 1,000: what is on the shelf, and the place each one has (counted from 0)
const bx = SHELF.x + 4, B = 56;
export const BOXES = [1, 2, 3, 4, 5, 6].map((n, i) => ({ n: String(n), at: String(i), x: bx + i * B, w: B })).concat([{ n: "…", at: "", x: bx + 6 * B, w: 44 }, { n: "1,000", at: "999", x: bx + 6 * B + 44, w: 100 }]).map((b) => ({ ...b, y: 690, h: 72 }));
export const FIFTH = BOXES[4];
