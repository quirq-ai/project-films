// memory: THE CABINET THE LIST KEEPS WALKING TO. Four drawers, one per variable the first list
// keeps in memory (a, n, s and i, from its four alloca lines), and under them the shelf with the
// thousand numbers themselves. Nine trips go to this cabinet in frame 09; one ends at the shelf.
//
//   node assets/plates/src/memory.mjs

import { circle, hatch, line, rect, path_, centreLine, mono, note, display, writePlate, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { BOXES, CAB, DRAWERS, FIFTH, SHELF } from "./memory-geo.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const { x: X, y: Y, w: W, h: H, d: D } = CAB, R = X + W, B = Y + H;

con.push(centreLine(X + W / 2, B + 4, X + W / 2, B + 18));

// the body, with its thickness to the right and above
main.push(rect(X, Y, W, H, 4));
main.push(path_(`M${P(X, Y)}L${P(X + D, Y - D * 0.75)}L${P(R + D, Y - D * 0.75)}L${P(R + D, B - D * 0.75)}L${P(R, B)}`), line(R, Y, R + D, Y - D * 0.75));
det.push(hatch(R + 2, Y + 4, D - 4, H - 18, 8, -52));
for (let i = 1; i < 4; i++) det.push(line(X + D * (i / 4), Y - D * 0.75 * (i / 4), R + D * (i / 4), Y - D * 0.75 * (i / 4)));

// four drawers: a name in its holder, what it keeps, a cup to pull it by
for (const d of DRAWERS) {
  const r = d.x + d.w, b = d.y + d.h;
  main.push(rect(d.x, d.y, d.w, d.h, 3), rect(d.x + 16, d.y + 20, 58, 48, 4));
  det.push(rect(d.x + 6, d.y + 6, d.w - 12, d.h - 12, 2), circle(d.x + 22, d.y + 44, 2.2), circle(d.x + 68, d.y + 44, 2.2));
  main.push(path_(`M${P(r - 62, d.y + 52)}Q${P(r - 62, d.y + 34)} ${P(r - 40, d.y + 34)}Q${P(r - 18, d.y + 34)} ${P(r - 18, d.y + 52)}Z`));
  det.push(hatch(r - 58, d.y + 53, 36, 7, 5, 40), hatch(d.x + 8, b - 5, d.w - 16, 4, 9, -50));
  lbl.push(mono(d.x + 45, d.y + 54, d.id, { anchor: "middle", size: 30, ls: 0, weight: 600 }), note(d.x + 92, d.y + 53, d.what, { size: 27 }));
}
// the shelf with the numbers
main.push(rect(SHELF.x, SHELF.y, SHELF.w, SHELF.h, 3));
det.push(rect(SHELF.x + 6, SHELF.y + 6, SHELF.w - 12, SHELF.h - 12, 2));
for (const b of BOXES) {
  if (b.n === "…") det.push(line(b.x, b.y, b.x + b.w, b.y), line(b.x, b.y + b.h, b.x + b.w, b.y + b.h));
  else main.push(rect(b.x, b.y, b.w, b.h));
  lbl.push(display(b.x + b.w / 2, b.y + 50, b.n, { anchor: "middle", size: 42 }));
  if (b.at) lbl.push(mono(b.x + b.w / 2, b.y + b.h + 26, b.at, { anchor: "middle", size: 18, ls: 0 }));
}
det.push(hatch(SHELF.x + 4, BOXES[0].y + BOXES[0].h + 1, SHELF.w - 8, 5, 8, -45));
lbl.push(note(SHELF.x + 18, SHELF.y + 36, "the numbers", { size: 27 }));

writePlate("memory", "The cabinet the list keeps walking to", { con, main, det, acc, lbl });
appendKeyed("memory", { fifth: { w: 4.5, items: [rect(FIFTH.x, FIFTH.y, FIFTH.w, FIFTH.h), display(FIFTH.x + FIFTH.w / 2, FIFTH.y + 50, "5", { anchor: "middle", size: 42 })] } });
