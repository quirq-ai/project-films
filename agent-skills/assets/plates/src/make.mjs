// make: STEPS 5 TO 8 (SKILL.md:108-132). Under the stepper, four stations, each a keyed
// group the scene draws on the word that names it:
//   K-5  script and voice: one line per frame (src/script.mjs), voiced into a take
//   K-6  plates: one diagram in five layers, the accent layer in the accent
//   K-7  scenes: one module per frame on the timeline (src/scenes/, src/ENGINE.md)
//   K-8  music and sound: the bed with its two cues (src/music.mjs) and eight sound marks
//   K-8s the two swells into the cards, the same curve drawn again in the accent
//
//   node assets/plates/src/make.mjs

import { line, circle, rect, path_, mono, note, display, arrow, file, writing, centreLine, writePlate, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [];
const COL = [80, 450, 820, 1190];
const head = (i, n, title) => [display(COL[i], 270, String(n), { size: 58 }), mono(COL[i] + 46, 262, title, { size: 19, ls: 3 })];
const labels = (i, a, b, c) => [mono(COL[i], 664, a, { size: 18, ls: 0.5 }), note(COL[i], 702, b, { size: 23 }), note(COL[i], 734, c, { size: 23 })];
const acc = (items) => `<g class="acc">${items.join("")}</g>`;

for (const x of COL) con.push(line(x, 628, x + 330, 628));
con.push(arrow(398, 420, 440, 420, 9));
con.push(arrow(768, 420, 810, 420, 9));
con.push(arrow(1138, 420, 1180, 420, 9));

// 5 · script and voice
const k5 = [...head(0, 5, "VOICE")];
k5.push(file(98, 300, 150, 230, 0.16), writing(116, 338, 108, 8, 22, 11));
k5.push(arrow(258, 415, 290, 415, 8));
const hs = [20, 46, 80, 58, 120, 92, 40, 104, 70, 130, 54, 86, 34, 60];
hs.forEach((h, i) => k5.push(line(300 + i * 7, 415 - h / 2, 300 + i * 7, 415 + h / 2)));
k5.push(...labels(0, "src/script.mjs", "one line per frame,", "voiced, then heard back"));

// 6 · plates: five layers, exploded
const k6 = [...head(1, 6, "PLATES")];
const LAY = ["CONSTRUCTION", "MAIN", "DETAIL", "ACCENT", "LABELS"];
const cx = 560, hw = 92, hh = 24;
k6.push(line(cx - hw, 322, cx - hw, 538), line(cx + hw, 322, cx + hw, 538));
LAY.forEach((name, i) => {
  const y = 322 + i * 54;
  const sheet = path_(`M${P(cx - hw, y)}L${P(cx, y - hh)}L${P(cx + hw, y)}L${P(cx, y + hh)}Z`);
  const label = mono(cx + hw + 14, y + 6, name, { size: 15, ls: 1 });
  if (name === "ACCENT") k6.push(acc([sheet, label]));
  else k6.push(sheet, label);
});
k6.push(...labels(1, "assets/plates/src/", "five layers, one idea,", "drawn on as it is named"));

// 7 · scenes: modules onto a timeline
const k7 = [...head(2, 7, "SCENES")];
for (const [i, x] of [[0, 850], [1, 942], [2, 1034]]) {
  k7.push(file(x, 300, 66, 84, 0.26), writing(x + 12, 330, 40, 3, 14, 20 + i));
  k7.push(arrow(x + 33, 392, x + 33, 430, 7));
}
k7.push(rect(840, 440, 290, 100, 6), line(840, 490, 1130, 490));
let bx = 852;
for (const [w, row] of [[52, 0], [66, 0], [40, 0], [70, 0], [36, 1], [88, 1], [58, 1], [60, 1]]) {
  if (row === 1 && bx > 1100) bx = 852;
  k7.push(rect(bx, row ? 502 : 454, w, 26, 3));
  bx += w + 8;
}
k7.push(line(1010, 432, 1010, 548), path_(`M${P(1002, 432)}L${P(1018, 432)}L${P(1010, 442)}Z`));
k7.push(...labels(2, "src/scenes/", "one module per frame,", "following src/ENGINE.md"));

// 8 · music and sound
const k8 = [...head(3, 8, "MUSIC")];
k8.push(line(1205, 478, 1505, 478));
const SW1 = "C1272,410 1280,374 1290,374C1300,374 1308,410 1318,430", SW2 = "C1412,410 1420,358 1430,358C1440,358 1448,410 1458,430";
k8.push(path_(`M1205,462C1235,462 1250,452 1262,430${SW1}C1330,452 1345,458 1360,458C1375,458 1390,452 1402,430${SW2}C1470,452 1485,460 1505,460`));
k8.push(centreLine(1290, 330, 1290, 478, [6, 6]), centreLine(1430, 330, 1430, 478, [6, 6]));
k8.push(mono(1290, 318, "I", { anchor: "middle", size: 18, ls: 0 }), mono(1430, 318, "II", { anchor: "middle", size: 18, ls: 0 }));
for (let i = 0; i < 8; i++) k8.push(circle(1222 + i * 38, 572, 9));
k8.push(...labels(3, "src/music.mjs", "a bed that swells,", "eight sound marks"));
// the swells, drawn again over the same curve in the accent
const k8s = [acc([path_(`M1262,430${SW1}`), path_(`M1402,430${SW2}`)])];

writePlate("make", "Steps 5 to 8: voice, plates, scenes, music", { con });
appendKeyed("make", { 5: { w: 2.2, items: k5 }, 6: { w: 2.2, items: k6 }, 7: { w: 2.2, items: k7 }, 8: { w: 2.2, items: k8 }, "8s": { w: 3.0, items: k8s } });
