// run: ONE WORKER RUN. The five worker steps of CONTRIBUTING.md:102-108, as the build
// sub-channel of Chat/tanker-mooring-simulator ran them on 29 Oct 2026 (UTC, commit times):
// opened and started at 18:37:40 (045e633), collected and closed at 18:54:57 (c96f665).
// The task's own notes come from build/chat.log.jsonl and PR #13 (FACTS.md).
//
// The OPEN row engraves with the plate. Keyed groups, drawn on the words: K-start ("task"),
// K-box ("sandbox": the task's box, its checks and the 403), K-span ("Seventeen", accent),
// K-collect ("collected"), K-done ("Done").
//
//   node assets/plates/src/run.mjs

import { W, line, circle, path_, centreLine, ticks, register, mono, note, writePlate, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const TX = 90, SX = 382, DX = 680; // time, step, detail columns
const R = { open: 200, start: 290, follow: 422, collect: 616, close: 736 };

// ---------------------------------------------------------------- construction
con.push(line(60, 140, W - 60, 140));
con.push(ticks(60, 140, W - 60, 140, 70, 5, 5, -1));
con.push(centreLine(SX - 40, 160, SX - 40, 780, [10, 7]));
con.push(centreLine(DX - 30, 160, DX - 30, 326, [10, 7]));
con.push(centreLine(DX - 30, 562, DX - 30, 780, [10, 7]));
for (const y of [R.start - 45, R.collect - 45, R.close - 40]) con.push(centreLine(SX - 30, y, W - 60, y, [3, 7]));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, 960], [W - 40, 960]]) con.push(register(x, y, 14));

lbl.push(mono(TX, 122, "UTC · 29 OCT 2026", { size: 17, ls: 3 }));
lbl.push(mono(SX, 122, "STEP", { size: 17, ls: 4 }));
lbl.push(mono(DX, 122, "IN THE BUILD SUB-CHANNEL", { size: 17, ls: 4 }));

// a numbered step: circle, number, name
const step = (n, y, name) => [
  circle(SX, y - 8, 19),
  mono(SX, y - 1.5, String(n), { anchor: "middle", size: 19, ls: 0, weight: 600 }),
  mono(SX + 34, y, name, { size: 23, ls: 3 }),
];

// ---------------------------------------------------------------- 1 OPEN (with the plate)
main.push(circle(SX, R.open - 8, 19));
lbl.push(mono(SX, R.open - 1.5, "1", { anchor: "middle", size: 19, ls: 0, weight: 600 }));
lbl.push(mono(SX + 34, R.open, "OPEN", { size: 23, ls: 3 }));
lbl.push(note(DX, R.open, "the sub-channel, with its Owner, Worker, Input and Output format", { size: 25 }));
lbl.push(mono(W - 60, R.open + 34, "045e633", { size: 16, ls: 1, anchor: "end" }));
lbl.push(mono(TX, R.open, "18:37:40", { size: 25, ls: 1 }));

writePlate("run", "One worker run: open, start, follow, collect, close, from 18:37:40 to 18:54:57 UTC", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed
const groups = {};
groups.start = {
  w: 2.4,
  items: [...step(2, R.start, "START"), note(DX, R.start, "the Agents Hub task, with the sub-channel's Input as its text", { size: 25 }), mono(W - 60, R.start + 34, "build/chat.log.jsonl", { size: 16, ls: 1, anchor: "end" })],
};
groups.box = {
  w: 2.2,
  items: [
    `<rect pathLength="100" x="${SX - 30}" y="338" width="${W - 60 - (SX - 30)}" height="212" rx="14"/>`,
    mono(SX, 372, "AGENTS HUB TASK · tanker-mooring-simulator/build", { size: 17, ls: 1.5 }),
    ...step(3, R.follow, "FOLLOW"),
    note(DX, R.follow, "it runs in its own sandbox; no follow-up messages in the sub-channel", { size: 25 }),
    note(DX, 474, "checked: the structure, Chromium with no console errors,", { size: 22 }),
    note(DX, 502, "calm equilibrium and steady-current balance", { size: 22 }),
    note(DX, 534, "its GitHub token got a 403 on branch creation, so it sent the files back", { size: 22 }),
  ],
};
groups.span = {
  w: 3.2,
  items: [
    path_(`M${P(TX + 4, R.open + 22)}L${P(TX + 26, R.open + 22)}M${P(TX + 15, R.open + 22)}L${P(TX + 15, R.collect - 34)}M${P(TX + 4, R.collect - 34)}L${P(TX + 26, R.collect - 34)}`),
    mono(TX + 40, 404, "17 MIN", { size: 26, ls: 2, weight: 600 }),
    mono(TX + 40, 440, "17 S", { size: 26, ls: 2, weight: 600 }),
  ],
};
groups.collect = {
  w: 2.4,
  items: [
    ...step(4, R.collect, "COLLECT"),
    note(DX, R.collect, "euler applies them: the simulator to output/index.html,", { size: 25 }),
    note(DX, R.collect + 34, "45,614 bytes, and pull request #13 to output/github.url", { size: 25 }),
    mono(W - 60, R.collect + 64, "c96f665", { size: 16, ls: 1, anchor: "end" }),
    mono(TX, R.collect, "18:54:57", { size: 25, ls: 1 }),
  ],
};
groups.done = {
  w: 2.4,
  items: [...step(5, R.close, "CLOSE"), note(DX, R.close, "the task torn down, and the sub-channel's Status set to Done", { size: 25 })],
};
appendKeyed("run", groups);
