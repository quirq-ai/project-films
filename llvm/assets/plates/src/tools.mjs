// tools: ONE WALL OF TOOLS FOR EVERY LIST. Six hand tools on a pegboard, each with the name of a
// real pass of this run: a saw that splits (SROA), a plane that smooths (SimplifyCFG), a clamp that
// joins (InstCombine), a glass that finds twins (GVN), shears that cut off (ADCE) and a pen with
// four nibs (LoopVectorize). One bus runs from the wall to all three lists; the frame is keyed.
// Two chips that know none of the list's steps stand where the wall will be, for the first beat.
//
//   node assets/plates/src/tools.mjs

import { circle, ellipse, hatch, line, rect, path_, mono, note, display, writePlate, P, arrowHead, r1 } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { CELL, FRAME, ROWS, SHEET, TOOLS, WALL } from "./tools-geo.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];

// ---------------------------------------------------------------- the pegboard: its holes
const dot = (x, y, r) => `M${P(x - r, y)}A${r} ${r} 0 1 1 ${P(x + r, y)}A${r} ${r} 0 1 1 ${P(x - r, y)}`;
const STEP = 27.8;
for (let y = WALL.y - 6; y <= WALL.y + WALL.h + 2; y += STEP) {
  let d = "";
  for (let x = WALL.x; x <= WALL.x + WALL.w + 1; x += STEP) d += dot(x, y, 1.5);
  con.push(path_(d));
}
writePlate("tools", "One wall of tools for every list", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- the six tools, 220 x 108 each
const tool = [
  // a saw
  (o) => {
    const t = (x, y) => P(o.x + x, o.y + y);
    let teeth = "";
    for (let i = 0; i < 17; i++) { const x = 150 - i * 8.6, y = 82 - i * 1.05; teeth += `L${t(x - 4.3, y + 8)}L${t(x - 8.6, y - 1.05)}`; }
    return {
      m: [path_(`M${t(3, 44)}L${t(150, 20)}L${t(150, 82)}${teeth}L${t(3, 44)}Z`),
        path_(`M${t(150, 12)}C${t(170, 0)} ${t(200, 4)} ${t(214, 16)}C${t(222, 24)} ${t(206, 44)} ${t(208, 58)}C${t(210, 72)} ${t(222, 84)} ${t(210, 94)}C${t(196, 102)} ${t(172, 92)} ${t(150, 94)}Z`),
        path_(`M${t(168, 32)}C${t(180, 24)} ${t(194, 28)} ${t(192, 42)}C${t(190, 56)} ${t(196, 64)} ${t(188, 72)}C${t(180, 78)} ${t(168, 72)} ${t(168, 62)}Z`)],
      d: [path_(`M${t(12, 50)}L${t(150, 29)}`), circle(o.x + 157, o.y + 24, 3), circle(o.x + 157, o.y + 82, 3), circle(o.x + 157, o.y + 53, 3), hatch(o.x + 92, o.y + 36, 52, 38, 7, -58), path_(`M${t(204, 16)}Q${t(196, 34)} ${t(199, 56)}Q${t(201, 74)} ${t(208, 86)}`)],
    };
  },
  // a plane, with its shaving
  (o) => {
    const t = (x, y) => P(o.x + x, o.y + y);
    return {
      m: [path_(`M${t(4, 80)}L${t(8, 72)}L${t(206, 72)}L${t(216, 80)}L${t(216, 100)}L${t(0, 100)}L${t(0, 86)}Z`),
        path_(`M${t(34, 72)}L${t(39, 56)}C${t(26, 50)} ${t(24, 28)} ${t(46, 26)}C${t(68, 28)} ${t(66, 50)} ${t(53, 56)}L${t(58, 72)}`),
        path_(`M${t(98, 72)}L${t(128, 10)}L${t(142, 16)}L${t(116, 72)}`),
        path_(`M${t(152, 72)}C${t(160, 54)} ${t(142, 40)} ${t(148, 26)}C${t(152, 14)} ${t(172, 14)} ${t(176, 26)}C${t(180, 42)} ${t(176, 56)} ${t(192, 72)}`),
        path_(`M${t(96, 72)}C${t(84, 62)} ${t(88, 44)} ${t(100, 44)}C${t(112, 45)} ${t(110, 60)} ${t(100, 58)}C${t(94, 56)} ${t(96, 50)} ${t(101, 51)}`)],
      d: [path_(`M${t(0, 92)}L${t(216, 92)}`), hatch(o.x + 4, o.y + 93, 208, 6, 7, -45), path_(`M${t(122, 26)}L${t(135, 32)}`), path_(`M${t(38, 34)}Q${t(32, 40)} ${t(36, 48)}M${t(158, 26)}Q${t(162, 44)} ${t(170, 64)}`), hatch(o.x + 120, o.y + 74, 78, 16, 8, 30)],
    };
  },
  // a clamp pressing two blocks into one
  (o) => {
    const t = (x, y) => P(o.x + x, o.y + y);
    return {
      m: [path_(`M${t(14, 98)}L${t(14, 26)}Q${t(14, 8)} ${t(32, 8)}L${t(140, 8)}Q${t(158, 8)} ${t(158, 26)}L${t(158, 98)}L${t(138, 98)}L${t(138, 38)}Q${t(138, 28)} ${t(128, 28)}L${t(44, 28)}Q${t(34, 28)} ${t(34, 38)}L${t(34, 98)}Z`),
        rect(o.x + 34, o.y + 68, 8, 26), rect(o.x + 42, o.y + 60, 24, 42), rect(o.x + 66, o.y + 60, 24, 42), rect(o.x + 90, o.y + 66, 9, 30),
        path_(`M${t(99, 75)}L${t(138, 75)}M${t(99, 87)}L${t(138, 87)}M${t(158, 75)}L${t(200, 75)}L${t(200, 87)}L${t(158, 87)}`), path_(`M${t(206, 56)}L${t(206, 106)}`), circle(o.x + 206, o.y + 52, 4.5), circle(o.x + 206, o.y + 110, 4.5)],
      d: [hatch(o.x + 44, o.y + 62, 20, 38, 7, 45), hatch(o.x + 68, o.y + 62, 20, 38, 7, -45), path_([104, 112, 120, 128, 166, 174, 182, 190].map((x) => `M${t(x, 75)}L${t(x + 5, 87)}`).join("")), path_(`M${t(22, 94)}L${t(22, 28)}Q${t(22, 16)} ${t(34, 16)}L${t(138, 16)}Q${t(150, 16)} ${t(150, 28)}L${t(150, 94)}`)],
    };
  },
  // a glass over two things that are the same
  (o) => {
    const t = (x, y) => P(o.x + x, o.y + y);
    return {
      m: [circle(o.x + 58, o.y + 54, 50), rect(o.x + 33, o.y + 34, 20, 34, 3), rect(o.x + 63, o.y + 34, 20, 34, 3),
        path_(`M${t(106, 66)}L${t(122, 70)}L${t(119, 84)}L${t(102, 79)}`), path_(`M${t(123, 66)}L${t(206, 84)}C${t(220, 88)} ${t(216, 108)} ${t(202, 105)}L${t(119, 88)}Z`)],
      d: [circle(o.x + 58, o.y + 54, 42), path_(`M${t(37, 44)}L${t(49, 44)}M${t(37, 51)}L${t(49, 51)}M${t(37, 58)}L${t(45, 58)}M${t(67, 44)}L${t(79, 44)}M${t(67, 51)}L${t(79, 51)}M${t(67, 58)}L${t(75, 58)}`), path_(`M${t(24, 40)}Q${t(30, 26)} ${t(44, 20)}`), hatch(o.x + 130, o.y + 78, 70, 16, 8, 60)],
    };
  },
  // shears
  (o) => {
    const t = (x, y) => P(o.x + x, o.y + y);
    return {
      m: [path_(`M${t(4, 22)}L${t(100, 42)}L${t(146, 72)}L${t(138, 82)}L${t(90, 62)}Z`), path_(`M${t(4, 86)}L${t(90, 46)}L${t(138, 26)}L${t(146, 36)}L${t(100, 66)}Z`),
        ellipse(o.x + 178, o.y + 86, 38, 21), ellipse(o.x + 178, o.y + 86, 28, 12), ellipse(o.x + 178, o.y + 22, 38, 21), ellipse(o.x + 178, o.y + 22, 28, 12), circle(o.x + 102, o.y + 54, 6)],
      d: [path_(`M${t(14, 27)}L${t(90, 52)}M${t(14, 81)}L${t(90, 56)}`), hatch(o.x + 40, o.y + 35, 40, 12, 6, 70), hatch(o.x + 40, o.y + 61, 40, 12, 6, -70), circle(o.x + 102, o.y + 54, 2.4)],
    };
  },
  // a pen with four nibs: four lines in one stroke
  (o) => {
    const t = (x, y) => P(o.x + x, o.y + y), ys = [18, 42, 66, 90];
    return {
      m: [rect(o.x + 116, o.y + 4, 16, 100, 5), path_(`M${t(132, 46)}L${t(146, 46)}L${t(152, 41)}L${t(208, 44)}Q${t(220, 54)} ${t(208, 64)}L${t(152, 67)}L${t(146, 62)}L${t(132, 62)}`),
        ...ys.map((y) => path_(`M${t(116, y - 7)}L${t(98, y - 7)}L${t(80, y)}L${t(98, y + 7)}L${t(116, y + 7)}`)), ...ys.map((y) => path_(`M${t(74, y)}L${t(2, y)}`))],
      d: [...ys.map((y) => path_(`M${t(80, y)}L${t(106, y)}`)), hatch(o.x + 154, o.y + 46, 52, 16, 7, 60), path_(`M${t(124, 10)}L${t(124, 98)}`)],
    };
  },
];
const groups = {};
TOOLS.forEach(([name, what], i) => {
  const cx = WALL.x + (i % 2) * CELL.w + CELL.w / 2, y = WALL.y + Math.floor(i / 2) * CELL.h;
  const o = { x: cx - 110, y }, { m, d } = tool[i](o);
  groups["t" + i] = { w: 2.8, items: [...m, mono(cx, y + 140, name, { anchor: "middle", size: 22, ls: 1, weight: 600 }), note(cx, y + 170, what, { anchor: "middle", size: 27 })] };
  groups["u" + i] = { w: 1.3, items: d };
});
// one wall, three lists
const bx = (SHEET.x + SHEET.w + WALL.x) / 2 + 10, sx = SHEET.x + SHEET.w + 9, my = ROWS.map((r) => r.y + r.h / 2);
groups.bus = { w: 3.4, items: [path_(`M${P(WALL.x - 14, my[1])}L${P(bx, my[1])}`), path_(`M${P(bx, my[1])}L${P(bx, my[0])}L${P(sx, my[0])}${arrowHead(sx, my[0], Math.PI, 13)}`), path_(`M${P(bx, my[1])}L${P(sx, my[1])}${arrowHead(sx, my[1], Math.PI, 13)}`), path_(`M${P(bx, my[1])}L${P(bx, my[2])}L${P(sx, my[2])}${arrowHead(sx, my[2], Math.PI, 13)}`)] };
// the frame and its name
const F = FRAME, gap = { a: 370, b: 676 };
groups.frame = { w: 4, items: [path_(`M${P(gap.b, F.y)}L${P(F.r - 18, F.y)}Q${P(F.r, F.y)} ${P(F.r, F.y + 18)}L${P(F.r, F.b - 18)}Q${P(F.r, F.b)} ${P(F.r - 18, F.b)}L${P(F.x + 18, F.b)}Q${P(F.x, F.b)} ${P(F.x, F.b - 18)}L${P(F.x, F.y + 18)}Q${P(F.x, F.y)} ${P(F.x + 18, F.y)}L${P(gap.a, F.y)}`), display((gap.a + gap.b) / 2, F.y + 46, "LLVM", { anchor: "middle", size: 138 })] };
// ---------------------------------------------------------------- two real chips, for the first beat
const chip = (cx, cy, s, name) => {
  const x = cx - s / 2, y = cy - s / 2, n = 9, at = (i) => 24 + (i * (s - 48)) / (n - 1), m = [], d = [];
  m.push(rect(x, y, s, s, 14), rect(x + s * 0.2, y + s * 0.2, s * 0.6, s * 0.6, 5), circle(x + 24, y + 24, 7));
  d.push(rect(x + 9, y + 9, s - 18, s - 18, 9), rect(x + s * 0.2 + 8, y + s * 0.2 + 8, s * 0.6 - 16, s * 0.6 - 16, 3));
  for (let i = 0; i < n; i++) {
    const a = at(i), q = s * 0.2 + 10 + (i * (s * 0.6 - 20)) / (n - 1);
    m.push(path_(`M${P(x + a - 6, y)}L${P(x + a - 6, y - 26)}L${P(x + a + 6, y - 26)}L${P(x + a + 6, y)}`), path_(`M${P(x + a - 6, y + s)}L${P(x + a - 6, y + s + 26)}L${P(x + a + 6, y + s + 26)}L${P(x + a + 6, y + s)}`), path_(`M${P(x + s, y + a - 6)}L${P(x + s + 26, y + a - 6)}L${P(x + s + 26, y + a + 6)}L${P(x + s, y + a + 6)}`), path_(`M${P(x, y + a - 6)}L${P(x - 26, y + a - 6)}L${P(x - 26, y + a + 6)}L${P(x, y + a + 6)}`));
    d.push(path_(`M${P(x + q, y + s * 0.2 - 3)}L${P(x + a, y + 13)}M${P(x + q, y + s * 0.8 + 3)}L${P(x + a, y + s - 13)}M${P(x + s * 0.2 - 3, y + q)}L${P(x + 13, y + a)}M${P(x + s * 0.8 + 3, y + q)}L${P(x + s - 13, y + a)}`));
  }
  m.push(mono(cx, cy + 9, name, { anchor: "middle", size: 27, ls: 2, weight: 600 }));
  return { m, d };
};
for (const [k, cy, name] of [["a", 262, "ARM64"], ["b", 652, "X86-64"]]) {
  const c = chip(1330, cy, 270, name);
  groups["c" + k] = { w: 2.8, items: c.m };
  groups["d" + k] = { w: 1.2, items: c.d };
}
appendKeyed("tools", groups);
