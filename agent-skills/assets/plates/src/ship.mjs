// ship: STEPS 9 AND 10 (SKILL.md:133-142). Under the stepper: the gate, `npm run check` with
// its four checks (runtime, layout, motion, contrast), which must pass with 0 errors; the
// render, renders/master.mp4 at 1920x1080 with the captions burned in (SKILL.md:8-11, 54);
// and scripts/deliver.mjs with its three outputs, the web copy (H.264, CRF 24, loudness
// -16 LUFS: template/scripts/deliver.mjs:3-4, 33), the WebVTT captions (:58-60) and the
// poster JPEG (:66). Keyed groups, drawn on the words: K-g0 the gate, K-g1..g4 its ticks,
// K-g5 the 0 ERRORS stamp (accent), K-r1 the master, K-d1..d3 the three outputs.
//
//   node assets/plates/src/ship.mjs

import { line, rect, path_, mono, note, display, dimLine, curveArrow, writePlate, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [];
const acc = (items) => `<g class="acc">${items.join("")}</g>`;
for (const [a, b] of [[80, 560], [640, 1040], [1100, 1520]]) con.push(line(a, 628, b, 628));

// 9 · the gate
const g0 = [display(80, 270, "9", { size: 58 }), mono(126, 262, "GATE", { size: 19, ls: 3 })];
g0.push(rect(98, 298, 440, 290, 10), mono(122, 334, "npm run check", { size: 20, ls: 0 }), line(98, 352, 538, 352));
const ROWS = ["runtime", "layout", "motion", "contrast"];
const rowY = (i) => 400 + i * 50;
ROWS.forEach((r, i) => g0.push(rect(122, rowY(i) - 21, 26, 26, 4), mono(166, rowY(i), r, { size: 22, ls: 0.5 })));
g0.push(mono(80, 664, "./scripts/finish.sh, then", { size: 18, ls: 0.5 }), note(80, 702, "the check must pass", { size: 23 }), note(80, 734, "with 0 errors", { size: 23 }));
const tick = (i) => [path_(`M${P(127, rowY(i) - 9)}L${P(134, rowY(i) - 1)}L${P(147, rowY(i) - 17)}`)];
const g5 = [acc([`<g transform="rotate(-8 424 452)">${rect(334, 410, 180, 84, 10)}${rect(342, 418, 164, 68, 7)}${mono(424, 462, "0 ERRORS", { anchor: "middle", size: 24, ls: 2 })}</g>`])];

// 10 · the render
const r1 = [display(640, 270, "10", { size: 58 }), mono(712, 262, "RENDER", { size: 19, ls: 3 })];
r1.push(rect(660, 330, 360, 214, 6));
for (let i = 0; i < 13; i++) r1.push(rect(672 + i * 26.5, 338, 12, 8, 2), rect(672 + i * 26.5, 528, 12, 8, 2));
r1.push(rect(680, 356, 320, 162, 3));
r1.push(path_(`M${P(700, 470)}L${P(760, 410)}L${P(800, 440)}L${P(850, 386)}`), line(870, 400, 980, 400), line(870, 424, 960, 424));
r1.push(line(760, 500, 920, 500));
r1.push(dimLine(660, 312, 1020, 312), mono(840, 302, "1920x1080", { anchor: "middle", size: 15, ls: 1 }));
r1.push(mono(640, 664, "renders/master.mp4", { size: 18, ls: 0.5 }), note(640, 702, "the film, its captions", { size: 23 }), note(640, 734, "burned in", { size: 23 }));

// deliver: three outputs
const out = (i, label, sub, inner) => {
  const y = 300 + i * 110;
  return [rect(1120, y, 110, 68, 4), ...inner(1120, y), mono(1250, y + 28, label, { size: 21, ls: 0.5 }), mono(1250, y + 56, sub, { size: 15, ls: 0.3 }), curveArrow(1026, 437, 1080, y + 34, 1112, y + 34, 8)];
};
const d1 = [mono(1100, 262, "scripts/deliver.mjs", { size: 19, ls: 1 }), ...out(0, "web copy", "H.264 · CRF 24 · -16 LUFS", (x, y) => [path_(`M${P(x + 46, y + 20)}L${P(x + 70, y + 34)}L${P(x + 46, y + 48)}Z`)])];
const d2 = out(1, "captions", "WebVTT", (x, y) => [line(x + 22, y + 40, x + 88, y + 40), line(x + 34, y + 54, x + 76, y + 54)]);
const d3 = [...out(2, "poster", "JPEG", (x, y) => [path_(`M${P(x + 10, y + 58)}L${P(x + 42, y + 28)}L${P(x + 62, y + 46)}L${P(x + 76, y + 34)}L${P(x + 100, y + 58)}`), `<circle cx="${x + 84}" cy="${y + 18}" r="7"/>`]), note(1100, 702, "the web copy, captions", { size: 23 }), note(1100, 734, "and poster", { size: 23 })];

writePlate("ship", "Steps 9 and 10: the gate, then the render", { con });
appendKeyed("ship", {
  g0: { w: 2.2, items: g0 }, g1: { w: 2.6, items: tick(0) }, g2: { w: 2.6, items: tick(1) }, g3: { w: 2.6, items: tick(2) }, g4: { w: 2.6, items: tick(3) },
  g5: { w: 2.6, items: g5 }, r1: { w: 2.2, items: r1 }, d1: { w: 2.2, items: d1 }, d2: { w: 2.2, items: d2 }, d3: { w: 2.2, items: d3 },
});
