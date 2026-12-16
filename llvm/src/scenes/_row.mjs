// The 41 words standing in one row, as frame 05 finds them: 22px type, each on its own tile.
import { WORDS } from "./_lab.mjs";
const CW = 13.2, PAD = 8, GAP = 5;
export const ROW = { y: 420, h: 42 };
let x = 0;
export const TILES = WORDS.map((w) => { const t = { w, x, width: w.length * CW + 2 * PAD }; x += t.width + GAP; return t; });
const shift = (1920 - (x - GAP)) / 2;
TILES.forEach((t) => (t.x = +(t.x + shift).toFixed(1)));
