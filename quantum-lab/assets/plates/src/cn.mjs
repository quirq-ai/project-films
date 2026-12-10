// cn: CRANK-NICOLSON. The one-dimensional benches (src/engines/wave1d.js:1 to :5): i dψ/dt =
// [-½ d²/dx² + V - iW] ψ, advanced by (1 + i dt/2 H) ψ(t+dt) = (1 - i dt/2 H) ψ(t). H on the
// grid has three diagonals, so each step is one tridiagonal solve, a forward sweep then back
// substitution with coefficients prepared once per step size (wave1d.js:62 to :114). W is a
// smooth absorbing layer at each edge (wave1d.js:50 to :60; tunneling 9 nm, strength 8,
// tunneling.js:62). Tunneling: 6,001 points over 192 nm, ends pinned to zero (wave1d.js:22), one step 0.004 units = 35
// attoseconds (tunneling.js:16 to :17, :156). The scheme is unitary for W = 0, so a state of
// the same discrete H stays exactly still (wave1d.js:3 to :5; test "stationary density"
// 0.446564 = 0.446564). The box: levels from the same H on 481 points, Sturm bisection and
// inverse iteration (levels.js:17, :183; math.js:108 to :112). The accent is the sweep.
//
//   node assets/plates/src/cn.mjs

import { line, rect, path_, polyline, arrow, dimLine, ticks, hatch, mono, note, writePlate, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const eq = { tone: "main", items: [], texts: [] };
const tri = { tone: "main", items: [], texts: [] };
const still = { tone: "main", items: [], texts: [] };

// ---- the scheme (keyed on "Crank-Nicolson")
eq.texts.push(mono(100, 150, "(1 + i dt/2 H) ψ(t+dt) = (1 - i dt/2 H) ψ(t)", { size: 30, ls: 0 }));
eq.texts.push(mono(100, 200, "H = -½ d²/dx² + V - iW", { size: 24, ls: 0 }));
eq.items.push(line(100, 226, 880, 226));

// ---- the matrix: only three diagonals (keyed on "tridiagonal")
const MX = 110, MY = 330, MS = 300;
main.push(rect(MX, MY, MS, MS));
for (const off of [-22, 0, 22]) {
  const x1 = MX + 10 + Math.max(0, off), y1 = MY + 10 + Math.max(0, -off);
  const x2 = MX + MS - 10 - Math.max(0, -off), y2 = MY + MS - 10 - Math.max(0, off);
  tri.items.push(line(x1, y1, x2, y2));
}
tri.texts.push(mono(MX + MS - 52, MY + 86, "0", { anchor: "middle", size: 30, ls: 0 }));
tri.texts.push(mono(MX + 52, MY + MS - 60, "0", { anchor: "middle", size: 30, ls: 0 }));
lbl.push(mono(MX, MY + MS + 44, "THREE DIAGONALS", { size: 21, ls: 3 }));
lbl.push(mono(MX, MY + MS + 74, "ZERO EVERYWHERE ELSE", { size: 17, ls: 3 }));
// the solve: down the diagonal, then back up (the accent)
acc.push(arrow(MX + MS + 34, MY + 14, MX + MS + 34, MY + MS - 14, 12));
acc.push(arrow(MX + MS + 70, MY + MS - 14, MX + MS + 70, MY + 14, 12));
lbl.push(note(MX + MS + 92, MY + 120, "forward sweep,", { size: 26 }));
lbl.push(note(MX + MS + 92, MY + 154, "then back up:", { size: 26 }));
lbl.push(note(MX + MS + 92, MY + 188, "one solve a step", { size: 26 }));

// ---- the tunneling grid: a line of 6,001 points, absorbing at both ends
const LX1 = 860, LX2 = 1500, LY = 500;
main.push(line(LX1, LY, LX2, LY));
main.push(rect(1176, LY - 104, 16, 104));
const ramp = (x0, x1) => {
  const pts = [];
  for (let i = 0; i <= 20; i++) { const t = i / 20; pts.push([x0 + (x1 - x0) * t, LY - 90 * (1 - t) ** 2]); }
  return polyline(pts);
};
det.push(ramp(LX1, LX1 + 110));
det.push(ramp(LX2, LX2 - 110));
const pk = [];
for (let x = 930; x <= 1120; x += 2) {
  const u = (x - 1025) / 38;
  pk.push([x, LY - 70 * Math.exp(-u * u) * Math.abs(Math.cos((x - 1025) / 7))]);
}
det.push(polyline(pk));
con.push(dimLine(LX1, LY + 40, LX2, LY + 40));
con.push(ticks(LX1, LY + 62, LX2, LY + 62, 32, 5, 4));
lbl.push(mono((LX1 + LX2) / 2, LY + 104, "6,001 POINTS · 192 NM", { anchor: "middle", size: 20, ls: 3 }));
lbl.push(mono(LX1 + 4, LY - 104, "-iW", { size: 20, ls: 1 }));
lbl.push(mono(LX2 - 4, LY - 104, "-iW", { anchor: "end", size: 20, ls: 1 }));
lbl.push(note(LX1, LY - 150, "tunneling: absorbing edges, 9 nm", { size: 26 }));
lbl.push(note(LX2, 300, "one step: 35 attoseconds", { anchor: "end", size: 27 }));
lbl.push(mono(LX2, 334, "dt = 0.004 UNITS", { anchor: "end", size: 18, ls: 3 }));

// ---- a stationary state, step after step (keyed on "stationary")
const BX = 640, BW = 360, BY = 900, AMP = 120;
for (let k = 0; k < 3; k++) {
  const ox = k * 30, oy = -k * 34, pts = [];
  for (let i = 0; i <= 90; i++) {
    const t = i / 90;
    pts.push([BX + ox + t * BW, BY + oy - AMP * Math.sin(2 * Math.PI * t) ** 2]);
  }
  still.items.push(polyline(pts));
  still.items.push(line(BX + ox, BY + oy, BX + ox + BW, BY + oy));
  still.texts.push(mono(BX + ox + BW + 14, BY + oy + 6, ["t", "t + dt", "t + 2dt"][k], { size: 17, ls: 1 }));
}
still.texts.push(note(BX, BY - 210, "|ψ|² unchanged, step after step", { size: 27 }));
lbl.push(mono(1500, 780, "THE BOX", { anchor: "end", size: 20, ls: 4 }));
lbl.push(note(1500, 818, "levels from the same H, 481 points:", { anchor: "end", size: 25 }));
lbl.push(note(1500, 852, "Sturm bisection, inverse iteration", { anchor: "end", size: 25 }));

writePlate("cn", "Crank-Nicolson: one tridiagonal solve a step, absorbing edges, stationary states stay still", { con, main, det, acc, lbl });
appendKeyed("cn", { eq, tri, still });
