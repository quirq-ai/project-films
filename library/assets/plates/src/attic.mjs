// attic: RETIRE (library:631-652; README.md:40 "squash onto attic, delete the branch"). The
// acme/tool branch (the tests' made-up name, test/library.test.js:202-211) with its history;
// retire makes one commit on attic holding the branch's last tree, whose only parent is the
// attic tip before it (library:643: commit(<tree of head>, tip ? [tip] : [], text)), its
// message "Retire acme/tool" (library:642), and deletes the branch (library:648). The index
// on main lists it under "Retired" (library:524-536). Keyed groups: squash, commit, deleted.
//
//   node assets/plates/src/attic.mjs

import { W, H, line, circle, rect, path_, register, mono, note, arrowHead, writePlate, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const BY = 300, AY = 660, R = 18;
const XS = [430, 610, 790, 970]; // S1, yours, S2, merge
const XA0 = 560, XA = 860; // an earlier attic commit, the new one

// ---------------------------------------------------------------- construction
con.push(line(330, BY, 1200, BY));
con.push(line(330, AY, 1200, AY));
con.push(line(110, 820, 1490, 820));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the branch (its strokes are the keyed group "branch")
lbl.push(mono(110, BY - 8, "THE BRANCH", { size: 20, ls: 5 }));
lbl.push(note(110, BY + 26, "acme/tool", { size: 22 }));
const TX = XS[3] + 44;

// ---------------------------------------------------------------- attic
lbl.push(mono(110, AY - 8, "ATTIC", { size: 20, ls: 5 }));
lbl.push(note(110, AY + 26, "the retired", { size: 22 }));
det.push(path_(`M${P(380, AY)}L${P(XA0 - R, AY)}`));
main.push(circle(XA0, AY, R));
lbl.push(note(XA0, AY + 56, "retired before", { anchor: "middle", size: 21 }));

// ---------------------------------------------------------------- the index on main
lbl.push(mono(1240, 560, "README.md ON main", { size: 17, ls: 3 }));
det.push(line(1240, 576, 1490, 576));
lbl.push(note(1240, 612, "the index lists it", { size: 21 }));
lbl.push(note(1240, 640, "under Retired", { size: 21 }));

writePlate("attic", "Retire: the branch becomes one commit on attic, and the branch is deleted", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed groups
const t = (x, y, s, size, { serif = false, anchor = "start", ls = 0 } = {}) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" letter-spacing="${ls}" class="${serif ? "serif-i" : "mono"}" font-family="${serif ? "Newsreader, serif" : "JetBrains Mono, ui-monospace, monospace"}"${serif ? ' font-style="italic"' : ""} fill="currentColor" stroke="none">${s}</text>`;

appendKeyed("attic", {
  branch: {
    w: 2.4,
    items: [
      rect(XS[0] - 22, BY - 22, 44, 44, 6),
      path_(`M${P(XS[0] + 22, BY)}L${P(XS[1] - R, BY)}`),
      circle(XS[1], BY, R),
      path_(`M${P(XS[1] + R, BY)}L${P(XS[3] - R - 4, BY)}`),
      rect(XS[2] - 22, BY - 92, 44, 44, 6),
      path_(`M${P(XS[0] + 22, BY - 14)}Q${P(XS[0] + 80, BY - 70)} ${P(XS[2] - 22, BY - 70)}`),
      path_(`M${P(XS[2] + 22, BY - 70)}Q${P(XS[3], BY - 70)} ${P(XS[3], BY - R - 6)}`),
      circle(XS[3], BY, R + 4),
      circle(XS[3], BY, R - 6),
      path_(`M${P(XS[3] + R + 6, BY)}L${P(TX, BY)}`),
      path_(`M${P(TX, BY)}L${P(TX + 18, BY - 22)}L${P(TX + 168, BY - 22)}L${P(TX + 168, BY + 22)}L${P(TX + 18, BY + 22)}Z`),
      t(TX + 34, BY + 7, "acme/tool", 21),
      t(XS[1], BY + 58, "its history: copies, merges, your commits", 21, { serif: true }),
    ],
  },
  squash: {
    w: 2.4,
    items: [
      // a bracket under the whole history, then down to attic
      path_(`M${P(XS[0] - 22, BY + 84)}L${P(XS[0] - 22, BY + 100)}L${P(XS[3] + 26, BY + 100)}L${P(XS[3] + 26, BY + 84)}`),
      path_(`M${P(XA, BY + 100)}L${P(XA, AY - R - 34)}` + arrowHead(XA, AY - R - 34, Math.PI / 2, 11)),
      t(XA + 16, 470, "squash", 21, { ls: 1 }),
      t(XA + 16, 500, "its last tree, kept whole", 21, { serif: true }),
    ],
  },
  commit: {
    w: 3,
    items: [
      path_(`M${P(XA0 + R, AY)}L${P(XA - R - 6, AY)}`),
      circle(XA, AY, R + 6),
      circle(XA, AY, R - 8),
      t(XA + 44, AY + 8, "Retire acme/tool", 22),
      t(XA, AY + 64, "one commit", 21, { serif: true, anchor: "middle" }),
    ],
  },
  deleted: {
    w: 3,
    items: [
      path_(`M${P(TX + 26, BY - 1)}L${P(TX + 160, BY - 1)}`),
      t(TX + 30, BY + 62, "branch deleted", 22, { serif: true }),
    ],
  },
});
