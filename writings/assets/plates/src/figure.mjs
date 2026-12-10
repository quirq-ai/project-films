// figure: A FIGURE, BY HAND. The house figure pattern as a diagram (AGENTS.md:33-55,
// README.md 5.4): one frame with a head (label, title, status pill), a body of hand-written
// SVG, and a caption that states the takeaway. The body is a schematic in the house edge
// conventions (AGENTS.md: thin = data, thick = control or sequence, dashed = state or
// effect), engraved as line weights. Keyed groups, drawn on their words:
//   K-1 the label ("label"), K-2 the status pill, in the accent ("status"),
//   K-3 the caption ("caption").
//
//   node assets/plates/src/figure.mjs

import { W, H, line, circle, rect, path_, centreLine, ticks, writing, register, mono, note, writePlate, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];

// ---------------------------------------------------------------- construction
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));
const FX = 150, FY = 150, FW = 1010, FH = 680;
const HEAD = FY + 96, CAP = FY + FH - 112;
con.push(ticks(FX, FY + FH + 22, FX + FW, FY + FH + 22, 50, 5, 5, 1));

// ---------------------------------------------------------------- the frame
main.push(rect(FX, FY, FW, FH, 14));
main.push(line(FX, HEAD, FX + FW, HEAD));
main.push(line(FX, CAP, FX + FW, CAP));
// the title: a heavier ruled line in the head
main.push(path_(`M${P(FX + 34, FY + 64)}L${P(FX + 470, FY + 64)}`));

// ---------------------------------------------------------------- the body: hand-written SVG
const LANES = [FY + 168, FY + 288, FY + 408];
for (const y of LANES) con.push(centreLine(FX + 40, y, FX + FW - 40, y));
const S = [
  [0, 250], [1, 370], [0, 490], [2, 600], [1, 700], [2, 830], [0, 930],
];
const pt = ([lane, x]) => [FX + x - 70, LANES[lane]];
// control / sequence: thick, step to step
for (let i = 0; i < S.length - 1; i++) {
  const [x1, y1] = pt(S[i]), [x2, y2] = pt(S[i + 1]);
  const a = Math.atan2(y2 - y1, x2 - x1), r = 15;
  main.push(path_(`M${P(x1 + r * Math.cos(a), y1 + r * Math.sin(a))}L${P(x2 - r * Math.cos(a), y2 - r * Math.sin(a))}`));
}
for (const s of S) {
  const [x, y] = pt(s);
  main.push(circle(x, y, 15));
}
// data: thin, from a step to one further on
{
  const [x1, y1] = pt(S[0]), [x2, y2] = pt(S[3]);
  det.push(path_(`M${P(x1, y1 + 15)}Q${P((x1 + x2) / 2, y2 + 60)} ${P(x2 - 15, y2 + 4)}`));
  const [x3, y3] = pt(S[2]), [x4, y4] = pt(S[6]);
  det.push(path_(`M${P(x3 + 15, y3 - 4)}Q${P((x3 + x4) / 2, y3 - 70)} ${P(x4 - 15, y4 - 4)}`));
}
// state / effect: dashed, from a step down to a store
{
  const [x, y] = pt(S[5]);
  let d = "";
  for (let yy = y + 18; yy < y + 74; yy += 14) d += `M${P(x, yy)}L${P(x, Math.min(yy + 7, y + 74))}`;
  det.push(path_(d));
  det.push(rect(x - 46, y + 78, 92, 34, 5));
}
// the legend: the three line weights
{
  const lx = FX + 40, ly = CAP - 36;
  main.push(line(lx, ly, lx + 54, ly));
  lbl.push(mono(lx + 66, ly + 7, "CONTROL", { size: 19, ls: 2 }));
  det.push(line(lx + 230, ly, lx + 284, ly));
  lbl.push(mono(lx + 296, ly + 7, "DATA", { size: 19, ls: 2 }));
  let d = "";
  for (let x = lx + 410; x < lx + 464; x += 12) d += `M${P(x, ly)}L${P(x + 6, ly)}`;
  det.push(path_(d));
  lbl.push(mono(lx + 476, ly + 7, "STATE", { size: 19, ls: 2 }));
}

// ---------------------------------------------------------------- annotations on the right
const AX = FX + FW + 48;
det.push(path_(`M${P(FX + 380, FY + 56)}L${P(FX + 380, FY - 16)}`));
lbl.push(mono(FX + 360, FY - 28, ".figure-title", { size: 20, ls: 1 }));
det.push(path_(`M${P(FX + FW - 30, FY + 330)}L${P(AX - 12, FY + 330)}`));
lbl.push(mono(AX, FY + 324, "<svg> by hand", { size: 20, ls: 1 }));
lbl.push(note(AX, FY + 360, "no chart library", { size: 25 }));

writePlate("figure", "A figure by hand: label, title and status pill, a hand-written SVG body, and a caption", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed parts
const groups = {
  // K-1: the label, a short mono line over the title
  1: {
    w: 2.2,
    items: [
      path_(`M${P(FX + 34, FY + 30)}L${P(FX + 194, FY + 30)}`),
      path_(`M${P(FX + 60, FY + 22)}L${P(FX + 60, FY - 16)}`),
      mono(FX + 40, FY - 28, ".figure-label", { size: 20, ls: 1 }),
    ],
  },
  // K-2: the status pill, the accent
  2: {
    w: 3.2,
    items: [
      rect(FX + FW - 214, FY + 26, 180, 44, 22),
      path_(`M${P(FX + FW - 184, FY + 48)}L${P(FX + FW - 64, FY + 48)}`),
      path_(`M${P(FX + FW - 30, FY + 48)}L${P(AX - 12, FY + 48)}`),
      mono(AX, FY + 54, ".figure-status", { size: 20, ls: 1 }),
      note(AX, FY + 90, "how far to trust it", { size: 25 }),
    ],
  },
  // K-3: the caption, two ruled lines under the body
  3: {
    w: 2.2,
    items: [
      writing(FX + 34, CAP + 42, 900, 2, 30, 4),
      path_(`M${P(FX + FW - 30, CAP + 58)}L${P(AX - 12, CAP + 58)}`),
      mono(AX, CAP + 52, ".figure-caption", { size: 20, ls: 1 }),
      note(AX, CAP + 88, "the takeaway, not a label", { size: 25 }),
    ],
  },
};
appendKeyed("figure", groups);
