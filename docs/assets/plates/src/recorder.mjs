// recorder: HOW A RUN IS RECORDED. scripts/videos/recorder.py as a three-station plate (FACTS.md,
// "The recorder"): a spec (scripts/journeys/home-qq.json: the throwaway home and the steps),
// the recorder (a real pseudo-terminal running bash -c for each step, in an environment with
// the spec's home and no variables named like a key, token or secret), and the recording it
// writes (src/journeys/home-qq.json: a cmd event, then out events each with dt, the seconds
// since the one before, then end with the exit code). The events are qq test's real ones
// (home-qq.json:169 to 198). The accent is the timing: every dt and the waits on a time line.
//
// Frame 04 draws the stations first, then reveals on the narration:
//   K-1 "script"     the spec's content and the arrow into recorder.py
//   K-2 "real"       pty.fork and bash -c in a terminal
//   K-3 "throwaway"  the environment: HOME, the fixed terminal, the dropped names
//   K-4 "line"       the events, and the arrow out to the recording
//   acc "timing"     every dt, and the waits on a time line
//
//   node assets/plates/src/recorder.mjs

import { W, H, line, rect, path_, centreLine, ticks, register, mono, note, writePlate, P, arrowHead, file, circle } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const k1 = [], k2 = [], k3 = [], k4 = [], kacc = [];

// ---------------------------------------------------------------- construction
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));
con.push(line(90, 168, 1510, 168));
con.push(ticks(90, 168, 1510, 168, 71, 5, 5, -1));
for (const x of [255, 800, 1330]) con.push(line(x, 172, x, 188));

// ---------------------------------------------------------------- station A: the spec
lbl.push(mono(255, 140, "THE SPEC", { anchor: "middle", size: 22, ls: 5, weight: 500 }));
// two specs behind, the one we read in front
main.push(file(132, 214, 262, 452));
det.push(path_(`M${P(118, 228)}L${P(118, 686)}L${P(372, 686)}`));
det.push(path_(`M${P(104, 242)}L${P(104, 700)}L${P(358, 700)}`));
lbl.push(mono(152, 252, "home-qq.json", { size: 20, ls: 0.5, weight: 600 }));
det.push(line(152, 270, 340, 270));
const specRows = [
  ["home", 0], ["/home/qq-demo", 1],
  ["steps (18)", 0],
  ["id", 1], ["qq-test", 2],
  ["cmd", 1], ["qq test --toolchain", 2], ["node=~/toolchains/node", 2],
];
specRows.forEach(([s, ind], i) => k1.push(mono(152 + ind * 18, 306 + i * 34, s, { size: s.length > 18 ? 15 : 18, ls: 0, weight: ind === 0 ? 500 : 400 })));
k1.push(mono(152, 306 + specRows.length * 34 + 6, "…", { size: 18, ls: 0 }));
lbl.push(note(255, 748, "home-xo.json, first-build.json", { anchor: "middle", size: 23 }));
lbl.push(mono(255, 782, "3 SPECS · 43 STEPS", { anchor: "middle", size: 17, ls: 3 }));

// A to B
k1.push(path_(`M${P(408, 440)}L${P(548, 440)}` + arrowHead(548, 440, 0, 13)));

// ---------------------------------------------------------------- station B: recorder.py
lbl.push(mono(800, 140, "recorder.py", { anchor: "middle", size: 24, ls: 1, weight: 600 }));
main.push(rect(566, 200, 468, 560, 16));
main.push(line(566, 244, 1034, 244));
for (const dx of [22, 40, 58]) det.push(circle(566 + dx, 222, 5));
lbl.push(mono(800, 229, "for each step", { anchor: "middle", size: 18, ls: 1 }));

// K-2: a real pseudo-terminal
k2.push(rect(598, 272, 404, 150, 10));
k2.push(path_(`M${P(622, 314)}L${P(636, 326)}L${P(622, 338)}`));
k2.push(mono(650, 333, "bash -c CMD", { size: 22, ls: 0, weight: 500 }));
k2.push(mono(622, 384, "pty.fork(): a real terminal", { size: 17, ls: 0 }));
k2.push(mono(622, 408, "each chunk timed as it arrives", { size: 17, ls: 0 }));

