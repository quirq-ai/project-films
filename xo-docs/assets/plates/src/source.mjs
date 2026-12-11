// source: ONE SOURCE. One folder of MDX (content/docs, 136 files) goes through one loader
// (src/lib/source.ts) and comes out four ways (FACTS.md, "How it is laid out" and "For
// agents"): the pages people read under /docs; the Search box (src/app/api/search/route.ts);
// markdown at <page>.mdx or on an Accept header, plus llms.txt and llms-full.txt
// (src/proxy.ts, src/app/llms*.txt); and the index Ask AI searches (src/app/api/chat/route.ts).
// The folder and the loader engrave first; the way in is the accent; each way out is a keyed
// group (K-1 to K-4) drawn on the word that names it.
//
//   node assets/plates/src/source.mjs

import { W, H, line, circle, rect, path_, centreLine, ticks, writing, register, mono, note, writePlate, folder, arrow, curveArrow, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const HX = 690, HY = 492, HR = 128; // the loader
const GX = 958; // left edge of the outlet glyphs
const LX = 1116; // outlet labels
const OY = [192, 392, 592, 792];

// ---------------------------------------------------------------- construction
con.push(centreLine(90, HY, 940, HY));
con.push(centreLine(HX, 300, HX, 690));
con.push(centreLine(GX + 64, 130, GX + 64, 850));
con.push(circle(HX, HY, HR + 34));
con.push(ticks(90, 700, 380, 700, 14, 5, 7, 1));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the folder
main.push(folder(90, 386, 290, 212));
for (let i = 0; i < 3; i++) det.push(rect(130 + i * 74, 426, 58, 72, 4));
for (let i = 0; i < 3; i++) det.push(writing(140 + i * 74, 446, 38, 3, 14, i + 5));
lbl.push(mono(235, 544, "content/docs", { anchor: "middle", size: 22, ls: 1 }));
lbl.push(note(235, 576, "136 MDX files", { anchor: "middle", size: 23 }));

// ---------------------------------------------------------------- the loader
main.push(circle(HX, HY, HR));
{
  let d = "";
  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * Math.PI * 2, r1 = HR + 4, r2 = HR + (i % 4 === 0 ? 16 : 9);
    d += `M${P(HX + r1 * Math.cos(a), HY + r1 * Math.sin(a))}L${P(HX + r2 * Math.cos(a), HY + r2 * Math.sin(a))}`;
  }
  det.push(path_(d));
}
lbl.push(mono(HX, HY - 6, "SOURCE", { anchor: "middle", size: 24, ls: 5 }));
lbl.push(note(HX, HY + 28, "one loader", { anchor: "middle", size: 23 }));
lbl.push(mono(HX, HY + HR + 52, "src/lib/source.ts", { anchor: "middle", size: 18, ls: 1 }));

// ---------------------------------------------------------------- the way in (accent)
acc.push(arrow(388, HY, HX - HR - 10, HY, 13));
acc.push(circle(HX, HY, HR - 30));

// ---------------------------------------------------------------- the four ways out (keyed)
const bend = (y) => {
  const sy = HY + Math.max(-62, Math.min(62, (y - HY) * 0.35));
  const sx = HX + Math.sqrt(HR * HR - (sy - HY) ** 2) + 8;
  return curveArrow(sx, sy, GX - 90, y, GX - 14, y, 11);
};
const groups = {
  // the pages: a browser window with ruled lines
  1: { w: 2.2, items: [
    bend(OY[0]),
    rect(GX, OY[0] - 46, 128, 92, 8),
    line(GX, OY[0] - 26, GX + 128, OY[0] - 26),
    circle(GX + 13, OY[0] - 36, 3.2), circle(GX + 25, OY[0] - 36, 3.2), circle(GX + 37, OY[0] - 36, 3.2),
    writing(GX + 16, OY[0] - 8, 96, 3, 15, 3),
    mono(LX, OY[0] - 8, "PAGES", { size: 24, ls: 5 }),
    note(LX, OY[0] + 28, "under /docs, for people", { size: 24 }),
  ] },
  // the search box: a lens
  2: { w: 2.2, items: [
    bend(OY[1]),
    circle(GX + 52, OY[1] - 10, 34),
    path_(`M${P(GX + 76, OY[1] + 14)}L${P(GX + 112, OY[1] + 50)}`),
    mono(LX, OY[1] - 8, "SEARCH", { size: 24, ls: 5 }),
    note(LX, OY[1] + 28, "the Search box", { size: 24 }),
  ] },
  // markdown: a sheet with a heading mark
  3: { w: 2.2, items: [
    bend(OY[2]),
    path_(`M${P(GX + 8, OY[2] - 58)}L${P(GX + 84, OY[2] - 58)}L${P(GX + 112, OY[2] - 30)}L${P(GX + 112, OY[2] + 58)}L${P(GX + 8, OY[2] + 58)}Z`),
    path_(`M${P(GX + 28, OY[2] - 28)}L${P(GX + 52, OY[2] - 28)}M${P(GX + 28, OY[2] - 16)}L${P(GX + 52, OY[2] - 16)}M${P(GX + 36, OY[2] - 38)}L${P(GX + 33, OY[2] - 6)}M${P(GX + 47, OY[2] - 38)}L${P(GX + 44, OY[2] - 6)}`),
    writing(GX + 28, OY[2] + 14, 64, 3, 14, 9),
    mono(LX, OY[2] - 22, "MARKDOWN", { size: 24, ls: 5 }),
    mono(LX, OY[2] + 14, "<page>.mdx · Accept: text/markdown", { size: 19, ls: 1 }),
    mono(LX, OY[2] + 44, "llms.txt · llms-full.txt", { size: 19, ls: 1 }),
  ] },
  // Ask AI: a speech bubble with a lens in it
  4: { w: 2.2, items: [
    bend(OY[3]),
    path_(`M${P(GX + 12, OY[3] - 40)}L${P(GX + 116, OY[3] - 40)}Q${P(GX + 128, OY[3] - 40)} ${P(GX + 128, OY[3] - 28)}L${P(GX + 128, OY[3] + 16)}Q${P(GX + 128, OY[3] + 28)} ${P(GX + 116, OY[3] + 28)}L${P(GX + 40, OY[3] + 28)}L${P(GX + 18, OY[3] + 48)}L${P(GX + 22, OY[3] + 28)}L${P(GX + 12, OY[3] + 28)}Q${P(GX, OY[3] + 28)} ${P(GX, OY[3] + 16)}L${P(GX, OY[3] - 28)}Q${P(GX, OY[3] - 40)} ${P(GX + 12, OY[3] - 40)}Z`),
    circle(GX + 40, OY[3] - 8, 13),
    path_(`M${P(GX + 49, OY[3] + 1)}L${P(GX + 60, OY[3] + 12)}`),
    writing(GX + 70, OY[3] - 16, 40, 2, 14, 4),
    mono(LX, OY[3] - 8, "ASK AI", { size: 24, ls: 5 }),
    note(LX, OY[3] + 28, "searches the same pages", { size: 24 }),
  ] },
};

writePlate("source", "One folder of MDX through one loader, out four ways: pages, search, markdown, Ask AI", { con, main, det, acc, lbl });
appendKeyed("source", groups);
