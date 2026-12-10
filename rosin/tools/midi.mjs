// Writes a small, plainly made-up MIDI file for the film's MIDI frame (tools/sample/my-tune.mid):
// two tracks, a melody named "Melody" written in D major an octave or two below the violin,
// and a bass line named "Bass", at 96 bpm. D major so it sits in the key of the film's score.
// Then reads it back with the app's own MIDI code (TE, WE: cut unchanged from the served
// bundle) to show what Rosin will do with it.
//
//   node tools/midi.mjs .src/site/assets/index-CZEuN3nf.js

import fs from "node:fs";
import path from "node:path";

const vlq = (n) => {
  const out = [n & 0x7f];
  while ((n >>= 7)) out.unshift((n & 0x7f) | 0x80);
  return out;
};
const u32 = (n) => [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255];
const u16 = (n) => [(n >>> 8) & 255, n & 255];
const text = (s) => [...Buffer.from(s, "latin1")];
const PPQ = 480;
function track(name, notes, { tempo } = {}) {
  const ev = [];
  ev.push(...vlq(0), 0xff, 0x03, ...vlq(name.length), ...text(name));
  if (tempo) ev.push(...vlq(0), 0xff, 0x51, 0x03, ...[(tempo >> 16) & 255, (tempo >> 8) & 255, tempo & 255]);
  let now = 0;
  const msgs = [];
  for (const [beat, beats, midi, vel] of notes) {
    msgs.push([Math.round(beat * PPQ), 0x90, midi, vel]);
    msgs.push([Math.round((beat + beats) * PPQ) - 10, 0x80, midi, 0]);
  }
  msgs.sort((a, b) => a[0] - b[0] || (a[1] === 0x80 ? -1 : 1));
  for (const [t, st, m, v] of msgs) {
    ev.push(...vlq(t - now), st, m, v);
    now = t;
  }
  ev.push(...vlq(0), 0xff, 0x2f, 0x00);
  return [...text("MTrk"), ...u32(ev.length), ...ev];
}
// A made-up melody (D major, four bars of four beats) below the violin's lowest string, and a
// bass under it. [beat, beats, MIDI note]
const mel = [
  [0, 1, 50], [1, 1, 54], [2, 1, 57], [3, 1, 54], [4, 0.5, 55], [4.5, 0.5, 57], [5, 1, 59], [6, 2, 57],
  [8, 1, 59], [9, 1, 55], [10, 1, 52], [11, 1, 55], [12, 0.5, 54], [12.5, 0.5, 52], [13, 1, 49], [14, 2, 50],
].map(([b, d, m]) => [b, d, m, 92]);
const bass = [[0, 4, 38], [4, 4, 43], [8, 4, 40], [12, 2, 45], [14, 2, 38]].map(([b, d, m]) => [b, d, m, 70]);
const bytes = [
  ...text("MThd"), ...u32(6), ...u16(1), ...u16(2), ...u16(PPQ),
  ...track("Melody", mel, { tempo: Math.round(60e6 / 96) }),
  ...track("Bass", bass),
];
const out = path.resolve("tools/sample/my-tune.mid");
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, Buffer.from(bytes));
console.log(`wrote ${out} (${bytes.length} bytes, ${mel.length} melody notes, ${bass.length} bass notes)`);

// Read it back with the app's own code.
const bundle = fs.readFileSync(process.argv[2], "utf8");
const cut = (from, to) => {
  const a = bundle.indexOf(from), b = bundle.indexOf(to, a);
  if (a < 0 || b < 0) throw new Error(`not found: ${from}`);
  return bundle.slice(a, b);
};
const strings = cut("var e=[{id:`G`", "function o(");
const parse = cut("function TE(", "var DE=");
const fit = cut("var HE=55", "var GE=");
const app = new Function(`${strings}\n${parse}\n${fit}\nreturn { TE, WE };`)();
const parsed = app.TE(fs.readFileSync(out));
const piece = app.WE(parsed, "my tune");
console.log("tracks:", parsed.tracks.map((t) => `${t.name} (${t.notes.length} notes, channel ${t.channel})`).join(", "));
console.log("tempos:", JSON.stringify(parsed.tempos));
console.log("piece:", JSON.stringify({ title: piece.title, detail: piece.detail, bpm: piece.bpm, notes: piece.timed.length, midis: piece.timed.map((n) => n.midi) }));
