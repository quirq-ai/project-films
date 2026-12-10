// tools: THE TOOLS MOVE THE SAME WAY (F12). toolchains builds CPython 3.14.8 and publishes it
// as an OCI artifact by digest (promoted.toml); rollers reads the promoted digest and edits
// the pin only through sync's parser (qqsync); the roll is a pull request, where for now it
// stops (rollers README:130 to 131, auto-merge off). The scene puts xo-space's real pin
// lines (infra/repo.toml at 1d90251) in a card under sync. Keyed groups on the words: K-1
// "toolchains", K-2 "digest", K-3 "rollers", K-4 "sync", K-5 (accent) "pull request".
//
//   node assets/plates/src/tools.mjs

import { line, circle, path_, centreLine, arrow, arrowHead, file, writing, register, mono, note, writePlate, P, W, H } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const CY = 370; // the stations' centre line
const S1 = 190, S2 = 610, S3 = 965, S4 = 1340; // toolchains, rollers, sync, pull request
const LY = 500; // labels

// ---------------------------------------------------------------- construction
con.push(centreLine(60, CY, 1560, CY));
for (const x of [S1, S2, S3, S4]) con.push(centreLine(x, 250, x, 600));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

writePlate("tools", "The tools move the same way: toolchains publishes by digest, rollers moves the pin through sync, and the roll stops at a pull request", { con, main, det, acc, lbl });

// a toolchain package: an engraved box
const cube = (cx, cy, s) => [
  path_(`M${P(cx, cy - s * 0.55)}L${P(cx + s * 0.5, cy - s * 0.27)}L${P(cx, cy)}L${P(cx - s * 0.5, cy - s * 0.27)}Z`),
  path_(`M${P(cx - s * 0.5, cy - s * 0.27)}L${P(cx - s * 0.5, cy + s * 0.3)}L${P(cx, cy + s * 0.57)}L${P(cx, cy)}`),
  path_(`M${P(cx + s * 0.5, cy - s * 0.27)}L${P(cx + s * 0.5, cy + s * 0.3)}L${P(cx, cy + s * 0.57)}`),
  path_(`M${P(cx - s * 0.36, cy - s * 0.1)}L${P(cx - s * 0.36, cy + s * 0.32)}M${P(cx - s * 0.22, cy - s * 0.03)}L${P(cx - s * 0.22, cy + s * 0.39)}`),
];

appendKeyed("tools", {
  // K-1: toolchains builds and publishes the toolchain
  1: {
    w: 2.6,
    items: [
      ...cube(S1, CY + 6, 150),
      mono(S1, LY, "TOOLCHAINS", { anchor: "middle", size: 22, ls: 4 }),
      note(S1, LY + 36, "CPython 3.14.8, built by CI", { anchor: "middle", size: 25 }),
      note(S1, LY + 68, "OCI on ghcr.io, by digest", { anchor: "middle", size: 25 }),
    ],
  },
  // K-2: the promoted digest travels on
  2: {
    w: 2.4,
    items: [
      arrow(292, CY, 532, CY, 13),
      path_("M318,292L476,292L496,311L476,330L318,330Z"),
      circle(334, 311, 5),
      mono(348, 317, "sha256:32c0b7…", { size: 16, ls: 0 }),
      mono(412, CY + 34, "promoted.toml", { anchor: "middle", size: 16, ls: 1 }),
    ],
  },
  // K-3: rollers reads it and moves the pin
  3: {
    w: 2.6,
    items: [
      path_(`M${S2 - 52},${CY}A52,52 0 1 1 ${S2},${CY + 52}` + arrowHead(S2, CY + 52, Math.PI, 13)),
      circle(S2, CY, 16),
      arrow(686, CY, 888, CY, 13),
      line(S2, 592, S2, 672),
      mono(S2, LY, "ROLLERS", { anchor: "middle", size: 22, ls: 4 }),
      note(S2, LY + 36, "reads the promoted digest,", { anchor: "middle", size: 25 }),
      note(S2, LY + 68, "checks every pin weekly", { anchor: "middle", size: 25 }),
    ],
  },
  // K-4: only through sync's parser, into xo-space's manifest
  4: {
    w: 2.6,
    items: [
      file(S3 - 65, CY - 82, 130, 165),
      writing(S3 - 42, CY - 30, 84, 5, 20, 3),
      line(S3, 592, S3, 672),
      arrow(1046, CY, 1252, CY, 13),
      mono(S3, LY, "SYNC", { anchor: "middle", size: 22, ls: 4 }),
      note(S3, LY + 36, "infra/repo.toml, edited", { anchor: "middle", size: 25 }),
      note(S3, LY + 68, "only through qqsync", { anchor: "middle", size: 25 }),
    ],
  },
  // K-5 (accent): the roll is a pull request, and stops there
  5: {
    w: 3.0,
    items: [
      circle(S4 - 30, CY - 60, 15),
      circle(S4 - 30, CY + 60, 15),
      circle(S4 + 40, CY - 40, 15),
      path_(`M${S4 - 30},${CY - 45}L${S4 - 30},${CY + 45}`),
      path_(`M${S4 + 40},${CY - 25}C${S4 + 40},${CY + 20} ${S4 - 30},${CY + 10} ${S4 - 30},${CY + 44}`),
      path_(`M${S4 + 62},${CY}L${S4 + 150},${CY}`),
      line(S4 + 156, CY - 22, S4 + 156, CY + 22),
      mono(S4, LY, "PULL REQUEST", { anchor: "middle", size: 22, ls: 4 }),
      note(S4, LY + 36, "auto-merge is off, so", { anchor: "middle", size: 25 }),
      note(S4, LY + 68, "for now a roll stops here", { anchor: "middle", size: 25 }),
    ],
  },
});
