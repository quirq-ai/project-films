// backup: WHAT THE BACKUP HOLDS. "Back up all notes" (index.html:57) runs exportBackup()
// (app.js:366-371): the whole notebook as JSON.stringify(notebook, null, 2) in one file named
// paper-backup-<date>.json. The file this film's session downloaded (tools/session/
// paper-backup.json, FACTS.md): 75,213 bytes, 2,921 lines; version 1, one note "Paper plane"
// with 51 elements: 50 strokes (49 pen, 1 eraser) holding 612 points, and 1 text. The innermost
// box draws every one of the 612 points where it lies, and the text where it sits.
//
// The plate's left third stays empty: the scene keeps the real Export menu and toast there.
// Keyed groups, drawn on the narrator's words: K-note ("note"), K-stroke ("stroke"),
// K-point ("point", the accent).
//
//   node assets/plates/src/backup.mjs

import fs from "node:fs";
import { W, H, rect, path_, file, writing, register, mono, writePlate, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const B = JSON.parse(fs.readFileSync(new URL("../../../tools/session/paper-backup.json", import.meta.url), "utf8"));
const bytes = fs.statSync(new URL("../../../tools/session/paper-backup.json", import.meta.url)).size;
const lines = fs.readFileSync(new URL("../../../tools/session/paper-backup.json", import.meta.url), "utf8").split("\n").length;
const note = B.notes[0], els = note.elements;
const strokes = els.filter((e) => e.type === "stroke"), texts = els.filter((e) => e.type === "text");
const pen = strokes.filter((e) => e.tool === "pen").length, eraser = strokes.filter((e) => e.tool === "eraser").length;
const points = strokes.reduce((a, e) => a + e.points.length, 0);
const fmt = (n) => n.toLocaleString("en-US");
console.log(`bytes ${bytes}, lines ${lines}, notes ${B.notes.length}, elements ${els.length}, strokes ${strokes.length} (${pen} pen, ${eraser} eraser), points ${points}, texts ${texts.length}`);

const con = [], main = [], det = [], acc = [], lbl = [];

// ---------------------------------------------------------------- the file
main.push(file(560, 96, 104, 136));
det.push(writing(580, 150, 62, 5, 16, 5));
lbl.push(mono(696, 150, "paper-backup-2026-12-10.json", { size: 26, ls: 0 }));
lbl.push(mono(696, 190, `ONE FILE  ·  ${fmt(bytes)} BYTES  ·  ${fmt(lines)} LINES`, { size: 17, ls: 3 }));

// ---------------------------------------------------------------- nested: notebook > note > elements > points
main.push(rect(540, 262, 1020, 618, 16));
lbl.push(mono(564, 300, `{ "version": ${B.version}, "activeNoteId": "${B.activeNoteId.slice(0, 8)}…", "notes": [`, { size: 19, ls: 0 }));

const kNote = [
  rect(568, 320, 964, 540, 13),
  mono(592, 358, `{ "title": "${note.title}", "createdAt": …, "updatedAt": …, "elements": [`, { size: 19, ls: 0 }),
];
const kStroke = [
  rect(596, 378, 908, 462, 10),
  mono(620, 414, `${strokes.length} STROKES (${pen} PEN, ${eraser} ERASER)  ·  ${texts.length} TEXT`, { size: 18, ls: 2 }),
];
const kPoint = [rect(624, 434, 852, 386, 8), mono(648, 470, `${points} POINTS, EACH { "x", "y" }`, { size: 18, ls: 2 })];

// every point where it lies (world 1600 x 1000, app.js:7), and the text where it sits
const s = 0.5, ox = 870, oy = 474, minX = 163, minY = 100;
const to = (x, y) => [ox + (x - minX) * s, oy + (y - minY) * s];
const r = 1.8;
for (const e of strokes) {
  const d = e.points.map((p) => { const [x, y] = to(p.x, p.y); return `M${P(x - r, y)}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`; }).join("");
  kPoint.push(path_(d));
}
for (const t of texts) {
  const [x, y] = to(t.x, t.y);
  kStroke.push(`<text x="${P(x, y + t.size * s * 0.9).split(",")[0]}" y="${P(x, y + t.size * s * 0.9).split(",")[1]}" font-size="${t.size * s}" font-family="Inter, sans-serif" fill="currentColor">${t.text}</text>`);
}

for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

writePlate("backup", "What the backup holds: one JSON file with every note, every stroke and every point", { con, main, det, acc, lbl });
appendKeyed("backup", {
  note: { w: 2.2, items: kNote },
  stroke: { w: 1.8, items: kStroke },
  point: { w: 1.3, items: kPoint },
});
