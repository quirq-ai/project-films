// space: A SPACE. What a space is and what `xo install` does with it (server.py:199, 2060,
// 2182-2211; workspace.py:1-10, 214-233; gitops.py:3-5, 76-79; FACTS.md chapter II). Left,
// the record: a name, a rev, and up to ten projects, each at a ref. Right, the install: a
// folder per GitHub repo at its ref, and .xo/state.json. The names are examples: ada, dev and
// ada/app come from the repo's own docs/demo.svg; ada/api, ada/docs, v2.1 and 4f9c2e1 are made
// up to show a tag and a commit. Keyed: K-1 the name, K-2 the ten slots, K-3 the refs, K-4 the install, K-5 the
// clones from GitHub (the accent).
//
//   node assets/plates/src/space.mjs

import { W, H, line, circle, rect, path_, centreLine, ticks, register, mono, note, display, writePlate, P, arrowHead, folder, file, curveArrow, hatch } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const C = { x: 120, y: 104, w: 620, h: 724 }; // the record card
const ROW0 = 306, ROWH = 51;
const rowY = (i) => ROW0 + i * ROWH;

// ---------------------------------------------------------------- construction
con.push(centreLine(1380, 250, 1380, 560));
con.push(line(990, 414, 990, 720));
con.push(ticks(C.x, C.y + C.h + 14, C.x + C.w, C.y + C.h + 14, 31, 5, 5, 1));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the record
main.push(rect(C.x, C.y, C.w, C.h, 14));
main.push(line(C.x, 248, C.x + C.w, 248));
det.push(line(C.x + 30, 296, C.x + C.w - 30, 296));
lbl.push(mono(C.x + 34, 140, "SPACE", { size: 18, ls: 5 }));
lbl.push(mono(C.x + C.w - 34, 140, "rev 4", { anchor: "end", size: 20, ls: 1 }));
lbl.push(mono(C.x + 34, 282, "PROJECTS", { size: 18, ls: 5 }));

// ---------------------------------------------------------------- the install side
// the root folder ./dev/
main.push(folder(942, 330, 120, 84));
lbl.push(mono(1080, 384, "./dev/", { size: 24, ls: 0.5, weight: 600 }));
// github.com: a repository glyph (a book with a branch on it)
{
  const x = 1380, y = 104;
  main.push(rect(x - 70, y, 140, 96, 10));
  det.push(line(x - 46, y, x - 46, y + 96));
  det.push(circle(x - 4, y + 28, 7));
  det.push(circle(x - 4, y + 72, 7));
  det.push(circle(x + 32, y + 40, 7));
  det.push(path_(`M${P(x - 4, y + 35)}L${P(x - 4, y + 65)}M${P(x + 32, y + 47)}Q${P(x + 32, y + 60)} ${P(x + 4, y + 66)}`));
}
lbl.push(mono(1380, 232, "github.com", { anchor: "middle", size: 21, ls: 1 }));

writePlate("space", "A space: a name and up to ten projects at refs, installed side by side", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed
const REPOS = [["ada/app", "main", "a branch", "app/"], ["ada/api", "v2.1", "a tag", "api/"], ["ada/docs", "4f9c2e1", "a commit", "docs/"]];
const slots = [];
for (let i = 0; i < 10; i++) slots.push(rect(C.x + 30, rowY(i), C.w - 60, 40, 8));
const CY = [474, 556, 638]; // the three checkouts
const groups = {
  1: { items: [display(C.x + 34, 228, "dev", { size: 70 })] },
  2: {
    w: 1.4,
    items: [
      ...slots,
      mono(C.x + C.w - 34, 282, "AT MOST 10", { anchor: "end", size: 18, ls: 3, weight: 600 }),
      ...REPOS.map(([r], i) => mono(C.x + 52, rowY(i) + 27, r, { size: 20, ls: 0.3 })),
    ],
  },
  3: {
    items: [
      ...REPOS.map(([, ref], i) => mono(C.x + 316, rowY(i) + 27, ref, { size: 20, ls: 0.3, weight: 600 })),
      ...REPOS.map(([, , what], i) => note(C.x + 450, rowY(i) + 27, what, { size: 22 })),
    ],
  },
  4: {
    items: [
      path_(`M${P(C.x + C.w + 12, 372)}L${P(930, 372)}` + arrowHead(930, 372, 0, 13)),
      mono(842, 352, "xo install", { anchor: "middle", size: 19, ls: 0.3 }),
      mono(842, 404, "space:dev", { anchor: "middle", size: 19, ls: 0.3 }),
      path_(`M${P(990, 414)}L${P(990, 720)}`),
      ...CY.map((y) => path_(`M${P(990, y)}L${P(1030, y)}`)),
      ...CY.map((y) => folder(1040, y - 24, 64, 46)),
      ...REPOS.map(([, ref, , dir], i) => mono(1122, CY[i] + 7, dir, { size: 22, ls: 0.3, weight: 600 })),
      ...REPOS.map(([, ref], i) => note(1206, CY[i] + 7, `at ${ref}`, { size: 22 })),
      path_(`M${P(990, 720)}L${P(1030, 720)}`),
      file(1044, 694, 44, 54),
      mono(1122, 727, ".xo/state.json", { size: 21, ls: 0.3 }),
      note(1122, 762, "the rev and each ref, as installed", { size: 21 }),
    ],
  },
  5: {
    w: 3.0,
    items: [
      curveArrow(1400, 250, 1480, 430, 1336, 520, 13),
      note(1352, 300, "cloned over https,", { anchor: "end", size: 22 }),
      note(1352, 330, "no submodules", { anchor: "end", size: 22 }),
    ],
  },
};
appendKeyed("space", groups);
