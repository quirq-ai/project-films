// snapshot: THE SNAPSHOT DECIDES. The scoring rule of the whitepaper's section 4.1
// (lib/whitepaper.ts:116-119 in the clone) on its own worked ticket: S0 before the agent
// starts and S1 the moment it reports done bracket the work; the definition of done is three
// weighted checks read from S1 (status closed 0.5, reply sent 0.3, knowledge-base article
// linked 0.2); the first two pass, so V = (0.5 + 0.3 + 0) / 1.0 = 0.8. The agent's own report
// is never read. Keyed groups: K-s0, K-s1, K-checks, K-report and K-w (the weights, accent)
// and K-v (the score and the two settlements).
//
//   node assets/plates/src/snapshot.mjs

import { line, circle, rect, path_, centreLine, ticks, mono, note, display, writePlate, P, arrow, file, writing } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const Y = 300;

// ---------------------------------------------------------------- construction
con.push(centreLine(120, Y, 1480, Y));
con.push(line(120, 470, 1480, 470));
con.push(ticks(120, 470, 1480, 470, 68, 6, 5, 1));

// ---------------------------------------------------------------- the work in the middle
main.push(rect(610, 236, 240, 128, 16));
det.push(line(610, 264, 850, 264));
for (const dx of [20, 36, 52]) det.push(circle(610 + dx, 250, 4));
det.push(path_(`M${P(650, 292)}L${P(668, 308)}L${P(650, 324)}`));
det.push(writing(684, 300, 130, 3, 16, 7));
lbl.push(mono(730, 214, "THE AGENT WORKS", { anchor: "middle", size: 18, ls: 4 }));
main.push(arrow(334, Y, 598, Y, 12));
main.push(arrow(862, Y, 1078, Y, 12));

// the agent's own report: a speech bubble off the work box
main.push(path_(`M${P(842, 236)}L${P(884, 186)}L${P(884, 178)}L${P(884, 118)}Q${P(884, 106)} ${P(896, 106)}L${P(1032, 106)}Q${P(1044, 106)} ${P(1044, 118)}L${P(1044, 166)}Q${P(1044, 178)} ${P(1032, 178)}L${P(906, 178)}Z`));
lbl.push(mono(964, 149, "I AM DONE", { anchor: "middle", size: 20, ls: 3 }));

lbl.push(mono(160, 848, "WORKED EXAMPLE · WHITEPAPER §4.1 · ILLUSTRATIVE", { size: 15, ls: 3 }));

writePlate("snapshot", "The snapshot decides: S0 and S1 bracket the work, weighted checks read S1", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed parts
const stack = (x, y) => [file(x, y, 104, 136, 0.24), file(x + 12, y + 14, 104, 136, 0.24), file(x + 24, y + 28, 104, 136, 0.24), writing(x + 40, y + 84, 70, 4, 15, Math.round(x))];
const s0 = [
  path_(`M${P(164, 190)}L${P(148, 190)}L${P(148, 410)}L${P(164, 410)}`),
  ...stack(178, 200),
  mono(256, 180, "S0 · BEFORE", { anchor: "middle", size: 19, ls: 4 }),
  mono(256, 398, "SHA-256 PER FILE", { anchor: "middle", size: 14, ls: 2 }),
];
const s1 = [
  path_(`M${P(1254, 190)}L${P(1272, 190)}L${P(1272, 410)}L${P(1254, 410)}`),
  ...stack(1092, 200),
  mono(1170, 180, "S1 · AFTER", { anchor: "middle", size: 19, ls: 4 }),
  mono(1170, 398, "WHEN IT SAYS DONE", { anchor: "middle", size: 14, ls: 1 }),
];
const ROWS = [
  [592, "status closed", "0.5", true],
  [656, "reply sent", "0.3", true],
  [720, "knowledge-base article linked", "0.2", false],
];
const checks = [
  arrow(1170, 418, 1170, 500, 12),
  rect(640, 508, 820, 258, 14),
  mono(664, 544, "DEFINITION OF DONE, READ FROM S1", { size: 15, ls: 3 }),
];
for (const [y, name, , pass] of ROWS) {
  checks.push(rect(664, y - 22, 28, 28, 5));
  checks.push(pass ? path_(`M${P(670, y - 8)}L${P(677, y)}L${P(688, y - 16)}`) : path_(`M${P(670, y - 16)}L${P(686, y)}M${P(686, y - 16)}L${P(670, y)}`));
  checks.push(mono(712, y, name, { size: 20, ls: 0.5 }));
  checks.push(mono(1300, y, pass ? "pass" : "FAIL", { anchor: "end", size: 17, ls: 2 }));
  if (y < 720) checks.push(line(664, y + 32, 1436, y + 32));
}
const w = ROWS.map(([y, , wt]) => mono(1436, y, `w ${wt}`, { anchor: "end", size: 20, ls: 1 }));
const report = [line(880, 170, 1048, 114), mono(964, 90, "NEVER READ", { anchor: "middle", size: 18, ls: 4 })];
const v = [
  arrow(632, 636, 548, 636, 12),
  mono(160, 548, "COMPLETION", { size: 16, ls: 4 }),
  display(156, 660, "V = 0.8", { size: 104 }),
  mono(160, 724, "(0.5 + 0.3 + 0) / 1.0", { size: 20, ls: 1 }),
  note(160, 772, "divisible: mints 0.8 × B now", { size: 26 }),
  note(160, 808, "atomic: nothing until every check passes", { size: 26 }),
];
appendKeyed("snapshot", {
  s0: { w: 2.4, items: s0 },
  s1: { w: 2.4, items: s1 },
  checks: { w: 2.2, items: checks },
  report: { w: 3.2, items: report },
  w: { w: 2.4, items: w },
  v: { w: 2.6, items: v },
});
