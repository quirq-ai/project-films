// parts: SIX PARTS, SIX LIGHTS. Left, the six parts of a song in the studio (studio.js:9-16)
// with the light each one makes (README:85-88, main.js onMusic). Right, the tree in
// elevation with those lights: heart rings along the ground, the bass's slower, wider ring,
// each chord's slow swell, sparkles in the crown, and the melody on an upright sheet through
// the trunk: left to right through the bar, higher notes higher up (main.js scorePoint). The
// notes drawn are the Heart song's melody (song.js PRESETS.heart), the one the studio shows.
// Shown at 1:1 like the other plates (drawing in y 230 to 905), on the night page.
//
//   node assets/plates/src/parts.mjs

import { line, circle, path_, centreLine, arrow, hatch, mono, note, rand, P, r1, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const K = {};
const key = (k, w, ...items) => ((K[k] ??= { w, items: [] }).items.push(...items.map((x) => x.replace("<text ", '<text stroke="none" '))));
const ell = (cx, cy, rx, ry) => `<ellipse cx="${r1(cx)}" cy="${r1(cy)}" rx="${r1(rx)}" ry="${r1(ry)}"/>`;
const spark = (x, y, s) => path_(`M${P(x - s, y)}L${P(x + s, y)}M${P(x, y - s)}L${P(x, y + s)}`);

// ---------------------------------------------------------------- the legend: six parts
const LX = 70, GX = 112, TX0 = 176;
const rows = [
  ["CHORDS", "a slow swell, chord by chord"],
  ["MELODY", "points on a sheet through the trunk"],
  ["BASS", "slower, wider rings"],
  ["HEART", "rings along the ground"],
  ["CLAP", "a flash"],
  ["HATS", "a sparkle"],
];
const RY0 = 330, RS = 86;
lbl.push(mono(LX, 262, "THE PARTS", { size: 24, ls: 5 }));
con.push(line(LX, 284, 560, 284));
rows.forEach(([name, what], i) => {
  const y = RY0 + i * RS;
  lbl.push(mono(TX0, y, name, { size: 24, ls: 4 }));
  lbl.push(note(TX0, y + 32, what, { size: 24 }));
  con.push(line(LX, y + 50, 560, y + 50));
});
// the glyphs: each part's light in small
const gy = (i) => RY0 + i * RS + 6;
det.push(ell(GX, gy(0), 34, 10), ell(GX, gy(0), 40, 13)); // swell
for (let c = 0; c < 4; c++) det.push(line(GX - 30 + c * 20, gy(1) - 22, GX - 30 + c * 20, gy(1) + 20)); // sheet
det.push(line(GX - 32, gy(1) - 22, GX + 32, gy(1) - 22), line(GX - 32, gy(1) + 20, GX + 32, gy(1) + 20));
det.push(circle(GX - 20, gy(1) + 6, 4), circle(GX + 1, gy(1) - 8, 4), circle(GX + 20, gy(1) - 2, 4));
det.push(ell(GX, gy(2), 40, 12)); // bass
det.push(ell(GX, gy(3), 18, 5), ell(GX, gy(3), 34, 10)); // heart
for (let k = 0; k < 8; k++) { // clap
  const a = (k / 8) * Math.PI * 2;
  det.push(path_(`M${P(GX + Math.cos(a) * 8, gy(4) + Math.sin(a) * 8)}L${P(GX + Math.cos(a) * 20, gy(4) + Math.sin(a) * 20)}`));
}
det.push(spark(GX - 18, gy(5) - 6, 6), spark(GX + 4, gy(5) + 8, 5), spark(GX + 22, gy(5) - 10, 7)); // hats

// ---------------------------------------------------------------- the tree and its lights
const HX = 1110, HY = 806;
con.push(centreLine(HX, HY + 60, HX, 236));
// trunk, limbs, crown
main.push(path_(`M${P(HX - 18, HY)}C${P(HX - 12, 700)} ${P(HX - 18, 560)} ${P(HX - 9, 470)}`));
main.push(path_(`M${P(HX + 18, HY)}C${P(HX + 12, 700)} ${P(HX + 17, 560)} ${P(HX + 9, 470)}`));
main.push(path_(`M${P(HX - 9, 472)}Q${P(HX - 70, 430)} ${P(HX - 190, 400)}`));
main.push(path_(`M${P(HX + 9, 472)}Q${P(HX + 80, 425)} ${P(HX + 200, 392)}`));
main.push(path_(`M${P(HX, 470)}L${P(HX + 6, 330)}`));
let crown = "";
for (let i = 0; i <= 180; i++) {
  const a = (i / 180) * Math.PI * 2, r = 1 + 0.04 * Math.sin(a * 11) + 0.025 * Math.cos(a * 17 + 1);
  crown += `${i ? "L" : "M"}${P(HX + Math.cos(a) * 310 * r, 362 + Math.sin(a) * 112 * r)}`;
}
det.push(path_(crown));
// hats: sparkles in the crown; clap: a flash from the crown
for (let i = 0; i < 14; i++) det.push(spark(HX - 250 + rand(i, 5) * 500, 300 + rand(i, 6) * 120, 5 + rand(i, 7) * 5));
// bass: the slower, wider ring
det.push(ell(HX, HY, 300, 70));

// heart: rings along the ground
key("heart", 3.4, ell(HX, HY, 112, 27), ell(HX, HY, 196, 47), path_(`M${P(TX0, RY0 + 3 * RS + 10)}L${P(TX0 + 112, RY0 + 3 * RS + 10)}`));
// chords: a slow, broad swell
key("chords", 3.4, ell(HX, HY, 392, 90), ell(HX, HY, 418, 98), path_(`M${P(TX0, RY0 + 10)}L${P(TX0 + 132, RY0 + 10)}`));
// melody: the sheet through the trunk, 16 steps across and 8 rows up
const SX0 = 950, SW = 320, SY1 = 690, SH = 216, CW = SW / 16, RH = SH / 8;
const sheet = [path_(`M${P(SX0, SY1)}L${P(SX0 + SW, SY1)}L${P(SX0 + SW, SY1 - SH)}L${P(SX0, SY1 - SH)}Z`)];
for (let c = 4; c < 16; c += 4) sheet.push(line(SX0 + c * CW, SY1 - SH, SX0 + c * CW, SY1));
for (let r = 2; r < 8; r += 2) sheet.push(line(SX0, SY1 - r * RH, SX0 + SW, SY1 - r * RH));
key("melody", 2.2, ...sheet, path_(`M${P(TX0, RY0 + RS + 10)}L${P(TX0 + 132, RY0 + RS + 10)}`));
const notes = [[0, 5], [2, 3], [6, 4], [8, 5], [10, 6], [14, 4]].map(([s, r]) => {
  const x = SX0 + (s + 0.5) * CW, y = SY1 - (r + 0.5) * RH;
  return `${circle(x, y, 9)}${circle(x, y, 3)}`;
});
key("notes", 3, ...notes);
key("higher", 3, arrow(SX0 + SW + 34, SY1 - 6, SX0 + SW + 34, SY1 - SH + 4, 12), mono(SX0 + SW + 56, SY1 - SH + 70, "HIGHER NOTES,", { size: 22, ls: 3 }), mono(SX0 + SW + 56, SY1 - SH + 100, "HIGHER UP", { size: 22, ls: 3 }));

writePlate("parts", "Six parts, six lights: heart rings, the bass ring, chord swells, sparkles, and the melody on a sheet through the trunk", { con, main, det, acc, lbl });
appendKeyed("parts", K);
