// Where things are in the crane plate, in screen pixels (the plate is mounted at (160, 108)).
import { EYE } from "./parts.mjs";
export const GY = 640; // the ground
export const MAST = [1042, 1084];
export const JIB = { y: 258, h: 26, x0: 862, x1: 1796 }; // bottom chord, height, both ends
export const BX = 1292, BS = 1.34; // the container's left corner and scale
export const HOOK = [Math.round(BX + EYE.x * BS), Math.round(GY + EYE.y * BS)]; // its eye on the ground
export const LIFT = 112; // how far it hangs above the ground before it is lowered
export const DISK = { x: 1474, y: 704, rx: 84, ry: 17, h: 96 };
export const TBL = { x: 118, y: 682, w: 672, head: 42, cols: 32, row: 60 };
export const CAB = [982, 372]; // under the cab, where the answer leaves
