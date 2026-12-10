// gardener: WHAT THE GARDENER DOES, as Monitoring reads it. The gardener's tree-status workflow
// runs as a chain about every 5 minutes (lib/model/gardener.ts:23-24, config/freshness.ts:23-28)
// and writes status/<repo>.json on its tree-status branch (lib/sources/tree-status.ts:6-7):
// the tree open, closed or unknown (:40), each builder's newest verdict, red ranges with their
// suspects by sha (gardener.ts:18-19), and coverage: commits checked and the ones with no
// post-submit result, "a culprit can hide there" (gardener.ts:210-215). It only reports:
// infra-config auto_revert.toml at the gardener's pinned commit has auto_land_repos = [] and
// daily_cap = 10 (read live, 10 Dec 2026; lib/sources/revert-policy.ts:5-7, :41).
// The right third of the canvas is left empty for the live crop the scene mounts there.
// Keyed groups: K-loop (every five minutes), K-tree (open or closed), K-hole (the accent).
//
//   node assets/plates/src/gardener.mjs

import { W, H, line, circle, rect, path_, centreLine, ticks, arrow, register, mono, note, writePlate, P, file, arrowHead } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];

// ---------------------------------------------------------------- construction
for (const [x, y] of [[40, H - 40]]) con.push(register(x, y, 14));
con.push(line(60, 440, 990, 440));
con.push(ticks(60, 440, 990, 440, 46, 5, 5, 1));
con.push(centreLine(180, 110, 180, 420));

// ---------------------------------------------------------------- the chain: a run every 5 minutes
main.push(circle(180, 250, 82));
det.push(circle(180, 250, 62));
for (let i = 0; i < 12; i++) {
  const a = (i / 12) * Math.PI * 2;
  det.push(line(180 + Math.cos(a) * 66, 250 + Math.sin(a) * 66, 180 + Math.cos(a) * (i % 3 === 0 ? 76 : 72), 250 + Math.sin(a) * (i % 3 === 0 ? 76 : 72)));
}
lbl.push(mono(180, 248, "5", { anchor: "middle", size: 44, ls: 0 }));
lbl.push(mono(180, 278, "MIN", { anchor: "middle", size: 15, ls: 3 }));
lbl.push(mono(180, 372, "tree-status.yml", { anchor: "middle", size: 17, ls: 0.3 }));
lbl.push(note(180, 402, "the chain, one run after another", { anchor: "middle", size: 18 }));

// ---------------------------------------------------------------- what it writes
main.push(file(332, 168, 74, 96));
det.push(path_(`M${P(348, 206)}L${P(390, 206)}M${P(348, 222)}L${P(390, 222)}M${P(348, 238)}L${P(378, 238)}`));
det.push(arrow(268, 216, 322, 216, 9));
lbl.push(mono(369, 296, "status/<repo>.json", { anchor: "middle", size: 15, ls: 0.3 }));
lbl.push(note(369, 322, "on its tree-status branch", { anchor: "middle", size: 18 }));
det.push(path_(`M${P(470, 150)}L${P(470, 400)}`));
const FIELDS = [
  ["state", "open, closed or unknown"],
  ["builders", "each one's newest verdict"],
  ["red", "ranges, suspects by sha only"],
  ["coverage", "commits checked, and missing"],
];
FIELDS.forEach(([k, v], i) => {
  const y = 178 + i * 60;
  det.push(circle(496, y - 6, 3));
  lbl.push(mono(512, y, k, { size: 19, ls: 0.5 }));
  lbl.push(note(636, y, v, { size: 21 }));
});

// ---------------------------------------------------------------- main, commit by commit
const CX = (i) => 110 + i * 100;
main.push(path_(`M${P(70, 560)}L${P(990, 560)}`));
for (let i = 0; i < 9; i++) {
  main.push(circle(CX(i), 560, 11));
  if (i !== 6) {
    det.push(rect(CX(i) - 10, 498, 20, 20, 4));
    det.push(path_(`M${P(CX(i) - 5, 508)}L${P(CX(i) - 1, 512)}L${P(CX(i) + 5, 503)}`));
    det.push(line(CX(i), 520, CX(i), 548));
  }
}
lbl.push(mono(70, 476, "MAIN, OLDEST LEFT", { size: 15, ls: 2 }));
lbl.push(note(990, 476, "a post-submit result over each commit", { anchor: "end", size: 19 }));

// ---------------------------------------------------------------- why it only reports
det.push(line(60, 700, 990, 700));
lbl.push(mono(60, 742, "WHY IT ONLY REPORTS", { size: 17, ls: 3 }));
lbl.push(mono(60, 784, "auto_land_repos = [ ]", { size: 18, ls: 0.3 }));
lbl.push(note(340, 784, "every revert is proposed, an owner lands it", { size: 20 }));
lbl.push(mono(60, 820, "daily_cap = 10", { size: 18, ls: 0.3 }));
lbl.push(note(340, 820, "reverts a day, from infra-config at the pinned commit", { size: 20 }));

writePlate("gardener", "What the gardener does: a run every 5 minutes, the tree's state, the commits no post-submit run covered", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed
appendKeyed("gardener", {
  loop: {
    w: 3,
    items: [
      path_(`M${P(180 + 96 * Math.cos(-2.2), 250 + 96 * Math.sin(-2.2))}A96 96 0 1 1 ${P(180 + 96 * Math.cos(2.6), 250 + 96 * Math.sin(2.6))}` + arrowHead(180 + 96 * Math.cos(2.6), 250 + 96 * Math.sin(2.6), 2.6 + Math.PI / 2, 12)),
    ],
  },
  tree: { w: 2.6, items: [rect(624, 150, 268, 40, 20)] },
  hole: {
    w: 3.4,
    items: [
      rect(CX(6) - 10, 498, 20, 20, 4),
      circle(CX(6), 560, 24),
      path_(`M${P(CX(6), 586)}L${P(CX(6), 618)}`),
      note(CX(6), 648, "no post-submit result:", { anchor: "middle", size: 22 }),
      note(CX(6), 676, "a culprit can hide there", { anchor: "middle", size: 22 }),
    ],
  },
});
