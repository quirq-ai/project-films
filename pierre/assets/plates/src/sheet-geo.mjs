// The first file of the change as it would lie on the page, cut in the middle. One real pixel
// is SP units, so a line of 20 is 24 units high. Rows and gaps are the real first ones.
export const SH = { x: 250, y: 116, w: 520, k: 1.2 };
const k = SH.k;
/** [kind, height in px, first line number] down the sheet: header 44, gap bars, rows of 20. */
export const TOP = [["head", 44], ["gap", 40, "3 unmodified lines"], ...[4, 5, 6, 7, 8, 9, 10].map((n) => ["row", 20, n]), ["gap", 48, "71 unmodified lines"], ...[82, 83, 84].map((n) => ["row", 20, n])];
export const END = [...["row", "row", "row", "row"].map((r) => [r, 20, null]), ["foot", 8]];
export const CUT = 58; // the break, in units
let y = SH.y; const place = (a) => a.map(([kind, h, n]) => { const r = { kind, y, h: h * k, px: h, n }; y += h * k; return r; });
export const A = place(TOP); export const cutY = y; y += CUT; export const B = place(END); export const endY = y;
