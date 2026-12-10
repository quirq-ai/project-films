// daily: THE DAILY RUN. .github/workflows/wiki-sync.yml as a plate. Left, its three triggers
// (lines 13-35): the schedule, cron "0 6 * * *", which the file calls the "daily safety net"
// (line 5); repository_dispatch quirq-wiki-sync, sent by a source repository on push through
// reusable-notify-wiki.yml; workflow_dispatch, by hand. Right, the one job, generate, and its
// six steps (lines 46-110). Keyed groups land on the narrator's words: the schedule with the
// record of its 67 runs (all of them scheduled), the test step, the generate step, the commit.
//
//   node assets/plates/src/daily.mjs

import { line, circle, rect, path_, P, curveArrow, mono, note, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];

// ---------------------------------------------------------------- the three triggers
const TX = 110, TW = 420, TH = 118;
const TY = [178, 334, 490];
lbl.push(mono(TX, 150, "WHAT STARTS IT", { size: 18, ls: 4, weight: 600 }));
TY.forEach((y) => main.push(rect(TX, y, TW, TH, 12)));
// 1. a clock
{
  const cx = TX + 52, cy = TY[0] + 59;
  main.push(circle(cx, cy, 28));
  det.push(path_(`M${P(cx, cy - 18)}L${P(cx, cy)}L${P(cx + 13, cy + 7)}`));
  let d = "";
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2, r0 = i % 3 ? 24 : 21;
    d += `M${P(cx + r0 * Math.cos(a), cy + r0 * Math.sin(a))}L${P(cx + 26 * Math.cos(a), cy + 26 * Math.sin(a))}`;
  }
  det.push(path_(d));
  lbl.push(mono(TX + 102, TY[0] + 40, "schedule", { size: 21, ls: 1, weight: 600 }));
  lbl.push(mono(TX + 102, TY[0] + 70, 'cron "0 6 * * *"', { size: 18, ls: 0.5 }));
  lbl.push(note(TX + 102, TY[0] + 100, "the daily safety net", { size: 22 }));
}
// 2. a push from another repository
{
  const x = TX + 30, y = TY[1] + 34;
  main.push(rect(x, y, 44, 52, 6));
  det.push(path_(`M${P(x + 10, y + 16)}L${P(x + 34, y + 16)}M${P(x + 10, y + 27)}L${P(x + 34, y + 27)}M${P(x + 10, y + 38)}L${P(x + 26, y + 38)}`));
  det.push(path_(`M${P(x + 52, y + 26)}L${P(x + 66, y + 26)}M${P(x + 60, y + 20)}L${P(x + 66, y + 26)}L${P(x + 60, y + 32)}`));
  lbl.push(mono(TX + 102, TY[1] + 40, "repository_dispatch", { size: 21, ls: 1, weight: 600 }));
  lbl.push(mono(TX + 102, TY[1] + 70, "quirq-wiki-sync", { size: 18, ls: 0.5 }));
  lbl.push(note(TX + 102, TY[1] + 100, "sent by a repository on push", { size: 22 }));
}
// 3. by hand
{
  const x = TX + 28, y = TY[2] + 38;
  main.push(rect(x, y, 50, 42, 10));
  det.push(path_(`M${P(x + 19, y + 11)}L${P(x + 34, y + 21)}L${P(x + 19, y + 31)}Z`));
  lbl.push(mono(TX + 102, TY[2] + 40, "workflow_dispatch", { size: 21, ls: 1, weight: 600 }));
  lbl.push(mono(TX + 102, TY[2] + 70, "one repo, or all", { size: 18, ls: 0.5 }));
  lbl.push(note(TX + 102, TY[2] + 100, "started by hand", { size: 22 }));
}
// all three lead into the one job
const JX = 610, JY = 160, JW = 890, JH = 640;
for (const y of TY) det.push(curveArrow(TX + TW + 4, y + TH / 2, 575, y + TH / 2 + (402 - (y + TH / 2)) * 0.15, JX - 6, 402, 11));

// ---------------------------------------------------------------- the job and its six steps
main.push(rect(JX, JY, JW, JH, 16));
lbl.push(mono(JX, JY - 18, ".github/workflows/wiki-sync.yml", { size: 18, ls: 1 }));
lbl.push(mono(JX + 34, JY + 44, "job  generate", { size: 20, ls: 1, weight: 600 }));
lbl.push(mono(JX + JW - 34, JY + 44, "runs-on: ubuntu-latest", { anchor: "end", size: 17, ls: 0.5 }));
det.push(line(JX + 20, JY + 66, JX + JW - 20, JY + 66));
const STEPS = [
  ["Checkout wiki", "ref: main · fetch-depth: 0"],
  ["Set up Python", 'python-version: "3.12"'],
  ["Install generator", 'python -m pip install -e . "pytest==9.1.1"'],
  ["Test generator", "python -m pytest"],
  ["Generate wiki markdown", "python -m quirq_wiki generate --out . --cache-dir .cache/repos"],
  ["Commit snapshot", "[wiki-bot] regenerate org wiki snapshot · github-actions[bot]"],
];
const SX = JX + 58, SY = (i) => JY + 116 + i * 88;
con.push(line(SX, SY(0) + 20, SX, SY(5) - 20));
STEPS.forEach(([name, cmd], i) => {
  const y = SY(i);
  main.push(circle(SX, y, 19));
  lbl.push(mono(SX, y + 7, String(i + 1), { anchor: "middle", size: 18, ls: 0, weight: 600 }));
  lbl.push(mono(SX + 44, y - 6, name, { size: 20, ls: 1, weight: 600 }));
  lbl.push(mono(SX + 44, y + 24, cmd, { size: 16, ls: 0 }));
  if (i < 5) det.push(line(SX + 44, y + 50, JX + JW - 40, y + 50));
});
lbl.push(mono(JX + JW - 34, SY(5) + 24, "→ main", { anchor: "end", size: 16, ls: 0 }));

writePlate("daily", "The daily run: three triggers and the six steps of the wiki-sync job", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed: on the narrator's words
const ring = (i) => circle(SX, SY(i), 27);
const under = (i, chars) => path_(`M${P(SX + 44, SY(i) + 33)}L${P(SX + 44 + chars * 9.6, SY(i) + 33)}`);
appendKeyed("daily", {
  1: {
    w: 3.2,
    items: [
      rect(TX - 8, TY[0] - 8, TW + 16, TH + 16, 16),
      mono(TX, 680, "67 RUNS · 3 OCT TO 9 DEC 2026", { size: 18, ls: 2, weight: 600 }),
      mono(TX, 712, "ALL 67 STARTED BY THE SCHEDULE", { size: 18, ls: 2 }),
      mono(TX, 744, "66 SUCCEEDED · MEDIAN 48 S", { size: 18, ls: 2 }),
      mono(TX, 776, "GITHUB QUEUED THEM LATE: MEDIAN 12:47 UTC", { size: 15, ls: 1 }),
    ],
  },
  2: { w: 3.2, items: [ring(3), under(3, 16)] },
  3: { w: 3.2, items: [ring(4), under(4, 62)] },
  4: { w: 3.2, items: [ring(5), under(5, 39)] },
});
