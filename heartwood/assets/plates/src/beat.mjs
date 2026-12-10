// beat: FROM BEAT TO LIGHT. Left, the audio clock: notes scheduled 0.14 s ahead of now
// (music.js:196), a beat heard (audio.js heardTime). Middle, the tree in elevation on its
// ground: a ring sets off from the foot of the trunk (main.js onMusic, kick). Right, the
// shader (pulse.js): once per splat, every frame, it lifts, swells and lights the splats a
// ring passes (modifySplatCenter, modifySplatRotationScale, modifySplatColor).
// Shown at 1:1 like the splat plate, so the drawing lives in y 230 to 905. The parts the
// narrator names are keyed groups, drawn by scene 06 on their words.
//
//   node assets/plates/src/beat.mjs

import { line, circle, path_, centreLine, curveArrow, arrow, arrowHead, dimLine, ticks, hatch, mono, note, P, r1, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const K = {};
const key = (k, w, ...items) => ((K[k] ??= { w, items: [] }).items.push(...items.map((x) => x.replace("<text ", '<text stroke="none" '))));
const thin = (x) => x.replace("<ellipse ", '<ellipse stroke-width="1.5" ');
const ell = (cx, cy, rx, ry) => `<ellipse cx="${r1(cx)}" cy="${r1(cy)}" rx="${r1(rx)}" ry="${r1(ry)}"/>`;

// ---------------------------------------------------------------- A: the audio clock
const TY = 470, NOW = 170;
main.push(line(80, TY, 500, TY));
det.push(ticks(80, TY, 500, TY, 15, 7, 5, -1));
main.push(line(NOW, TY - 40, NOW, TY + 40));
lbl.push(mono(NOW, TY - 52, "NOW", { size: 22, ls: 4, anchor: "middle" }));
for (const x of [230, 290, 350, 410]) det.push(circle(x, TY, 10), hatch(x - 7, TY - 7, 14, 14, 4, -45));
key("beat", 3, circle(230, TY, 19), mono(256, TY - 45, "A BEAT", { size: 22, ls: 4 }));
key("clock", 2.4, dimLine(NOW, TY + 38, 410, TY + 38), mono(190, TY + 76, "SCHEDULED 0.14 S AHEAD", { size: 20, ls: 3 }), mono(80, 362, "THE AUDIO CLOCK", { size: 24, ls: 4 }));
// heard: the note's time comes round, the speaker sounds it
const SX = 150, SY = 660;
key("hear", 3,
  path_(`M${P(NOW, TY + 52)}L${P(NOW, SY - 34)}`),
  path_(`M${P(SX - 22, SY - 10)}L${P(SX - 10, SY - 10)}L${P(SX + 6, SY - 24)}L${P(SX + 6, SY + 24)}L${P(SX - 10, SY + 10)}L${P(SX - 22, SY + 10)}Z`),
  path_(`M${P(SX + 20, SY - 14)}Q${P(SX + 30, SY)} ${P(SX + 20, SY + 14)}`),
  path_(`M${P(SX + 32, SY - 26)}Q${P(SX + 50, SY)} ${P(SX + 32, SY + 26)}`),
  mono(SX + 70, SY + 8, "HEARD", { size: 24, ls: 4 }));

// ---------------------------------------------------------------- B: the tree and its ground
const HX = 800, HY = 600;
det.push(ell(HX, HY, 232, 232 * 0.28)); // the ground round the tree
con.push(centreLine(HX, HY + 80, HX, 292));
main.push(path_(`M${P(HX - 15, HY - 2)}C${P(HX - 10, 540)} ${P(HX - 14, 480)} ${P(HX - 8, 430)}`));
main.push(path_(`M${P(HX + 15, HY - 2)}C${P(HX + 10, 540)} ${P(HX + 13, 480)} ${P(HX + 8, 430)}`));
main.push(path_(`M${P(HX - 8, 432)}Q${P(HX - 40, 400)} ${P(HX - 95, 382)}`));
main.push(path_(`M${P(HX + 8, 432)}Q${P(HX + 45, 395)} ${P(HX + 100, 372)}`));
main.push(path_(`M${P(HX, 430)}L${P(HX + 4, 330)}`));
// the crown as a loose scalloped outline
let crown = "";
for (let i = 0; i <= 160; i++) {
  const a = (i / 160) * Math.PI * 2, r = 1 + 0.045 * Math.sin(a * 9) + 0.025 * Math.cos(a * 14 + 1);
  crown += `${i ? "L" : "M"}${P(HX + Math.cos(a) * 165 * r, 378 + Math.sin(a) * 82 * r)}`;
}
det.push(path_(crown));
lbl.push(note(HX, 268, "the tree, on its ground", { anchor: "middle", size: 26 }));
// the ring: off from the foot of the trunk and outward
const RX = 178, RY = RX * 0.28;
key("ring", 3.4,
  curveArrow(SX + 176, SY - 4, 480, 700, HX - RX - 10, HY + 10, 13),
  ell(HX, HY, RX, RY),
  ell(HX, HY, 100, 28),
  arrow(HX + RX + 6, HY, HX + RX + 40, HY, 10),
  arrow(HX - RX - 6, HY - 8, HX - RX - 34, HY - 14, 10),
  arrow(HX, HY + RY + 5, HX, HY + RY + 30, 10),
  mono(HX, HY + RY + 70, "A RING SETS OFF", { size: 24, ls: 4, anchor: "middle" }));

// ---------------------------------------------------------------- C: the shader, per splat
const CX = 1180;
// lift: the splat rides up as the ring passes
key("lift", 3, thin(ell(CX, 400, 52, 22)), ell(CX, 362, 52, 22), arrow(CX - 82, 404, CX - 82, 352, 11), mono(CX + 92, 372, "LIFT", { size: 26, ls: 4 }), mono(CX + 92, 400, "modifySplatCenter", { size: 18, ls: 1 }));
// swell: it grows
key("swell", 3, thin(ell(CX, 548, 38, 16)), ell(CX, 548, 62, 27), arrow(CX + 66, 548, CX + 88, 548, 9), arrow(CX - 66, 548, CX - 88, 548, 9), mono(CX + 108, 556, "SWELL", { size: 26, ls: 4 }), mono(CX + 108, 584, "modifySplatRotationScale", { size: 18, ls: 1 }));
// light: it takes the ring's colour
const rays = [ell(CX, 720, 52, 22), hatch(CX - 30, 708, 60, 24, 7, -40)];
for (let i = 0; i < 10; i++) {
  const a = (i / 10) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
  rays.push(path_(`M${P(CX + c * 64, 720 + s * 32)}L${P(CX + c * 84, 720 + s * 44)}`));
}
key("light", 2.6, ...rays, mono(CX + 108, 728, "LIGHT", { size: 26, ls: 4 }), mono(CX + 108, 756, "modifySplatColor", { size: 18, ls: 1 }));
// the shader itself, and the arrow into it
key("shader", 2.4,
  curveArrow(HX + RX + 50, HY - 20, 1040, 520, 1068, 470, 12),
  path_(`M${P(1080, 316)}L${P(1072, 316)}L${P(1072, 800)}L${P(1080, 800)}`),
  mono(1090, 300, "THE SHADER", { size: 24, ls: 4 }));
key("every", 2, note(1336, 862, "once for every splat, every frame", { anchor: "middle", size: 28 }));

writePlate("beat", "From beat to light: the audio clock, a ring from the foot of the trunk, a shader that lifts, swells and lights each splat", { con, main, det, acc, lbl });
appendKeyed("beat", K);
