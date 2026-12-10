// sections: FILES TO SECTIONS. The app's own path classifier (branch-colors chunk, function
// t) sorts every file by its folder and file name into one of eight kinds, and each kind is
// a named section of the factory (ui Interface, api Exchange, core Engine, data Memory,
// tests Quality, infra Delivery, docs Library, assets Materials). One real path per kind from
// xo-space main at the saved replay's head (577850b), checked with that classifier, and the
// section's file count there (796 files in all). The table frame engraves first; each row is
// a keyed group (K-1 to K-8) the scene draws as the narrator names its kind.
//
//   node assets/plates/src/sections.mjs

import { W, H, line, rect, centreLine, register, mono, note, display, writePlate, P, path_, arrowHead } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];

const ROWS = [
  ["space_ui/index.html", "interface", "Interface", 48],
  ["routers/auth/auth.py", "API", "Exchange", 59],
  ["server.py", "core", "Engine", 316],
  ["services/storage/migrations.py", "data", "Memory", 22],
  ["tests/test_theme.py", "tests", "Quality", 212],
  ["Dockerfile", "infrastructure", "Delivery", 63],
  ["README.md", "docs", "Library", 38],
  ["brand/xo-logo.svg", "assets", "Materials", 38],
];
const Y0 = 196, DY = 86;
const yOf = (i) => Y0 + i * DY;
const XP = 620, XK = 704, XS = 1010, XF = 1500;

// ---------------------------------------------------------------- construction
for (let i = 0; i <= ROWS.length; i++) con.push(line(90, yOf(i) - DY / 2, 1510, yOf(i) - DY / 2));
con.push(centreLine(662, 140, 662, 850));
con.push(centreLine(968, 140, 968, 850));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the table frame
main.push(line(90, 136, 1510, 136));
main.push(rect(990, 148, 530, 698, 14));
det.push(line(1350, 160, 1350, 834));

// ---------------------------------------------------------------- headers
lbl.push(mono(XP, 120, "A FILE IN XO-SPACE", { anchor: "end", size: 19, ls: 4 }));
lbl.push(mono(XK, 120, "SUGGESTS", { size: 19, ls: 4 }));
lbl.push(mono(XS + 10, 120, "SECTION", { size: 19, ls: 4 }));
lbl.push(mono(XF, 120, "FILES ON MAIN", { anchor: "end", size: 19, ls: 4 }));

// ---------------------------------------------------------------- L-acc: the guess itself
acc.push(line(XK, 132, XK + 150, 132));

writePlate("sections", "Files to sections: folder and file names suggest a section", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- the eight rows (keyed)
const groups = {};
ROWS.forEach(([p, kind, section, n], i) => {
  const y = yOf(i);
  groups[i + 1] = {
    w: 2.2,
    items: [
      mono(XP, y + 8, p, { anchor: "end", size: 22, ls: 0 }),
      path_(`M${P(638, y)}L${P(684, y)}` + arrowHead(684, y, 0, 10)),
      note(XK, y + 11, kind, { size: 33 }),
      path_(`M${P(918, y)}L${P(1000, y)}` + arrowHead(1000, y, 0, 10)),
      display(XS + 10, y + 15, section, { size: 46 }),
      mono(XF, y + 8, String(n), { anchor: "end", size: 22, ls: 1 }),
    ],
  };
});
appendKeyed("sections", groups);
