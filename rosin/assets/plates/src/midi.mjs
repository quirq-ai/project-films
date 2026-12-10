// midi: YOUR OWN MIDI (FIG. 9). How Rosin reads a MIDI file of your own, from the served
// bundle (FACTS.md, "Your own MIDI file"): TE() reads the header (MThd) and each track (MTrk):
// notes, tempo and track names; WE() keeps one track (not drums, at least 4 notes; a name like
// violin, solo, melody, lead, vocal, voice or right, else the highest on average), keeps the top
// note of each moment, then tries every shift from 4 octaves down to 4 up and keeps the one
// that puts the most notes between G3 and A6, the nearest to D5 on a tie; stragglers fold by
// octaves. The film's file is made up for the film (tools/midi.mjs): "Melody", 16 notes from
// C sharp 3 to B3, and "Bass", 5 notes. The app moved the melody 2 octaves up (1 and 2 both fit
// all 16; 2 centres nearer D5). RD() keeps the last 8 files in the browser.
//
// The right of the plate stays clear below y 470: the scene sets the app's own panel there,
// live (midi.mp4).
//
// Keyed groups the scene draws on its words: K-file ("MIDI"), K-track ("keeps"), K-notes
// ("melody"), K-shift ("moves"), K-range ("range").
//
//   node assets/plates/src/midi.mjs

import { W, line, circle, rect, path_, register, mono, note, arrow, file, ticks, P, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];

// ---------------------------------------------------------------- construction
for (const [x, y] of [[40, 40], [W - 40, 40], [40, 960], [W - 40, 960]]) con.push(register(x, y, 14));
const panel = (x, y, w, h) => path_(`M${P(x, y + 24)}L${P(x, y)}L${P(x + 24, y)}M${P(x + w - 24, y)}L${P(x + w, y)}L${P(x + w, y + 24)}M${P(x, y + h - 24)}L${P(x, y + h)}L${P(x + 24, y + h)}M${P(x + w - 24, y + h)}L${P(x + w, y + h)}L${P(x + w, y + h - 24)}`);
con.push(panel(60, 110, 460, 330));
con.push(panel(570, 110, 460, 330));
con.push(panel(1080, 110, 460, 330));
con.push(panel(60, 480, 900, 380));
lbl.push(mono(90, 154, "1. READ THE FILE", { size: 19, ls: 3 }));
lbl.push(mono(600, 154, "2. KEEP THE TUNE", { size: 19, ls: 3 }));
lbl.push(mono(1110, 154, "3. FIT THE VIOLIN", { size: 19, ls: 3 }));

