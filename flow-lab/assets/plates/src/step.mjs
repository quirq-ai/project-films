// step: ONE STEP. The app's own equation on top (app/page.tsx:14 to :20, :88), and the three
// moves of Fluid.step() in order (lib/fluid.ts:127 to :146), each under the term it handles:
//   1 carry   (u · ∇)u   semi-Lagrangian: each face value is read back from x minus dt u,
//                        bilinearly sampled from the four nodes round that point (:114 to :126,
//                        sampler :45 to :50)
//   2 smooth  ν ∇²u      explicit diffusion: u plus a times the sum of (neighbour minus u) over
//                        four neighbours, a = ν dt / h², kept at or under 0.22 (:96 to :113, :129)
//   3 correct −∇p/ρ, ∇ · u = 0   the pressure projection: every cell's inflow and outflow
//                        brought level (:80 to :95), the next plate
// Under them the step size rule, dt = min(1/60, 0.8 h / peak speed, 0.22 h² / ν) (:129).
// Keyed: each panel and the underline of its term; the accent is the balanced outflow.
//
//   node assets/plates/src/step.mjs

import { line, circle, rect, path_, arrow, mono, note, display, writePlate, P, centreLine, ticks } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const carry = { tone: "main", items: [], texts: [] }, smooth = { tone: "main", items: [], texts: [] }, correct = { tone: "main", items: [], texts: [] };
const u1 = { tone: "acc", items: [], texts: [] }, u2 = { tone: "acc", items: [], texts: [] }, u3 = { tone: "acc", items: [], texts: [] };

// ---- the equation, term by term (display face), as the app sets it
const EY = 168;
const terms = [
  [372, "∂u/∂t"], [462, "+"], [560, "(u · ∇)u"], [668, "="], [770, "−∇p/ρ"], [868, "+"], [960, "ν∇²u"], [1048, "+"], [1100, "f"],
];
for (const [x, t] of terms) lbl.push(display(x, EY, t, { anchor: "middle", size: 58 }));
lbl.push(display(1290, EY, "∇ · u = 0", { anchor: "middle", size: 58 }));
con.push(line(300, EY + 36, 1440, EY + 36));
// underlines, keyed with their panels
u1.items.push(line(500, EY + 24, 620, EY + 24));
u2.items.push(line(915, EY + 24, 1005, EY + 24));
u3.items.push(line(712, EY + 24, 828, EY + 24), line(1212, EY + 24, 1368, EY + 24));

// ---- three panels
const PY0 = 300, PW = 330;
const PXS = [300, 700, 1100];
PXS.forEach((x, i) => {
  con.push(path_(`M${P(x, PY0 + 22)}L${P(x, PY0)}L${P(x + 22, PY0)}M${P(x + PW - 22, PY0)}L${P(x + PW, PY0)}L${P(x + PW, PY0 + 22)}M${P(x, PY0 + 368)}L${P(x, PY0 + 390)}L${P(x + 22, PY0 + 390)}M${P(x + PW - 22, PY0 + 390)}L${P(x + PW, PY0 + 390)}L${P(x + PW, PY0 + 368)}`));
  if (i < 2) main.push(arrow(x + PW + 12, PY0 + 195, x + PW + 58, PY0 + 195, 11));
});
lbl.push(mono(300, PY0 - 22, "1 CARRY", { size: 21, ls: 4 }));
lbl.push(mono(700, PY0 - 22, "2 SMOOTH", { size: 21, ls: 4 }));
lbl.push(mono(1100, PY0 - 22, "3 CORRECT", { size: 21, ls: 4 }));

