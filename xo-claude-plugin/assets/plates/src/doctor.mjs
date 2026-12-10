// doctor: FOUR CHECKS, ONE CALL. What `xo_app.py doctor` runs (xo_app.py:236-269, SKILL.md:17-41,
// FACTS.md "F05"): xo-launchpad (`--version`), then the sign-in (`auth status`) only if the CLI
// is there; docker (`docker version`), then buildx (`docker buildx version`) only if Docker
// answered. Each failure carries its fix. Keyed: K-1 to K-4 the checks, in order; K-5 the
// accent, the bracket under all four: it reads, and changes nothing.
//
//   node assets/plates/src/doctor.mjs

import { W, H, line, circle, rect, path_, centreLine, register, mono, note, writePlate, P, arrowHead, curveArrow } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const HX = 70, HY = 310, HW = 300, HH = 120; // the doctor
const C1 = 470, C2 = 1040, BW = 370, BH = 140; // the check boxes
const RA = 150, RB = 450; // their tops

// ---------------------------------------------------------------- construction
con.push(centreLine(390, RA + BH / 2, 1500, RA + BH / 2));
con.push(centreLine(390, RB + BH / 2, 1500, RB + BH / 2));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the doctor (main)
main.push(rect(HX, HY, HW, HH, 12));
det.push(line(HX, HY + 34, HX + HW, HY + 34));
for (const dx of [18, 32, 46]) det.push(circle(HX + dx, HY + 17, 3.6));
lbl.push(mono(HX + HW / 2, HY + 72, "xo_app.py", { anchor: "middle", size: 22, ls: 0.5 }));
lbl.push(mono(HX + HW / 2, HY + 104, "doctor", { anchor: "middle", size: 28, ls: 1, weight: 600 }));
lbl.push(note(HX + HW / 2, HY - 22, "one call, every session", { anchor: "middle", size: 24 }));

writePlate("doctor", "The doctor: four checks in one call that changes nothing", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed
const tick = (x, y) => [circle(x, y, 15), path_(`M${P(x - 7, y)}L${P(x - 2, y + 6)}L${P(x + 8, y - 6)}`)];
const box = (x, y, name, cmd) => [
  rect(x, y, BW, BH, 12),
  ...tick(x + BW - 34, y + 36),
  mono(x + 26, y + 50, name, { size: 27, ls: 1, weight: 600 }),
  mono(x + 26, y + 98, cmd, { size: 20, ls: 0.2 }),
];
const ifOk = (y) => [
  path_(`M${P(C1 + BW + 10, y)}L${P(C2 - 10, y)}` + arrowHead(C2 - 10, y, 0, 12)),
  note((C1 + BW + C2) / 2, y - 16, "if ok", { anchor: "middle", size: 23 }),
];
const fan = (y) => curveArrow(HX + HW + 8, HY + HH / 2 + (y < HY ? -14 : 14), C1 - 50, y, C1 - 10, y, 12);

const groups = {
  1: {
    items: [
      fan(RA + BH / 2),
      ...box(C1, RA, "xo-launchpad", "xo-launchpad --version"),
      note(C1 + 6, RA + BH + 40, "missing: install it, with pip or uv", { size: 23 }),
    ],
  },
  2: {
    items: [
      ...ifOk(RA + BH / 2),
      ...box(C2, RA, "sign-in", "xo-launchpad auth status"),
      note(C2 + 6, RA + BH + 40, "signed out: you sign in yourself,", { size: 23 }),
      mono(C2 + 6, RA + BH + 74, "xo-launchpad auth login", { size: 20, ls: 0.2 }),
    ],
  },
  3: {
    items: [
      fan(RB + BH / 2),
      ...box(C1, RB, "docker", "docker version"),
      note(C1 + 6, RB + BH + 40, "not running: start Docker Desktop", { size: 23 }),
    ],
  },
  4: {
    items: [
      ...ifOk(RB + BH / 2),
      ...box(C2, RB, "buildx", "docker buildx version"),
      note(C2 + 6, RB + BH + 40, "missing: update Docker, or add buildx", { size: 23 }),
    ],
  },
  5: {
    w: 3.0,
    items: [
      path_(`M${P(C1, 700)}L${P(C1, 724)}L${P(C2 + BW, 724)}L${P(C2 + BW, 700)}`),
      path_(`M${P((C1 + C2 + BW) / 2, 724)}L${P((C1 + C2 + BW) / 2, 744)}`),
      mono((C1 + C2 + BW) / 2, 790, "READS ONLY · CHANGES NOTHING", { anchor: "middle", size: 27, ls: 4, weight: 600 }),
      note((C1 + C2 + BW) / 2, 828, "one JSON object back: ok, and one entry per check", { anchor: "middle", size: 24 }),
    ],
  },
};
appendKeyed("doctor", groups);
