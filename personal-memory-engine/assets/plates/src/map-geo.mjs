// The map of frame 13: the question in the middle, the forty remarks round it. How far a remark
// stands from the middle is real: the likeness the lab measured (lab/picture.json). The
// direction only spreads them out.
import fs from "node:fs";
export const MAP = { x: 1246, y: 602, r: 246, far: 0.75 }; // the rim is a likeness of 0.75
const near = JSON.parse(fs.readFileSync(new URL("../../../lab/picture.json", import.meta.url))).near;
export const NEAR = near;
export const ringR = (s) => ((1 - s) / (1 - MAP.far)) * MAP.r;
const order = near.map((s, i) => [s, i]).sort((a, b) => b[0] - a[0]);
const A0 = -0.62, GOLD = 2.399963;
/** [x, y] of each remark, by its number in lab/notes.txt (0 is ours). */
export const SPOT = [];
order.forEach(([s, i], n) => { const a = A0 + n * GOLD, r = ringR(s); SPOT[i] = [MAP.x + Math.cos(a) * r, MAP.y + Math.sin(a) * r]; });
export const ORDER = order.map(([, i]) => i);
