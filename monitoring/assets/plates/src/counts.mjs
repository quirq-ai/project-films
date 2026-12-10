// counts: WHAT FEEDS THE THREE BLOCKERS COUNTS, drawn under the live tiles the scene mounts
// above it (columns centred under them). Waiting on you (lib/model/build.ts:426-459): a review
// requested of you, a PR assigned to you, your approval on an older head, a held canary, an
// open qq-failure issue. Red or held (:497): the CI, tree, canary and deploy cells that are red
// or held. Unknown, stale or failing (:499): the sources not read, plus the writers stale or
// red. A count whose sources were not all read is a floor ("3+"), or "?" when it found
// nothing, never a green zero (components/count-tiles.tsx:7-10, :33).
// Keyed groups: K-wait, K-rest (the other two columns), K-floor, K-q, K-zero (the accent).
//
//   node assets/plates/src/counts.mjs

import { W, H, line, circle, rect, path_, register, mono, note, writePlate, P, arrow } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
// column centres, under the live tiles (scene 13: mount x 360, w 1200, crop x 408 w 784)
const C = [358, 800, 1242];

// ---------------------------------------------------------------- construction
for (const [x, y] of [[40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));
con.push(line(150, 668, 1450, 668));

// ---------------------------------------------------------------- connectors up into the tiles
for (const cx of C) {
  main.push(arrow(cx, 470, cx, 424, 10));
  det.push(line(cx - 180, 478, cx + 180, 478));
}

writePlate("counts", "What feeds the three Blockers counts, and how a count that could not finish reads", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed
const list = (cx, items, foot) => {
  const out = [];
  items.forEach((t, j) => {
    out.push(circle(cx - 166, 510 + j * 32, 3));
    out.push(mono(cx - 152, 516 + j * 32, t, { size: 17, ls: 0.2 }));
  });
  if (foot) out.push(note(cx - 166, 516 + items.length * 32 + 6, foot, { size: 19 }));
  return out;
};
const cell = (cx, glyph, a, b) => [
  rect(cx - 140, 686, 280, 92, 14),
  mono(cx, 750, glyph, { anchor: "middle", size: 46, ls: 0 }),
  note(cx, 810, a, { anchor: "middle", size: 19 }),
  note(cx, 834, b, { anchor: "middle", size: 19 }),
];
appendKeyed("counts", {
  wait: { w: 2.4, items: list(C[0], ["review requested", "assigned to you", "approved, then the head moved", "a canary held", "an open qq-failure issue"]) },
  rest: { w: 2.4, items: [...list(C[1], ["CI on main", "the tree", "the canary", "the deploy"], "each cell red or held"), ...list(C[2], ["each source not read", "each writer stale or red"], "Health lists every one")] },
  floor: { w: 2.4, items: cell(470, "3+", "some sources unread:", "a floor") },
  q: { w: 2.4, items: cell(800, "?", "some unread,", "and none found") },
  zero: {
    w: 3.2,
    items: [...cell(1130, "0", "never a green zero", ""), path_(`M${P(1106, 760)}L${P(1154, 712)}`)],
  },
});