writePlate("midi", "Your own MIDI: read the file, keep one melody, shift it by octaves into G3 to A6", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed parts
const groups = {};

// K-file: the file and its chunks
{
  const items = [];
  items.push(`<g stroke-width="2.4">${file(90, 186, 84, 108)}</g>`);
  items.push(mono(132, 318, "my-tune.mid", { anchor: "middle", size: 15, ls: 0.5 }));
  const rows = [
    ["MThd", "THE HEADER: 2 TRACKS,", "480 TICKS A BEAT"],
    ["MTrk", "\"Melody\": 16 NOTES,", "TEMPO 96"],
    ["MTrk", "\"Bass\": 5 NOTES"],
  ];
  rows.forEach(([tag, a, b], i) => {
    const y = 200 + i * 74;
    items.push(`<g stroke-width="1.8">${rect(200, y - 18, 64, 28, 4)}</g>`);
    items.push(mono(232, y + 2, tag, { anchor: "middle", size: 15, ls: 1 }));
    items.push(mono(278, y + 2, a, { size: 15, ls: 1 }));
    if (b) items.push(mono(278, y + 24, b, { size: 15, ls: 1 }));
  });
  items.push(mono(90, 420, "NOTES, TEMPO AND TRACK NAMES", { size: 15, ls: 1 }));
  groups.file = { w: 2, items };
}

// K-track: which track
{
  const items = [];
  const lines = [
    "SKIP DRUMS, AND TRACKS",
    "OF FEWER THAN 4 NOTES",
    "",
    "TAKE A NAME LIKE VIOLIN,",
    "SOLO, MELODY, LEAD, VOICE",
    "ELSE THE HIGHEST ON AVERAGE",
  ];
  lines.forEach((s, i) => s && items.push(mono(600, 200 + i * 26, s, { size: 15, ls: 1 })));
  items.push(`<g stroke-width="2">${arrow(600, 362, 640, 362, 10)}</g>`);
  items.push(note(652, 370, "“Melody”", { size: 30 }));
  groups.track = { w: 2, items };
}

// K-notes: one note at a time
{
  const items = [];
  items.push(mono(600, 420, "THEN THE TOP NOTE OF EACH MOMENT", { size: 15, ls: 1 }));
  groups.notes = { w: 1.6, items };
}

// K-shift: the octave rule
{
  const items = [];
  const lines = [
    "TRY 4 OCTAVES DOWN TO 4 UP;",
    "KEEP THE SHIFT THAT PUTS THE",
    "MOST NOTES IN G3 TO A6, THE",
    "NEAREST TO D5 ON A TIE",
  ];
  lines.forEach((s, i) => items.push(mono(1110, 200 + i * 26, s, { size: 15, ls: 1 })));
  items.push(mono(1110, 324, "HERE: +1 AND +2 BOTH FIT ALL 16;", { size: 15, ls: 1 }));
  items.push(mono(1110, 350, "+2 SITS NEARER D5", { size: 15, ls: 1 }));
  items.push(`<g stroke-width="2">${arrow(1110, 392, 1150, 392, 10)}</g>`);
  items.push(note(1162, 400, "2 octaves up", { size: 30 }));
  groups.shift = { w: 2, items };
}

// K-range: the melody before and after, against the violin's range
{
  const items = [];
  const MEL = [[0, 1, 50], [1, 1, 54], [2, 1, 57], [3, 1, 54], [4, 0.5, 55], [4.5, 0.5, 57], [5, 1, 59], [6, 2, 57], [8, 1, 59], [9, 1, 55], [10, 1, 52], [11, 1, 55], [12, 0.5, 54], [12.5, 0.5, 52], [13, 1, 49], [14, 2, 50]];
  const X0 = 200, BX = 34; // px per beat
  const PY = (m) => 836 - (m - 45) * 6;
  const x = (b) => X0 + b * BX;
  // the violin's range, G3 (55) to A6 (93)
  items.push(`<g stroke-width="1.4">${line(X0 - 20, PY(55), x(16) + 20, PY(55))}${line(X0 - 20, PY(93), x(16) + 20, PY(93))}</g>`);
  items.push(`<g stroke-width="1" stroke-dasharray="4 6">${line(X0 - 20, PY(74), x(16) + 20, PY(74))}</g>`);
  items.push(mono(X0 - 30, PY(93) + 6, "A6", { anchor: "end", size: 15, ls: 1 }));
  items.push(mono(X0 - 30, PY(74) + 6, "D5", { anchor: "end", size: 15, ls: 1 }));
  items.push(mono(X0 - 30, PY(55) + 6, "G3", { anchor: "end", size: 15, ls: 1 }));
  // before: hollow; after (+24): solid
  const bar = (b, d, m, solid) => `<g stroke-width="${solid ? 2.4 : 1.6}">${rect(x(b) + 2, PY(m) - 5, d * BX - 4, 10, 3)}</g>${solid ? `<g stroke-width="1">${path_(`M${P(x(b) + 6, PY(m))}L${P(x(b) + d * BX - 6, PY(m))}`)}</g>` : ""}`;
  items.push(MEL.map(([b, d, m]) => bar(b, d, m, false)).join(""));
  items.push(mono(x(16) + 24, PY(53) + 6, "AS WRITTEN", { size: 15, ls: 1 }));
  items.push(MEL.map(([b, d, m]) => bar(b, d, m + 24, true)).join(""));
  items.push(mono(x(16) + 24, PY(77) + 6, "AS PLAYED", { size: 15, ls: 1 }));
  items.push(`<g stroke-width="2">${arrow(x(7), PY(60), x(7), PY(70), 10)}</g>`);
  items.push(mono(x(7) + 14, PY(65) + 6, "+24", { size: 15, ls: 1 }));
  items.push(mono(90, 524, "THE VIOLIN'S RANGE, AND THE FILM'S OWN MADE-UP TUNE", { size: 15, ls: 1 }));
  groups.range = { w: 2.2, items };
}

appendKeyed("midi", groups);
