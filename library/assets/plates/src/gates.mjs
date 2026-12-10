// gates: COPY OR POINTER (library:373-426; README.md:14). The upstream commit, fetched at
// depth 1, passes two questions: an open license (15 recognised by their own wording,
// library:251-267, or the repo of an account under `owners`, library:375, 384) and size (the
// 50 MB cap and GitHub's 100 MB file limit, library:385-386). Yes to both: an exact copy.
// No to either: a pointer, a branch holding only README.md with the upstream address, commit
// and tree (library:352-370, 404-407). `--mode lean` is the other way out for a big project
// (library:390-402). The accent is the pointer (keyed group "pointer"). Keyed groups: no1,
// no2 (the two "no" arrows), pointer, addr, commit, tree (the pointer README's three lines).
//
//   node assets/plates/src/gates.mjs

import { W, H, line, circle, rect, path_, register, mono, note, file, arrow, writing, writePlate, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const CY = 400;
const G1 = 560, G2 = 930, R = 96;

// ---------------------------------------------------------------- construction
con.push(line(70, 840, 1540, 840));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the upstream commit and its tree
lbl.push(mono(80, 292, "UPSTREAM", { size: 20, ls: 5 }));
lbl.push(note(80, 324, "one commit, depth 1", { size: 23 }));
main.push(circle(124, CY, 22));
det.push(circle(124, CY, 8));
main.push(path_(`M${P(146, CY)}L${P(214, CY)}`));
// its tree: a root and three entries
main.push(circle(222, CY, 9));
for (const [i, y] of [[0, CY - 48], [1, CY], [2, CY + 48]]) {
  det.push(path_(`M${P(231, CY)}L${P(262, y)}`));
  det.push(file(266, y - 20, 30, 40));
}
main.push(arrow(320, CY, G1 - R - 10, CY, 13));

// ---------------------------------------------------------------- gate 1: an open license?
main.push(path_(`M${P(G1 - R, CY)}L${P(G1, CY - R)}L${P(G1 + R, CY)}L${P(G1, CY + R)}Z`));
det.push(path_(`M${P(G1 - R + 14, CY)}L${P(G1, CY - R + 14)}L${P(G1 + R - 14, CY)}L${P(G1, CY + R - 14)}Z`));
lbl.push(mono(G1, CY - 6, "OPEN", { anchor: "middle", size: 19, ls: 2 }));
lbl.push(mono(G1, CY + 24, "LICENSE?", { anchor: "middle", size: 19, ls: 1 }));
lbl.push(note(G1, 254, "15 known, by their own wording,", { anchor: "middle", size: 22 }));
lbl.push(note(G1, 282, "or an account under owners", { anchor: "middle", size: 22 }));
main.push(arrow(G1 + R + 6, CY, G2 - R - 10, CY, 13));
lbl.push(mono((G1 + G2) / 2, CY - 14, "yes", { anchor: "middle", size: 17, ls: 2 }));

// ---------------------------------------------------------------- gate 2: small enough?
main.push(path_(`M${P(G2 - R, CY)}L${P(G2, CY - R)}L${P(G2 + R, CY)}L${P(G2, CY + R)}Z`));
det.push(path_(`M${P(G2 - R + 14, CY)}L${P(G2, CY - R + 14)}L${P(G2 + R - 14, CY)}L${P(G2, CY + R - 14)}Z`));
lbl.push(mono(G2, CY - 6, "UNDER", { anchor: "middle", size: 19, ls: 2 }));
lbl.push(mono(G2, CY + 24, "50 MB?", { anchor: "middle", size: 19, ls: 2 }));
lbl.push(note(G2, 254, "and no file over", { anchor: "middle", size: 22 }));
lbl.push(note(G2, 282, "GitHub's 100 MB", { anchor: "middle", size: 22 }));
main.push(arrow(G2 + R + 6, CY, 1166, CY, 13));
lbl.push(mono((G2 + R + 1166) / 2, CY - 14, "yes", { anchor: "middle", size: 17, ls: 2 }));

// ---------------------------------------------------------------- an exact copy
main.push(rect(1170, 330, 350, 140, 10));
det.push(rect(1182, 342, 326, 116, 6));
lbl.push(mono(1345, 392, "EXACT COPY", { anchor: "middle", size: 23, ls: 4 }));
lbl.push(note(1345, 430, "the upstream tree, unchanged", { anchor: "middle", size: 22 }));

// ---------------------------------------------------------------- the pointer (accent)
const PX = 480, PY = 590, PW = 560, PH = 200;
const RX = PX + 124;
const rows = { addr: ["Upstream", "github.com/owner/repo", PY + 92], commit: ["Commit", "the upstream commit", PY + 132], tree: ["Tree", "its tree id", PY + 172] };

// ---------------------------------------------------------------- lean: the other way out for a big project
det.push(path_(`M${P(G2 + 10, 560)}Q${P(1040, 640)} ${P(1164, 668)}`));
det.push(rect(1170, 600, 350, 150, 10));
lbl.push(mono(1345, 652, "--mode lean", { anchor: "middle", size: 21, ls: 1 }));
lbl.push(note(1345, 690, "leaves out files over 10 MB", { anchor: "middle", size: 21 }));
lbl.push(note(1345, 718, "and lists them in the commit", { anchor: "middle", size: 21 }));

writePlate("gates", "Copy or pointer: an open license and under 50 MB make an exact copy; otherwise a pointer README", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed groups
const t = (x, y, s, size, cls = "mono", ls = 1) =>
  `<text x="${x}" y="${y}" font-size="${size}" letter-spacing="${ls}" class="${cls}" font-family="${cls === "mono" ? "JetBrains Mono, ui-monospace, monospace" : "Newsreader, serif"}"${cls === "mono" ? "" : ' font-style="italic"'} fill="currentColor" stroke="none">${s}</text>`;
const keyed = {
  pointer: { w: 3.2, items: [rect(PX, PY, PW, PH, 10), file(PX + 30, PY + 66, 64, 92), writing(PX + 42, PY + 104, 40, 4, 14, 2), t(PX + 30, PY + 44, "POINTER · README.md ONLY", 20, "mono", 3)] },
  no1: { w: 3, items: [path_(`M${P(G1, CY + R + 6)}L${P(G1, PY - 8)}M${P(G1 - 10, PY - 20)}L${P(G1, PY - 8)}L${P(G1 + 10, PY - 20)}`), t(G1 + 14, 548, "no", 17)] },
  no2: { w: 3, items: [path_(`M${P(G2, CY + R + 6)}L${P(G2, PY - 8)}M${P(G2 - 10, PY - 20)}L${P(G2, PY - 8)}L${P(G2 + 10, PY - 20)}`), t(G2 - 34, 548, "no", 17)] },
};
for (const [k, [a, b, y]] of Object.entries(rows)) {
  keyed[k] = { w: 2.4, items: [path_(`M${P(RX - 16, y - 6)}L${P(RX - 6, y - 6)}`), t(RX, y, a, 19), t(RX + 118, y, b, 21, "serif-i", 0)] };
}
appendKeyed("gates", keyed);
