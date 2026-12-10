// topics: HOW A TOPIC IS PICKED. The ten topics are a fixed list in the prompt
// (research/generate.mjs:7-10), offered to Claude with a guide that says to pick the single
// best fit and settles ties in brackets (generate.mjs:120-131); the schema only allows those
// ten (generate.mjs:87), and a topic outside the list becomes Other when the post is checked
// (generate.mjs:518). Solar Claude Observatory was filed under Simulation & Science
// (posts/solar-claude.json, FACTS.md).
//
// Keyed groups, revealed on the narrator's words: K-1 "one" (the solar-claude card into its
// drawer), K-2 "rules" (the bracketed tie-breaks, quoted from the guide), K-3 "sandboxes"
// (in the accent: a sandbox or VM always goes to Infrastructure).
//
//   node assets/plates/src/topics.mjs

import { W, H, line, rect, path_, writing, register, mono, note, writePlate, P, arrow, folder } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];

for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the cabinet: ten drawers
const TOPICS = ["AI & Agents", "Developer Tools", "Simulation & Science", "Graphics & Visualization", "Media & Video", "Product & Design", "Infrastructure", "Data & Knowledge", "Business & Strategy", "Other"];
const DX = 540, DW = 420, DH = 56;
const DY = (i) => 146 + i * 66;
main.push(rect(DX - 20, DY(0) - 20, DW + 40, DY(9) + DH + 20 - (DY(0) - 20), 8));
con.push(line(DX - 20, DY(9) + DH + 44, DX + DW + 20, DY(9) + DH + 44));
TOPICS.forEach((t, i) => {
  main.push(rect(DX, DY(i), DW, DH, 5));
  det.push(rect(DX + DW - 58, DY(i) + 20, 40, 16, 8));
  det.push(rect(DX + 14, DY(i) + 12, 14, 32, 2));
  lbl.push(mono(DX + 42, DY(i) + 35, t.toUpperCase(), { size: 17, ls: 1.2 }));
});
lbl.push(mono(DX - 20, DY(0) - 40, "TEN FIXED TOPICS · ONE PER POST", { size: 18, ls: 3 }));
lbl.push(note(DX - 40, DY(9) + DH / 2 + 8, "the list is written into the prompt", { anchor: "end", size: 23 }));

writePlate("topics", "How a topic is picked: one of ten fixed topics, with tie-breaks written into the prompt", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed groups
const mid = (i) => DY(i) + DH / 2;
const groups = {};
// K-1: the solar-claude folder goes into Simulation & Science
groups[1] = {
  w: 2.2,
  items: [
    folder(250, mid(2) - 58, 170, 112),
    writing(270, mid(2) - 6, 120, 3, 18, 3),
    mono(250, mid(2) - 72, "SOLAR-CLAUDE/", { size: 17, ls: 2 }),
    arrow(432, mid(2), DX - 8, mid(2), 11),
    rect(DX - 6, DY(2) - 6, DW + 12, DH + 12, 8),
  ],
};
// K-2: the tie-breaks, quoted from the guide
const rule = (i, lines) => [
  path_(`M${P(DX + DW + 6, mid(i))}L${P(DX + DW + 70, mid(i))}`),
  ...lines.map((s, k) => note(DX + DW + 82, mid(i) + 8 + k * 28 - (lines.length - 1) * 14, s, { size: 22 })),
];
groups[2] = {
  w: 1.6,
  items: [
    ...rule(0, ["[An agent tool for developers goes here", "if the agent is the point.]"]),
    ...rule(1, ["[Not sandboxes, VMs, deploy targets", "or hosting.]"]),
    ...rule(9, ["Only when nothing above fits;", "an unknown topic becomes Other"]),
  ],
};
// K-3 (accent): sandboxes and VMs always go to Infrastructure
groups[3] = {
  w: 2.6,
  items: [
    rect(250, mid(6) - 40, 170, 80, 7),
    mono(335, mid(6) - 4, "A SANDBOX", { anchor: "middle", size: 15, ls: 2 }),
    mono(335, mid(6) + 20, "OR A VM", { anchor: "middle", size: 15, ls: 2 }),
    arrow(432, mid(6), DX - 8, mid(6), 11),
    rect(DX - 6, DY(6) - 6, DW + 12, DH + 12, 8),
    path_(`M${P(DX + DW + 6, mid(6))}L${P(DX + DW + 70, mid(6))}`),
    note(DX + DW + 82, mid(6) + 8, "[Sandboxes and VMs always go here.]", { size: 23 }),
  ],
};
appendKeyed("topics", groups);
