// measured: NINE PUSHES, MEASURED. A LOCAL RUN of quirq-ai/hub at 37485d1 on one laptop,
// 10 Dec 2026 (FACTS.md, Local run): bo pushed one commit to site with plain git, nine times,
// and a script polled the three other copies (ada's `hub project sync --watch --auto`, bo's
// whole-hub folder under `hub sync --watch --auto`, euler's `hub agent run`) until each held
// the commit. Each row is one push; its three ticks are the three copies, in seconds after the
// push returned. Push 1 is the push of the opening frame. The axes engrave first; the rows draw
// on "nine" (K-1); the span they all fall in, 1.2 to 3.0 s, is the accent (K-5, "within").
//
//   node assets/plates/src/measured.mjs

import { W, H, line, circle, rect, path_, centreLine, ticks, register, mono, note, writePlate, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

// seconds after the push returned: ada, euler, bo's whole-hub folder (logs/transcript.txt)
const RUNS = [
  [2.09, 2.11, 2.04],
  [1.29, 1.23, 1.24],
  [2.77, 2.78, 2.8],
  [1.52, 1.54, 1.55],
  [1.84, 1.86, 1.8],
  [1.48, 1.5, 1.52],
  [2.31, 2.33, 2.34],
  [1.81, 1.83, 1.84],
  [3.0, 3.02, 2.95],
];

const con = [], main = [], det = [], acc = [], lbl = [];
const X0 = 330, PX = 300; // 0 s at x 330, 300 px a second
const x = (s) => X0 + s * PX;
const AY = 742; // the axis
const ROW0 = 262, DY = 52;

// ---------------------------------------------------------------- construction: grid
for (const s of [1, 2, 3]) con.push(line(x(s), 232, x(s), AY));
for (const [px, py] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(px, py, 14));

// ---------------------------------------------------------------- axes
main.push(line(X0, AY, x(3.5) + 20, AY));
main.push(line(X0, 214, X0, AY));
det.push(ticks(X0, AY, x(3.5), AY, 14, 7, 2, 1));
for (const s of [0, 1, 2, 3]) lbl.push(mono(x(s), AY + 44, `${s} s`, { anchor: "middle", size: 19, ls: 1 }));
lbl.push(mono(x(1.75), AY + 92, "SECONDS AFTER THE PUSH RETURNED", { anchor: "middle", size: 17, ls: 4 }));
for (let i = 0; i < RUNS.length; i++) lbl.push(mono(X0 - 22, ROW0 + i * DY + 6, `PUSH ${i + 1}`, { anchor: "end", size: 16, ls: 2 }));
lbl.push(note(X0 - 22, 196, "each tick, one copy", { anchor: "end", size: 21 }));

writePlate("measured", "Nine pushes, measured: every copy had each one 1.2 to 3.0 seconds after it returned", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed groups
const groups = {};
// K-1 · the rows
{
  const items = [];
  RUNS.forEach((r, i) => {
    const y = ROW0 + i * DY, hi = Math.max(...r);
    items.push(path_(`M${P(X0, y)}L${P(x(hi), y)}`));
    for (const t of r) items.push(path_(`M${P(x(t), y - 13)}L${P(x(t), y + 13)}`));
    items.push(mono(x(hi) + 18, y + 6, `+${hi.toFixed(2)} s`, { size: 16, ls: 0 }));
    if (i === 0) items.push(note(x(hi) + 108, y + 7, "the opening push", { size: 20 }));
  });
  groups[1] = { w: 2.2, items };
}
// K-5 · the accent: the span every copy fell in
{
  const lo = Math.min(...RUNS.flat()), hi = Math.max(...RUNS.flat());
  const y = 214;
  groups[5] = {
    w: 3.2,
    items: [
      path_(`M${P(x(lo), y + 12)}L${P(x(lo), y)}L${P(x(hi), y)}L${P(x(hi), y + 12)}`),
      note((x(lo) + x(hi)) / 2, y - 16, `every copy, ${lo.toFixed(1)} to ${hi.toFixed(1)} s`, { anchor: "middle", size: 26 }),
    ],
  };
}
appendKeyed("measured", groups);
