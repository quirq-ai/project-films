// discover: FINDING THE REPOSITORIES. quirq_wiki/github_api.py:80-125 and fetch.py as a plate.
// Left, the one request: GET /orgs/quirq-ai/repos with type=all, 100 a page, by full name
// (not the search API, which omits forks). Middle, the three filters: private repositories,
// archived ones, and the wiki itself (constants.py:13-14). Out come the 57 of 9 Dec 2026,
// forks included. Right, a shallow clone of each (git clone --depth 1 --single-branch),
// one commit deep. Keyed groups land on the narrator's words.
//
//   node assets/plates/src/discover.mjs

import { line, circle, rect, path_, P, arrow, arrowHead, folder, mono, note, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];

// ---------------------------------------------------------------- 1. the request
const AX = 100, AY = 190, AW = 410, AH = 300;
lbl.push(mono(AX, 150, "ASK GITHUB", { size: 18, ls: 4, weight: 600 }));
main.push(rect(AX, AY, AW, AH, 14));
det.push(line(AX, AY + 52, AX + AW, AY + 52));
for (const dx of [20, 38, 56]) det.push(circle(AX + dx, AY + 26, 6));
lbl.push(mono(AX + 84, AY + 33, "api.github.com", { size: 17, ls: 1 }));
lbl.push(mono(AX + 24, AY + 100, "GET /orgs/quirq-ai/repos", { size: 20, ls: 0.5, weight: 600 }));
[["type", "all"], ["per_page", "100"], ["sort", "full_name"], ["direction", "asc"]].forEach(([k, v], i) => {
  lbl.push(mono(AX + 44, AY + 150 + i * 34, `${k}=${v}`, { size: 18, ls: 0.5 }));
});
det.push(path_(`M${P(AX + 28, AY + 132)}L${P(AX + 28, AY + 262)}`));
lbl.push(note(AX, AY + AH + 46, "not the search API:", { size: 24 }));
lbl.push(note(AX, AY + AH + 78, "it leaves out forks", { size: 24 }));

// ---------------------------------------------------------------- 2. the filters
const FX0 = 600, FX1 = 980, FTOP = 200, FBOT = 520;
lbl.push(mono(FX0, 150, "KEEP THE PUBLIC ONES", { size: 18, ls: 4, weight: 600 }));
main.push(path_(`M${P(FX0, FTOP)}L${P(FX1, FTOP)}L${P(850, FBOT)}L${P(850, FBOT + 50)}M${P(FX0, FTOP)}L${P(730, FBOT)}L${P(730, FBOT + 50)}`));
const FILT = [
  [262, "private", "never listed"],
  [338, "archived", "skipped"],
  [414, "wiki", "itself, no loop"],
];
const half = (y) => ((FX1 - FX0) / 2) * (1 - (y - FTOP) / (FBOT - FTOP)) + 60 * ((y - FTOP) / (FBOT - FTOP));
for (const [y, name] of FILT) {
  const w = half(y), cx = 790;
  det.push(line(cx - w + 6, y, cx + w - 6, y));
  lbl.push(mono(cx, y - 12, name, { anchor: "middle", size: 18, ls: 1 }));
}

// ---------------------------------------------------------------- 3. the clones
const GX = 1116, GY = 200, CW = 52, CH = 44;
lbl.push(mono(GX, 150, "CLONE EACH", { size: 18, ls: 4, weight: 600 }));
const cells = [];
for (let i = 0; i < 57; i++) cells.push([GX + (i % 8) * CW, GY + Math.floor(i / 8) * CH]);
con.push(rect(GX - 14, GY - 14, 8 * CW + 16, 8 * CH + 12, 10));
lbl.push(mono(GX, GY + 8 * CH + 40, "git clone --depth 1 --single-branch", { size: 17, ls: 0 }));
lbl.push(mono(GX, GY + 8 * CH + 66, "  --branch <default> .cache/repos/<name>", { size: 17, ls: 0 }));
// the history of one repository: only the newest commit comes down
const HY = 760, HX = [1136, 1206, 1276, 1346, 1416, 1486];
con.push(line(HX[0] - 40, HY, HX[4], HY));
HX.slice(0, 5).forEach((x) => con.push(circle(x, HY, 12)));
det.push(line(HX[4] + 12, HY, HX[5] - 14, HY));

writePlate("discover", "Finding the repositories: one API request, three filters, a shallow clone of each", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed
appendKeyed("discover", {
  // the answer: every repository, a hundred a page
  1: { w: 3.2, items: [arrow(AX + AW + 8, 262, FX0 + 28, 262, 13), mono(AX + AW + 46, 238, "ALL", { anchor: "middle", size: 15, ls: 2, weight: 600 })] },
  // the three drops and what is kept
  2: {
    w: 2.6,
    items: [
      ...FILT.map(([y]) => {
        const x = 790 + half(y) + 8;
        return path_(`M${P(x, y)}L${P(x + 40, y)}` + arrowHead(x + 40, y, 0, 10)) + `<path d="M${P(x + 54, y - 8)}L${P(x + 70, y + 8)}M${P(x + 70, y - 8)}L${P(x + 54, y + 8)}"/>`;
      }),
      ...FILT.map(([y, , why]) => note(790, y + 26, why, { anchor: "middle", size: 19 })),
      arrow(790, FBOT + 54, 790, FBOT + 104, 12),
      mono(790, FBOT + 150, "57 KEPT", { anchor: "middle", size: 26, ls: 3, weight: 600 }),
      mono(790, FBOT + 182, "2 OF THEM PUBLIC FORKS", { anchor: "middle", size: 15, ls: 2 }),
    ],
  },
  // fifty-seven shallow clones
  3: { w: 2, items: cells.map(([x, y]) => folder(x, y, 36, 28)) },
  // one commit deep
  4: { w: 3.2, items: [circle(HX[5], HY, 15), circle(HX[5], HY, 5), mono(HX[5], HY + 48, "--depth 1", { anchor: "middle", size: 17, ls: 0.5, weight: 600 }), mono(HX[2], HY + 48, "history left behind", { anchor: "middle", size: 15, ls: 1 })] },
});
