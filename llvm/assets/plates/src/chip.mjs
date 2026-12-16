// chip: A CHIP, AND THE ONE THING IT READS. A package seen from above: legs, bond wires, the die
// in the middle with a window, and on its left a mouth with a rail, the only way in. The scenes
// push a line of code (01) and then four bytes (02) along that rail. The window's sum is keyed and
// labelled EXAMPLE: a total of 10 (1 + 2 + 3 + 4) and the next number, 5.
//
//   node assets/plates/src/chip.mjs

import { line, circle, rect, path_, centreLine, hatch, ticks, mono, note, display, writePlate, P, arrowHead } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { MOUTH, PKG, RAIL, WIN } from "./chip-geo.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const X = PKG.x, Y = PKG.y, S = PKG.s, CX = X + S / 2, CY = Y + S / 2, D = 24; // D: the body's thickness

// ---------------------------------------------------------------- construction
// (none of it crosses the window or the rail: things are read there)
con.push(centreLine(X + S - 92, CY, 1590, CY), centreLine(CX, 70, CX, Y + 92), centreLine(CX, Y + S - 92, CX, 862));
con.push(circle(CX, CY, 396));
for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) con.push(line(CX + sx * 218, CY + sy * 218, CX + sx * 356, CY + sy * 356));

// ---------------------------------------------------------------- the package, with its thickness
main.push(rect(X, Y, S, S, 22));
main.push(path_(`M${P(X + S, Y + 24)}L${P(X + S + D, Y + 24 + D * 0.7)}L${P(X + S + D, Y + S + D - 14)}Q${P(X + S + D, Y + S + D)} ${P(X + S + D - 14, Y + S + D)}L${P(X + 24 + D * 0.7, Y + S + D)}L${P(X + 24, Y + S)}`));
det.push(path_(`M${P(X + S - 5, Y + S - 5)}L${P(X + S + D - 5, Y + S + D - 5)}`));
det.push(hatch(X + S + 2, Y + 46, D - 4, S - 46, 7, 60), hatch(X + 46, Y + S + 2, S - 46, D - 4, 7, 30));
det.push(rect(X + 14, Y + 14, S - 28, S - 28, 14));
main.push(circle(X + 48, Y + 48, 13));
det.push(circle(X + 48, Y + 48, 7));
lbl.push(mono(X + S - 30, Y + S - 34, "ARM64", { anchor: "end", size: 25, ls: 5, weight: 600 }));

// ---------------------------------------------------------------- the legs
const N = 13, pitch = (S - 64) / (N - 1);
const at = (i) => 32 + i * pitch;
const legV = (x, y, dir) => path_(`M${P(x - 9, y)}L${P(x - 9, y + dir * 26)}L${P(x - 13, y + dir * 32)}L${P(x - 13, y + dir * 50)}L${P(x + 13, y + dir * 50)}L${P(x + 13, y + dir * 32)}L${P(x + 9, y + dir * 26)}L${P(x + 9, y)}`);
const legH = (x, y, dir) => path_(`M${P(x, y - 9)}L${P(x + dir * 26, y - 9)}L${P(x + dir * 32, y - 13)}L${P(x + dir * 50, y - 13)}L${P(x + dir * 50, y + 13)}L${P(x + dir * 32, y + 13)}L${P(x + dir * 26, y + 9)}L${P(x, y + 9)}`);
for (let i = 0; i < N; i++) {
  main.push(legV(X + at(i), Y, -1), legV(X + at(i) + D * 0.8, Y + S + D, 1), legH(X + S + D, Y + at(i) + D * 0.8, 1));
  if (Y + at(i) < MOUTH.y - 16 || Y + at(i) > MOUTH.y + MOUTH.h + 16) main.push(legH(X, Y + at(i), -1));
  det.push(line(X + at(i) - 13, Y - 41, X + at(i) + 13, Y - 41), line(X + at(i) + D * 0.8 - 13, Y + S + D + 41, X + at(i) + D * 0.8 + 13, Y + S + D + 41), line(X + S + D + 41, Y + at(i) + D * 0.8 - 13, X + S + D + 41, Y + at(i) + D * 0.8 + 13));
}

