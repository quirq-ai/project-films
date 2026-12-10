// journey: HOW A JOURNEY REPLAYS. content/docs/try-first-build.mdx and src/components/journey.tsx
// as a three-column plate (FACTS.md, "Journeys"): the guide's five steps (<JourneyStep id n
// title>, mdx lines 30 to 68) each point by id into one recording, src/journeys/
// first-build.json ("Your first build: innernet", one cmd event per step id). A step replays
// its out events, each after min(dt, 1.5) seconds (journey.tsx:145 to 147). The test step's
// four real waits (4.8, 5.447, 29.5 and 1.625 s; 41.4 s with the end) replay as four of 1.5 s:
// 6.0 s. The run step was stopped by the spec's max of 9 s (scripts/journeys/first-build.json:35,
// code -15), so the replay ends on a stopped note (journey.tsx:163 to 167).
//
// Frame 10 draws the columns first, then reveals on the narration:
//   K-1 "point"    the five arrows from the steps into the recording
//   K-2 "wait"     the 1.5 s cap across the waits, and its rule
//   acc "forty"    each wait as replayed, and the totals: 41.4 s recorded, 6.0 s replayed
//
//   node assets/plates/src/journey.mjs

import { W, H, line, rect, path_, ticks, register, mono, note, writePlate, P, arrowHead, circle, file } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const k1 = [], k2 = [], kacc = [];

// ---------------------------------------------------------------- construction
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));
con.push(line(90, 168, 1510, 168));
con.push(ticks(90, 168, 1510, 168, 71, 5, 5, -1));
for (const x of [270, 720, 1240]) con.push(line(x, 172, x, 188));

// ---------------------------------------------------------------- column 1: the guide's steps
lbl.push(mono(270, 140, "THE GUIDE", { anchor: "middle", size: 22, ls: 5, weight: 500 }));
const steps = [["get", "Get the repo"], ["show", "See what it builds"], ["test", "Build and test it"], ["results", "Read the results"], ["run", "Run it"]];
const rowY = (i) => 282 + i * 102;
steps.forEach(([id, title], i) => {
  const y = rowY(i);
  main.push(rect(100, y - 34, 340, 84, 10));
  det.push(circle(136, y + 8, 17));
  lbl.push(mono(136, y + 14, `${i + 1}`, { anchor: "middle", size: 17, ls: 0, weight: 600 }));
  lbl.push(note(168, y + 2, title, { size: 23 }));
  lbl.push(mono(168, y + 32, `id="${id}"`, { size: 16, ls: 0 }));
});
lbl.push(note(270, 800, "try-first-build.mdx", { anchor: "middle", size: 22 }));

// ---------------------------------------------------------------- column 2: one recording
lbl.push(mono(720, 140, "ONE RECORDING", { anchor: "middle", size: 22, ls: 5, weight: 500 }));
main.push(file(540, 196, 360, 570, 0.12));
lbl.push(mono(562, 230, "first-build.json", { size: 18, ls: 0, weight: 600 }));
det.push(line(562, 244, 850, 244));
const rec = [
  ["get", "git clone -q …"],
  ["show", "qqsync show"],
  ["test", "qq test --toolchain …"],
  ["results", "ls .qq/out .qq/out/logs"],
  ["run", "… qq run \"pnpm start\""],
];
rec.forEach(([id, text], i) => {
  const y = rowY(i);
  det.push(rect(560, y - 22, 320, 64, 6));
  lbl.push(mono(576, y + 2, `cmd  id: ${id}`, { size: 16, ls: 0, weight: 600 }));
  lbl.push(mono(576, y + 28, text, { size: 15, ls: 0 }));
  k1.push(path_(`M${P(448, y + 8)}L${P(548, y + 8)}` + arrowHead(548, y + 8, 0, 11)));
});
lbl.push(note(720, 800, "run: stopped at its 9 s max", { anchor: "middle", size: 22 }));

// ---------------------------------------------------------------- column 3: the test step's waits
lbl.push(mono(1240, 140, "THE TEST STEP", { anchor: "middle", size: 22, ls: 5, weight: 500 }));
const X0 = 990, PX = 16; // 16 px a second, 0 to 30 s
const ax = 652;
con.push(line(X0, ax, X0 + 30 * PX, ax));
con.push(ticks(X0, ax, X0 + 30 * PX, ax, 30, 5, 5, 1));
for (const s of [0, 10, 20, 30]) lbl.push(mono(X0 + s * PX, ax + 34, s === 30 ? "30 s" : `${s}`, { anchor: "middle", size: 15, ls: 0 }));
const waits = [["toolchain-check", 4.8], ["install", 5.447], ["build", 29.5], ["typecheck", 1.625]];
waits.forEach(([name, dt], i) => {
  const y = 314 + i * 90;
  lbl.push(mono(X0 + 1.5 * PX + 14, y - 18, `PASS app ${name}`, { size: 15, ls: 0 }));
  det.push(path_(`M${P(X0, y)}L${P(X0 + dt * PX, y)}M${P(X0 + dt * PX, y - 8)}L${P(X0 + dt * PX, y + 8)}`));
  if (dt > 25) lbl.push(mono(X0 + dt * PX, y - 18, `${dt} s`, { size: 15, ls: 0, anchor: "end" }));
  else lbl.push(mono(X0 + dt * PX + 12, y + 6, `${dt} s`, { size: 15, ls: 0 }));
  kacc.push(path_(`M${P(X0, y + 14)}L${P(X0 + 1.5 * PX, y + 14)}`));
});
// the cap: no wait longer than 1.5 s
const cx = X0 + 1.5 * PX;
k2.push(path_(`M${P(cx, 236)}L${P(cx, ax - 6)}`));
k2.push(mono(cx + 14, 250, "min(dt, 1.5)", { size: 17, ls: 0, weight: 600 }));
// the totals
kacc.push(mono(X0, 742, "41.4 s recorded", { size: 22, ls: 0, weight: 500 }));
kacc.push(mono(X0, 782, "6.0 s replayed", { size: 22, ls: 0, weight: 600 }));
acc.push(line(X0, 794, X0 + 14 * 13.2, 794));

writePlate("journey", "How a journey replays: five steps, one recording, waits cut to 1.5 s", { con, main, det, acc, lbl });
appendKeyed("journey", {
  1: { w: 2.2, tone: "main", items: k1 },
  2: { w: 2.4, tone: "acc", items: k2 },
  acc: { w: 5, tone: "acc", items: kacc },
});
