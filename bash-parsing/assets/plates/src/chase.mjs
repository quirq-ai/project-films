// chase: THE SHAPE. The iron frame a printer locks type in: one compartment round the first
// command, one round the second, hinged at the two ampersands. The wedges that lock it are keyed
// (K-lock). chase-49 is the same frame for the mended line, which is two characters longer.
//
//   node assets/plates/src/chase.mjs

import { line, circle, rect, path_, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { left, right, onScreen } from "./stage-geo.mjs";

const IN = 4, BAR = 14, T = 280, B = 352; // the gap round the type, the iron, the type's top and foot

function chase(id, title, grow) {
  const con = [], main = [], det = [], acc = [], lbl = [];
  const rooms = [[left(0) - grow, right(32) + grow], [left(37) + grow, right(46) + grow]];
  const lock = [];
  for (const [x0, x1] of rooms) {
    const a = x0 - IN, b = x1 + IN;
    // the iron: filled, so that it stands in front of the ledge
    con.push(`<path class="F" d="M${a - BAR},${T - BAR}H${b + BAR}V${B + BAR}H${a - BAR}ZM${a},${T}V${B}H${b}V${T}Z"/>`);
    main.push(rect(a - BAR, T - BAR, b - a + BAR * 2, B - T + BAR * 2, 4));
    main.push(rect(a, T, b - a, B - T, 1));
    // mitred corners and their screws
    for (const [cx, cy, sx, sy] of [[a, T, -1, -1], [b, T, 1, -1], [a, B, -1, 1], [b, B, 1, 1]]) {
      det.push(line(cx, cy, cx + sx * BAR, cy + sy * BAR));
      det.push(circle(cx + sx * 7 - sx * 18, cy + sy * 7, 3));
    }
    // the shaded sides: the foot and the right
    let d = "";
    for (let x = a + 24; x < b - 22; x += 8) d += `M${x},${B + BAR - 2}L${x + 6},${B + 3}`;
    det.push(path_(d));
    // the wedges in the top bar: one for every 340 px of type
    const n = Math.max(1, Math.round((b - a) / 360));
    for (let i = 0; i < n; i++) {
      const c = a + ((b - a) * (i + 0.5)) / n;
      det.push(rect(c - 34, T - BAR + 3, 68, BAR - 6, 1.5));
      lock.push(path_(`M${c - 24},${T - BAR + 3}L${c + 24},${T - BAR + 3}L${c + 16},${T - 3}L${c - 16},${T - 3}Z`), circle(c, T - BAR / 2, 2));
    }
  }
  // the hinge: two arms, above and below the ampersands, with a pin each
  const h0 = rooms[0][1] + IN + BAR, h1 = rooms[1][0] - IN - BAR, hm = (h0 + h1) / 2;
  for (const y of [T - BAR, B]) {
    con.push(`<path class="F" d="M${h0},${y}H${h1}V${y + BAR}H${h0}Z"/>`);
    main.push(path_(`M${h0},${y + 2}L${hm - 9},${y + 2}M${h0},${y + BAR - 2}L${hm - 9},${y + BAR - 2}M${hm + 9},${y + 2}L${h1},${y + 2}M${hm + 9},${y + BAR - 2}L${h1},${y + BAR - 2}`));
    main.push(circle(hm, y + BAR / 2, 10));
    det.push(circle(hm, y + BAR / 2, 3.4));
    det.push(line(h0 + 10, y + 5, h0 + 10, y + BAR - 5), line(h1 - 10, y + 5, h1 - 10, y + BAR - 5));
  }
  writePlate(id, title, { con, main, det, acc, lbl });
  appendKeyed(id, { lock: { w: 2, items: lock } });
  onScreen(id);
}

chase("chase", "The shape: one iron frame, two compartments, hinged at the ampersands", 0);
chase("chase-49", "The same frame, two pieces of type longer", 34);
