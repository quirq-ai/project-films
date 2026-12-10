// canary: THE DAILY CANARY (F08). The real run of 8 Dec 2026 for xo-space
// (release-state canary/xo-space/runs/2026-12-08.json) as a timeline: the stages run one
// after another (release src/qqrelease/canary.py:436 to 438), each bar as long as its real
// seconds on a 30 minute axis. Keyed groups for the words: K-1 lkgr on "last known good",
// K-2 build through recipes on "recipes", K-3 verify on "suite", K-4 (accent) fuzz smoke on
// "thousand", K-5 deploy, probe and promote at the end, quietly, for F09.
//
//   node assets/plates/src/canary.mjs

import { line, circle, rect, path_, centreLine, arrow, curveArrow, hatch, ticks, register, mono, note, writePlate, W, H } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const X0 = 340, PXS = 1180 / 1800; // x of second 0, pixels per second (30 minutes = 1180 px)
const X = (s) => X0 + s * PXS;
const AX = 720; // the time axis
const BH = 44; // bar height
const R = { build: 290, verify: 400, fuzz: 510, deploy: 620 };
// stage seconds from the run record
const T = { build: 19.8, verify: 855.2, fuzz: 839.5, deploy: 20.2 };
const t1 = T.build, t2 = t1 + T.verify, t3 = t2 + T.fuzz, t4 = t3 + T.deploy;

// ---------------------------------------------------------------- construction
con.push(centreLine(X0, 250, X0, AX));
con.push(centreLine(X(t4), 250, X(t4), AX));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the axis and the record's header
main.push(line(X0, AX, X(1800), AX));
det.push(ticks(X0, AX, X(1800), AX, 30, 7, 5));
lbl.push(mono(X0, AX + 44, "0", { anchor: "middle", size: 18 }));
lbl.push(mono(X(600), AX + 44, "10", { anchor: "middle", size: 18 }));
lbl.push(mono(X(1200), AX + 44, "20", { anchor: "middle", size: 18 }));
lbl.push(mono(X(1800), AX + 44, "30 MIN", { anchor: "middle", size: 18, ls: 2 }));
lbl.push(mono(80, 196, "release-state · canary/xo-space/runs/2026-12-08.json", { size: 19, ls: 1 }));
lbl.push(note(80, 234, "run 47976786856 · the stages run one after another", { size: 25 }));

writePlate("canary", "The daily canary of 8 Dec 2026: select lkgr, build through recipes, verify, fuzz smoke, deploy and probe, promote", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed groups
const bar = (x1, x2, y) => rect(x1, y, Math.max(8, x2 - x1), BH, 4);
appendKeyed("canary", {
  // K-1: select, lkgr's commit (release's pointer, generation 21, moved 16:15 on 7 Dec)
  1: {
    w: 2.6,
    items: [
      line(120, 280, 120, 430),
      path_("M120,282L206,304L120,326"),
      circle(120, 430, 5),
      curveArrow(214, 306, 280, 300, X0 - 8, R.build + BH / 2, 11),
      mono(80, 478, "LKGR", { size: 20, ls: 5 }),
      mono(80, 510, "1d90251", { size: 21, ls: 1 }),
      note(80, 546, "generation 21", { size: 24 }),
      note(80, 578, "16:15, 7 Dec", { size: 24 }),
    ],
  },
  // K-2: build, every target through its recipes adapter; the artifact digest
  2: {
    w: 2.6,
    items: [
      bar(X(0), X(t1), R.build),
      mono(X(t1) + 22, R.build + 20, "build · 19.8 s", { size: 21, ls: 1 }),
      note(X(t1) + 22, R.build + 54, "through recipes: python-service, pytest · artifact sha256:5c27f946…", { size: 24 }),
      note(80, 832, "Each build action is named by its digest, the key remote-build would cache by. Nothing calls remote-build yet.", { size: 24 }),
    ],
  },
  // K-3: verify, the full test suites
  3: {
    w: 2.6,
    items: [
      bar(X(t1), X(t2), R.verify),
      hatch(X(t1) + 4, R.verify + 4, X(t2) - X(t1) - 8, BH - 8, 10, -45),
      mono(X(t2) + 18, R.verify + 20, "verify · 855.2 s", { size: 21, ls: 1 }),
      note(X(t2) + 18, R.verify + 54, "full test suites passed", { size: 24 }),
    ],
  },
  // K-4 (accent): fuzz smoke, the property tests with 1,000 examples
  4: {
    w: 2.8,
    items: [
      bar(X(t2), X(t3), R.fuzz),
      hatch(X(t2) + 4, R.fuzz + 4, X(t3) - X(t2) - 8, BH - 8, 10, 45),
      mono(X(t2) - 18, R.fuzz + 20, "fuzz smoke · 839.5 s", { anchor: "end", size: 21, ls: 1 }),
      note(X(t2) - 18, R.fuzz + 54, "property tests, 1,000 examples, seed 2412379154", { anchor: "end", size: 24 }),
    ],
  },
  // K-5: deploy and probe, then promote (shown in F09)
  5: {
    w: 2.4,
    items: [
      bar(X(t3), X(t4), R.deploy),
      line(X(t4), R.deploy - 30, X(t4), AX),
      mono(X(t3) - 18, R.deploy + 20, "deploy and probe · 20.2 s", { anchor: "end", size: 21, ls: 1 }),
      note(X(t3) - 18, R.deploy + 54, "1 probe path passed", { anchor: "end", size: 24 }),
      mono(X(t4) + 14, R.deploy - 8, "promote", { size: 21, ls: 1 }),
    ],
  },
});
