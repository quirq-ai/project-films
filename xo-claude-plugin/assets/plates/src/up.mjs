// up: ONE HELPER, CREATE TO READY. What `xo_app.py up NAME --port PORT --context .` does
// (xo_app.py:170-231, 272-351; FACTS.md "F07"): create the app if the name is new
// (`app create NAME --template blank …`), build the folder for linux/amd64 and push it with
// buildx, to the registry Launchpad names (registry.xo.builders); then the release: the one the
// push started (asked for every 3 s, up to 30 s), or `app deploy --digest`; then `app status`
// every 3 s until running and ready, up to 600 s. Keyed: K-1 to K-5, one station each; the
// READY station (K-5) is the accent.
//
//   node assets/plates/src/up.mjs

import { W, H, line, circle, rect, path_, centreLine, ticks, register, mono, note, writePlate, P, arrowHead, curveArrow } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const R1 = 290, R2 = 600, BH = 160; // the two rows' tops
const S = {
  create: { x: 100, w: 370 },
  build: { x: 600, w: 400 },
  push: { x: 1130, w: 370 },
  release: { x: 790, w: 710 },
  ready: { x: 100, w: 560 },
};

// ---------------------------------------------------------------- construction
con.push(line(90, 836, 1510, 836));
con.push(ticks(90, 836, 1510, 836, 60, 5, 5, -1));
con.push(centreLine(800, 206, 800, 276));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the command (main)
main.push(rect(400, 136, 800, 64, 32));
lbl.push(mono(800, 177, "xo_app.py up NAME --port PORT --context .", { anchor: "middle", size: 24, ls: 0.3, weight: 500 }));
lbl.push(note(384, 178, "one helper:", { anchor: "end", size: 25 }));

writePlate("up", "Up: create, build, push, release, ready", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed
const box = (s, y, title, lines) => [
  rect(s.x, y, s.w, BH, 12),
  mono(s.x + 26, y + 48, title, { size: 26, ls: 3, weight: 600 }),
  ...lines.map((t, i) => mono(s.x + 26, y + 92 + i * 32, t, { size: 20, ls: 0.2 })),
];
const right = (x1, x2, y) => path_(`M${P(x1, y)}L${P(x2, y)}` + arrowHead(x2, y, 0, 12));
const left = (x1, x2, y) => path_(`M${P(x1, y)}L${P(x2, y)}` + arrowHead(x2, y, Math.PI, 12));
const m1 = R1 + BH / 2, m2 = R2 + BH / 2;

// small glyphs at each box's top right
const layers = (x, y) => [
  path_(`M${P(x - 30, y - 6)}L${P(x, y - 20)}L${P(x + 30, y - 6)}L${P(x, y + 8)}Z`),
  path_(`M${P(x - 30, y + 6)}L${P(x, y + 20)}L${P(x + 30, y + 6)}`),
];
const rack = (x, y) => [rect(x - 28, y - 24, 56, 48, 5), line(x - 28, y, x + 28, y), rect(x - 20, y - 18, 12, 12, 2), rect(x - 4, y + 6, 12, 12, 2)];
const clock = (x, y) => [circle(x, y, 24), path_(`M${P(x, y)}L${P(x, y - 15)}M${P(x, y)}L${P(x + 11, y + 6)}`)];
const cube = (x, y) => [
  path_(`M${P(x, y - 24)}L${P(x + 24, y - 12)}L${P(x + 24, y + 14)}L${P(x, y + 26)}L${P(x - 24, y + 14)}L${P(x - 24, y - 12)}Z`),
  path_(`M${P(x - 24, y - 12)}L${P(x, y)}L${P(x + 24, y - 12)}M${P(x, y)}L${P(x, y + 26)}`),
];

const groups = {
  1: {
    items: [
      curveArrow(470, 204, 285, 216, 285, R1 - 10, 12),
      ...box(S.create, R1, "CREATE", ["app create NAME", "--template blank …"]),
      ...cube(S.create.x + S.create.w - 44, R1 + 40),
      note(S.create.x + 6, R1 + BH + 40, "only if the name is new", { size: 23 }),
    ],
  },
  2: {
    items: [
      right(S.create.x + S.create.w + 10, S.build.x - 10, m1),
      ...box(S.build, R1, "BUILD", ["docker buildx build", "--platform linux/amd64"]),
      ...layers(S.build.x + S.build.w - 48, R1 + 40),
      note(S.build.x + 6, R1 + BH + 40, "your folder, as one image", { size: 23 }),
    ],
  },
  3: {
    items: [
      right(S.build.x + S.build.w + 10, S.push.x - 10, m1),
      ...box(S.push, R1, "PUSH", ["--push", "registry.xo.builders"]),
      ...rack(S.push.x + S.push.w - 46, R1 + 40),
      note(S.push.x + 6, R1 + BH + 40, "the registry Launchpad names", { size: 23 }),
    ],
  },
  4: {
    items: [
      path_(`M${P(1315, R1 + BH + 60)}L${P(1315, R2 - 10)}` + arrowHead(1315, R2 - 10, Math.PI / 2, 12)),
      ...box(S.release, R2, "RELEASE", ["the one the push started (up to 30 s)", "or: app deploy --digest sha256:…"]),
      ...clock(S.release.x + S.release.w - 46, R2 + 40),
    ],
  },
  5: {
    w: 3.0,
    items: [
      left(S.release.x - 10, S.ready.x + S.ready.w + 10, m2),
      ...box(S.ready, R2, "READY", ["app status, every 3 s,", "until running · ready"]),
      ...[circle(S.ready.x + S.ready.w - 44, R2 + 40, 22), path_(`M${P(S.ready.x + S.ready.w - 54, R2 + 40)}L${P(S.ready.x + S.ready.w - 47, R2 + 48)}L${P(S.ready.x + S.ready.w - 33, R2 + 31)}`)],
      note(S.ready.x + 6, R2 + BH + 40, "it waits up to 600 s", { size: 23 }),
    ],
  },
};
appendKeyed("up", groups);
