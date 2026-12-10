// lands: WHERE AN ADD LANDS. What `shadcn add https://ui.quirq.dev/r/button.json` does, from
// the registry's own files (FACTS.md, "How an add command delivers an item"): three stations
// engrave first (your terminal, the registry's /r/ folder, your app); then keyed groups the
// scene draws on the narrator's words:
//   K-1 fetch button.json            K-2 follow registryDependencies to astryx-base.json
//   K-3 install its 3 npm packages   K-4 "the first time you add anything" (the docs' words)
//   K-5 write files[].content to components/ui/button.tsx (the accent)
//   K-6 the file type of each kind, beside where it lands
//
//   node assets/plates/src/lands.mjs

import { W, H, line, circle, rect, path_, centreLine, hatch, ticks, writing, register, mono, note, writePlate, P, file, folder, curveArrow, arrow } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const Y1 = 284; // the button.json row: fetch and write
const YN = 610; // the astryx-base.json row: install

// ---------------------------------------------------------------- construction
con.push(centreLine(573, 118, 573, 790));
con.push(centreLine(1195, 252, 1195, 790));
con.push(line(70, 118, 1530, 118));
con.push(ticks(70, 118, 1530, 118, 60, 5, 5, 1));
con.push(centreLine(368, Y1, 498, Y1, [10, 8]));
for (const y of [Y1, YN]) con.push(centreLine(884, y, 1108, y, [10, 8]));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- A: your terminal
const TA = { x: 80, y: 200, w: 280, h: 168 };
main.push(rect(TA.x, TA.y, TA.w, TA.h, 12));
main.push(line(TA.x, TA.y + 28, TA.x + TA.w, TA.y + 28));
for (const dx of [16, 30, 44]) det.push(circle(TA.x + dx, TA.y + 14, 4));
lbl.push(mono(220, 156, "YOUR TERMINAL", { anchor: "middle", size: 21, ls: 4 }));
lbl.push(mono(TA.x + 20, TA.y + 72, "$ npx shadcn@latest add", { size: 17, ls: 0 }));
lbl.push(mono(TA.x + 20, TA.y + 100, "  …/r/button.json", { size: 17, ls: 0 }));
det.push(writing(TA.x + 20, TA.y + 130, 200, 2, 16, 3));

// ---------------------------------------------------------------- B: the registry's /r/ folder
main.push(folder(500, 170, 380, 620, 0.34));
lbl.push(mono(690, 156, "UI.QUIRQ.DEV/R/", { anchor: "middle", size: 21, ls: 4 }));
const FB = { x: 536, y: Y1 - 46, w: 74, h: 92 };
const FA = { x: 536, y: YN - 46, w: 74, h: 92 };
main.push(file(FB.x, FB.y, FB.w, FB.h));
main.push(file(FA.x, FA.y, FA.w, FA.h));
det.push(writing(FB.x + 12, FB.y + 40, 44, 3, 14, 5));
det.push(writing(FA.x + 12, FA.y + 40, 44, 3, 14, 6));
lbl.push(mono(632, Y1 - 4, "button.json", { size: 21, ls: 0.5 }));
lbl.push(mono(632, Y1 + 24, "1,170 bytes", { size: 16, ls: 1 }));
lbl.push(mono(632, YN - 4, "astryx-base.json", { size: 21, ls: 0.5 }));
lbl.push(mono(632, YN + 24, "411 bytes", { size: 16, ls: 1 }));
// a stack standing for the rest of the items
for (let i = 3; i >= 0; i--) det.push(file(FB.x + i * 9, 396 + i * 9, 60, 74));
lbl.push(mono(632, 438, "one file per item", { size: 18, ls: 0.5 }));
lbl.push(mono(632, 464, "883 in all", { size: 16, ls: 1 }));