// K-3: the environment
k3.push(rect(598, 446, 404, 290, 10));
k3.push(mono(622, 482, "HOME=/home/qq-demo", { size: 19, ls: 0, weight: 500 }));
k3.push(mono(622, 514, "TERM=dumb COLUMNS=96", { size: 17, ls: 0 }));
k3.push(mono(622, 540, "NO_COLOR=1", { size: 17, ls: 0 }));
k3.push(mono(622, 584, "dropped:", { size: 17, ls: 0 }));
const dropped = [["*_KEY", 622, 618], ["TOKEN", 742, 618], ["SECRET", 852, 618], ["PASSWORD", 622, 650], ["COOKIE", 762, 650], ["…", 870, 650]];
for (const [s, x, y] of dropped) {
  k3.push(mono(x, y, s, { size: 18, ls: 0 }));
  if (s !== "…") k3.push(line(x - 3, y - 6, x + s.length * 10.8 + 3, y - 6));
}
k3.push(mono(622, 700, "home printed as ~, colours stripped", { size: 16, ls: 0 }));

// B to C
k4.push(path_(`M${P(1046, 440)}L${P(1146, 440)}` + arrowHead(1146, 440, 0, 13)));

// ---------------------------------------------------------------- station C: the recording
lbl.push(mono(1330, 140, "THE RECORDING", { anchor: "middle", size: 22, ls: 5, weight: 500 }));
main.push(rect(1160, 200, 340, 452, 12));
lbl.push(mono(1180, 236, "src/journeys/home-qq.json", { size: 16, ls: 0, weight: 600 }));
det.push(line(1180, 252, 1480, 252));
// qq test's real events (home-qq.json:169 to 198); dt in the accent
const ev = [
  ["cmd", null, "qq test --toolchain …"],
  ["out", "0.684", "PASS … toolchain-check"],
  ["out", "0.168", "PASS … install"],
  ["out", "2.72", "PASS … build"],
  ["out", "1.074", "PASS … typecheck"],
  ["end", "0.032", "code 0"],
];
ev.forEach(([kind, dt, text], i) => {
  const y = 300 + i * 62;
  k4.push(rect(1176, y - 26, 308, 52, 6));
  k4.push(mono(1190, y - 4, kind, { size: 17, ls: 0, weight: 600 }));
  k4.push(mono(1244, y + 19, text, { size: 15, ls: 0 }));
  if (dt) {
    kacc.push(mono(1244, y - 4, `dt ${dt}`, { size: 17, ls: 0, weight: 600 }));
    acc.push(line(1244, y + 1, 1244 + (dt.length + 3) * 10.2, y + 1));
  }
});

// the waits on a time line (seconds after the command, cumulative dt): the accent
const T0 = 1176, T1 = 1484, TS = (T1 - T0) / 5; // 0 to 5 s
const ty = 700;
con.push(line(T0, ty, T1, ty));
con.push(ticks(T0, ty, T1, ty, 10, 5, 2, 1));
for (let s = 0; s <= 5; s++) lbl.push(mono(T0 + s * TS, ty + 34, s === 5 ? "5 s" : `${s}`, { anchor: "middle", size: 15, ls: 0 }));
let t = 0;
for (const dt of [0.684, 0.168, 2.72, 1.074, 0.032]) {
  t += dt;
  const x = T0 + t * TS;
  acc.push(path_(`M${P(x, ty - 26)}L${P(x, ty)}`));
}
acc.push(path_(`M${P(T0, ty - 13)}L${P(T0 + t * TS, ty - 13)}`));
lbl.push(note(1330, 790, "every line, with the seconds before it", { anchor: "middle", size: 23 }));

writePlate("recorder", "How a run is recorded: the spec, recorder.py and the recording", { con, main, det, acc, lbl });
appendKeyed("recorder", {
  1: { w: 2.4, tone: "main", items: k1 },
  2: { w: 2.2, tone: "main", items: k2 },
  3: { w: 1.6, tone: "det", items: k3 },
  4: { w: 1.8, tone: "main", items: k4 },
  acc: { w: 2.4, tone: "acc", items: kacc },
});
