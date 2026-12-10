// built: HOW THE REGISTRY IS MADE. From scripts/generate-registry.mjs:1-15,32-38 and
// scripts/build-registry.mjs:1-8,26-48 (FACTS.md, "How the registry is made"): the two
// installed Astryx packages, the one generator script and what it writes engrave first;
// then keyed groups the scene draws on the narrator's words:
//   K-1 the four items written by hand     K-2 the script (the accent)
//   K-3 it reads the installed packages    K-4 it writes the rest
//   K-5 build-registry.mjs runs shadcn build into public/r/, served at the homepage
//
//   node assets/plates/src/built.mjs

import { W, H, line, circle, rect, path_, centreLine, hatch, ticks, writing, register, mono, note, writePlate, P, file, folder, curveArrow, arrow } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];

// ---------------------------------------------------------------- construction
con.push(line(70, 118, 1530, 118));
con.push(ticks(70, 118, 1530, 118, 60, 5, 5, 1));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- left: the installed packages
lbl.push(mono(250, 156, "NODE_MODULES/", { anchor: "middle", size: 21, ls: 4 }));
const PK1 = { x: 70, y: 196, w: 360, h: 150 };
const PK2 = { x: 70, y: 376, w: 360, h: 170 };
for (const b of [PK1, PK2]) {
  main.push(rect(b.x, b.y, b.w, b.h, 12));
  det.push(hatch(b.x + 1, b.y + 1, 26, b.h - 2, 8, -45));
}
lbl.push(mono(PK1.x + 44, PK1.y + 44, "@astryxdesign/core", { size: 20, ls: 0.3 }));
lbl.push(mono(PK1.x + 44, PK1.y + 72, "0.6.5", { size: 16, ls: 1 }));
lbl.push(mono(PK1.x + 44, PK1.y + 112, "src/**/<Name>.doc.mjs", { size: 15, ls: 0 }));
lbl.push(mono(PK2.x + 44, PK2.y + 44, "@astryxdesign/cli", { size: 20, ls: 0.3 }));
lbl.push(mono(PK2.x + 44, PK2.y + 72, "0.6.5", { size: 16, ls: 1 }));
lbl.push(mono(PK2.x + 44, PK2.y + 112, "astryx component --list", { size: 15, ls: 0 }));
lbl.push(mono(PK2.x + 44, PK2.y + 138, "assets/templates", { size: 15, ls: 0 }));

// ---------------------------------------------------------------- middle: the generator
lbl.push(mono(775, 156, "ONE SCRIPT", { anchor: "middle", size: 21, ls: 4 }));
const SC = { x: 700, y: 296, w: 150, h: 196 };
main.push(file(SC.x, SC.y, SC.w, SC.h, 0.24));
det.push(path_(`M${P(SC.x + 30, SC.y + 70)}L${P(SC.x + 16, SC.y + 84)}L${P(SC.x + 30, SC.y + 98)}M${P(SC.x + 120, SC.y + 70)}L${P(SC.x + 134, SC.y + 84)}L${P(SC.x + 120, SC.y + 98)}`));
det.push(writing(SC.x + 42, SC.y + 74, 66, 2, 16, 8));
det.push(writing(SC.x + 24, SC.y + 124, 104, 4, 16, 9));
lbl.push(mono(775, 552, "generate-registry.mjs", { anchor: "middle", size: 20, ls: 0.3 }));
lbl.push(mono(775, 580, "bun run registry:generate", { anchor: "middle", size: 15, ls: 0 }));

// ---------------------------------------------------------------- right: what it writes
lbl.push(mono(1310, 156, "GENERATED", { anchor: "middle", size: 21, ls: 4 }));
const OUT = [
  [214, "registry/astryx/", "the sources: components, blocks, pages", true],
  [330, "catalog.generated.ts", "880 entries, for the docs", false],
  [446, "previews.generated.ts", "714 preview loaders", false],
  [562, "registry.json", "883 items", false],
];
for (const [y, name, sub, dir] of OUT) {
  main.push(dir ? folder(1090, y - 24, 52, 44) : file(1090, y - 29, 46, 58));
  lbl.push(mono(1160, y - 2, name, { size: 20, ls: 0.3 }));
  lbl.push(mono(1160, y + 24, sub, { size: 15, ls: 0 }));
}

writePlate("built", "How the registry is made: the installed Astryx packages, one generator script, what it writes", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed groups
const HW = { x: 70, y: 606, w: 360, h: 190 };
appendKeyed("built", {
  1: {
    items: [
      rect(HW.x, HW.y, HW.w, HW.h, 12),
      mono(HW.x + 24, HW.y + 40, "BY HAND · 4", { size: 18, ls: 3 }),
      mono(HW.x + 24, HW.y + 82, "astryx-base", { size: 19, ls: 0.3 }),
      mono(HW.x + 24, HW.y + 110, "astryx-nextjs", { size: 19, ls: 0.3 }),
      mono(HW.x + 24, HW.y + 138, "button", { size: 19, ls: 0.3 }),
      mono(HW.x + 24, HW.y + 166, "metric-strip", { size: 19, ls: 0.3 }),
      curveArrow(HW.x + HW.w + 12, HW.y + 96, 760, 730, 1080, 588, 12),
      note(760, 748, "kept as written", { anchor: "middle", size: 22 }),
    ],
  },
  2: { w: 3.4, items: [rect(SC.x - 26, SC.y - 22, SC.w + 52, SC.h + 44, 18)] },
  3: {
    items: [
      arrow(PK1.x + PK1.w + 12, PK1.y + 75, SC.x - 36, SC.y + 70, 12),
      arrow(PK2.x + PK2.w + 12, PK2.y + 85, SC.x - 36, SC.y + 140, 12),
      mono(560, 392, "READS", { anchor: "middle", size: 16, ls: 3 }),
    ],
  },
  4: {
    items: [
      ...OUT.map(([y]) => curveArrow(SC.x + SC.w + 36, SC.y + 98, 980, y, 1076, y, 12)),
    ],
  },
  5: {
    items: [
      arrow(1113, 600, 1113, 694, 12),
      rect(1080, 700, 460, 104, 12),
      mono(1140, 648, "build-registry.mjs: shadcn build", { size: 15, ls: 0 }),
      mono(1104, 744, "public/r/<name>.json", { size: 20, ls: 0.3 }),
      mono(1104, 774, "homepage https://ui.quirq.dev", { size: 15, ls: 0 }),
    ],
  },
});
