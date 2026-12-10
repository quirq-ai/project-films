// anatomy: INSIDE A SKILL. The folder skills/explainer-film/ on main (4e2b006): SKILL.md on
// the left, its own first lines legible (SKILL.md:1-6) and its run as ten numbered rows
// (SKILL.md:74-142); beside it, what it needs (README.md:3-5): template/ (41 files: scripts/
// 12, src/ 14, assets/ 5), references/ (22 files: craft.md and two example films) and
// ASSETS.md (third-party material, README.md:31). Counts from `git ls-tree` (FACTS.md).
// The folder engraves first. Keyed groups, drawn on the words: K-page SKILL.md; K-what,
// K-when, K-steps the three brackets (accent: what the README says a SKILL.md holds);
// K-tpl, K-ref, K-assets the three things beside it, K-beside their caption.
//
//   node assets/plates/src/anatomy.mjs

import { line, rect, path_, mono, note, file, folder, writing, centreLine, writePlate, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], lbl = [];
const acc = (items) => `<g class="acc">${items.join("")}</g>`;
const M = (x, y, s, size = 17) => mono(x, y, s, { size, ls: 0 });

// the folder of its own
main.push(path_(`M${P(60, 160)}L${P(60, 840)}L${P(1540, 840)}L${P(1540, 160)}L${P(540, 160)}L${P(512, 120)}L${P(74, 120)}Q${P(60, 120)} ${P(60, 134)}Z`));
lbl.push(mono(92, 150, "skills/explainer-film/", { size: 24, ls: 1 }));
con.push(centreLine(850, 196, 850, 806, [10, 8]));

// SKILL.md, a page
const page = [file(120, 190, 470, 610, 0.08)];
page.push(M(146, 226, "---"), M(146, 254, "name: explainer-film"));
page.push(M(146, 282, "description: Make a narrated"), M(146, 306, "explainer film (1 to 3 minutes, 1080p ..."));
page.push(M(146, 334, "Use when asked for an explainer"), M(146, 358, "video, a product walkthrough film ..."));
page.push(M(146, 386, "---"));
page.push(M(146, 428, "# Explainer film", 18), writing(146, 456, 400, 3, 20, 3));
page.push(M(146, 548, "## The run", 18));
const RUN = ["Read the product.", "Brief.", "Facts.", "Storyboard.", "Script and voice.", "Plates.", "Scenes.", "Music and sound.", "Gate.", "Render and deliver."];
RUN.forEach((s, i) => {
  const y = 578 + i * 21;
  page.push(mono(174, y, `${i + 1}.`, { anchor: "end", size: 15, ls: 0 }), M(182, y, s, 15), line(366, y - 5, 366 + 90 + ((i * 37) % 110), y - 5));
});
page.push(mono(120, 826, "SKILL.md · 164 LINES", { size: 18, ls: 3 }));

// the three brackets: what it does, when to use it, the steps
const bracket = (y1, y2, label) => acc([path_(`M${P(604, y1)}L${P(614, y1)}L${P(614, y2)}L${P(604, y2)}M${P(614, (y1 + y2) / 2)}L${P(628, (y1 + y2) / 2)}`), mono(638, (y1 + y2) / 2 + 7, label, { size: 18, ls: 2 })]);
const what = [bracket(266, 314, "WHAT IT DOES")];
const when = [bracket(318, 366, "WHEN TO USE IT")];
const steps = [bracket(560, 778, "THE STEPS")];

// beside it: what it needs
const tpl = [folder(890, 196, 128, 92), mono(1044, 232, "template/", { size: 24, ls: 1 }), note(1044, 266, "41 files: the engine", { size: 23 }), M(1044, 298, "scripts/ 12 · src/ 14 · assets/ 5", 16)];
const ref = [folder(890, 404, 128, 92), mono(1044, 440, "references/", { size: 24, ls: 1 }), note(1044, 474, "22 files: craft.md and", { size: 23 }), note(1044, 506, "two example films", { size: 23 })];
const assets = [file(906, 600, 96, 124, 0.24), writing(922, 640, 64, 4, 16, 8), mono(1044, 642, "ASSETS.md", { size: 24, ls: 1 }), note(1044, 676, "the third-party material", { size: 23 }), note(1044, 708, "it uses, listed", { size: 23 })];
const beside = [note(880, 790, "beside it: whatever it needs", { size: 24 })];

writePlate("anatomy", "Inside a skill: SKILL.md and whatever it needs", { con, main, lbl });
appendKeyed("anatomy", {
  page: { w: 2.0, items: page }, what: { w: 2.8, items: what }, when: { w: 2.8, items: when }, steps: { w: 2.8, items: steps },
  tpl: { w: 2.2, items: tpl }, ref: { w: 2.2, items: ref }, assets: { w: 2.2, items: assets }, beside: { w: 2.2, items: beside },
});
