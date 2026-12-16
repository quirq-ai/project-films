// lids: ANY OF THE SIX WILL DO. The rule for a heading's closing tag as six lids on a rack, h1 to h6,
// all the same width, and the heading's box waiting open beside them. The second lid is keyed: in
// frame 08 it leaves the rack and shuts the box it was not made for.
//
//   node assets/plates/src/lids.mjs       (content x 40 to 1570, y 236 to 840: frame 08 mounts it low)

import { line, rect, path_, centreLine, dimLine, hatch, mono, note, writePlate, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

export const LID = { x: 110, w: 520, h: 46, y0: 276, dy: 94 };
export const BOX = { x: 968, y: 566, w: 520, h: 250 };

const con = [], main = [], det = [], acc = [], lbl = [];
const lid = (x, y, n) => ({
  main: [rect(x, y, LID.w, LID.h, 8), path_(`M${P(x + 30, y + LID.h)}L${P(x + 30, y + LID.h + 15)}L${P(x + LID.w - 30, y + LID.h + 15)}L${P(x + LID.w - 30, y + LID.h)}`), path_(`M${P(x + LID.w / 2 - 26, y)}Q${P(x + LID.w / 2 - 26, y - 15)} ${P(x + LID.w / 2, y - 15)}Q${P(x + LID.w / 2 + 26, y - 15)} ${P(x + LID.w / 2 + 26, y)}`)],
  det: [hatch(x + 4, y + LID.h - 9, LID.w - 8, 7, 8, -45), hatch(x + 32, y + LID.h + 2, LID.w - 64, 11, 9, 45)],
  lbl: [mono(x + 26, y + 31, `</h${n}>`, { size: 27, ls: 0, weight: 600 })],
});

// ---------------------------------------------------------------- the rack
for (const x of [LID.x - 18, LID.x + LID.w + 18]) main.push(line(x, 252, x, 840));
for (let i = 0; i < 6; i++) {
  const y = LID.y0 + i * LID.dy + LID.h;
  det.push(path_(`M${P(LID.x - 18, y + 4)}L${P(LID.x + 26, y + 4)}M${P(LID.x - 18, y + 16)}L${P(LID.x - 8, y + 4)}M${P(LID.x + LID.w + 18, y + 4)}L${P(LID.x + LID.w - 26, y + 4)}M${P(LID.x + LID.w + 18, y + 16)}L${P(LID.x + LID.w + 8, y + 4)}`));
  if (i === 1) continue;
  const l = lid(LID.x, LID.y0 + i * LID.dy, i + 1);
  main.push(...l.main); det.push(...l.det); lbl.push(...l.lbl);
}
main.push(line(LID.x - 44, 840, LID.x + LID.w + 44, 840));

// ---------------------------------------------------------------- the box
const { x, y, w, h } = BOX;
main.push(path_(`M${P(x, y)}L${P(x, y + h)}L${P(x + w, y + h)}L${P(x + w, y)}`), path_(`M${P(x, y)}L${P(x + 22, y)}L${P(x + 22, y + 26)}M${P(x + w, y)}L${P(x + w - 22, y)}L${P(x + w - 22, y + 26)}`));
main.push(path_(`M${P(x + 22, y + 26)}L${P(x + w - 22, y + 26)}`));
det.push(rect(x + 12, y + 40, w - 24, h - 54, 4), hatch(x + 3, y + 42, 8, h - 46, 8, -45), hatch(x + w - 11, y + 42, 8, h - 46, 8, -45), hatch(x + 4, y + h - 13, w - 8, 11, 9, -45));
main.push(line(x - 60, y + h, x + w + 60, y + h));

// ---------------------------------------------------------------- the same width, over the rack and over the box
con.push(dimLine(x, 246, x + w, 246), line(x, 238, x, 540), line(x + w, 238, x + w, 540), centreLine(x + w / 2, 230, x + w / 2, 850));
con.push(dimLine(LID.x, 246, LID.x + LID.w, 246), line(LID.x, 238, LID.x, 274), line(LID.x + LID.w, 238, LID.x + LID.w, 274));
writePlate("lids", "Six lids, one width, one box", { con, main, det, acc, lbl });

const two = lid(LID.x, LID.y0 + LID.dy, 2);
const dash = []; // the place it leaves
for (let i = 0; i < 18; i++) dash.push(`M${P(LID.x + (LID.w * (i + 0.2)) / 18, LID.y0 + LID.dy)}h15M${P(LID.x + (LID.w * (i + 0.2)) / 18, LID.y0 + LID.dy + LID.h)}h15`);
appendKeyed("lids", {
  gap: { w: 1.6, items: [path_(dash.join(""))] },
  lid: { w: 3, items: [...two.main, ...two.lbl] },
  six: { w: 3.2, items: [path_(`M${P(672, LID.y0 - 6)}L${P(692, LID.y0 - 6)}L${P(692, LID.y0 + 5 * LID.dy + LID.h + 10)}L${P(672, LID.y0 + 5 * LID.dy + LID.h + 10)}M${P(692, LID.y0 + 252)}L${P(712, LID.y0 + 252)}`)] },
  heading: { w: 2, items: [mono(x + 34, y + 84, "<h1>", { size: 27, ls: 0, weight: 600 }), note(x + 34, y + 168, "Trail Kettle 1.2 L", { size: 60 })] },
});
