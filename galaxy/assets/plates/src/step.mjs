// step: SMALL STEPS. Left: why softening (src/engine/sim.ts:44, :524): the plain pull 1/d²
// has no limit at a core; the softened pull d / (d² + 300)^1.5 stays finite and peaks near
// 12 px. Right: one frame cut into up to four substeps, n = ceil(dt / 1.1) at most 4,
// h = dt / n (sim.ts:536, :537); in each one the pull turns the velocity first, then the
// star moves along the new velocity (semi-implicit Euler, sim.ts:527 to :530). The orbit is
// the textbook picture of that rule: every step's kick points at the core. The accent is the
// kicks (velocity first).
//
//   node assets/plates/src/step.mjs

import { line, circle, path_, polyline, centreLine, arrow, mono, note, writePlate, hatchCircle, ticks, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
// keyed parts: the peak (finite), the frame ruler (frame), the stepped orbit (steps), its
// dashed would-be paths, and the position half of the legend (position)
const peak = { tone: "det", items: [], texts: [] }, frame = { tone: "main", items: [], texts: [] };
const vel = { tone: "det", items: [], texts: [] };
const steps = { tone: "main", items: [], texts: [] }, guides = { tone: "con", items: [], texts: [] }, pos = { tone: "main", items: [], texts: [] };

// ---- left: pull against distance
const GX = 290, GY = 640, GW = 520, GH = 420, DMAX = 60, YMAX = 0.0016;
con.push(line(GX, GY, GX + GW, GY));
con.push(line(GX, GY, GX, GY - GH));
det.push(ticks(GX, GY, GX + GW, GY, 6, 8, 2));
const X = (d) => GX + (d / DMAX) * GW, Y = (a) => GY - (a / YMAX) * GH;
const soft = (d) => d / Math.pow(d * d + 300, 1.5);
const ps = [], pp = [];
for (let d = 0; d <= DMAX; d += 0.5) ps.push([X(d), Y(soft(d))]);
for (let d = 25; d <= DMAX; d += 0.5) pp.push([X(d), Y(1 / (d * d))]);
main.push(polyline(ps));
let dd = "";
for (let i = 0; i + 1 < pp.length; i += 2) dd += `M${P(...pp[i])}L${P(...pp[i + 1])}`;
det.push(path_(dd));
det.push(arrow(X(25), Y(1 / 625) - 4, X(24.2), GY - GH - 30, 10));
const pk = Math.sqrt(150);
peak.items.push(centreLine(X(pk), GY, X(pk), Y(soft(pk)) - 10, [6, 6]));
peak.items.push(circle(X(pk), Y(soft(pk)), 6));
lbl.push(mono(GX + GW, GY + 44, "DISTANCE d", { anchor: "end", size: 20, ls: 3 }));
lbl.push(mono(GX - 16, GY - GH + 12, "PULL", { anchor: "end", size: 20, ls: 3 }));
peak.texts.push(mono(X(pk), GY + 36, "12 px", { anchor: "middle", size: 18, ls: 1 }));
lbl.push(note(X(25) + 18, GY - GH - 4, "1/d²: no limit at a core", { size: 27 }));
peak.texts.push(note(X(pk) + 16, 545, "softened: finite", { size: 27 }));
lbl.push(note(GX, GY + 100, "d / (d² + 300)^1.5", { size: 30 }));
lbl.push(mono(GX, GY + 140, "300 FOR STARS · 600 BETWEEN CORES", { size: 19, ls: 2 }));

// ---- right top: one frame, up to four substeps
const FX = 930, FY = 180, FW = 560;
frame.items.push(line(FX, FY, FX + FW, FY));
for (let i = 0; i <= 4; i++) frame.items.push(line(FX + (i * FW) / 4, FY - (i % 4 === 0 ? 18 : 10), FX + (i * FW) / 4, FY + (i % 4 === 0 ? 18 : 10)));
frame.texts.push(mono(FX, FY - 34, "ONE FRAME", { size: 22, ls: 3 }));
frame.texts.push(mono(FX + FW, FY - 34, "UP TO 4 SUBSTEPS", { anchor: "end", size: 22, ls: 3 }));
frame.texts.push(note(FX, FY + 52, "h = dt / n, n = ceil(dt / 1.1), at most 4", { size: 25 }));

// ---- right: the stepped orbit around a core
const CX = 1250, CY = 890, R = 380;
main.push(circle(CX, CY, 22));
det.push(hatchCircle(CX, CY, 21, 6, -40));
let arc = "";
for (let a = 192; a <= 300; a += 4) {
  const t1 = (a * Math.PI) / 180, t2 = ((a + 2) * Math.PI) / 180;
  arc += `M${P(CX + R * Math.cos(t1), CY + R * Math.sin(t1))}L${P(CX + R * Math.cos(t2), CY + R * Math.sin(t2))}`;
}
con.push(path_(arc));
const pts = [200, 222, 244, 266, 288].map((a) => [CX + R * Math.cos((a * Math.PI) / 180), CY + R * Math.sin((a * Math.PI) / 180)]);
// each move: a straight step along the velocity it was given (main, with a head)
for (let i = 0; i + 1 < pts.length; i++) {
  const [x1, y1] = pts[i], [x2, y2] = pts[i + 1];
  steps.items.push(arrow(x1, y1, x1 + (x2 - x1) * 0.93, y1 + (y2 - y1) * 0.93, 11));
}
pts.forEach(([x, y]) => steps.items.push(circle(x, y, 6)));
// at each point: where it would have gone (dashed) and the kick toward the core (accent)
for (let i = 1; i + 1 < pts.length; i++) {
  const [px, py] = pts[i - 1], [x, y] = pts[i], [nx, ny] = pts[i + 1];
  const tx = 2 * x - px, ty = 2 * y - py;
  guides.items.push(centreLine(x, y, tx, ty, [7, 6]));
  acc.push(arrow(tx, ty, tx + (nx - tx) * 0.82, ty + (ny - ty) * 0.82, 10));
}
// legend
const LX = 1310, LY = 700;
acc.push(arrow(LX, LY, LX + 56, LY, 10));
pos.items.push(arrow(LX, LY + 50, LX + 56, LY + 50, 11));
vel.texts.push(mono(LX + 74, LY + 8, "v += a h", { size: 24, ls: 2 }));
pos.texts.push(mono(LX + 74, LY + 58, "x += v h", { size: 24, ls: 2 }));
vel.texts.push(note(LX, LY + 116, "velocity first,", { size: 27 }));
pos.texts.push(note(LX, LY + 152, "then position", { size: 27 }));
lbl.push(mono(CX - 40, CY + 8, "CORE", { anchor: "end", size: 18, ls: 3 }));

writePlate("step", "Small steps: softened pulls, up to four substeps a frame, velocity then position", { con, main, det, acc, lbl });
appendKeyed("step", { peak, frame, guides, steps, vel, pos });