// ---- 1 carry: a patch of cells, a streamline, the look-back and its four sample nodes
{
  const x0 = 330, y0 = 365, c = 68, nc = 4, nr = 4;
  for (let i = 0; i <= nc; i++) con.push(line(x0 + i * c, y0, x0 + i * c, y0 + nr * c));
  for (let j = 0; j <= nr; j++) con.push(line(x0, y0 + j * c, x0 + nc * c, y0 + j * c));
  // the streamline (a quadratic), drawn as detail
  const A = [318, 618], B = [470, 600], Cq = [618, 392];
  const q = (t) => [(1 - t) ** 2 * A[0] + 2 * (1 - t) * t * B[0] + t * t * Cq[0], (1 - t) ** 2 * A[1] + 2 * (1 - t) * t * B[1] + t * t * Cq[1]];
  det.push(path_(`M${P(...A)}Q${P(...B)} ${P(...Cq)}`));
  // the face: a u node on a vertical cell face, where the streamline crosses x = x0 + 3c
  let tf = 0.5;
  for (let n = 0; n < 40; n++) { const [x] = q(tf); tf += (x0 + 3 * c - x) / 400; }
  const F = q(tf);
  // the departure point, back along the flow
  const D = q(tf - 0.42);
  let back = "";
  for (let t = tf; t > tf - 0.42; t -= 0.02) back += `${back ? "L" : "M"}${P(...q(t))}`;
  carry.items.push(path_(back + (() => { const [x, y] = q(tf - 0.42), [x2, y2] = q(tf - 0.39); const a = Math.atan2(y - y2, x - x2); return `M${P(x + 12 * Math.cos(a + Math.PI - 0.35), y + 12 * Math.sin(a + Math.PI - 0.35))}L${P(x, y)}L${P(x + 12 * Math.cos(a + Math.PI + 0.35), y + 12 * Math.sin(a + Math.PI + 0.35))}`; })()));
  carry.items.push(rect(F[0] - 7, F[1] - 7, 14, 14));
  // u nodes sit on vertical faces at mid-height: the four round D
  const fi = Math.floor((D[0] - x0) / c), fj = Math.floor((D[1] - y0 - c / 2) / c);
  const nodes = [[x0 + fi * c, y0 + (fj + 0.5) * c], [x0 + (fi + 1) * c, y0 + (fj + 0.5) * c], [x0 + fi * c, y0 + (fj + 1.5) * c], [x0 + (fi + 1) * c, y0 + (fj + 1.5) * c]];
  for (const [nx, ny] of nodes) {
    carry.items.push(circle(nx, ny, 6));
    carry.items.push(centreLine(nx, ny, D[0], D[1], [5, 5]));
  }
  carry.items.push(circle(D[0], D[1], 8));
  carry.texts.push(note(F[0] + 16, F[1] + 32, "new u", { size: 25 }));
  carry.texts.push(note(D[0] + 4, y0 + nr * c + 34, "read here", { anchor: "middle", size: 25 }));
  carry.texts.push(note(300, PY0 + 428, "look back by dt · u,", { size: 26 }));
  carry.texts.push(note(300, PY0 + 462, "blend the 4 nearest", { size: 26 }));
}

// ---- 2 smooth: the five-point stencil
{
  const cx = 865, cy = 495, d = 92;
  for (let i = 0; i <= 3; i++) con.push(line(cx - 1.5 * d + i * d, cy - 1.5 * d, cx - 1.5 * d + i * d, cy + 1.5 * d));
  for (let j = 0; j <= 3; j++) con.push(line(cx - 1.5 * d, cy - 1.5 * d + j * d, cx + 1.5 * d, cy - 1.5 * d + j * d));
  smooth.items.push(circle(cx, cy, 11));
  for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    smooth.items.push(circle(cx + dx * d, cy + dy * d, 8));
    smooth.items.push(arrow(cx + dx * (d - 14), cy + dy * (d - 14), cx + dx * 20, cy + dy * 20, 10));
  }
  smooth.texts.push(note(cx + 18, cy - 16, "u", { size: 30 }));
  smooth.texts.push(note(700, PY0 + 428, "u + a × Σ (neighbour − u)", { size: 26 }));
  smooth.texts.push(note(700, PY0 + 462, "a = ν dt / h², at most 0.22", { size: 26 }));
}

// ---- 3 correct: one cell, inflow and outflow level
{
  const x0 = 1190, y0 = 420, s = 150, cx = x0 + s / 2, cy = y0 + s / 2, L = 74;
  correct.items.push(rect(x0, y0, s, s));
  correct.items.push(arrow(x0 - L / 2 - 14, cy, x0 + L / 2 - 14, cy, 12));
  correct.items.push(arrow(cx, y0 + s + L / 2 + 14, cx, y0 + s - L / 2 + 14, 12));
  acc.push(arrow(x0 + s - L / 2 + 14, cy, x0 + s + L / 2 + 14, cy, 12));
  acc.push(arrow(cx, y0 + L / 2 - 14, cx, y0 - L / 2 - 14, 12));
  correct.texts.push(note(1100, PY0 + 428, "in = out in every cell:", { size: 26 }));
  correct.texts.push(note(1100, PY0 + 462, "∇ · u → 0 (next plate)", { size: 26 }));
}

// ---- the step size, under the panels
lbl.push(note(870, 832, "dt = min( 1/60,  0.8 h / peak speed,  0.22 h² / ν )", { anchor: "middle", size: 31 }));
det.push(ticks(470, 860, 1270, 860, 40, 5, 5, -1));
lbl.push(mono(870, 893, "THE SIZE OF ONE STEP", { anchor: "middle", size: 18, ls: 4 }));

writePlate("step", "One step: carry, smooth, correct", { con, main, det, acc, lbl });
appendKeyed("step", { carry, smooth, correct, u1, u2, u3 });
