// limits: WHAT GIT CANNOT GIVE BACK. Left: a sheet that was never added lies outside the
// cabinet, so it has no drawer. Right: a commit's files sit in the machine's memory, on their way
// to the disk, when the power goes. The bolt is the accent; each half is keyed to its sentence.
//
//   node assets/plates/src/limits.mjs

import { line, circle, rect, path_, centreLine, hatch, hatchCircle, ticks, writing, mono, writePlate, P, arrowHead } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
con.push(centreLine(800, 60, 800, 900));
con.push(line(76, 806, 720, 806), ticks(76, 806, 720, 806, 64, 5, 5, 1));
con.push(line(880, 776, 1520, 776), ticks(880, 776, 1520, 776, 64, 5, 5, 1));

// ---------------------------------------------------------------- a corner of the cabinet
const X = 90, Y = 220, DW = 76, DH = 54, C = 4, R = 10;
main.push(path_(`M${P(X + C * DW + 24, Y - 14)}L${P(X - 14, Y - 14)}L${P(X - 14, Y + R * DH + 14)}L${P(X + C * DW + 24, Y + R * DH + 14)}`));
let grid = "", hold = "", knob = "";
for (let r = 0; r <= R; r++) grid += `M${P(X, Y + r * DH)}L${P(X + C * DW + (r % 2 ? 10 : 20), Y + r * DH)}`;
for (let c = 0; c <= C; c++) grid += `M${P(X + c * DW, Y)}L${P(X + c * DW, Y + R * DH)}`;
for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
  const x = X + c * DW, y = Y + r * DH;
  hold += `M${P(x + 19, y + 10)}L${P(x + DW - 19, y + 10)}L${P(x + DW - 19, y + 24)}L${P(x + 19, y + 24)}Z`;
  knob += `M${P(x + DW / 2 - 5, y + 37)}a5,5 0 1 0 10,0a5,5 0 1 0 -10,0`;
}
main.push(path_(grid));
det.push(path_(hold), path_(knob));
// the torn edge
let tear = `M${P(X + C * DW + 24, Y - 14)}`;
for (let i = 1; i <= 20; i++) tear += `L${P(X + C * DW + (i % 2 ? 10 : 26), Y - 14 + ((R * DH + 28) * i) / 20)}`;
det.push(path_(tear));

writePlate("limits", "Two limits", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- the loose sheet (dashed)
const dashes = (pts, on = 15, off = 10) => {
  let d = "";
  for (let i = 0; i < pts.length - 1; i++) {
    const [x1, y1] = pts[i], [x2, y2] = pts[i + 1], L = Math.hypot(x2 - x1, y2 - y1);
    for (let t = 0; t < L; t += on + off) d += `M${P(x1 + ((x2 - x1) * t) / L, y1 + ((y2 - y1) * t) / L)}L${P(x1 + ((x2 - x1) * Math.min(L, t + on)) / L, y1 + ((y2 - y1) * Math.min(L, t + on)) / L)}`;
  }
  return path_(d);
};
const sx = 490, sy = 330, sw = 210, sh = 270, f = 50;
const loose = [
  dashes([[sx, sy], [sx + sw - f, sy], [sx + sw, sy + f], [sx + sw, sy + sh], [sx, sy + sh], [sx, sy]]),
  dashes([[sx + sw - f, sy], [sx + sw - f, sy + f], [sx + sw, sy + f]]),
  writing(sx + 28, sy + 110, sw - 56, 5, 27, 9),
];

// ---------------------------------------------------------------- memory, disk, bolt
const mem = [rect(900, 180, 600, 150, 8), path_(`M${P(1170, 330)}L${P(1170, 316)}L${P(1200, 316)}L${P(1200, 330)}`)];
for (let i = 0; i < 4; i++) mem.push(rect(926 + i * 142, 204, 118, 82, 4));
for (let i = 0; i < 4; i++) mem.push(path_([0, 1, 2, 3, 4, 5, 6, 7].map((j) => `M${P(930 + i * 142 + j * 14, 312)}L${P(930 + i * 142 + j * 14, 328)}`).join("")));
const memt = ["LIST", "FILE", "NOTE"].map((s, i) => mono(926 + i * 142 + 59, 253, s, { anchor: "middle", size: 23, ls: 2, weight: 600 }));
const cx = 1200, cy = 590;
const disk = [circle(cx, cy, 150), circle(cx, cy, 126), circle(cx, cy, 98), circle(cx, cy, 70), circle(cx, cy, 32), hatchCircle(cx, cy, 31, 7), rect(cx - 190, cy - 166, 400, 332, 16)];
for (const [x, y] of [[-172, -148], [192, -148], [-172, 148], [192, 148]]) disk.push(circle(cx + x, cy + y, 7));
disk.push(path_(`M${P(cx + 168, cy + 108)}L${P(cx + 58, cy + 10)}L${P(cx + 48, cy + 20)}L${P(cx + 156, cy + 120)}Z`), circle(cx + 163, cy + 115, 15));
const flow = [path_(`M${P(1200, 342)}L${P(1200, 414)}` + arrowHead(1200, 414, Math.PI / 2, 16))];
const bolt = [path_(`M${P(1330, 336)}L${P(1268, 398)}L${P(1312, 398)}L${P(1262, 470)}L${P(1362, 384)}L${P(1314, 384)}L${P(1364, 336)}Z`)];

appendKeyed("limits", {
  loose: { w: 2.8, items: loose },
  mem: { w: 2.4, items: [...mem, ...memt, mono(1500, 360, "MEMORY", { anchor: "end", size: 20, ls: 3 })] },
  disk: { w: 2.2, items: [...disk, mono(1428, 446, "DISK", { size: 20, ls: 3 })] },
  flow: { w: 2.8, items: flow },
  bolt: { w: 4, items: bolt },
});
