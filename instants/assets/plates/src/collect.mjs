// collect: WHERE A POST COMES FROM. What the collector does with one folder (research/collect.mjs),
// shown on the real folder behind the Solar Claude Observatory post (its record in Curie,
// posts/solar-claude.json, FACTS.md): 140 files, 32 MB, 16 commits. Readable files are sorted
// by rank (collect.mjs:80-95: README first, then results and notes, docs, data and
// package.json, agent notes, markup and config, code last) and read in that order, each one
// numbered as a source (s1, s2, ...), until 38,000 of the 45,000 characters are used (the other
// 7,000 are kept for the tables and numbers found in docs; collect.mjs:30, 523-528). Twelve of
// the 140 files were read. Git is read apart: commits, weekly activity and milestones
// (collect.mjs:383-451).
//
// Keyed groups, revealed on the narrator's words: K-1 "README" (s1), K-2 "docs" (s2 to s8),
// K-3 "data" (s9 to s12), K-4 "git" (the git row and the weekly commits). The accent, on
// "code", is the stop line on the budget.
//
//   node assets/plates/src/collect.mjs

import { W, H, line, rect, circle, path_, ticks, writing, register, mono, note, writePlate, P, arrow, folder, hatch } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];

// ---------------------------------------------------------------- construction
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));
con.push(line(410, 120, 410, 740));
con.push(line(830, 120, 830, 740));

// ---------------------------------------------------------------- the folder
main.push(folder(70, 180, 290, 200));
det.push(writing(100, 248, 226, 6, 20, 2));
lbl.push(mono(70, 160, "SOLAR-CLAUDE/", { size: 22, ls: 3 }));
lbl.push(mono(70, 418, "140 FILES · 32 MB", { size: 18, ls: 2 }));
lbl.push(mono(70, 446, "16 COMMITS", { size: 18, ls: 2 }));
lbl.push(note(70, 520, "each folder in the", { size: 23 }));
lbl.push(note(70, 550, "research root is one post", { size: 23 }));
main.push(arrow(368, 280, 428, 280, 11));

// ---------------------------------------------------------------- the read order
// research/collect.mjs:80-95, the bases as they really sort: CLAUDE.md and AGENTS.md are .md
// files, so the docs rule catches them first and their own rule (26) is never reached.
const TIERS = ["README", "RESULTS · NOTES · REPORTS", "DOCS", "DATA · PACKAGE.JSON", "MARKUP · CONFIG", "CODE"];
const TY = (i) => 182 + i * 66;
lbl.push(mono(440, 160, "READ ORDER", { size: 18, ls: 4 }));
TIERS.forEach((t, i) => {
  main.push(rect(440, TY(i), 360, 44, 6));
  lbl.push(mono(458, TY(i) + 29, `${i + 1}  ${t}`, { size: 17, ls: 2 }));
});
det.push(path_(`M${P(620, TY(5) + 52)}L${P(620, TY(5) + 70)}`));
lbl.push(note(440, TY(5) + 100, "a file sinks for each folder it is in;", { size: 22 }));
lbl.push(note(440, TY(5) + 128, "read top down until the budget is spent", { size: 22 }));

// ---------------------------------------------------------------- the numbered sources (frame)
lbl.push(mono(860, 160, "SOURCES, NUMBERED AS READ", { size: 18, ls: 4 }));
det.push(line(860, 172, 1540, 172));
const FILES = [
  "README.md",
  "docs/fly-lab-implementation.md",
  "docs/fly-lab-plan.md",
  "docs/fly-space-failures.md",
  "docs/fly-task-training.md",
  "docs/fly-xo-space-architecture.md",
  "public/fly/tutorial/README.md",
  "public/fly/ATTRIBUTION.md",
  "package.json",
  "public/fly/tutorial/train-a-failure-scout-transcript.md",
  "docs/fly-release-audit.json",
  "docs/fly-task-audit.json",
];
const RY = (i) => 204 + i * 38;
// faint guide rules for every row, so the list has a place before it fills
for (let i = 0; i < FILES.length; i++) con.push(line(860, RY(i) + 9, 1540, RY(i) + 9));

// ---------------------------------------------------------------- the budget
const BX = 440, BW = 1100, BY = 760;
const bx = (chars) => BX + (chars / 45000) * BW;
main.push(rect(BX, BY, BW, 26, 4));
con.push(ticks(BX, BY + 34, BX + BW, BY + 34, 9, 6, 9, 1));
det.push(hatch(bx(38000), BY, bx(45000) - bx(38000), 26, 7, -45));
lbl.push(mono(BX, BY - 14, "BUDGET: 45,000 CHARACTERS", { size: 18, ls: 3 }));
lbl.push(mono(bx(45000), BY - 14, "7,000 KEPT FOR TABLES AND NUMBERS", { anchor: "end", size: 16, ls: 2 }));
// the accent: files stop at 38,000
acc.push(path_(`M${P(bx(38000), BY - 8)}L${P(bx(38000), BY + 40)}`));
acc.push(path_(`M${P(bx(38000) - 9, BY + 50)}L${P(bx(38000), BY + 40)}L${P(bx(38000) + 9, BY + 50)}`));
lbl.push(mono(bx(38000) - 14, BY + 64, "FILES STOP AT 38,000", { anchor: "end", size: 16, ls: 2 }));

writePlate("collect", "Where a post comes from: the collector reads a folder in rank order, README first, numbering each file as a source until the 45,000 character budget is spent", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed groups
const row = (i) => [mono(860, RY(i), `s${i + 1}`, { size: 17, ls: 1, weight: 500 }), mono(926, RY(i), FILES[i], { size: 17, ls: 0.5 })];
const tierRing = (i) => rect(434, TY(i) - 6, 372, 56, 9);
const groups = {};
groups[1] = { w: 2.2, items: [tierRing(0), path_(`M${P(806, TY(0) + 22)}L${P(846, 198)}`), ...row(0)] };
groups[2] = { w: 2.2, items: [tierRing(2), path_(`M${P(806, TY(2) + 22)}L${P(846, RY(1) - 6)}`), ...[1, 2, 3, 4, 5, 6, 7].flatMap(row)] };
groups[3] = { w: 2.2, items: [tierRing(3), path_(`M${P(806, TY(3) + 22)}L${P(846, RY(8) - 6)}`), ...[8, 9, 10, 11].flatMap(row), mono(860, RY(12) + 2, "12 OF 140 FILES READ", { size: 18, ls: 3 })] };
// git: commits per week (4, 8, 3, 1 in the weeks of 6, 13, 20 and 27 Jul 2026) and five milestones
{
  const gy = 708, items = [];
  items.push(mono(860, gy, "git", { size: 17, ls: 1, weight: 500 }));
  items.push(mono(926, gy, "16 COMMITS · 5 MILESTONES", { size: 17, ls: 0.5 }));
  const weeks = [4, 8, 3, 1];
  weeks.forEach((c, i) => items.push(rect(1290 + i * 34, gy - c * 7, 22, c * 7, 2)));
  items.push(line(1282, gy + 4, 1428, gy + 4));
  items.push(mono(1440, gy, "PER WEEK", { size: 14, ls: 2 }));
  groups[4] = { w: 2.0, items };
}
appendKeyed("collect", groups);