// ---------------------------------------------------------------- cavity, die, window
const C = 92; // package edge to cavity
main.push(rect(X + C, Y + C, S - 2 * C, S - 2 * C, 8));
det.push(rect(X + C + 9, Y + C + 9, S - 2 * C - 18, S - 2 * C - 18, 5));
const d0 = { x: WIN.x - 26, y: WIN.y - 26, s: WIN.s + 52 };
main.push(rect(d0.x, d0.y, d0.s, d0.s, 4));
// bond wires: from pads round the die out to the legs
const n2 = 13, dp = (d0.s - 28) / (n2 - 1);
for (let i = 0; i < n2; i++) {
  const a = d0.x + 14 + i * dp, b = d0.y + 14 + i * dp, t = at(i);
  det.push(path_(`M${P(a, d0.y - 5)}L${P(a, d0.y - 18)}L${P(X + t, Y + 58)}L${P(X + t, Y + 14)}`));
  if (i < 10) det.push(path_(`M${P(a, d0.y + d0.s + 5)}L${P(a, d0.y + d0.s + 18)}L${P(X + t, Y + S - 58)}L${P(X + t, Y + S - 14)}`));
  if (i < 12) det.push(path_(`M${P(d0.x + d0.s + 5, b)}L${P(d0.x + d0.s + 18, b)}L${P(X + S - 58, Y + t)}L${P(X + S - 14, Y + t)}`));
  if (Y + t < MOUTH.y - 16 || Y + t > MOUTH.y + MOUTH.h + 16) det.push(path_(`M${P(d0.x - 5, b)}L${P(d0.x - 18, b)}L${P(X + 58, Y + t)}L${P(X + 14, Y + t)}`));
  det.push(rect(a - 5, d0.y + 6, 10, 10), rect(a - 5, d0.y + d0.s - 16, 10, 10), rect(d0.x + d0.s - 16, b - 5, 10, 10), rect(d0.x + 6, b - 5, 10, 10));
}
main.push(rect(WIN.x, WIN.y, WIN.s, WIN.s, 3));

// ---------------------------------------------------------------- the mouth and its rail
const m = MOUTH, rt = RAIL.y - RAIL.h / 2, rb = RAIL.y + RAIL.h / 2;
main.push(path_(`M${P(m.x + m.w, m.y)}L${P(m.x + 34, m.y)}L${P(m.x, rt - 16)}L${P(m.x, rt)}M${P(m.x, rb)}L${P(m.x, rb + 16)}L${P(m.x + 34, m.y + m.h)}L${P(m.x + m.w, m.y + m.h)}`));
main.push(line(RAIL.x, rt, m.x + m.w, rt), line(RAIL.x, rb, m.x + m.w, rb));
det.push(hatch(m.x + 40, m.y + 8, m.w - 50, rt - m.y - 16, 8, -45), hatch(m.x + 40, rb + 8, m.w - 50, m.y + m.h - rb - 16, 8, 45));
det.push(line(RAIL.x, rt - 9, m.x - 4, rt - 9), line(RAIL.x, rb + 9, m.x - 4, rb + 9));
det.push(ticks(RAIL.x, rt - 9, m.x - 10, rt - 9, 48, 5, 4, -1), ticks(RAIL.x, rb + 9, m.x - 10, rb + 9, 48, 5, 4, 1));
for (const y of [m.y + 14, m.y + m.h - 14]) det.push(circle(m.x + m.w - 12, y, 4));
det.push(path_(`M${P(m.x + m.w, rt)}L${P(X + C, RAIL.y - 30)}M${P(m.x + m.w, rb)}L${P(X + C, RAIL.y + 30)}M${P(X + C, RAIL.y - 30)}L${P(d0.x, RAIL.y - 30)}M${P(X + C, RAIL.y + 30)}L${P(d0.x, RAIL.y + 30)}`));

writePlate("chip", "A chip, and the one thing it reads", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- the sum in the window
const w = WIN, cw = 104, ch = 74, gx = (w.s - 2 * cw) / 3;
const x1 = w.x + gx, x2 = w.x + 2 * gx + cw, y1 = w.y + 40, mid = w.x + w.s / 2, py = w.y + 152, y3 = w.y + 188;
appendKeyed("chip", {
  feed: { w: 4, items: [path_(`M${P(m.x + m.w + 10, RAIL.y)}L${P(d0.x - 16, RAIL.y)}` + arrowHead(d0.x - 16, RAIL.y, 0, 18))] },
  two: { w: 3, items: [rect(x1, y1, cw, ch, 8), rect(x2, y1, cw, ch, 8), display(x1 + cw / 2, y1 + 55, "10", { anchor: "middle", size: 60 }), display(x2 + cw / 2, y1 + 55, "5", { anchor: "middle", size: 60 }), mono(mid, w.y + 27, "EXAMPLE", { anchor: "middle", size: 17, ls: 4 })] },
  plus: { w: 3, items: [circle(mid, py, 17), path_(`M${P(mid - 8, py)}L${P(mid + 8, py)}M${P(mid, py - 8)}L${P(mid, py + 8)}`), path_(`M${P(x1 + cw / 2, y1 + ch + 4)}L${P(x1 + cw / 2, py)}L${P(mid - 20, py)}M${P(x2 + cw / 2, y1 + ch + 4)}L${P(x2 + cw / 2, py)}L${P(mid + 20, py)}`)] },
  sum: { w: 3, items: [rect(mid - cw / 2, y3 - 2, cw, ch - 8, 8), display(mid, y3 + 50, "15", { anchor: "middle", size: 60 })] },
});
