// edge: THE EDGE IS A CONTOUR. The arrival minutes around the ignition (patch.mjs, read off
// the live app) with the edge at three minutes drawn as contours of those numbers, the way
// src/contour.js:1-5 reads the perimeter: 60 min (15:00), 120 min (16:00), 240 min (18:00).
// Keyed: the numbers (K-n), one group per contour with its time and legend row (K-c1..c3).
//
//   node assets/plates/src/edge.mjs

import { line, circle, rect, path_, register, mono, writePlate, P, W, H } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { PATCH, IG } from "./patch.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const Q = { x: 40, y: 80, s: 120 };
const R = PATCH.length, C = PATCH[0].length;
const X = (c) => Q.x + (c + 0.5) * Q.s, Y = (r) => Q.y + (r + 0.5) * Q.s;
main.push(rect(Q.x, Q.y, C * Q.s, R * Q.s));
for (let c = 1; c < C; c++) con.push(line(Q.x + c * Q.s, Q.y, Q.x + c * Q.s, Q.y + R * Q.s));
for (let r = 1; r < R; r++) con.push(line(Q.x, Q.y + r * Q.s, Q.x + C * Q.s, Q.y + r * Q.s));
lbl.push(mono(Q.x, 46, "EARLIEST MINUTE, AFTER 14:00", { size: 30, ls: 5 }));
writePlate("edge", "The edge at any minute is a contour of the arrival minutes", { con, main, det, acc, lbl });

const groups = {};
const nums = [];
for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
  if (r === IG.r && c === IG.c) nums.push(circle(X(c), Y(r), 42));
  nums.push(mono(X(c), Y(r) + 14, String(PATCH[r][c]), { anchor: "middle", size: 40, ls: 0 }));
}
groups.n = { w: 2.4, items: nums };

// legend column, right of the patch
const LX = Q.x + C * Q.s + 60;

// The edge at a minute, cell by cell: the boundary between the cells the fire has reached by
// then (arrival at or under the minute) and the rest. It runs along cell edges, so it never
// covers a number. In every row here the reached cells are one run to the right.
function stair(level) {
  const b = PATCH.map((row) => {
    let c = C;
    while (c > 0 && row[c - 1] <= level) c--;
    return c;
  });
  const pts = [];
  let xp = null;
  for (let r = 0; r < R; r++) {
    if (b[r] === 0) continue;
    const xb = Q.x + b[r] * Q.s, yt = Q.y + r * Q.s;
    if (!pts.length) {
      if (r > 0) pts.push([Q.x, yt]);
      pts.push([xb, yt]);
    } else if (xb !== xp) pts.push([xb, yt]);
    pts.push([xb, yt + Q.s]);
    xp = xb;
  }
  return pts;
}

const levels = [[60, "15:00"], [120, "16:00"], [240, "18:00"]];
levels.forEach(([lv, time], i) => {
  const pts = stair(lv);
  const end = pts[pts.length - 1];
  const items = [path_(pts.map(([x, y], j) => `${j ? "L" : "M"}${P(x, y)}`).join(""))];
  // time labels under the patch, spread so the three do not run together: left of the
  // earliest line's end, under the middle one, right of the last
  const anchor = ["start", "middle", "end"][i], dx = [14, 0, -14][i];
  items.push(path_(`M${P(end[0], end[1])}L${P(end[0], end[1] + 26)}`));
  items.push(mono(end[0] + dx, end[1] + (i === 1 ? 66 : 34), time, { anchor, size: 34, ls: 1 }));
  items.push(mono(LX, 420 + i * 66, `${lv} MIN → ${time}`, { size: 34, ls: 1 }));
  groups["c" + (i + 1)] = { w: 4.4, items };
});
appendKeyed("edge", groups);
