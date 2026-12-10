// list: THE LIST. Where Work's repositories come from (tools/import-quirq/repos.py): main()
// asks GitHub for the org's public repositories (`gh api orgs/quirq-ai/repos?per_page=100&
// type=public`, :251), keeps those not private, not archived and not hidden by
// quirq-ai/website/quirq.projects.json (:252; hidden: .github, depot), groups them the way
// that file groups them (:240-248), reads a phase from each repository's shape in info()
// (:139-149) and writes js/repos.js and assets/readmes/ (:262-270). Its last run, committed
// on 27 Nov 2026 (ceed733), listed 51: In use 3, Shipping 12, Built 14, Prototype 19,
// Thought 3. On 10 Dec 2026 GitHub lists 58 public repositories; six of them were made after
// that run. The bars are drawn to the real counts. The accent is the flow between steps.
//
//   node assets/plates/src/list.mjs

import { line, rect, path_, arrow, mono, note, display, writePlate, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const gh = { tone: "main", items: [], texts: [] }; // "GitHub": the ask itself
const phase = { tone: "main", items: [], texts: [] }; // "phase": the ladder
const bars = { tone: "acc", items: [], texts: [] }; // the counts per phase
const run = { tone: "main", items: [], texts: [] }; // "fifty-one"
const today = { tone: "acc", items: [], texts: [] }; // "fifty-eight"

lbl.push(mono(60, 206, "tools/import-quirq/repos.py", { size: 20, ls: 1 }));
lbl.push(note(452, 206, "needs a signed-in gh CLI", { size: 23 }));

// ---------------------------------------------------------------- the five steps
const Y = 246, Hh = 150;
const st = [
  { x: 60, w: 280, n: "1 · ASK" },
  { x: 390, w: 250, n: "2 · KEEP" },
  { x: 690, w: 270, n: "3 · GROUP" },
  { x: 1010, w: 230, n: "4 · PHASE" },
  { x: 1290, w: 270, n: "5 · WRITE" },
];
st.forEach((s, i) => {
  main.push(rect(s.x, Y, s.w, Hh, 12));
  lbl.push(mono(s.x + 18, Y + 34, s.n, { size: 16, ls: 3 }));
  if (i > 0) acc.push(arrow(st[i - 1].x + st[i - 1].w + 8, Y + Hh / 2, s.x - 8, Y + Hh / 2, 11));
});
gh.texts.push(mono(st[0].x + 18, Y + 74, "gh api orgs/", { size: 17, ls: 0 }));
gh.texts.push(mono(st[0].x + 18, Y + 100, "quirq-ai/repos", { size: 17, ls: 0 }));
gh.texts.push(mono(st[0].x + 18, Y + 126, "?type=public", { size: 17, ls: 0 }));
lbl.push(note(st[1].x + 18, Y + 76, "not private", { size: 22 }));
lbl.push(note(st[1].x + 18, Y + 104, "not archived", { size: 22 }));
lbl.push(note(st[1].x + 18, Y + 132, "not hidden", { size: 22 }));
lbl.push(mono(st[2].x + 18, Y + 76, "quirq.projects.json", { size: 16, ls: 0 }));
lbl.push(note(st[2].x + 18, Y + 106, "from quirq-ai/website,", { size: 22 }));
lbl.push(note(st[2].x + 18, Y + 134, "as quirq.dev groups them", { size: 22 }));
lbl.push(note(st[3].x + 18, Y + 76, "from each repo's", { size: 22 }));
lbl.push(note(st[3].x + 18, Y + 104, "code, CI, stars", { size: 22 }));
lbl.push(note(st[3].x + 18, Y + 132, "and people", { size: 22 }));
lbl.push(mono(st[4].x + 18, Y + 76, "js/repos.js", { size: 17, ls: 0 }));
lbl.push(mono(st[4].x + 18, Y + 104, "assets/readmes/", { size: 17, ls: 0 }));
lbl.push(note(st[4].x + 18, Y + 134, "not edited by hand", { size: 22 }));

// ---------------------------------------------------------------- the phase rule
const LY = 486, RH = 62, LX = 60;
const rows = [
  ["5", "IN USE", "10+ stars or 5+ people", 3],
  ["4", "SHIPPING", "CI, plus qq, a deploy config or a live app", 12],
  ["3", "BUILT", "CI on GitHub", 14],
  ["2", "PROTOTYPE", "code, no CI yet", 19],
  ["1", "THOUGHT", "notes or a README only", 3],
];
phase.texts.push(mono(LX, LY - 18, "THE PHASE RULE, FIRST MATCH WINS", { size: 16, ls: 3 }));
rows.forEach(([n, name, rule, count], i) => {
  const y = LY + i * RH;
  phase.items.push(line(LX, y + RH - 10, LX + 840, y + RH - 10));
  phase.texts.push(display(LX + 6, y + 40, n, { size: 40 }));
  phase.texts.push(mono(LX + 52, y + 32, name, { size: 17, ls: 3 }));
  phase.texts.push(note(LX + 230, y + 33, rule, { size: 22 }));
  const bx = LX + 700;
  bars.items.push(path_(`M${P(bx, y + 25)}L${P(bx + count * 6, y + 25)}`));
  bars.texts.push(mono(bx + count * 6 + 12, y + 31, String(count), { size: 18, ls: 0 }));
});
// ---------------------------------------------------------------- the counts
const CX = 1010;
run.texts.push(display(CX, 620, "51", { size: 136 }));
run.texts.push(mono(CX + 4, 680, "ON THE LIST", { size: 16, ls: 3 }));
run.texts.push(note(CX + 4, 714, "last run, 27 Nov 2026", { size: 23 }));
today.texts.push(display(CX + 300, 620, "58", { size: 136 }));
today.texts.push(mono(CX + 304, 680, "PUBLIC ON GITHUB", { size: 16, ls: 3 }));
today.texts.push(note(CX + 304, 714, "10 Dec 2026", { size: 23 }));
today.items.push(arrow(CX + 168, 576, CX + 286, 576, 12));
today.texts.push(note(CX, 768, "made since: quirq-orbit, xo-claude-plugin,", { size: 22 }));
today.texts.push(note(CX, 798, "xo-plugins, book, hub, llm-benchmark-dashboard", { size: 22 }));
today.texts.push(mono(CX, 830, ".github STAYS HIDDEN", { size: 15, ls: 3 }));
con.push(line(CX - 40, 480, CX - 40, 840));

writePlate("list", "The list: repos.py asks GitHub, keeps the public repositories, groups them, reads a phase, writes repos.js", { con, main, det, acc, lbl });
appendKeyed("list", { gh, phase, bars, run, today });