// ---------------------------------------------------------------- C: your app
const AX = 1110;
const ROWS = { ui: Y1, block: 392, page: 500, nm: YN };
main.push(folder(AX, 196, 64, 50));
lbl.push(mono(1330, 156, "YOUR APP", { anchor: "middle", size: 21, ls: 4 }));
lbl.push(mono(AX + 80, 232, "your-app/", { size: 20, ls: 0.5 }));
det.push(path_(`M${P(AX + 22, 252)}L${P(AX + 22, ROWS.nm)}`));
for (const y of Object.values(ROWS)) det.push(path_(`M${P(AX + 22, y)}L${P(AX + 52, y)}`));
for (const [k, label] of [["ui", "components/ui/button.tsx"], ["block", "components/<BlockId>.tsx"], ["page", "app/<id>/page.tsx"]]) {
  main.push(file(AX + 62, ROWS[k] - 29, 46, 58));
  lbl.push(mono(AX + 130, ROWS[k] + 7, label, { size: 20, ls: 0.3 }));
}
main.push(rect(AX + 58, ROWS.nm - 26, 56, 52, 6));
det.push(hatch(AX + 58, ROWS.nm - 26, 56, 52, 9, -45));
lbl.push(mono(AX + 130, ROWS.nm + 7, "node_modules/", { size: 20, ls: 0.5 }));

// ---------------------------------------------------------------- footnote
lbl.push(note(70, 826, "Once per app, before the first add: the setup item astryx-nextjs (globals.css and the Theme provider).", { size: 22 }));

writePlate("lands", "Where an add lands: your terminal, the registry's /r/ folder, your app", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed groups
const num = (x, y, n) => [circle(x, y, 15), mono(x, y + 6, String(n), { anchor: "middle", size: 17, ls: 0, weight: 600 })];
appendKeyed("lands", {
  1: { items: [...num(384, Y1, 1), arrow(402, Y1, 520, Y1, 13), mono(461, Y1 - 22, "FETCH", { anchor: "middle", size: 16, ls: 3 })] },
  2: {
    items: [
      curveArrow(FB.x - 8, FB.y + 66, 430, (Y1 + YN) / 2, FA.x - 10, FA.y + 26, 12),
      ...num(475, (Y1 + YN) / 2, 2),
      mono(446, (Y1 + YN) / 2 - 6, "FOLLOW", { anchor: "end", size: 16, ls: 3 }),
      mono(446, (Y1 + YN) / 2 + 20, "registryDependencies", { anchor: "end", size: 15, ls: 0 }),
    ],
  },
  3: {
    items: [
      ...num(904, YN, 3),
      arrow(922, YN, 1160, YN, 13),
      mono(1040, YN - 22, "INSTALL", { anchor: "middle", size: 16, ls: 3 }),
      mono(AX + 130, YN + 38, "@astryxdesign/core ^0.6.5", { size: 15, ls: 0 }),
      mono(AX + 130, YN + 62, "@astryxdesign/theme-neutral ^0.6.5", { size: 15, ls: 0 }),
      mono(AX + 130, YN + 86, "@stylexjs/stylex ^0.19.0", { size: 15, ls: 0 }),
    ],
  },
  4: { items: [note(1018, YN + 48, "the first time", { anchor: "middle", size: 22 }), note(1018, YN + 74, "you add anything", { anchor: "middle", size: 22 })] },
  5: {
    w: 3.4,
    items: [...num(904, Y1, 4), arrow(922, Y1, 1162, Y1, 14), mono(1040, Y1 - 22, "WRITE", { anchor: "middle", size: 16, ls: 3 }), mono(1040, Y1 + 34, "files[].content", { anchor: "middle", size: 15, ls: 0 })],
  },
  6: {
    items: [
      mono(AX + 130, ROWS.ui + 34, "type registry:ui", { size: 16, ls: 1 }),
      mono(AX + 130, ROWS.block + 34, "type registry:component", { size: 16, ls: 1 }),
      mono(AX + 130, ROWS.page + 34, "type registry:page", { size: 16, ls: 1 }),
    ],
  },
});
