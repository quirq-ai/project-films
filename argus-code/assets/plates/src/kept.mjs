// kept: KEPT FOR GOOD. Claude Code keeps session transcripts under ~/.claude/projects/ for
// 30 days by default, adjustable with cleanupPeriodDays (code.claude.com/docs/en/data-usage,
// read 11 Dec 2026; README:73). Argus ingests each session into ~/.argus/argus.db and the row
// stays (README:72-75; the watcher reacts only to created and modified files,
// collector/watcher.py:78,82). Illustrative timeline: one transcript every ten days over 120
// days. The files engrave first; K-del strikes the ones older than 30 days on "deletes";
// K-win is the 30-day bracket on "thirty"; the accent is Argus's ledger of rows, on "keeps";
// K-keep holds its notes.
//
//   node assets/plates/src/kept.mjs

import { line, rect, path_, centreLine, ticks, writing, register, file, mono, note, dimLine, writePlate, P, hatch } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const X0 = 120, X1 = 1480, AY = 452;
const dx = (X1 - X0) / 12; // ten days
const fx = (i) => X0 + dx * i + dx / 2 - 32;

// ---------------------------------------------------------------- construction
con.push(line(X0, AY, X1, AY));
con.push(ticks(X0, AY, X1, AY, 12, 8, 3, 1));
for (let i = 0; i < 12; i++) con.push(centreLine(fx(i) + 32, 354, fx(i) + 32, 604, [5, 7])); // each file ingested
for (const [x, y] of [[40, 40], [40, 960], [1560, 960]]) con.push(register(x, y, 14));
con.push(centreLine(X1 - dx * 3, 180, X1 - dx * 3, 820, [18, 6, 3, 6]));

// ---------------------------------------------------------------- top lane: Claude Code's files
lbl.push(mono(X0, 176, "~/.claude/projects/  ·  CLAUDE CODE'S TRANSCRIPTS", { size: 18, ls: 2 }));
const oldFiles = [];
for (let i = 0; i < 12; i++) {
  const glyph = [file(fx(i), 262, 64, 86, 0.28), writing(fx(i) + 10, 292, 40, 4, 12, i + 1)];
  if (i < 9) oldFiles.push(...glyph); // older than 30 days: keyed, so the scene can fade them
  else main.push(glyph[0]), det.push(glyph[1]);
}
for (const [x, s, a] of [[X0, "120 DAYS AGO", "start"], [X0 + dx * 3, "90", "middle"], [X0 + dx * 6, "60", "middle"], [X0 + dx * 9, "30", "middle"], [X1, "TODAY", "end"]]) {
  lbl.push(mono(x, AY + 34, s, { size: 17, ls: 3, anchor: a }));
}

// ---------------------------------------------------------------- accent: Argus's ledger of rows
const LY = 616, LH = 96;
acc.push(rect(X0, LY, X1 - X0, LH, 6));
for (let i = 0; i < 68; i++) {
  const x = X0 + 14 + i * ((X1 - X0 - 28) / 67);
  const h = 30 + ((Math.sin(i * 7.31) * 43758.5453 % 1 + 1) % 1) * 40;
  acc.push(path_(`M${P(x, LY + LH - 14)}L${P(x, LY + LH - 14 - h)}`));
}
lbl.push(mono(X0, LY - 16, "~/.argus/argus.db  ·  ARGUS", { size: 18, ls: 2 }));

writePlate("kept", "Kept for good: Claude Code's 30-day transcripts and Argus's rows", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed
const del = [];
for (let i = 0; i < 9; i++) {
  const x = fx(i);
  del.push(path_(`M${P(x - 8, 254)}L${P(x + 72, 356)}M${P(x + 72, 254)}L${P(x - 8, 356)}`));
}
del.push(note(X0, 404, "deleted after 30 days", { size: 25 }));

const win = [
  dimLine(X1 - dx * 3, 226, X1, 226),
  line(X1 - dx * 3, 214, X1 - dx * 3, 238),
  line(X1, 214, X1, 238),
  mono(X1 - dx * 1.5, 210, "30 DAYS", { size: 19, ls: 4, anchor: "middle" }),
  mono(X1 - dx * 1.5, 404, "cleanupPeriodDays, default 30", { size: 17, ls: 0, anchor: "middle" }),
];

const keep = [
  note(X0, LY + LH + 44, "rows from sessions whose files are gone", { size: 25 }),
  note(X1, LY + LH + 44, "every row, kept", { size: 25, anchor: "end" }),
  path_(`M${P(X0, LY + LH + 12)}L${P(X1 - dx * 3 - 8, LY + LH + 12)}`),
];

appendKeyed("kept", {
  old: { w: 2.2, items: oldFiles },
  del: { w: 2.2, items: del },
  win: { w: 2.4, items: win },
  keep: { w: 1.6, items: keep },
});
