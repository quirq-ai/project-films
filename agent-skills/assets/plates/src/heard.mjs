// heard: CHECKED, THEN HEARD. Under the stepper, the two checks the run makes on its words.
// Left, step 3's rule (SKILL.md:98-100, 155): a line of the script traces to a row of FACTS.md
// and where it was checked. Right, step 5's hearing check (SKILL.md:108-116): the take is
// transcribed back by scripts/stt-check.mjs, which prints a word it heard wrong in its own
// format, lower-cased (template/scripts/stt-check.mjs:43, 88, 91 on main); the word gets a SAY
// respelling (template/src/script.mjs:12) and a re-take until it prints "all clean". The
// example is the Innernet film's own (references/craft.md:65-68): plain "Innerpedia" came
// back as "Inopedia".
// Keyed groups, drawn on the words: K-t1 the script line, K-t2 the arrow and the ledger,
// K-t3 the row it traces to (accent), K-h1 the take, K-h2 the transcript, K-h3 the strike
// (accent), K-h4 the respelling and the re-take, K-h5 "all clean" (accent).
//
//   node assets/plates/src/heard.mjs

import { line, rect, path_, mono, note, display, arrow, curveArrow, file, writing, writePlate, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], lbl = [];
const acc = (items) => `<g class="acc">${items.join("")}</g>`;
const M = (x, y, s, size = 19) => mono(x, y, s, { size, ls: 0 });
const CW = 19 * 0.6; // JetBrains Mono advance at 19 px

// construction: the two panels' rules
con.push(line(80, 628, 740, 628), line(820, 628, 1520, 628));
// headers
lbl.push(display(80, 270, "3", { size: 58 }), mono(126, 262, "TRACED TO THE FACTS", { size: 19, ls: 3 }));
lbl.push(display(820, 270, "5", { size: 58 }), mono(866, 262, "HEARD BACK", { size: 19, ls: 3 }));

// left: a line of the script traces to a fact
const t1 = [file(98, 300, 250, 180, 0.12), M(118, 334, "src/script.mjs", 16), writing(118, 368, 200, 4, 26, 13)];
const t2 = [arrow(360, 394, 418, 394, 9), rect(430, 300, 300, 230, 6), M(450, 334, "FACTS.md", 16), line(430, 350, 730, 350)];
for (const y of [380, 418, 456, 494]) {
  t2.push(line(450, y, 530 + ((y * 5) % 30), y));
  if (y !== 418) t2.push(line(600, y, 650 + ((y * 3) % 20), y)); // the traced row carries its source instead
}
t2.push(note(80, 702, "every line and every label", { size: 23 }), note(80, 734, "traces to a checked fact", { size: 23 }));
const t3 = [acc([line(118, 394, 262, 394), rect(440, 400, 280, 32, 4), M(600, 423, "path:line", 16)])];

// right: the take is transcribed back
const hs = [18, 40, 70, 52, 100, 76, 34, 88, 60, 110, 46, 72, 28, 54, 82, 36, 64, 22];
const h1 = hs.map((h, i) => line(842 + i * 8, 390 - h / 2, 842 + i * 8, 390 + h / 2));
h1.push(M(842, 318, "the take", 16));
const OUT = '"innerpedia" heard as "inopedia"'; // the check prints the words it compares in lower case
const X0 = 1070;
const h2 = [arrow(996, 390, 1040, 390, 9), rect(1050, 300, 450, 140, 8), M(1070, 334, "node scripts/stt-check.mjs", 16), line(1050, 350, 1500, 350), M(X0, 398, OUT)];
const s0 = OUT.indexOf("inopedia") - 1, s1 = OUT.length;
const h3 = [acc([line(X0 + s0 * CW - 2, 392, X0 + s1 * CW + 2, 392)])];
const h4 = [rect(1050, 462, 450, 80, 8), M(1070, 490, "SAY", 16), M(1070, 524, '["Innerpedia", "Innerr-pedia"]'), curveArrow(1046, 502, 916, 530, 912, 456, 9), note(944, 560, "re-take", { anchor: "middle", size: 23 })];
const h5 = [acc([rect(1050, 558, 220, 54, 8), M(1070, 592, "all clean", 20), path_(`M${P(1214, 584)}L${P(1224, 594)}L${P(1246, 572)}`)])];
h2.push(note(820, 702, "the example is the Innernet film's own,", { size: 23 }), mono(820, 734, "references/craft.md", { size: 18, ls: 0.5 }));

writePlate("heard", "Checked, then heard: every line traced, every take transcribed", { con, lbl });
appendKeyed("heard", {
  t1: { w: 2.2, items: t1 }, t2: { w: 2.2, items: t2 }, t3: { w: 3.0, items: t3 },
  h1: { w: 2.2, items: h1 }, h2: { w: 2.2, items: h2 }, h3: { w: 3.4, items: h3 }, h4: { w: 2.2, items: h4 }, h5: { w: 3.0, items: h5 },
});
