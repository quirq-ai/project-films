// The shop: one counter, two parcels, the closed record and a bell. World units are screen pixels:
// X runs along the counter, Y away from us, Z up. The plate is mounted one to one at (0, 0).
import { view } from "./engrave.mjs";

export const V = { ox: 130, oy: 736, s: 1 };
export const LEN = 1620, DEPTH = 176, SLAB = 22, FRONT = 134;
export const BOX = { W: 450, D: 110, H: 196, Y: 28 };
export const P1 = { X: 50, ...BOX }; // order W5490111
export const P2 = { X: 590, ...BOX }; // order W7387996
export const BOOK = { X: 1140, Y: 40, W: 262, D: 104, H: 46 };
export const BELL = { X: 1506, Y: 84 };
export const PANELS = [[38, 524], [566, 1052], [1094, 1582]];
export const LABEL = { w: 350, h: 44, z: -78 }; // a card in the middle of each panel
export const p = view(V.ox, V.oy, V.s);
/** The front face of a parcel on the screen: [x, y, w, h]. */
export const front = (b) => { const [x, y] = p(b.X, b.Y, b.H); return [Math.round(x), Math.round(y), b.W, b.H]; };
export const labelAt = (i) => { const [x, y] = p((PANELS[i][0] + PANELS[i][1]) / 2, 0, LABEL.z); return [Math.round(x), Math.round(y)]; };
/** Where each thing stands in the open parcel: [middle, floor] on the screen. */
export const FLOOR = p(0, 70, 0)[1];
export const THINGS = { bottle: 232, keyboard: 356, camera: 494, backpack: 586 };
