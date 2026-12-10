// turn: SWING, THEN TURN. From above, two of my own deliveries on 10 Dec 2026 as the live ball
// tracker read them: an inswinger at 129 km/h that swung 1.9 deg in the air (pitched 3.8 m
// out), and an off-spinner at 77 km/h that turned 5.4 deg off the pitch (pitched 3.9 m out).
// The side force acts only until the first bounce (pck:scripts/ball.gd:81 to :83, :148 to
// :150); the turn has no script of its own: the spinning body meets the pitch with friction
// (ball.gd:51, ground.gd:144; spin 1,450 to 1,850 rpm, match.gd:308). Pitch to scale
// (stumps 20.12 m apart, 3.05 m wide, geo.gd:7 to :12); sideways movement drawn 3x.
//
//   node assets/plates/src/turn.mjs

import { circle, line, rect, path_, arrow, curveArrow, centreLine, mono, note, writePlate, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const swing = { tone: "main", items: [], texts: [] }, pitch = { tone: "det", items: [], texts: [] };
const spin = { tone: "main", items: [], texts: [] }, turn = { tone: "main", items: [], texts: [] };
const grip = { tone: "acc", w: 3.4, items: [], texts: [] };

const k = 1100 / 20.12; // px per metre
const X0 = 350, X1 = 1450; // bowler's and batter's stumps
const len = 22.6 * k, wid = 3.05 * k, pop = 1.22 * k;
const strip = (cy) => {
  main.push(rect(900 - len / 2, cy - wid / 2, len, wid));
  con.push(centreLine(900 - len / 2 + 10, cy, 900 + len / 2 - 10, cy, [22, 6, 4, 6]));
  for (const x of [X0 + pop, X1 - pop]) det.push(line(x, cy - wid / 2 + 8, x, cy + wid / 2 - 8));
  for (const x of [X0, X1]) for (const d of [-6.25, 0, 6.25]) main.push(circle(x, cy + d, 2.6));
};
const A = 300, B = 652; // strip centres
strip(A);
strip(B);
lbl.push(mono(300, 118, "FROM ABOVE · BOWLER ON THE LEFT", { size: 22, ls: 4 }));
lbl.push(mono(X0, B + wid / 2 + 40, "BOWLER", { anchor: "middle", size: 18, ls: 3 }));
lbl.push(mono(X1, B + wid / 2 + 40, "BATTER", { anchor: "middle", size: 18, ls: 3 }));

// A: the inswinger. y = y0 + a s^2 in the air, slope at the bounce 3 x tan 1.9 deg
const xr = 410, xpA = X1 - 3.8 * k, SA = xpA - xr, mA = 3 * Math.tan((1.9 * Math.PI) / 180);
const aA = mA / (2 * SA), y0A = A - (aA * SA * SA + mA * (X1 - xpA));
const airA = [];
for (let i = 0; i <= 24; i++) { const s = (SA * i) / 24; airA.push([xr + s, y0A + aA * s * s]); }
const pA = airA[airA.length - 1];
det.push(circle(xr, y0A, 6));
swing.items.push(path_("M" + airA.map(([x, y]) => P(x, y)).join("L")));
swing.texts.push(mono(300, A - wid / 2 - 22, "INSWINGER · 129 km/h", { size: 20, ls: 3 }));
swing.texts.push(note(700, A - wid / 2 - 22, "swing: 1.9° in, all of it in the air", { size: 28 }));
pitch.items.push(path_(`M${P(pA[0], pA[1])}L${P(X1 - 8, A)}`));
pitch.items.push(path_(`M${P(pA[0] - 9, pA[1] - 9)}L${P(pA[0] + 9, pA[1] + 9)}M${P(pA[0] - 9, pA[1] + 9)}L${P(pA[0] + 9, pA[1] - 9)}`));
pitch.texts.push(note(pA[0] - 20, A + wid / 2 + 40, "pitches: the side force stops", { size: 28, anchor: "end" }));

// B: the off-spinner. straight in the air, then 3 x 5.4 deg off the pitch
const xpB = X1 - 3.9 * k, mB = Math.tan((3 * 5.4 * Math.PI) / 180), y0B = B - mB * (X1 - xpB);
det.push(circle(xr, y0B, 6));
spin.items.push(line(xr, y0B, xpB, y0B));
spin.items.push(curveArrow(xr + 120, y0B + 26, xr + 150, y0B + 52, xr + 186, y0B + 26, 10));
spin.texts.push(mono(300, B - wid / 2 - 22, "OFF-SPIN · 77 km/h", { size: 20, ls: 3 }));
spin.texts.push(note(xr + 214, y0B + 50, "spin: 1,450 to 1,850 rpm", { size: 28 }));
pitch.items.push(path_(`M${P(xpB - 9, y0B - 9)}L${P(xpB + 9, y0B + 9)}M${P(xpB - 9, y0B + 9)}L${P(xpB + 9, y0B - 9)}`));
turn.items.push(line(xpB, y0B, X1 - 8, B - 1));
const r = 120, ang = Math.atan(mB);
con.push(line(xpB, y0B, xpB + r + 40, y0B));
turn.items.push(path_(`M${P(xpB + r, y0B)}A${r} ${r} 0 0 1 ${P(xpB + r * Math.cos(ang), y0B + r * Math.sin(ang))}`));
turn.texts.push(note(1500, B - wid / 2 - 22, "turns: 5.4° in, off the pitch", { size: 28, anchor: "end" }));
// accent: friction at the bounce turns the spin into sideways speed
grip.items.push(arrow(xpB, y0B + 14, xpB + 10, y0B + 70, 11));
grip.texts.push(note(xpB - 18, y0B + 98, "friction", { size: 28, anchor: "end" }));

lbl.push(mono(1500, 852, "PITCH TO SCALE, STUMPS 20.12 m APART", { anchor: "end", size: 18, ls: 3 }));
lbl.push(mono(1500, 884, "SIDEWAYS DRAWN 3X · LIVE BALL TRACKER, 10 DEC 2026", { anchor: "end", size: 18, ls: 3 }));

writePlate("turn", "Swing in the air, then turn off the pitch: an inswinger and an off-spinner from above", { con, main, det, acc, lbl });
appendKeyed("turn", { swing, pitch, spin, grip, turn });
