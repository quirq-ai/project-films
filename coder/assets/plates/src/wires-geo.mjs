// Where things are in the wires plate, in screen pixels (the plate is mounted at (160, 108)). The
// ground, the container and its disk stand exactly where the crane plate leaves them.
export { GY, BX, BS, DISK } from "./crane-geo.mjs";
export const HS = 0.62; // the house's scale
export const HX0 = 146; // its left wall in frame 10
export const HX1 = 640; // and in frame 11, when it stands between the two ends
export const WY = 598; // the height of the wires
export const LAP = { x: 130, y: 352, w: 420, h: 252 }; // your laptop's screen
export const VT = { x: 628, y: 694, w: 196, gap: 12, head: 32, row: 32 }; // the three tables
