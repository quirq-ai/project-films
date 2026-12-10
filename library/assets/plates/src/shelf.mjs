// shelf: ONE REPOSITORY. The library as a bookcase: the cabinet is the repository, each book
// is a branch named owner/repo, the card catalog beside it is main (the tool and the index),
// and the box on top is attic (the retired). README.md:3. The spines carry example names only
// (the README's google-research/timesfm and the tests' made-up acme/... and stranger/code,
// FACTS.md): the library holds no project yet. The accent is one book, the one branch the
// hook line names; its note ("ONE BRANCH") is the keyed group "one".
//
//   node assets/plates/src/shelf.mjs

import { W, H, line, rect, path_, centreLine, ticks, register, mono, note, writePlate, rand, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
/** A spine label, reading upward from (x, y). */
const spine = (x, y, s, size = 18, ls = 1) =>
  `<text transform="translate(${x},${y}) rotate(-90)" font-size="${size}" letter-spacing="${ls}" class="mono" font-family="JetBrains Mono, ui-monospace, monospace" fill="currentColor">${esc(s)}</text>`;

// ---------------------------------------------------------------- construction
const FLOOR = 832;
con.push(line(60, FLOOR, W - 60, FLOOR));
con.push(ticks(360, FLOOR + 10, 1260, FLOOR + 10, 45, 6, 5));
con.push(centreLine(810, 70, 810, 820));
con.push(centreLine(360, 150, 1260, 150, [18, 6, 3, 6]));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the cabinet (the repository)
const CX0 = 360, CX1 = 1260, TOP = 160, MID = 472, BOT = 798;
main.push(rect(CX0, TOP, CX1 - CX0, BOT - TOP));
main.push(path_(`M${P(CX0 - 22, TOP)}L${P(CX0 - 22, TOP - 20)}L${P(CX1 + 22, TOP - 20)}L${P(CX1 + 22, TOP)}Z`)); // cornice
main.push(path_(`M${P(CX0 - 12, BOT)}L${P(CX0 - 12, FLOOR)}L${P(CX1 + 12, FLOOR)}L${P(CX1 + 12, BOT)}`)); // plinth
main.push(rect(CX0, MID, CX1 - CX0, 14)); // the shelf board
det.push(line(CX0 + 16, TOP, CX0 + 16, BOT));
det.push(line(CX1 - 16, TOP, CX1 - 16, BOT));
det.push(line(CX0 - 22, TOP - 12, CX1 + 22, TOP - 12));
det.push(line(CX0 - 12, BOT + 12, CX1 + 12, BOT + 12));

// ---------------------------------------------------------------- the books (branches)
// [width, height, label|null, accent?] per shelf, placed left to right on the board.
const upper = [
  [50, 236, "acme/tool"], [44, 210, null], [58, 262, "stranger/code"], [40, 198, null], [52, 228, "acme/docs"],
  [46, 250, null], [62, 270, "acme/lean"], [42, 214, null], [54, 238, "acme/big"], [48, 220, null],
  [44, 232, null], [50, 206, "acme/ci"], [42, 224, null], [66, 300, "google-research/timesfm", true],
];
const lower = [
  [46, 222, null], [56, 250, "acme/leaky"], [42, 208, null], [50, 236, "acme/core"], [60, 268, null],
  [44, 214, "acme/fsl"], [52, 242, null], [40, 200, null], [58, 256, null], [46, 226, null],
  [54, 248, null], [42, 212, null],
];
let ACC = null;
function shelfRow(books, floorY, seed) {
  let x = CX0 + 30;
  books.forEach(([w, h, label, isAcc], i) => {
    const y = floorY - h;
    const into = isAcc ? acc : main;
    into.push(rect(x, y, w, h, 3));
    // spine bands: two near the head, one near the foot
    const bands = `M${P(x + 4, y + 18)}L${P(x + w - 4, y + 18)}M${P(x + 4, y + 26)}L${P(x + w - 4, y + 26)}M${P(x + 4, floorY - 16)}L${P(x + w - 4, floorY - 16)}`;
    (isAcc ? acc : det).push(path_(bands));
    if (label) lbl.push(isAcc ? spine(x + w / 2 + 6, floorY - 24, label, 17, 0.4) : spine(x + w / 2 + 6, floorY - 26, label));
    else if (rand(i, seed) > 0.35) det.push(rect(x + w * 0.22, y + h * 0.36, w * 0.56, h * 0.2, 2)); // a blank label plate
    if (isAcc) ACC = { x, y, w, h };
    x += w + 6;
  });
  return x;
}
shelfRow(upper, MID, 3);
const endLower = shelfRow(lower, BOT, 7);
// a bookend after the last book of the lower shelf
det.push(path_(`M${P(endLower + 4, BOT)}L${P(endLower + 4, BOT - 120)}L${P(endLower + 16, BOT - 120)}L${P(endLower + 16, BOT - 12)}L${P(endLower + 70, BOT - 12)}L${P(endLower + 70, BOT)}`));

// ---------------------------------------------------------------- main: the card catalog
const KX = 96, KW = 196, KY = 590, KH = FLOOR - 590;
main.push(rect(KX, KY, KW, KH, 4));
main.push(line(KX - 10, KY, KX + KW + 10, KY));
for (let r = 0; r < 4; r++) for (let c = 0; c < 2; c++) {
  const dx = KX + 16 + c * 86, dy = KY + 16 + r * 54;
  det.push(rect(dx, dy, 72, 40, 3));
  det.push(rect(dx + 26, dy + 9, 20, 9, 1.5));
  det.push(line(dx + 30, dy + 28, dx + 42, dy + 28));
}
// the tool: a page on the catalog
det.push(path_(`M${P(KX + 54, KY)}L${P(KX + 62, KY - 58)}L${P(KX + 130, KY - 58)}L${P(KX + 140, KY - 44)}L${P(KX + 136, KY)}`));
det.push(path_(`M${P(KX + 70, KY - 40)}L${P(KX + 122, KY - 40)}M${P(KX + 68, KY - 28)}L${P(KX + 118, KY - 28)}M${P(KX + 66, KY - 16)}L${P(KX + 104, KY - 16)}`));
lbl.push(mono(KX + KW / 2, KY - 112, "main", { anchor: "middle", size: 26, ls: 3 }));
lbl.push(note(KX + KW / 2, KY - 80, "the tool and the index", { anchor: "middle", size: 22 }));

// ---------------------------------------------------------------- attic: the box on top
const AX = 1040, AY = TOP - 20 - 74, AW = 180, AH = 74;
main.push(rect(AX, AY, AW, AH, 3));
main.push(path_(`M${P(AX - 8, AY)}L${P(AX - 8, AY - 14)}L${P(AX + AW + 8, AY - 14)}L${P(AX + AW + 8, AY)}`));
det.push(rect(AX + 58, AY + 22, 64, 30, 2));
det.push(line(AX + 68, AY + 37, AX + 112, AY + 37));
det.push(line(AX + 14, AY + 8, AX + 14, AY + AH - 8));
det.push(line(AX + AW - 14, AY + 8, AX + AW - 14, AY + AH - 8));
lbl.push(mono(AX + AW + 30, AY + 30, "attic", { size: 26, ls: 3 }));
lbl.push(note(AX + AW + 30, AY + 62, "the retired", { size: 22 }));

// ---------------------------------------------------------------- titles and the accent's note
lbl.push(mono(80, 196, "ONE REPOSITORY", { size: 20, ls: 5 }));
lbl.push(note(80, 236, "quirq-ai/library", { size: 30 }));
lbl.push(mono(80, 318, "EXAMPLE NAMES", { size: 16, ls: 4 }));
lbl.push(note(80, 346, "the README's and the tests'", { size: 20 }));
// leader from the accent book to its note at the right
const ax = ACC.x + ACC.w, ay = ACC.y + 70;
acc.push(path_(`M${P(ax + 4, ay)}L${P(1320, ay)}L${P(1320, 304)}L${P(1356, 304)}`));

writePlate("shelf", "One repository: a branch per GitHub project, main for the tool and the index, attic for the retired", { con, main, det, acc, lbl });

// The accent book's note, a keyed group the scene fades in on "every GitHub project".
appendKeyed("shelf", {
  one: { w: 2.4, items: [
    mono(1366, 300, "ONE BRANCH", { size: 20, ls: 4 }).replace("<text ", '<text stroke="none" '),
    note(1366, 334, "per GitHub project,", { size: 22 }).replace("<text ", '<text stroke="none" '),
    note(1366, 362, "named owner/repo", { size: 22 }).replace("<text ", '<text stroke="none" '),
  ] },
});
