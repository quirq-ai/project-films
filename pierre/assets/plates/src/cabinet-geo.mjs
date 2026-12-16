// The list of files as one tall cabinet: every top folder is a set of drawers as high as the
// rows it shows, to scale. Units are screen pixels; the plate is mounted at 1 with its corner
// at (CAB.x, CAB.y).
import { DATA } from "./geo.mjs";
export const CAB = { s: 1, x: 640, y: 140, w: 1600, h: 1000 };
export const C = { x: 60, y: 122, w: 372, h: 560, dx: 54, dy: -30, shut: 14 };
export const PER = C.h / DATA.rows; // height of one row
export const yOf = (row) => C.y + (row - 1) * PER;
const F = Object.fromEntries(DATA.list.map((e) => [e.name, e]));
export const NAMED = ["Documentation", "arch", "drivers", "fs", "include", "net", "sound", "tools"].map((n) => ({ name: n, row: F[n].row, rows: F[n].rows, mid: yOf(F[n].row + F[n].rows / 2) }));
/** How far everything below `drivers` moves up when it is closed. */
export const DROP = F.drivers.rows * PER - C.shut;
export const GONE = F.drivers.rows - 1; // 33,748 rows
