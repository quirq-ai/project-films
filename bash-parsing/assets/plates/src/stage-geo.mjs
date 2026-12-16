// The one place every drawing and every scene of this film takes its measures from. All numbers
// are screen pixels (1920x1080): a plate's viewBox starts at MOUNT, so what is drawn at 284 is
// seen at 284.
//
// The stage: the line as 47 pieces of type on a ledge, a rail above it, and one reading glass
// that rides on the rail. It stands in the same place from frame 02 to frame 19.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const MOUNT = { x: 160, y: 108, w: 1600, h: 1000 };
export const LINE = 'cp $file "$(date "+%d %b") $file" && echo saved';
export const CELL = 34, X0 = 161, TOP = 284, CH = 64, MID = TOP + CH / 2;
export const left = (i) => X0 + i * CELL;
export const right = (i) => X0 + (i + 1) * CELL;
export const mid = (i) => X0 + i * CELL + CELL / 2;

// First and last cell of each word of the line.
export const WORDS = { cp: [0, 1], bare: [3, 7], quoted: [9, 32], and: [34, 35], echo: [37, 40], saved: [42, 46] };
// The command inside the brackets, and how far down its own level is.
export const INNER = [12, 24], DROP = 212;

// The cutter and the value that lies on it, the same in frames 10, 12 and 18.
export const SLIP = { x: 800, font: 42, ch: 25.2, top: 690, h: 76, pad: 18 }; // x: where the text begins
// the quote marks stand just outside the slip, each on a piece of type of its own
export const QUOTE = { w: 32, l: SLIP.x - SLIP.pad - 34, r: SLIP.x + SLIP.ch * 12 + SLIP.pad + 2, ext: SLIP.ch * 7 }; // ext: the width of "16 Dec "
export const CUT = SLIP.x + 2.5 * SLIP.ch; // the middle of the space in "my notes.txt"
export const TIP = 598; // the blade's point when it is up
export const TABLE = 772;

/** Turn a written 0 0 1600 1000 plate into one in screen pixels. */
export function onScreen(id) {
  const f = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", `${id}.svg`);
  fs.writeFileSync(f, fs.readFileSync(f, "utf8").replace('viewBox="0 0 1600 1000"', `viewBox="${MOUNT.x} ${MOUNT.y} ${MOUNT.w} ${MOUNT.h}"`));
}
