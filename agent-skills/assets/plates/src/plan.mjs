// plan: STEPS 1 TO 4 (SKILL.md:87-107). Under the stepper, four stations, each a keyed group
// the scene draws on the word that names it:
//   K-1 read the product: a browser in a viewfinder, captured at 2x (scripts/capture.mjs)
//   K-2 BRIEF.md: the message, the audience, the requester's own words
//   K-3 FACTS.md: a ledger, every claim with where it was checked
//   K-4 STORYBOARD.md: a block per frame, then src/film.mjs
// The construction layer (the column rules and the arrows between stations) engraves first.
//
//   node assets/plates/src/plan.mjs

import { line, circle, rect, path_, mono, note, display, arrow, file, writing, ticks, writePlate, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [];
const COL = [80, 450, 820, 1190]; // each station is 330 wide
const head = (i, n, title) => [display(COL[i], 270, String(n), { size: 58 }), mono(COL[i] + 46, 262, title, { size: 19, ls: 3 })];
const labels = (i, a, b, c) => [mono(COL[i], 664, a, { size: 18, ls: 0.5 }), note(COL[i], 702, b, { size: 23 }), c && (c.mono ? mono(COL[i], 734, c.mono, { size: 18, ls: 0.5 }) : note(COL[i], 734, c, { size: 23 }))].filter(Boolean);

// construction: a rule under each station's drawing, and the arrows from one to the next
for (const x of COL) con.push(line(x, 628, x + 330, 628));
con.push(arrow(398, 404, 440, 404, 9));
con.push(arrow(768, 404, 810, 404, 9));
con.push(arrow(1138, 404, 1180, 404, 9));

// 1 · read the product
const k1 = [...head(0, 1, "READ THE PRODUCT")];
k1.push(rect(112, 304, 266, 170, 10), line(112, 330, 378, 330));
for (const x of [128, 142, 156]) k1.push(circle(x, 317, 3.5));
k1.push(rect(132, 346, 110, 62, 4), writing(256, 356, 104, 3, 16, 3), writing(132, 428, 226, 2, 16, 5));
const vf = (x, y, sx, sy) => path_(`M${P(x, y + 22 * sy)}L${P(x, y)}L${P(x + 22 * sx, y)}`);
k1.push(vf(98, 290, 1, 1), vf(392, 290, -1, 1), vf(392, 488, -1, -1), vf(98, 488, 1, -1));
k1.push(arrow(245, 496, 245, 530, 9));
k1.push(rect(152, 540, 124, 74, 6), mono(214, 584, "@2x", { anchor: "middle", size: 17, ls: 0 }));
k1.push(rect(292, 558, 62, 38, 4), mono(323, 583, "1x", { anchor: "middle", size: 15, ls: 0 }));
k1.push(...labels(0, "scripts/capture.mjs", "real screens at 2x,", "never a mock"));

// 2 · brief
const k2 = [...head(1, 2, "BRIEF")];
k2.push(file(525, 298, 180, 236, 0.22));
k2.push(line(547, 334, 627, 334), writing(547, 362, 136, 3, 18, 7));
k2.push(line(549, 438, 549, 500), writing(563, 444, 118, 3, 26, 9));
k2.push(...labels(1, "BRIEF.md", "the message, the audience,", "the requester's own words"));

// 3 · facts
const k3 = [...head(2, 3, "FACTS")];
k3.push(rect(845, 298, 282, 236, 6), line(845, 336, 1127, 336), line(952, 298, 952, 534), line(1042, 298, 1042, 534));
k3.push(line(862, 318, 914, 318), line(966, 318, 1004, 318), line(1056, 318, 1104, 318));
for (const y of [364, 402, 440, 478, 516]) {
  k3.push(line(862, y, 862 + 56 + ((y * 7) % 20), y), line(966, y, 966 + 34 + ((y * 3) % 18), y));
  k3.push(path_(`M${P(1062, y - 2)}L${P(1069, y + 5)}L${P(1084, y - 9)}`), line(1092, y, 1110, y));
}
k3.push(...labels(2, "FACTS.md", "every claim, and where", "it was checked"));

// 4 · storyboard
const k4 = [...head(3, 4, "STORYBOARD")];
k4.push(rect(1205, 298, 300, 200, 6));
for (let r = 0; r < 2; r++)
  for (let c = 0; c < 3; c++) {
    const x = 1220 + c * 94, y = 312 + r * 92;
    k4.push(rect(x, y, 82, 56, 3), line(x, y + 70, x + 58, y + 70));
    k4.push((r + c) % 2 ? circle(x + 41, y + 28, 12) : path_(`M${P(x + 12, y + 44)}L${P(x + 34, y + 20)}L${P(x + 50, y + 34)}L${P(x + 70, y + 14)}`));
  }
k4.push(line(1205, 540, 1505, 540), ticks(1205, 540, 1505, 540, 20, 6, 5, 1));
k4.push(...labels(3, "STORYBOARD.md", "one block per frame, and", { mono: "src/film.mjs" }));

writePlate("plan", "Steps 1 to 4: read, brief, facts, storyboard", { con });
appendKeyed("plan", { 1: { w: 2.2, items: k1 }, 2: { w: 2.2, items: k2 }, 3: { w: 2.2, items: k3 }, 4: { w: 2.2, items: k4 } });
