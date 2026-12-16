// crane: the building starts. Your worker sits in the cab of a tower crane and reads the template;
// the crane is Terraform, a program of its own. It lowers a container onto the plot and the disk
// goes under the ground, where everything that is kept is kept. The answer runs down from the cab
// to the row in the database. Numbers are screen pixels; the plate is mounted at (160, 108).
//
//   node assets/plates/src/crane.mjs

import { line, path_, rect, mono, circle, hatch, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { filled, SHEET, PAPER, worker, container, plot, BOX, EYE } from "./parts.mjs";
import { GY, MAST, JIB, BX, BS, HOOK, DISK, TBL } from "./crane-geo.mjs";

const X = (x) => Math.round((x - 160) * 10) / 10, Y = (y) => Math.round((y - 108) * 10) / 10;
const p = (d) => path_(d.replace(/([MLHV])(-?[\d.]+)(?:,(-?[\d.]+))?/g, (m, c, a, b) => (c === "H" ? `H${X(+a)}` : c === "V" ? `V${Y(+a)}` : `${c}${X(+a)},${Y(+b)}`)));
const K = {};
const add = (key, w, items) => { K[key] = { w, items }; };

// ---------------------------------------------------------------- the ground
add("ground", 2, [p(`M830,${GY}H1812`)]);
let t = "";
for (let x = 836; x < 1800; x += 14) if (x < DISK.x - 16 || x > DISK.x + 10) t += `M${x + 9},${GY + 2}L${x},${GY + 12}`;
add("groundd", 1, [p(t)]);

// ---------------------------------------------------------------- the crane
const [ml, mr] = MAST, top = JIB.y + 12;
add("mast", 2.1, [p(`M${ml},${GY - 20}V${top}`), p(`M${mr},${GY - 20}V${top}`), filled(rect(X(ml - 30), Y(GY - 20), mr - ml + 60, 20, 2), PAPER), p(`M${ml - 6},${top}H${mr + 6}L${mr + 2},${JIB.y}H${ml - 2}L${ml - 6},${top}`)]);
let br = "";
const n = 8, step = (GY - 20 - top) / n;
for (let i = 0; i < n; i++) { const y0 = top + i * step, y1 = y0 + step; br += `M${ml},${y0}L${mr},${y1}M${mr},${y0}L${ml},${y1}M${ml},${y1}H${mr}`; }
add("mastd", 1, [p(br), hatch(X(ml - 29), Y(GY - 19), mr - ml + 58, 18, 9)]);
const apex = [(ml + mr) / 2, JIB.y - 60];
add("jib", 2.1, [
  p(`M${mr},${JIB.y}H${JIB.x1}L${JIB.x1 - 22},${JIB.y - JIB.h}H${mr}`),
  p(`M${ml},${JIB.y}H${JIB.x0}V${JIB.y - JIB.h}H${ml}`),
  p(`M${ml},${JIB.y}L${apex[0]},${apex[1]}L${mr},${JIB.y}`),
  filled(rect(X(JIB.x0 - 4), Y(JIB.y - JIB.h - 4), 46, 44, 2), PAPER),
]);
let lat = "", up = true;
for (let x = mr; x < JIB.x1 - 30; x += 26) { lat += up ? `M${x},${JIB.y}L${x + 26},${JIB.y - JIB.h}` : `M${x},${JIB.y - JIB.h}L${x + 26},${JIB.y}`; up = !up; }
for (let x = JIB.x0 + 42; x < ml - 10; x += 26) { lat += up ? `M${x},${JIB.y}L${x + 26},${JIB.y - JIB.h}` : `M${x},${JIB.y - JIB.h}L${x + 26},${JIB.y}`; up = !up; }
add("jibd", 1, [p(lat), p(`M${apex[0]},${apex[1]}L1420,${JIB.y - JIB.h}M${apex[0]},${apex[1]}L${JIB.x0 + 20},${JIB.y - JIB.h}`), hatch(X(JIB.x0 - 3), Y(JIB.y - JIB.h - 3), 44, 42, 8)]);
// its name, on a board that stands on the jib
add("sign", 2, [filled(rect(X(1124), Y(JIB.y - JIB.h - 50), 262, 46, 3), SHEET), p(`M1146,${JIB.y - JIB.h - 4}V${JIB.y - JIB.h}M1364,${JIB.y - JIB.h - 4}V${JIB.y - JIB.h}`)]);
add("signt", 1, [mono(X(1255), Y(JIB.y - JIB.h - 18), "TERRAFORM", { anchor: "middle", size: 27, ls: 5, weight: 600 })]);

// ---------------------------------------------------------------- the cab, and your worker in it
const c0 = 928, c1 = ml - 4, cy = JIB.y + 12, ch = 98;
add("cabfill", 0, [`<path d="M${X(c0 + 14)},${Y(cy)}L${X(c1)},${Y(cy)}L${X(c1)},${Y(cy + ch)}L${X(c0)},${Y(cy + ch)}Z" stroke="none" fill="currentColor" class="tint"/>`]);
add("cab", 2.1, [p(`M${c0 + 14},${cy}H${c1}V${cy + ch}H${c0}L${c0 + 14},${cy}`), p(`M${c0 - 6},${cy + ch}H${c1}`), p(`M${c0 + 30},${JIB.y}V${cy}M${c1 - 14},${JIB.y}V${cy}`)]);
const w = worker(X((c0 + c1) / 2 + 8), Y(cy + ch), 0.98);
add("crew", 2, [...w.body, ...w.head]); add("crewd", 1, w.bodyDet);
// the template in its hands, and the lines that enlarge it
const sx = c0 + 8, sy = cy + ch - 34;
add("sheet", 1.8, [filled(rect(X(sx), Y(sy), 34, 26, 1.5), SHEET), p(`M${sx + 6},${sy + 8}H${sx + 26}M${sx + 6},${sy + 14}H${sx + 20}M${sx + 6},${sy + 20}H${sx + 24}`)]);
add("zoom", 1.6, [p(`M${sx},${sy}L${TBL.x + TBL.w + 2},214`), p(`M${sx},${sy + 26}L${TBL.x + TBL.w + 2},${626}`)]);

// ---------------------------------------------------------------- what hangs from it
const [hx, hy] = HOOK;
add("trol", 2, [filled(rect(X(hx - 24), Y(JIB.y - 4), 48, 13, 2), PAPER), circle(X(hx - 14), Y(JIB.y - 5), 3.6), circle(X(hx + 14), Y(JIB.y - 5), 3.6)]);
add("rope", 1.8, [p(`M${hx},${JIB.y + 9}V${hy - 26}`)]);
add("hook", 2, [filled(rect(X(hx - 9), Y(hy - 26), 18, 14, 2), PAPER), path_(`M${X(hx)},${Y(hy - 12)}V${Y(hy - 8)}A7,7 0 1 1 ${X(hx - 7)},${Y(hy - 1)}`)]);

// ---------------------------------------------------------------- the plot and your workspace
const pl = plot(X(BX), Y(GY), BS);
add("plot", 1.5, pl.outline); add("pegs", 1.8, pl.pegs);
const b = container(X(BX), Y(GY), BS);
add("box", 2.2, b.main); add("boxd", 1, b.det); add("win", 2, b.win); add("eye", 2, b.eye);
const [wx, wy, ww, wh] = BOX.win;
add("winfill", 0, [`<rect x="${X(BX + (wx + 5) * BS)}" y="${Y(GY + (wy + 5) * BS)}" width="${(ww - 10) * BS}" height="${(wh - 10) * BS}" rx="4" stroke="none" fill="currentColor" class="tint"/>`]);
add("prompt", 1, [mono(X(BX + (wx + 17) * BS), Y(GY + (wy + 43) * BS), ">_", { size: 40, ls: 0, weight: 600 })]);

// ---------------------------------------------------------------- the disk, under the ground
const { x: dx, y: dy, rx, ry, h } = DISK;
add("cable", 1.8, [p(`M${dx - 7},${GY + 2}V${dy - ry + 1}M${dx + 7},${GY + 2}V${dy - ry + 1}`)]);
add("disk", 2.2, [
  filled(path_(`M${X(dx - rx)},${Y(dy)}V${Y(dy + h)}A${rx},${ry} 0 0 0 ${X(dx + rx)},${Y(dy + h)}V${Y(dy)}`), PAPER),
  filled(`<ellipse cx="${X(dx)}" cy="${Y(dy)}" rx="${rx}" ry="${ry}"/>`, PAPER),
]);
add("diskd", 1, [
  path_(`M${X(dx - rx)},${Y(dy + h / 3)}A${rx},${ry} 0 0 0 ${X(dx + rx)},${Y(dy + h / 3)}M${X(dx - rx)},${Y(dy + (2 * h) / 3)}A${rx},${ry} 0 0 0 ${X(dx + rx)},${Y(dy + (2 * h) / 3)}`),
  `<ellipse cx="${X(dx)}" cy="${Y(dy)}" rx="${rx * 0.32}" ry="${ry * 0.32}"/>`, `<ellipse cx="${X(dx)}" cy="${Y(dy)}" rx="${rx * 0.72}" ry="${ry * 0.72}"/>`,
]);

// ---------------------------------------------------------------- the row it goes back to
const T = TBL, r0 = T.y + T.head, r1 = r0 + T.cols, mid = r1 + T.row / 2;
add("tbl", 2, [filled(rect(X(T.x), Y(T.y), T.w, T.head + T.cols + T.row, 5), SHEET), p(`M${T.x},${r0}H${T.x + T.w}`), mono(X(T.x + 20), Y(T.y + 28), "workspace_builds", { size: 21, ls: 0.4, weight: 600 })]);
add("cols", 1, [mono(X(T.x + 20), Y(r0 + 21), "build_number", { size: 16, ls: 0 }), mono(X(T.x + 200), Y(r0 + 21), "transition", { size: 16, ls: 0 }), mono(X(T.x + T.w - 22), Y(r0 + 21), "deadline", { size: 16, ls: 0, anchor: "end" })]);
add("row", 2.4, [filled(rect(X(T.x + 5), Y(r1 + 3), T.w - 10, T.row - 8, 5), SHEET), mono(X(T.x + 20), Y(mid + 8), "1", { size: 25, ls: 0, weight: 500 }), mono(X(T.x + 200), Y(mid + 8), "start", { size: 25, ls: 0, weight: 500 })]);
add("stop", 1, [mono(X(T.x + T.w - 22), Y(mid + 8), "17:00:00", { size: 25, ls: 0, weight: 600, anchor: "end" })]);
add("back", 2.8, [p(`M${c0 + 54},${cy + ch + 4}V${mid}H${T.x + T.w + 4}M${T.x + T.w + 17},${mid - 8}L${T.x + T.w + 4},${mid}L${T.x + T.w + 17},${mid + 8}`)]);

writePlate("crane", "The building: your worker, the crane called Terraform, a container and its disk", { con: [], main: [], det: [], acc: [], lbl: [] });
appendKeyed("crane", K);
