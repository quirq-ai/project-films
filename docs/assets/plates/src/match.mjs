// match: HOW A TYPED COMMAND IS MATCHED. src/components/home-terminal.tsx as a three-column plate
// (FACTS.md, "Matching"): what you type goes through norm() (line 36: trim, then every run of
// spaces becomes one); the result is looked up in accepts (lines 92 to 100), a Map from every
// accepted form to a command id, built from each command's own text (c.cmd), the text it was
// recorded as (r.recorded) and its extra forms (c.accept): 60 forms for 46 commands. Found, it
// runs the replay (line 248). Not found (lines 249 to 266): clear, help and pwd are answered
// here; anything else gets a note naming the first command that starts with the same word
// (xo ops gets "Try xo --version", as in frame 06). Nothing runs. The table rows are real
// entries (home-commands.ts:213, :307, :323 to :326; home-qq.json:172).
//
// Frame 07 draws the frames first, then reveals on the narration:
//   K-1 "trimmed"    norm()'s rule and its result
//   K-2 "sixty"      the table's rows and its count (K-2a: the count's underline, in the accent)
//   K-3 "miss"       the not-found arrow, the built-ins and the note
//   K-4 "nothing"    run(id), struck: nothing runs
//   acc "suggests"   Try xo --version, and how the suggestion is picked
//
//   node assets/plates/src/match.mjs

import { W, H, line, rect, path_, ticks, register, mono, note, writePlate, P, arrowHead } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const k1 = [], k2 = [], k2a = [], k3 = [], k4 = [], kacc = [];
const down = (x, y1, y2) => path_(`M${P(x, y1)}L${P(x, y2)}` + arrowHead(x, y2, Math.PI / 2, 12));
const right = (x1, x2, y) => path_(`M${P(x1, y)}L${P(x2, y)}` + arrowHead(x2, y, 0, 12));

// ---------------------------------------------------------------- construction
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));
con.push(line(90, 168, 1510, 168));
con.push(ticks(90, 168, 1510, 168, 71, 5, 5, -1));
for (const x of [255, 790, 1320]) con.push(line(x, 172, x, 188));

// ---------------------------------------------------------------- column 1: what you type
lbl.push(mono(255, 140, "WHAT YOU TYPE", { anchor: "middle", size: 22, ls: 5, weight: 500 }));
main.push(rect(110, 210, 290, 76, 10));
// SVG folds runs of spaces into one; no-break spaces keep the stray ones visible
lbl.push(mono(255, 258, `"  xo   ops "`.replace(/ /g, "\u00a0"), { anchor: "middle", size: 26, ls: 0, weight: 500 }));
main.push(down(255, 296, 352));
main.push(rect(110, 362, 290, 150, 10));
lbl.push(mono(255, 402, "norm()", { anchor: "middle", size: 24, ls: 0, weight: 600 }));
k1.push(note(255, 448, "trim, then one space", { anchor: "middle", size: 23 }));
k1.push(mono(255, 484, `s.trim().replace(/\\s+/g, " ")`, { anchor: "middle", size: 15, ls: 0 }));
k1.push(down(255, 522, 578));
k1.push(rect(150, 588, 210, 72, 10));
k1.push(mono(255, 634, `"xo ops"`, { anchor: "middle", size: 26, ls: 0, weight: 500 }));

// ---------------------------------------------------------------- column 2: the Map
lbl.push(mono(790, 140, "accepts", { anchor: "middle", size: 24, ls: 1, weight: 600 }));
main.push(rect(520, 200, 540, 520, 12));
lbl.push(mono(544, 240, "Map: form → command", { size: 18, ls: 0, weight: 500 }));
det.push(line(540, 258, 1040, 258));
k2.push(right(366, 510, 624));
const rows = [
  ["qq test", "qq-test", "c.cmd"],
  ["qq test --toolchain node=~/toolchains/node", "qq-test", "r.recorded"],
  ["xo --version", "xo-version", "c.cmd"],
  ["xo login", "xo-login", "c.accept"],
];
rows.forEach(([form, id, from], i) => {
  const y = 294 + i * 82;
  k2.push(mono(544, y, form, { size: form.length > 30 ? 15 : 19, ls: 0, weight: 500 }));
  k2.push(mono(560, y + 30, `→ ${id}`, { size: 16, ls: 0 }));
  k2.push(mono(1036, y + 30, `from ${from}`, { anchor: "end", size: 14, ls: 0 }));
  k2.push(line(540, y + 48, 1040, y + 48));
});
k2.push(mono(544, 642, "…", { size: 19, ls: 0 }));
k2.push(mono(790, 694, "60 forms → 46 commands", { anchor: "middle", size: 21, ls: 0, weight: 600 }));
k2a.push(line(648, 706, 932, 706));

// ---------------------------------------------------------------- column 3: found, not found
lbl.push(mono(1320, 140, "THEN", { anchor: "middle", size: 22, ls: 5, weight: 500 }));
main.push(right(1060, 1130, 276));
main.push(rect(1140, 200, 360, 150, 12));
lbl.push(mono(1162, 238, "found", { size: 18, ls: 2, weight: 600 }));
lbl.push(mono(1162, 284, "run(id)", { size: 24, ls: 0, weight: 500 }));
lbl.push(note(1162, 326, "plays its recording back", { size: 22 }));

k3.push(right(1060, 1130, 470));
main.push(rect(1140, 400, 360, 320, 12));
lbl.push(mono(1162, 438, "not found", { size: 18, ls: 2, weight: 600 }));
k3.push(mono(1162, 478, "clear · help · pwd", { size: 17, ls: 0, weight: 500 }));
k3.push(note(1162, 506, "answered here; else a note:", { size: 20 }));
k3.push(mono(1162, 548, "xo ops: not in this replay.", { size: 16, ls: 0 }));
kacc.push(mono(1162, 576, "Try xo --version,", { size: 16, ls: 0, weight: 600 }));
k3.push(mono(1162, 604, "or type help.", { size: 16, ls: 0 }));
acc.push(line(1160, 584, 1328, 584));
kacc.push(note(1162, 640, "the first command that", { size: 19 }));
kacc.push(note(1162, 664, "starts with the same word", { size: 19 }));
k4.push(mono(1162, 704, "run(id)", { size: 19, ls: 0, weight: 500 }));
k4.push(line(1156, 698, 1252, 698));
k4.push(note(1268, 704, "nothing runs", { size: 22 }));

writePlate("match", "How a typed command is matched: norm(), the accepts Map, found and not found", { con, main, det, acc, lbl });
appendKeyed("match", {
  1: { w: 2.2, tone: "main", items: k1 },
  2: { w: 1.6, tone: "main", items: k2 },
  "2a": { w: 2.6, tone: "acc", items: k2a },
  3: { w: 2.2, tone: "main", items: k3 },
  4: { w: 2.4, tone: "main", items: k4 },
  acc: { w: 2.4, tone: "acc", items: kacc },
});
