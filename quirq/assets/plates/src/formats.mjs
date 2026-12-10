// formats: FOUR FORMATS. The only four output formats a channel may name, each with its one
// output file and what the checker requires of it (CONTRIBUTING.md:57-64,
// .github/scripts/check_structure.py:53-58 and 327-340). Drawn in the top half of the plate:
// the scene puts the checker's real output (a local run) under it.
//
// Keyed groups: K-check (a tick at the end of each row, drawn on "check") and K-web (the
// Website row ringed in the accent: the tanker channel's format).
//
//   node assets/plates/src/formats.mjs

import { W, line, circle, rect, path_, centreLine, ticks, file, writing, arrow, register, mono, note, display, writePlate, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const ROWS = [
  { name: "Slides", out: "output/slides.md", must: "# Title, slides split by ---" },
  { name: "One pager", out: "output/one-pager.md", must: "# Title" },
  { name: "Website", out: "output/index.html", must: "a complete HTML page" },
  { name: "GitHub URL", out: "output/github.url", must: "exactly one https://github.com/ URL" },
];
const Y = (i) => 128 + i * 100; // row centres
const GX = 372; // glyph centre

// ---------------------------------------------------------------- construction
con.push(line(40, 66, W - 40, 66));
con.push(ticks(40, 66, W - 40, 66, 60, 5, 5, -1));
for (let i = 1; i < 4; i++) con.push(centreLine(40, Y(i) - 50, W - 40, Y(i) - 50, [14, 8]));
con.push(line(40, Y(3) + 50, W - 40, Y(3) + 50));
for (const x of [300, 540, 990]) con.push(centreLine(x, 80, x, Y(3) + 44, [4, 8]));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, 960], [W - 40, 960]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the four rows
ROWS.forEach((r, i) => {
  const y = Y(i);
  lbl.push(display(60, y + 14, r.name, { size: 42 }));
  // the format's glyph
  if (i === 0) {
    // a deck: three slides, offset
    main.push(rect(GX - 34, y - 18, 62, 40, 4));
    det.push(path_(`M${P(GX - 28, y - 18)}L${P(GX - 28, y - 25)}L${P(GX + 34, y - 25)}L${P(GX + 34, y + 15)}L${P(GX + 28, y + 15)}`));
    det.push(path_(`M${P(GX - 22, y - 25)}L${P(GX - 22, y - 31)}L${P(GX + 40, y - 31)}L${P(GX + 40, y + 9)}L${P(GX + 34, y + 9)}`));
    det.push(line(GX - 26, y - 8, GX + 8, y - 8));
    det.push(writing(GX - 26, y + 2, 46, 2, 8, 2));
  } else if (i === 1) {
    // one page of writing
    main.push(file(GX - 24, y - 32, 48, 64));
    det.push(line(GX - 16, y - 18, GX + 4, y - 18));
    det.push(writing(GX - 16, y - 6, 32, 4, 9, 5));
  } else if (i === 2) {
    // a browser window
    main.push(rect(GX - 38, y - 28, 76, 56, 6));
    det.push(line(GX - 38, y - 15, GX + 38, y - 15));
    for (const dx of [-30, -23, -16]) det.push(circle(GX + dx, y - 21.5, 2.2));
    det.push(path_(`M${P(GX - 30, y + 14)}Q${P(GX - 20, y + 4)} ${P(GX - 10, y + 14)}T${P(GX + 10, y + 14)}T${P(GX + 30, y + 14)}`));
    det.push(writing(GX - 30, y - 4, 40, 1, 0, 3));
  } else {
    // a pull request: two commits and a branch merging
    main.push(circle(GX - 20, y - 20, 6));
    main.push(circle(GX - 20, y + 20, 6));
    main.push(circle(GX + 22, y + 20, 6));
    det.push(line(GX - 20, y - 14, GX - 20, y + 14));
    det.push(path_(`M${P(GX + 22, y + 14)}L${P(GX + 22, y - 6)}Q${P(GX + 22, y - 20)} ${P(GX + 8, y - 20)}L${P(GX - 4, y - 20)}`));
    det.push(path_(`M${P(GX + 2, y - 25)}L${P(GX - 4, y - 20)}L${P(GX + 2, y - 15)}`));
  }
  // to its one file
  main.push(arrow(GX + 58, y, 532, y, 11));
  main.push(file(560, y - 25, 36, 48));
  det.push(writing(568, y - 10, 18, 3, 9, 7 + i));
  lbl.push(mono(614, y + 8, r.out, { size: 23, ls: 0.5 }));
  lbl.push(mono(1012, y + 7, r.must, { size: 20, ls: 0.3 }));
});

lbl.push(mono(60, 52, "OUTPUT FORMAT", { size: 16, ls: 4 }));
lbl.push(mono(560, 52, "ITS ONE FILE", { size: 16, ls: 4 }));
lbl.push(mono(1012, 52, "MUST CONTAIN · CHECKED", { size: 16, ls: 4 }));

writePlate("formats", "Four formats: Slides, One pager, Website, GitHub URL, each one output file", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed
const tick = (y) => path_(`M${P(1508, y - 2)}L${P(1522, y + 12)}L${P(1548, y - 16)}`);
appendKeyed("formats", {
  check: { w: 3.2, items: ROWS.map((_, i) => tick(Y(i))) },
  web: {
    w: 3.0,
    items: [
      `<rect pathLength="100" x="26" y="${Y(2) - 44}" width="${W - 52}" height="88" rx="14"/>`,
      note(270, Y(2) + 36, "the tanker channel", { size: 22, anchor: "end" }).replace("fill=\"currentColor\"", "fill=\"currentColor\" stroke=\"none\""),
    ],
  },
});
