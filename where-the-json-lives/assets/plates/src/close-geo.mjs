// The same wall, close: the top left corner of its second cabinet, 33.5 times the size it has in
// wall-geo.mjs. Tags 1001 to 1008 in the first row, then 1021, 1041 ...; tag 1042 is the second
// drawer of the third row, in both.
export const D = { x: 330, y: 200, w: 201, h: 134, cols: 8, rows: 5, right: 1873, bottom: 870, k: 33.5 };
export const tagAt = (c, r) => 1001 + c + 20 * r;
/** The box of a drawer's front: [x, y, w, h]. */
export const front = (c, r) => [D.x + c * D.w + 7, D.y + r * D.h + 7, D.w - 14, D.h - 14];
export const HOME = { c: 1, r: 2 }; // tag 1042
