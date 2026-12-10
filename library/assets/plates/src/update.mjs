// update: UPDATE (library:574-625; README.md:12-13, 16). One project, acme/tool (the tests'
// made-up name), drawn as commits. Upstream has moved from u1 to u2. On the branch: the first
// snapshot S1 (an orphan), then your own commit on top. Update makes a new snapshot S2 whose
// tree is u2's tree and whose parent is S1 (library:611: commit(snap.tree, [old.snapshot])),
// and because the branch was "patched", a merge of S2 into your tip, merge base S1
// (library:612-622, commit(tree, [tip, snap.commit])). The status list at the right uses the
// tool's own words: "unchanged" (nothing fetched, library:592-594), "updated" and "merged
// with your changes" (library:624). Keyed groups, revealed on the narration: moved, child,
// merged.
//
//   node assets/plates/src/update.mjs

import { W, H, line, circle, rect, path_, register, mono, note, arrowHead, writePlate, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const UY = 230, NY = 430, BY = 640; // upstream lane, new-snapshot lane, branch lane
const X1 = 470, XY = 700, X2 = 930, XM = 1180;
const R = 20;

// ---------------------------------------------------------------- construction
for (const y of [UY, BY]) con.push(line(330, y, 1200, y));
con.push(line(110, 820, 1490, 820));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- lane titles
lbl.push(mono(110, UY - 8, "UPSTREAM", { size: 20, ls: 5 }));
lbl.push(note(110, UY + 26, "acme/tool on GitHub", { size: 22 }));
lbl.push(mono(110, BY - 8, "THE BRANCH", { size: 20, ls: 5 }));
lbl.push(note(110, BY + 26, "acme/tool in the library", { size: 22 }));

// ---------------------------------------------------------------- upstream: u1 (u2 is keyed)
main.push(circle(X1, UY, R));
lbl.push(mono(X1, UY - 36, "u1", { anchor: "middle", size: 20, ls: 1 }));

// ---------------------------------------------------------------- the branch: S1, your commit
main.push(rect(X1 - 24, BY - 24, 48, 48, 6)); // a snapshot: a square
lbl.push(mono(X1, BY + 54, "S1", { anchor: "middle", size: 20, ls: 1 }));
lbl.push(note(X1, BY + 84, "the first copy, no parent", { anchor: "middle", size: 21 }));
det.push(path_(`M${P(X1, UY + R + 6)}L${P(X1, BY - 30)}` + arrowHead(X1, BY - 30, Math.PI / 2, 10))); // u1's tree is S1's tree
lbl.push(note(X1 - 14, 330, "same tree", { anchor: "end", size: 20 }));
main.push(path_(`M${P(X1 + 24, BY)}L${P(XY - R, BY)}`));
main.push(circle(XY, BY, R));
det.push(circle(XY, BY, 7));
lbl.push(mono(XY, BY + 54, "yours", { anchor: "middle", size: 20, ls: 1 }));
lbl.push(note(XY, BY + 84, "a commit of your own", { anchor: "middle", size: 21 }));

// ---------------------------------------------------------------- the status list (the tool's words)
const LX = 1240;
lbl.push(mono(LX, 150, "./library update", { size: 20, ls: 1 }));
det.push(line(LX, 168, 1500, 168));
lbl.push(mono(LX, 206, "acme/docs", { size: 19, ls: 0 }));
lbl.push(note(LX + 120, 206, "unchanged", { size: 21 }));
lbl.push(mono(LX, 242, "acme/core", { size: 19, ls: 0 }));
lbl.push(note(LX + 120, 242, "unchanged", { size: 21 }));
lbl.push(note(LX, 278, "nothing fetched for these", { size: 20 }));

writePlate("update", "Update: a moved project gets a new snapshot, child of the last, merged with your commits", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed groups
const t = (x, y, s, size, { serif = false, anchor = "start", ls = 0 } = {}) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" letter-spacing="${ls}" class="${serif ? "serif-i" : "mono"}" font-family="${serif ? "Newsreader, serif" : "JetBrains Mono, ui-monospace, monospace"}"${serif ? ' font-style="italic"' : ""} fill="currentColor" stroke="none">${s}</text>`;

appendKeyed("update", {
  moved: {
    w: 2.4,
    items: [
      path_(`M${P(X1 + R, UY)}L${P(X2 - R, UY)}`),
      circle(X2, UY, R),
      t(X2, UY - 36, "u2", 20, { anchor: "middle", ls: 1 }),
      t((X1 + X2) / 2, UY - 16, "moved", 22, { serif: true, anchor: "middle" }),
      t(LX, 326, "acme/tool", 19),
      t(LX + 120, 326, "updated", 21, { serif: true }),
    ],
  },
  child: {
    w: 2.4,
    items: [
      path_(`M${P(X1 + 26, BY - 26)}Q${P(X1 + 60, NY)} ${P(X2 - 30, NY)}` + arrowHead(X2 - 30, NY, 0, 10)),
      rect(X2 - 24, NY - 24, 48, 48, 6),
      path_(`M${P(X2, UY + R + 6)}L${P(X2, NY - 30)}` + arrowHead(X2, NY - 30, Math.PI / 2, 10)),
      t(X2 + 14, 330, "u2's tree", 20, { serif: true }),
      t(X2, NY + 56, "S2", 20, { anchor: "middle", ls: 1 }),
      t(X2, NY + 86, "a child of S1", 21, { serif: true, anchor: "middle" }),
    ],
  },
  merged: {
    w: 2.8,
    items: [
      path_(`M${P(XY + R, BY)}L${P(XM - R - 4, BY)}`),
      path_(`M${P(X2 + 26, NY)}Q${P(XM, NY)} ${P(XM, BY - R - 8)}` + arrowHead(XM, BY - R - 8, Math.PI / 2, 10)),
      circle(XM, BY, R + 4),
      circle(XM, BY, R - 6),
      t(XM, BY + 58, "merge", 20, { anchor: "middle", ls: 1 }),
      t(XM + 40, BY + 8, "your commits stay on top", 21, { serif: true }),
      t(XM + 40, BY - 24, "merge base: S1", 19),
      t(LX + 120, 356, "merged with your changes", 19, { serif: true }),
      t(XM + 40, BY + 120, "a clash stops", 20, { serif: true }),
      t(XM + 40, BY + 148, "only this project", 20, { serif: true }),
    ],
  },
});
