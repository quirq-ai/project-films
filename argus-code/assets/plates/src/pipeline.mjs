// pipeline: THE WRITE PATH. How a transcript line becomes a row (README:242-247,
// ARCHITECTURE.md): the agents' JSONL files; a watchdog observer that debounces each path
// for 100 ms (collector/watcher.py:4,148); one adapter per agent that parses, validates and
// de-duplicates by message.id or response_id; rows for sessions, turns and tool calls, each
// turn priced as it is built (collector/aggregate.py:50); and one SQLite file in WAL mode,
// ~/.argus/argus.db (store/db.py:199, cli.py:77). Below, three rows of the turns table from
// the LOCAL RUN database (store/migrations/inline.py:33-47 for the columns; values read with
// sqlite3 -readonly). The sources engrave first; the four stations are keyed groups
// (K-1 to K-4) drawn on the words that name them; K-4, SQLite, is the accent.
//
//   node assets/plates/src/pipeline.mjs

import { line, circle, ellipse, rect, path_, centreLine, ticks, writing, register, file, mono, note, writePlate, P, arrowHead } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const CY = 310;
const arrow = (x1, x2, y = CY) => path_(`M${P(x1, y)}L${P(x2, y)}` + arrowHead(x2, y, 0, 12));

// ---------------------------------------------------------------- construction
con.push(line(60, 520, 1540, 520));
con.push(ticks(60, 520, 1540, 520, 74, 5, 5, 1));
for (const x of [175, 470, 765, 1072, 1370]) con.push(centreLine(x, 196, x, 222, [6, 6]), centreLine(x, 400, x, 420, [6, 6]));
for (const [x, y] of [[40, 40], [40, 960], [1560, 960]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- sources (engraved first)
main.push(file(72, 196, 118, 150, 0.24));
main.push(file(160, 236, 118, 150, 0.24));
det.push(writing(88, 236, 80, 6, 16, 2));
det.push(writing(176, 276, 80, 6, 16, 5));
det.push(path_(`M${P(208, 404)}L${P(226, 404)}M${P(217, 395)}L${P(217, 413)}`));
lbl.push(mono(175, 196 - 22, "TRANSCRIPTS", { size: 20, ls: 4, anchor: "middle" }));
lbl.push(mono(175, 446, "~/.claude/projects/", { size: 18, ls: 0, anchor: "middle" }));
lbl.push(mono(175, 474, "~/.codex/sessions/", { size: 18, ls: 0, anchor: "middle" }));

writePlate("pipeline", "The write path: transcripts, watcher, adapters, rows, SQLite", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- the four stations (keyed)
const T = (x, y, s, o = {}) => mono(x, y, s, { size: 18, ls: 0, anchor: "middle", ...o });
const H = (x, s) => mono(x, 196 - 22, s, { size: 20, ls: 4, anchor: "middle" });

// K-1 the watcher: a dial with a sweep, 100 ms
const k1 = [arrow(296, 372)];
k1.push(circle(470, CY, 86));
k1.push(circle(470, CY, 6));
for (let i = 0; i < 12; i++) {
  const a = (i / 12) * Math.PI * 2, r1 = i % 3 === 0 ? 66 : 74;
  k1.push(path_(`M${P(470 + Math.cos(a) * r1, CY + Math.sin(a) * r1)}L${P(470 + Math.cos(a) * 82, CY + Math.sin(a) * 82)}`));
}
k1.push(`<g class="hand">${path_(`M${P(470, CY)}L${P(470 + 52, CY - 30)}`)}</g>`);
k1.push(T(470, CY + 40, "100 ms", { size: 19 }));
k1.push(H(470, "WATCHER"));
k1.push(T(470, 446, "watchdog observer"));
k1.push(T(470, 474, "100 ms quiet, per file"));

// K-2 the adapters, one per agent
const k2 = [arrow(566, 636)];
k2.push(rect(650, 232, 230, 66, 8));
k2.push(rect(650, 322, 230, 66, 8));
k2.push(T(765, 272, "claude_code", { size: 20 }));
k2.push(T(765, 362, "codex", { size: 20 }));
k2.push(path_(`M${P(636, CY)}L${P(644, 265)}M${P(636, CY)}L${P(644, 355)}`));
k2.push(H(765, "ADAPTERS"));
k2.push(T(765, 446, "parse, validate, de-dup"));
k2.push(T(765, 474, "by message.id / response_id"));

// K-3 the rows: sessions, turns, tool calls; and three real turn rows below
const k3 = [arrow(890, 958)];
const tbl = (y, name) => {
  const out = [rect(972, y, 200, 54, 5), line(972, y + 18, 1172, y + 18)];
  for (const dx of [70, 110, 150]) out.push(line(972 + dx, y + 18, 972 + dx, y + 54));
  out.push(mono(984, y + 14, name, { size: 13, ls: 1 }));
  return out;
};
k3.push(...tbl(216, "sessions"), ...tbl(283, "turns"), ...tbl(350, "tool_calls"));
k3.push(H(1072, "ROWS"));
k3.push(T(1072, 446, "one turn per message"));
k3.push(T(1072, 474, "each turn priced"));
// the magnified turns table
const X0 = 150, cols = [["model", 250], ["fresh_input_tokens", 230], ["output_tokens", 180], ["cache_read_tokens", 220], ["cache_write_tokens", 220], ["cost_usd", 150]];
const W = cols.reduce((a, [, w]) => a + w, 0);
const ROWS = [
  ["claude-opus-5-5", "1300", "760", "21900", "2400", "0.03678"],
  ["claude-opus-5-5", "1500", "900", "40000", "2000", "0.042"],
  ["claude-opus-5-5", "800", "380", "42000", "1600", "0.0272"],
];
const TY = 620, RH = 48;
k3.push(rect(X0, TY - 40, W, 40 + RH * 3 + 14, 4));
k3.push(line(X0, TY, X0 + W, TY));
let cx = X0;
for (const [i, [name, w]] of cols.entries()) {
  if (i) k3.push(line(cx, TY - 40, cx, TY + RH * 3 + 14));
  k3.push(mono(cx + 14, TY - 13, name, { size: 17, ls: 0 }));
  cx += w;
}
ROWS.forEach((r, j) => {
  let x = X0;
  const y = TY + 34 + j * RH;
  const cells = r.map((v, i) => {
    const s = mono(i === 0 ? x + 14 : x + cols[i][1] - 16, y, v, { size: 19, ls: 0, anchor: i === 0 ? "start" : "end" });
    x += cols[i][1];
    return s;
  });
  if (j === 1) k3.push(`<g class="hl">${rect(X0 + 4, y - 26, W - 8, 38, 3)}${cells.join("")}</g>`);
  else k3.push(...cells);
});
k3.push(mono(X0, TY - 54, "TURNS · THREE ROWS FROM THE LOCAL RUN", { size: 17, ls: 3 }));
k3.push(note(X0 + W, TY + RH * 3 + 52, "turn 5: priced at $0.042", { size: 24, anchor: "end" }));

// K-4 SQLite, one file
const k4 = [arrow(1182, 1250)];
k4.push(ellipse(1370, 236, 100, 24));
k4.push(path_(`M${P(1270, 236)}L${P(1270, 384)}A100 24 0 0 0 ${P(1470, 384)}L${P(1470, 236)}`));
k4.push(path_(`M${P(1270, 276)}A100 24 0 0 0 ${P(1470, 276)}M${P(1270, 344)}A100 24 0 0 0 ${P(1470, 344)}`));
k4.push(T(1370, 330, "argus.db", { size: 20 }));
k4.push(H(1370, "SQLITE · WAL"));
k4.push(T(1370, 446, "~/.argus/argus.db"));
k4.push(T(1370, 474, "one file"));

appendKeyed("pipeline", {
  1: { w: 2.4, items: k1 },
  2: { w: 2.4, items: k2 },
  3: { w: 2.0, items: k3 },
  4: { w: 3.0, items: k4 },
});
