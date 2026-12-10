// transcripts: TRANSCRIPTS ON DISK. Where Claude Code and Codex write their session
// transcripts, as Argus reads them: ~/.claude/projects/<project>/<session>.jsonl with the
// sub-agents' files beside it (adapters/claude_code/discover.py:43-77) and Codex's rollouts
// under ~/.codex/sessions/ (adapters/codex/discover.py:21; the dated folders as in
// tests/collector/test_pipeline_codex.py:35-36). The project folder is the made-up LOCAL RUN
// project. The accent is line 10 of the session file, the line the scene's code card shows.
// Content sits in x 40 to 990 so the code card has the right of the frame.
//
//   node assets/plates/src/transcripts.mjs

import { line, circle, rect, path_, centreLine, ticks, writing, register, folder, file, mono, note, writePlate, P, arrowHead } from "./lib.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];

// ---------------------------------------------------------------- construction
con.push(centreLine(100, 96, 100, 846));
con.push(line(36, 96, 36, 846));
con.push(ticks(36, 96, 36, 846, 30, 6, 5, -1));
for (const [x, y] of [[40, 40], [40, 960], [1560, 960]]) con.push(register(x, y, 14));
con.push(rect(290, 404, 212, 282, 6)); // the session file's bounding guide
con.push(centreLine(396, 690, 396, 700, [4, 4]));

// ---------------------------------------------------------------- ~/.claude tree
main.push(folder(62, 102, 124, 88));
lbl.push(mono(204, 156, "~/.claude/", { size: 26, ls: 1 }));
det.push(path_(`M${P(100, 190)}L${P(100, 248)}L${P(150, 248)}`));
main.push(folder(150, 214, 102, 72));
lbl.push(mono(270, 258, "projects/", { size: 22, ls: 1 }));
det.push(path_(`M${P(180, 286)}L${P(180, 338)}L${P(228, 338)}`));
main.push(folder(228, 304, 102, 72));
lbl.push(mono(348, 348, "-Users-demo-projects-demo-shop/", { size: 21, ls: 0.5 }));
det.push(path_(`M${P(258, 376)}L${P(258, 424)}L${P(300, 424)}`));

// the session file, one JSON object per line
main.push(file(300, 410, 192, 266, 0.22));
for (let i = 0; i < 12; i++) {
  const y = 466 + i * 17;
  const k = ((Math.sin((i + 3) * 12.9898) * 43758.5453) % 1 + 1) % 1;
  if (i === 9) continue; // the accent line
  det.push(path_(`M${P(318, y)}L${P(318 + 120 + 30 * k, y)}`));
}
det.push(path_(`M${P(318, 668)}L${P(340, 668)}M${P(329, 657)}L${P(329, 679)}`)); // + new lines
lbl.push(mono(300, 394, "<session>.jsonl", { size: 19, ls: 0.5 }));

// the sub-agents' files beside it
main.push(file(524, 418, 100, 118, 0.26));
main.push(file(542, 434, 100, 118, 0.26));
det.push(writing(556, 476, 62, 4, 15, 3));
lbl.push(mono(668, 466, "<session>/subagents/", { size: 19, ls: 0.5 }));
lbl.push(mono(668, 494, "agent-*.jsonl", { size: 19, ls: 0.5 }));

// the note on the file
lbl.push(note(668, 566, "one JSON object per line,", { size: 25 }));
lbl.push(note(668, 596, "appended as the session runs", { size: 25 }));
det.push(path_(`M${P(660, 576)}L${P(508, 576)}` + arrowHead(502, 576, Math.PI, 9)));

// ---------------------------------------------------------------- ~/.codex tree
main.push(folder(62, 702, 124, 88));
lbl.push(mono(204, 736, "~/.codex/", { size: 26, ls: 1 }));
det.push(path_(`M${P(186, 766)}L${P(380, 766)}`));
main.push(file(380, 708, 96, 124, 0.26));
main.push(file(398, 722, 96, 124, 0.26));
det.push(writing(414, 764, 60, 5, 15, 7));
lbl.push(mono(530, 752, "sessions/<y>/<m>/<d>/", { size: 19, ls: 0.5 }));
lbl.push(mono(530, 780, "rollout-*.jsonl", { size: 19, ls: 0.5 }));
lbl.push(note(530, 826, "Codex: rollout files, filed by date", { size: 23 }));

// ---------------------------------------------------------------- accent: line 10
const ay = 466 + 9 * 17;
acc.push(path_(`M${P(318, ay)}L${P(470, ay)}`));
acc.push(circle(318, ay, 5));
acc.push(path_(`M${P(492, ay)}L${P(985, ay)}`));
acc.push(path_(`M${P(985, ay - 30)}L${P(985, ay + 30)}`));
lbl.push(mono(980, ay + 34, "LINE 10", { size: 17, ls: 3, anchor: "end" }));

writePlate("transcripts", "Transcripts on disk: Claude Code and Codex session files", { con, main, det, acc, lbl });
