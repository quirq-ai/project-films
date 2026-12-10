// pipeline: HOW CHANGES ARE FOUND. Quirqy's live import (github.js:66-138, model.js:40-41) as
// five numbered steps down a spine, each a keyed group (K-1 to K-5) the scene draws on its
// word: a public address (github.js:4, :12-18, :31), the default branch pinned to one commit
// and its tree (:84-91, :73, up to 2,500 paths :9, changes first :149-158), the walk back by
// first parents (8, 12 or 20 commits: :6-7, :68, :136, panel.js:47), each commit's changed
// files (up to 200 :8; a merge compared with its first parent :105-112), then the replay,
// oldest first (:138), rebuilt backwards from the pinned tree with renames keeping their
// identity (model.js:40-41). The left of the plate stays empty for the live GitHub panel.
//
//   node assets/plates/src/pipeline.mjs

import { W, H, line, circle, rect, path_, centreLine, ticks, register, mono, note, writePlate, P, arrowHead, file, writing } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const SX = 604; // the spine
const YS = [176, 320, 464, 608, 752];
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));
con.push(centreLine(SX, 120, SX, 812));
con.push(ticks(SX - 30, 130, SX - 30, 800, 34, 5, 5, -1));
lbl.push(mono(660, 104, "WHAT A LIVE IMPORT READS, IN ORDER", { size: 20, ls: 4 }));

writePlate("pipeline", "How changes are found: five steps through GitHub's public API", { con, main, det, acc, lbl });

const STEPS = [
  ["A PUBLIC ADDRESS", "https://github.com/owner/repository", "PUBLIC METADATA ONLY · NO TOKEN, NO COOKIES"],
  ["PIN THE DEFAULT BRANCH", "one commit and its tree, read recursively", "UP TO 2,500 PATHS · CHANGED PATHS FIRST"],
  ["WALK BACK BY FIRST PARENTS", "8, 12 or 20 commits; 20 by default", "ANCESTRY IS THE ORDER, NOT TIMESTAMPS"],
  ["EACH COMMIT'S CHANGED FILES", "up to 200 files a commit", "A MERGE IS COMPARED WITH ITS FIRST PARENT"],
  ["REPLAY, OLDEST FIRST", "rebuilt backwards from the pinned tree", "A RENAME KEEPS ITS IDENTITY"],
];
const IX = 1300; // icons start here

function icon(n, y) {
  const it = [];
  if (n === 1) {
    it.push(rect(IX, y - 26, 260, 46, 23));
    it.push(circle(IX + 26, y - 3, 9));
    it.push(path_(`M${P(IX + 17, y - 3)}L${P(IX + 35, y - 3)}M${P(IX + 26, y - 12)}Q${P(IX + 18, y - 3)} ${P(IX + 26, y + 6)}M${P(IX + 26, y - 12)}Q${P(IX + 34, y - 3)} ${P(IX + 26, y + 6)}`));
    it.push(writing(IX + 50, y - 3, 180, 1, 0, 3));
  } else if (n === 2) {
    // a pin through one commit, and the tree under it
    it.push(circle(IX + 40, y - 20, 11));
    it.push(path_(`M${P(IX + 40, y - 9)}L${P(IX + 40, y + 22)}`));
    const tx = IX + 170, ty = y + 26;
    it.push(path_(`M${P(tx, ty)}L${P(tx, ty - 22)}M${P(tx, ty - 22)}L${P(tx - 48, ty - 46)}M${P(tx, ty - 22)}L${P(tx + 48, ty - 46)}M${P(tx - 48, ty - 46)}L${P(tx - 72, ty - 62)}M${P(tx - 48, ty - 46)}L${P(tx - 30, ty - 64)}M${P(tx + 48, ty - 46)}L${P(tx + 30, ty - 64)}M${P(tx + 48, ty - 46)}L${P(tx + 74, ty - 62)}`));
    for (const [dx, dy] of [[-72, -62], [-30, -64], [30, -64], [74, -62]]) it.push(circle(tx + dx, ty + dy - 6, 5));
  } else if (n === 3) {
    // newest at the right; the walk goes left along first parents; one merge's side branch is not walked
    const xs = [IX + 10, IX + 60, IX + 110, IX + 160, IX + 210, IX + 260];
    xs.forEach((x) => it.push(circle(x, y - 6, 10)));
    for (let i = 1; i < xs.length; i++) it.push(path_(`M${P(xs[i] - 10, y - 6)}L${P(xs[i - 1] + 10, y - 6)}`));
    it.push(path_(`M${P(xs[5], y + 22)}L${P(xs[0] + 6, y + 22)}` + arrowHead(xs[0] + 6, y + 22, Math.PI, 10)));
    // the side branch off the merge at xs[3]
    let d = "";
    for (let t = 0; t < 1; t += 0.2) {
      const a = { x: xs[3] - 8 - t * 34, y: y - 14 - t * 30 }, b = { x: xs[3] - 8 - (t + 0.1) * 34, y: y - 14 - (t + 0.1) * 30 };
      d += `M${P(a.x, a.y)}L${P(b.x, b.y)}`;
    }
    it.push(path_(d));
    it.push(circle(xs[3] - 50, y - 52, 8));
  } else if (n === 4) {
    for (let i = 0; i < 3; i++) it.push(file(IX + 10 + i * 64, y - 34, 40, 52));
    it.push(path_(`M${P(IX + 214, y - 8)}L${P(IX + 232, y - 8)}M${P(IX + 223, y - 17)}L${P(IX + 223, y + 1)}`));
    it.push(path_(`M${P(IX + 244, y - 8)}L${P(IX + 262, y - 8)}`));
  } else {
    const xs = [IX + 20, IX + 80, IX + 140, IX + 200];
    xs.forEach((x) => it.push(circle(x, y - 6, 9)));
    it.push(path_(`M${P(IX + 20, y + 22)}L${P(IX + 250, y + 22)}` + arrowHead(IX + 250, y + 22, 0, 10)));
    it.push(path_(`M${P(IX + 236, y - 22)}L${P(IX + 262, y - 6)}L${P(IX + 236, y + 10)}Z`));
  }
  return it;
}

const groups = {};
STEPS.forEach(([title, sub, small], i) => {
  const n = i + 1, y = YS[i];
  groups[n] = {
    tone: n === 3 ? "acc" : "main",
    w: n === 3 ? 2.8 : 2.2,
    items: [circle(SX, y - 4, 21), ...icon(n, y)],
    texts: [
      mono(SX, y + 3, String(n), { anchor: "middle", size: 20, ls: 0, weight: 600 }),
      mono(660, y - 18, title, { size: 24, ls: 3 }),
      note(660, y + 16, sub, { size: 25 }),
      mono(660, y + 46, small, { size: 15, ls: 2 }),
    ],
  };
});
appendKeyed("pipeline", groups);
