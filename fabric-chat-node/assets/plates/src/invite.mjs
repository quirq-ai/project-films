// invite: THE INVITATION. Two made-up companies share a workspace as README.md:78-99
// describes: Aster Labs (the template's own example) starts it, Example Co is invited. Each
// has an administrator and a node. Keyed groups, in the order the narration names them:
// K-1 swap cards (README.md:82), K-2 compare fingerprints by phone (README.md:88), K-3 the
// invitation, its cards and a first block (README.md:83; ctl/workspaces.sh:8-11), K-4 the
// invited node works out the first block from the cards (README.md:90), K-eq the match, in
// the accent ("these companies, each with one vote, and no others"), K-5 it joins.
//
//   node assets/plates/src/invite.mjs

import { W, H, line, circle, rect, path_, centreLine, writing, arrow, curveArrow, register, mono, note, writePlate, P, arrowHead } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

const XA = 210, XB = 1390;
const NY = 566; // the nodes' middle

// ---------------------------------------------------------------- the two companies
for (const [x, name, role] of [[XA, "ASTER LABS", "starts the workspace"], [XB, "EXAMPLE CO", "is invited"]]) {
  lbl.push(mono(x, 132, name, { anchor: "middle", size: 20, ls: 4 }));
  lbl.push(note(x, 162, role, { anchor: "middle", size: 21 }));
  // the administrator
  main.push(circle(x, 212, 16));
  main.push(path_(`M${P(x - 30, 268)}C${P(x - 30, 238)} ${P(x + 30, 238)} ${P(x + 30, 268)}`));
  lbl.push(mono(x, 294, "ADMINISTRATOR", { anchor: "middle", size: 13, ls: 3 }));
  con.push(centreLine(x, 312, x, 508));
  // the node
  main.push(rect(x - 80, NY - 46, 160, 92, 10));
  det.push(path_(`M${P(x - 60, NY - 18)}L${P(x - 58, NY - 18)}M${P(x - 40, NY - 18)}L${P(x + 56, NY - 18)}M${P(x - 60, NY + 18)}L${P(x - 58, NY + 18)}M${P(x - 40, NY + 18)}L${P(x + 36, NY + 18)}`));
  lbl.push(mono(x, NY + 74, "ITS NODE", { anchor: "middle", size: 13, ls: 3 }));
}

writePlate("invite", "Sharing a workspace: cards, fingerprints, an invitation and its check", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed groups
const card = (cx, cy, name, seed) => [
  rect(cx - 90, cy - 48, 180, 96, 8),
  mono(cx - 74, cy - 18, name, { size: 14, ls: 2 }),
  writing(cx - 74, cy + 6, 96, 2, 18, seed),
  circle(cx + 56, cy + 18, 13),
  path_(`M${P(cx + 50, cy + 30)}L${P(cx + 46, cy + 44)}M${P(cx + 62, cy + 30)}L${P(cx + 66, cy + 44)}`),
];
const whorl = (x, y) => [6, 11, 16, 21].map((r) => path_(`M${P(x - r, y + r * 0.35)}A${r} ${r} 0 1 1 ${P(x + r, y + r * 0.35)}`)).join("");
const handset = (x, y) => path_(`M${P(x - 30, y + 8)}Q${P(x - 34, y - 14)} ${P(x - 16, y - 16)}L${P(x + 16, y - 16)}Q${P(x + 34, y - 14)} ${P(x + 30, y + 8)}L${P(x + 18, y + 8)}L${P(x + 14, y - 3)}L${P(x - 14, y - 3)}L${P(x - 18, y + 8)}Z`);
const block = (x, y, l1, l2) => [rect(x, y, 210, 80, 8), mono(x + 18, y + 32, l1, { size: 14, ls: 1.5 }), mono(x + 18, y + 58, l2, { size: 14, ls: 1.5 })];

appendKeyed("invite", {
  1: {
    items: [
      mono(800, 142, "1 · SWAP CARDS", { anchor: "middle", size: 16, ls: 3 }),
      path_(`M${P(262, 200)}L${P(560, 200)}M${P(740, 200)}L${P(1334, 200)}` + arrowHead(1334, 200, 0, 12)),
      path_(`M${P(1300, 300)}L${P(1040, 300)}M${P(860, 300)}L${P(304, 300)}` + arrowHead(304, 300, Math.PI, 12)),
      ...card(650, 204, "ASTER LABS", 2),
      ...card(950, 300, "EXAMPLE CO", 5),
      note(800, 384, "a name, a root certificate, where its nodes are", { anchor: "middle", size: 21 }),
    ],
  },
  2: {
    items: [
      mono(800, 428, "2 · COMPARE FINGERPRINTS, BY PHONE", { anchor: "middle", size: 16, ls: 3 }),
      whorl(690, 470),
      handset(800, 470),
      whorl(910, 470),
    ],
  },
  3: {
    items: [
      mono(800, 528, "3 · THE INVITATION", { anchor: "middle", size: 16, ls: 3 }),
      path_(`M${P(XA + 90, NY + 6)}L${P(740, NY + 6)}M${P(860, NY + 6)}L${P(XB - 92, NY + 6)}` + arrowHead(XB - 92, NY + 6, 0, 12)),
      rect(740, NY - 26, 120, 66, 6),
      path_(`M${P(740, NY - 26)}L${P(800, NY + 12)}L${P(860, NY - 26)}`),
      note(800, NY + 78, "its cards, and a first block", { anchor: "middle", size: 21 }),
    ],
  },
  4: {
    items: [
      mono(800, 694, "4 · ITS NODE WORKS IT OUT FROM THE CARDS", { anchor: "middle", size: 16, ls: 3 }),
      ...block(560, 716, "FIRST BLOCK", "IN THE INVITATION"),
      ...block(830, 716, "FIRST BLOCK", "FROM THE CARDS"),
    ],
  },
  eq: {
    w: 3.4,
    items: [
      `<g class="acc">${path_(`M${P(784, 746)}L${P(816, 746)}M${P(784, 762)}L${P(816, 762)}`)}</g>`,
      `<g class="acc">${note(800, 832, "these companies, each with one vote, and no others", { anchor: "middle", size: 21 })}</g>`,
    ],
  },
  5: {
    w: 3.4,
    items: [`<g class="acc">${curveArrow(1050, 756, 1286, 756, XB - 86, NY + 32, 13)}${mono(1092, 800, "5 · JOINS", { size: 16, ls: 3 })}</g>`],
  },
});
