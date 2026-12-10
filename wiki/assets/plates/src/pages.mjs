// pages: ONE FOLDER, ONE PAGE. quirq_wiki/scan.py, layout.py, render.py and summarize.py as a
// plate, on the real galileo repository (snapshot 10b5507). Left, its seven folders and the
// page each becomes (encode_folder: "/" becomes "__"), with the 24 skipped directory names.
// Middle, the page for src (galileo/src.md): the marker, the title, the source link, and the
// four files, each a heading, a few lines and a link line. Right, the fixed rules by kind of
// file, with the count of each kind in the 9 Dec 2026 snapshot (7,202 in all). Accent: no
// language model in the daily run (llm.py runs only with an API key; wiki-sync.yml sets none).
//
//   node assets/plates/src/pages.mjs

import { line, rect, path_, P, arrow, folder, file, writing, mono, note, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];

// ---------------------------------------------------------------- 1. every folder of galileo
const TREE = [
  [0, "galileo/", "_root.md"],
  [1, "docs/", "docs.md"],
  [1, "sample-app/", "sample-app.md"],
  [2, "public/", "sample-app__public.md"],
  [1, "src/", "src.md"],
  [1, "telescope/", "telescope.md"],
  [1, "test/", "test.md"],
];
const RX = 100, RY = (i) => 218 + i * 64, PX = 372;
lbl.push(mono(RX, 150, "EVERY FOLDER", { size: 18, ls: 4, weight: 600 }));
con.push(path_(`M${P(RX + 16, RY(0) + 16)}L${P(RX + 16, RY(6))}`));
con.push(path_(`M${P(RX + 56, RY(2) + 16)}L${P(RX + 56, RY(3))}`));
TREE.forEach(([lv, name], i) => {
  const x = RX + lv * 40, y = RY(i);
  if (lv) con.push(line(x - 24, y, x - 6, y));
  main.push(folder(x - 4, y - 14, 30, 24));
  lbl.push(mono(x + 36, y + 6, name, { size: 18, ls: 0.5 }));
});
lbl.push(mono(RX, RY(6) + 70, "SKIPPED, NO PAGE: 24 NAMES", { size: 15, ls: 2, weight: 600 }));
lbl.push(mono(RX, RY(6) + 98, ".git node_modules venv __pycache__", { size: 15, ls: 0 }));
lbl.push(mono(RX, RY(6) + 122, "dist build .next coverage target ...", { size: 15, ls: 0 }));

// ---------------------------------------------------------------- 2. one page: galileo/src.md
const GX = 690, GY = 182, GW = 400, GH = 618;
lbl.push(mono(GX, 150, "ONE PAGE", { size: 18, ls: 4, weight: 600 }));
main.push(file(GX, GY, GW, GH, 0.1));
lbl.push(mono(GX + 26, GY + 42, "<!-- quirq-wiki-generated", { size: 13, ls: 0 }));
lbl.push(mono(GX + 26, GY + 60, "     repo=galileo dir=src -->", { size: 13, ls: 0 }));
lbl.push(mono(GX + 26, GY + 100, "# galileo / src", { size: 21, ls: 0.5, weight: 600 }));
lbl.push(mono(GX + 26, GY + 128, "Source: src in galileo", { size: 14, ls: 0 }));
det.push(line(GX + 26, GY + 146, GX + GW - 26, GY + 146));
const FILES = [["files.mjs", 12544], ["inject.mjs", 8139], ["server.mjs", 19353], ["sources.mjs", 7963]];
const FY = (i) => GY + 188 + i * 112;
const entry = FILES.map(([name, bytes], i) => {
  const y = FY(i);
  return [
    mono(GX + 26, y, `### ${name}`, { size: 17, ls: 0, weight: 600 }),
    writing(GX + 26, y + 20, GW - 70, 3, 13, i + 4),
    mono(GX + 26, y + 70, `src/${name} · code · ${bytes} bytes`, { size: 13, ls: 0 }),
  ];
});

// ---------------------------------------------------------------- 3. the fixed rules
const KX = 1150, KY = (i) => 230 + i * 62;
lbl.push(mono(KX, 150, "FIXED RULES", { size: 18, ls: 4, weight: 600 }));
const RULES = [
  ["code", "read, up to 64 KB", "6,487"],
  ["other", "read the same way", "206"],
  ["huge", "over 256 KB: first 8 KB", "13"],
  ["binary", "a note, not read", "416"],
  ["lockfile", "a note, not read", "32"],
  ["empty", "a note", "48"],
];
RULES.forEach(([k, rule], i) => {
  lbl.push(mono(KX, KY(i), k, { size: 18, ls: 0.5, weight: 600 }));
  lbl.push(note(KX, KY(i) + 26, rule, { size: 20 }));
  det.push(line(KX, KY(i) + 40, 1500, KY(i) + 40));
});
lbl.push(mono(KX, KY(6) + 4, "3 TO 5 LINES · 92 COLUMNS", { size: 15, ls: 2 }));

// the folder arrows lead into the page column
TREE.forEach((_, i) => det.push(path_(`M${P(PX - 4, RY(i))}L${P(PX + 4, RY(i))}`)));

writePlate("pages", "One folder, one page: galileo's folders, the page for src, and the fixed rules", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed
appendKeyed("pages", {
  // each folder becomes a page name
  1: {
    w: 2.2,
    items: TREE.flatMap(([, , page], i) => [arrow(PX + 8, RY(i), PX + 34, RY(i), 8), mono(PX + 44, RY(i) + 6, page, { size: 17, ls: 0 })]),
  },
  // the page for src, picked out
  2: { w: 3.2, items: [rect(GX - 10, GY - 10, GW + 20, GH + 20, 14), arrow(PX + 118, RY(4), GX - 18, RY(4), 12)] },
  // every file: a heading, a few lines, a link back
  3: { w: 2.2, items: entry.flat() },
  // the count of each kind
  4: { w: 2, items: [...RULES.map(([, , n], i) => mono(1500, KY(i), n, { anchor: "end", size: 18, ls: 0.5, weight: 600 })), mono(1500, KY(6) + 40, "7,202 FILES", { anchor: "end", size: 17, ls: 2, weight: 600 })] },
  // no model
  5: {
    w: 3,
    items: [
      rect(KX - 6, KY(6) + 64, 362, 96, 12),
      mono(KX + 175, KY(6) + 102, "NO LANGUAGE MODEL", { anchor: "middle", size: 20, ls: 3, weight: 600 }),
      mono(KX + 175, KY(6) + 132, "a rewrite needs an API key;", { anchor: "middle", size: 14, ls: 0.5 }),
      mono(KX + 175, KY(6) + 150, "the daily run sets none", { anchor: "middle", size: 14, ls: 0.5 }),
    ],
  },
});
