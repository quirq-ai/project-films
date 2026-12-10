// ball: THE BALL IS A RIGID BODY. A RigidBody3D of radius 0.036 m and mass 0.16 kg with its
// own integrator (pck:scripts/ball.gd:2, :10, :11, :43 to :44), stepped by Jolt 120 times a
// second (pck:project.binary). Each step adds gravity, drag, a side force while it swings and
// the Magnus force of its spin (ball.gd:77 to :85). Side view; the swing force points out of
// the page. Drawn to sit right of the caption block: lower left (x < 262, y > 500) stays clear.
//
//   node assets/plates/src/ball.mjs

import { circle, line, path_, arrow, curveArrow, centreLine, mono, note, writePlate, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const grav = { tone: "main", items: [], texts: [] }, drag = { tone: "main", items: [], texts: [] };
const swing = { tone: "det", w: 2.2, items: [], texts: [] }, spin = { tone: "main", items: [], texts: [] };
const steps = { tone: "acc", w: 3.4, items: [], texts: [] };

// the flight: a gentle descending arc, the ball on it at C
const A = [280, 330], Q = [820, 420], B = [1520, 760];
const at = (t) => [(1 - t) ** 2 * A[0] + 2 * (1 - t) * t * Q[0] + t * t * B[0], (1 - t) ** 2 * A[1] + 2 * (1 - t) * t * Q[1] + t * t * B[1]];
const tan = (t) => { const x = 2 * (1 - t) * (Q[0] - A[0]) + 2 * t * (B[0] - Q[0]), y = 2 * (1 - t) * (Q[1] - A[1]) + 2 * t * (B[1] - Q[1]); const L = Math.hypot(x, y); return [x / L, y / L]; };
const tc = 0.4, C = at(tc), [ux, uy] = tan(tc), R = 110;
for (let i = 0; i < 44; i++) {
  const t0 = i / 44, t1 = t0 + 0.55 / 44;
  const p0 = at(t0), p1 = at(t1);
  if (Math.hypot(p0[0] - C[0], p0[1] - C[1]) < R + 14 || Math.hypot(p1[0] - C[0], p1[1] - C[1]) < R + 14) continue;
  if (t0 > 0.58 && t0 < 0.86) continue; // the step ticks sit here
  con.push(line(p0[0], p0[1], p1[0], p1[1]));
}
con.push(centreLine(260, 860, 1540, 860, [30, 8, 4, 8]));
lbl.push(mono(1540, 900, "PITCH", { anchor: "end", size: 20, ls: 4 }));
lbl.push(mono(300, 120, "SIDE VIEW · ONE DELIVERY", { size: 22, ls: 4 }));

// the ball: outline, seam, stitches
main.push(circle(C[0], C[1], R));
const sa = Math.atan2(uy, ux) + Math.PI / 2 - 0.5;
const sx = Math.cos(sa), sy = Math.sin(sa);
det.push(path_(`M${P(C[0] - sx * R * 0.98, C[1] - sy * R * 0.98)}Q${P(C[0] + 26, C[1] + 20)} ${P(C[0] + sx * R * 0.98, C[1] + sy * R * 0.98)}`));
det.push(path_(`M${P(C[0] - sx * R * 0.9 - 8, C[1] - sy * R * 0.9 + 10)}Q${P(C[0] + 14, C[1] + 34)} ${P(C[0] + sx * R * 0.9 - 6, C[1] + sy * R * 0.9 + 12)}`));
for (let i = 0; i < 9; i++) {
  const t = -0.8 + i * 0.2, px = C[0] + sx * R * t + 22 * (1 - t * t) * 0.9, py = C[1] + sy * R * t + 18 * (1 - t * t) * 0.9;
  det.push(line(px - 6 * ux, py - 6 * uy, px + 6 * ux, py + 6 * uy));
}
con.push(line(C[0], C[1], C[0] - R * 0.7071, C[1] + R * 0.7071));
lbl.push(note(C[0] - R - 170, C[1] + R + 40, "r 0.036 m", { size: 28 }));
lbl.push(note(C[0] - R - 170, C[1] + R + 78, "0.16 kg", { size: 28 }));

// velocity
const vEnd = [C[0] + ux * (R + 190), C[1] + uy * (R + 190)];
main.push(arrow(C[0] + ux * (R + 18), C[1] + uy * (R + 18), vEnd[0], vEnd[1], 14));
lbl.push(note(vEnd[0] - 6, vEnd[1] - 22, "v", { size: 34 }));

// accent: the steps, a tick across the path at every step (spacing schematic)
for (let i = 0; i < 7; i++) {
  const t = 0.6 + i * 0.04, p = at(t), [tx, ty] = tan(t);
  steps.items.push(line(p[0] - ty * 16, p[1] + tx * 16, p[0] + ty * 16, p[1] - tx * 16));
}
const sp = at(0.72);
steps.texts.push(mono(sp[0] + 30, sp[1] - 50, "ONE STEP = 1/120 s", { size: 20, ls: 3 }));
steps.texts.push(mono(1110, 812, "EVERY STEP  v += a · dt", { size: 22, ls: 2 }));

// gravity
grav.items.push(arrow(C[0], C[1] + R + 16, C[0], C[1] + R + 200, 14));
grav.texts.push(note(C[0] + 18, C[1] + R + 186, "gravity  9.81 m/s²", { size: 30 }));
// drag, back along the path
const dEnd = [C[0] - ux * (R + 190), C[1] - uy * (R + 190)];
drag.items.push(arrow(C[0] - ux * (R + 16), C[1] - uy * (R + 16), dEnd[0], dEnd[1], 14));
drag.texts.push(note(300, C[1] - 6, "drag", { size: 30 }));
drag.texts.push(note(300, C[1] + 32, "grows with v², Cd 0.42", { size: 30 }));
// spin: ω round the upper left of the ball; Magnus ω × v, perpendicular to v (backspin lifts)
const arcA = (d) => [C[0] + Math.cos(d) * (R + 30), C[1] + Math.sin(d) * (R + 30)];
const a1 = arcA(Math.PI * 1.02), am = arcA(Math.PI * 1.22), a2 = arcA(Math.PI * 1.42);
spin.items.push(curveArrow(a1[0], a1[1], am[0] - 18, am[1] - 18, a2[0], a2[1], 13));
spin.texts.push(note(am[0] - 150, am[1] - 40, "spin ω", { size: 30 }));
const nx = uy, ny = -ux;
const mEnd = [C[0] + nx * (R + 150), C[1] + ny * (R + 150)];
spin.items.push(arrow(C[0] + nx * (R + 14), C[1] + ny * (R + 14), mEnd[0], mEnd[1], 13));
spin.texts.push(note(mEnd[0] - 14, mEnd[1] - 16, "Magnus  ω × v", { size: 30, anchor: "end" }));
// swing: a side force out of the page through the centre, until the first bounce
swing.items.push(circle(C[0], C[1], 16), circle(C[0], C[1], 4));
const sL = [C[0] + 250, C[1] - 130];
swing.items.push(line(C[0] + 14, C[1] - 8, sL[0] - 12, sL[1] + 6));
swing.texts.push(note(sL[0], sL[1], "swing  a side force out of the page,", { size: 30 }));
swing.texts.push(note(sL[0], sL[1] + 38, "only until it pitches", { size: 30 }));

writePlate("ball", "The ball is a rigid body: gravity, drag, swing and spin, every 1/120 s", { con, main, det, acc, lbl });
appendKeyed("ball", { steps, grav, drag, swing, spin });
