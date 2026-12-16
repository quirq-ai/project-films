// ask: many workers, one table. Four halls (the same three workers as in the day plate, one hall a
// server) over one table of jobs. A worker's line runs down beside the table and hops over every
// row that is already held. Then the lab's run as two grids of 300 jobs: a mark for each time a job
// was taken, with Coder's rule and without it (lab/out.txt, step 3, run 1 of each).
//
//   node assets/plates/src/ask.mjs

import { line, path_, rect, mono, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { space, filled, SHEET, worker, badge } from "./parts.mjs";
import { OFF, FLOOR, S, HALL, BAYS, TB, rowTop, ASK, SLOT, GRID } from "./ask-geo.mjs";

const X = (x) => Math.round((x - OFF[0]) * 10) / 10, Y = (y) => Math.round((y - OFF[1]) * 10) / 10;
const K = {};
const add = (key, w, items) => { K[key] = { w, items }; };

// ---------------------------------------------------------------- four servers, three workers each
const hall = [], halld = [], crew = [], crewd = [];
HALL.forEach((hx) => {
  const a = space(X(hx), Y(FLOOR), S);
  hall.push(
    a.path("M0 -147V-196L180 -147V-196L360 -147V-196L540 -147"),
    a.path("M0 -138H564V-147H540M0 -138V-147"),
    a.path("M0 -138V0M12 -138V0M538 -138V0M550 -138V0"),
    a.path("M-8 0H558M-8 10H558M-8 0V10M558 0V10"),
  );
  halld.push(
    ...[0, 1, 2].map((i) => a.path(Array.from({ length: 6 }, (_, j) => { const u = 24 + j * 26; return `M${i * 180 + u} ${-196 + (49 * u) / 180 + 3}V-141`; }).join(""))),
    a.hatch(1.5, -136, 9, 134, 8), a.hatch(539.5, -136, 9, 134, 8), a.hatch(-8, 1.5, 566, 7, 14),
  );
});
let n = 0;
HALL.forEach((hx, h) => BAYS.forEach((bx, b) => {
  n++;
  const w = worker(X(hx + bx), Y(FLOOR) - 52 * S, S);
  crew.push(...w.bench, ...w.body, ...w.head, ...w.lamp);
  crewd.push(...w.benchDet, ...w.bodyDet);
  add(`lit${n}`, 1, [...w.cone, ...w.bulb]);
}));
// the cones go behind the workers
add("hall", 1.8, hall); add("halld", 0.9, halld); add("crew", 1.7, crew); add("crewd", 0.8, crewd);

// ---------------------------------------------------------------- one table of jobs
const tx = X(TB.x), ty = Y(TB.y), th = TB.head + TB.row * TB.n;
add("tbl", 2, [filled(rect(tx, ty, TB.w, th, 5), SHEET), line(tx, ty + TB.head, tx + TB.w, ty + TB.head), mono(tx + 18, ty + 29, "provisioner_jobs", { size: 21, ls: 0.4, weight: 600 })]);
add("tbld", 1, [path_(Array.from({ length: TB.n - 1 }, (_, i) => `M${tx},${Y(rowTop(i + 1))}H${tx + TB.w}`).join(""))]);
const dashBox = (x, y, w, h) => {
  let o = "";
  for (let t = 0; t < w; t += 9) o += `M${x + t},${y}H${x + Math.min(w, t + 5)}M${x + t},${y + h}H${x + Math.min(w, t + 5)}`;
  for (let t = 4; t < h; t += 9) o += `M${x},${y + t}V${y + Math.min(h, t + 5)}M${x + w},${y + t}V${y + Math.min(h, t + 5)}`;
  return path_(o);
};
for (let i = 0; i < TB.n; i++) {
  const y = Y(rowTop(i));
  add(`slot${i}`, 1.4, [dashBox(X(SLOT.x) - 18, y + 10, 36, 36)]);
  const l = [92, 116, 78, 104, 88, 110][i];
  add(`job${i}`, 6, [path_(`M${tx + 76},${y + 28}H${tx + 76 + l * 0.45}M${tx + 88 + l * 0.45},${y + 28}H${tx + 76 + l + 12}`)]);
  add(`p${i}`, 1, [mono(tx + TB.w - 18, y + 35, "pending", { anchor: "end", size: 21, ls: 0 })]);
}
ASK.forEach((a, j) => {
  const y = Y(rowTop(a.row)), r = TB.row / 2, lx = X(a.lane), edge = a.side < 0 ? tx : tx + TB.w;
  add(`h${j}`, 2.6, [rect(tx + 4, y + 4, TB.w - 8, TB.row - 8, 5)]);
  add(`held${j}`, 1, [mono(tx + TB.w - 18, y + 35, "held", { anchor: "end", size: 21, ls: 0, weight: 600 })]);
  add(`m${j}`, 1, badge(X(SLOT.x), y + SLOT.dy, 1.36));
  // the way down to the table, then the hops
  let d = `M${X(a.from)},${Y(FLOOR + 8)}V${Y(a.turn)}H${lx}V${a.row ? Y(rowTop(0)) : y + r}`;
  if (!a.row) d += `H${edge}`;
  add(`way${j}`, 2.6, [path_(d)]);
  if (a.row) {
    let o = `M${lx},${Y(rowTop(0))}`;
    for (let i = 0; i < a.row; i++) o += `A${r},${r} 0 0 ${a.side < 0 ? 0 : 1} ${lx},${Y(rowTop(i + 1))}`;
    add(`hop${j}`, 2.6, [path_(o + `V${y + r}H${edge}`)]);
  }
});

// ---------------------------------------------------------------- the run: 300 jobs, twice
const g = GRID, gy = Y(g.y);
const cells = (x0) => [
  path_(Array.from({ length: g.rows + 1 }, (_, i) => `M${X(x0)},${gy + i * g.cell}h${g.cols * g.cell}`).join("")),
  path_(Array.from({ length: g.cols + 1 }, (_, i) => `M${X(x0) + i * g.cell},${gy}v${g.rows * g.cell}`).join("")),
];
add("gA", 1, cells(g.xa)); add("gB", 1, cells(g.xb));
const c = g.cell / 2;
for (let r = 0; r < g.rows; r++) {
  add(`a${r}`, 2.6, [path_(Array.from({ length: g.cols }, (_, i) => `M${X(g.xa) + i * g.cell + c - 1.5},${gy + r * g.cell + c + 8}l3,-16`).join(""))]);
}
// run 1 without the rule: 720 asks gave out 149 jobs. Drawn evenly: 124 jobs five times, 25 four times.
const JOBS = 149, four = (i) => i % 6 === 2;
let marks = 0;
for (let p = 0; p < 5; p++) for (let r = 0; r < 6; r++) {
  let o = "";
  for (let i = 0; i < g.cols; i++) {
    const id = r * g.cols + i;
    if (id >= JOBS || (p === 4 && four(id))) continue;
    const x = X(g.xb) + i * g.cell + c, y = gy + r * g.cell + c;
    o += p < 4 ? `M${x - 8.5 + p * 5},${y + 8}l2,-16` : `M${x - 11.5},${y + 5}l22,-10`;
    marks++;
  }
  add(`b${p}${r}`, 2.1, [path_(o)]);
}
if (marks !== 720) throw new Error(`ask plate: ${marks} marks, the run had 720`);

writePlate("ask", "Many workers, one table: each hops over the rows that are held", { con: [], main: [], det: [], acc: [], lbl: [] });
appendKeyed("ask", K);
