// height: TALLER TREES SING LOWER. Bell Hollow's 26 trees at their real heights, tallest first
// (tools/facts.mjs, which runs the app's own world builder: app.pretty.js:3086 to :3094 sorts
// each region by height and hands out the scale from the bottom), each labelled with its
// note, over a staircase of the 26 notes it hands out: D major pentatonic (pitch classes 2,
// 4, 6, 9, 11 from MIDI 45, app.pretty.js:3011 to :3020), A2 (110 Hz) to A7 (3520 Hz),
// each frequency 440 × 2^((m - 69) / 12) (app.pretty.js:3030 to :3043). Keyed groups: K-tall
// (the tallest tree, on "tallest"), K-steps (the staircase, on "climbs"), K-scale (the
// scale's name, on "pentatonic"), and K-n1 to K-n11 (each of the eleven trees the scene's
// run plays, lit as it sounds).
//
//   node assets/plates/src/height.mjs

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { line, circle, path_, polyline, register, mono, note, display, writePlate, P, W, H, hatch } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const FACTS = JSON.parse(fs.readFileSync(path.resolve(here, "../../../tools/out/facts.json"), "utf8"));
const TREES = FACTS.bellHollow; // tallest first: { id, height, note, hz }
const SCALE = FACTS.scale; // 26 notes: { midi, name, hz }
if (TREES.length !== 26 || SCALE.length !== 26) throw new Error("expected 26 trees and 26 notes");
const midiOf = (name) => SCALE.find((s) => s.name === name).midi;

const con = [], main = [], det = [], acc = [], lbl = [];
// no registration marks: the plate is placed large, between the figure line and the captions

// ---------------------------------------------------------------- the trees
const GROUND = 520, X0 = 140, DX = 53.2, K = 290 / TREES[0].height, R = 12;
const tx = (i) => X0 + i * DX;
const top = (t) => GROUND - t.height * K;
con.push(line(96, GROUND, 1512, GROUND));
const tops = [];
TREES.forEach((t, i) => {
  const x = tx(i), y = top(t);
  main.push(line(x, GROUND, x, y + 2 * R));
  main.push(circle(x, y + R, R));
  tops.push([x, y]);
  lbl.push(mono(x, GROUND + 30, t.note, { anchor: "middle", size: 15, ls: 0 }));
});
// the line through the tree tops falls left to right
let d = "";
tops.forEach(([x, y], i) => (d += `${i ? "L" : "M"}${P(x, y - 6)}`));
det.push(path_(d));
lbl.push(mono(tx(0), top(TREES[0]) - 16, TREES[0].height.toFixed(2), { anchor: "middle", size: 14, ls: 0 }));
lbl.push(mono(tx(25), top(TREES[25]) - 16, TREES[25].height.toFixed(2), { anchor: "middle", size: 14, ls: 0 }));
lbl.push(mono(100, 128, "BELL HOLLOW: ITS 26 TREES, TALLEST FIRST", { size: 17, ls: 3 }));
lbl.push(note(1512, 128, "heights in the scene's own units", { anchor: "end", size: 21 }));

// ---------------------------------------------------------------- the staircase (keyed)
const Y = (m) => 892 - (m - 45) * 4.85;
const steps = [];
let s = "";
TREES.forEach((t, i) => {
  const m = midiOf(t.note), x = tx(i), y = Y(m);
  s += `${i ? "L" : "M"}${P(x - DX / 2, y)}L${P(x + DX / 2, y)}`;
  steps.push({ x, y, m });
});
const stepTexts = [];
// semitones climbed at each step of the first octave: 2, 3, 2, 2, 3
for (let i = 0; i < 5; i++) {
  const a = steps[i], b = steps[i + 1];
  stepTexts.push(mono(b.x, b.y + 19, `+${b.m - a.m}`, { anchor: "middle", size: 15, ls: 0 })); // under the tread it climbs to
}
TREES.forEach((t, i) => {
  if (!t.note.startsWith("A")) return;
  const hz = SCALE[i].hz;
  stepTexts.push(mono(tx(i), Y(midiOf(t.note)) - 12, `${Math.round(hz)} HZ`, { anchor: "middle", size: 13, ls: 0 }));
});
const stepsGroup = { tone: "main", w: 2.6, items: [path_(s)], texts: stepTexts };

// the pitch axis, quiet
con.push(line(96, Y(45), 96, Y(105)));
for (let m = 45; m <= 105; m += 12) con.push(line(90, Y(m), 102, Y(m)));
lbl.push(mono(108, Y(105) + 4, "PITCH", { size: 13, ls: 3 }));

// ---------------------------------------------------------------- the scale (keyed)
const scaleGroup = {
  tone: "main",
  w: 1.3,
  items: [line(160, 720, 640, 720)],
  texts: [
    mono(160, 640, "THE SCALE: D MAJOR PENTATONIC", { size: 16, ls: 3 }),
    ...["D", "E", "F♯", "A", "B"].map((n, i) => display([160, 218, 276, 366, 424][i], 694, n, { size: 44 })),
    mono(160, 748, "26 NOTES, A2 (110 HZ) TO A7 (3520 HZ)", { size: 14, ls: 1 }),
    mono(160, 774, "HZ = 440 × 2^((MIDI - 69) / 12)", { size: 14, ls: 1 }),
  ],
};

// ---------------------------------------------------------------- the tallest tree (keyed)
const t0 = { x: tx(0), y: top(TREES[0]) };
const tallGroup = {
  tone: "acc",
  w: 2.4,
  items: [circle(t0.x, t0.y + R, R + 9), path_(`M${P(t0.x + 22, t0.y + 4)}L${P(t0.x + 70, t0.y - 30)}L${P(t0.x + 120, t0.y - 30)}`)],
  texts: [note(t0.x + 128, t0.y - 24, "the tallest sings lowest: A2", { size: 24 })],
};

// ---------------------------------------------------------------- one accent per tree of the run
const groups = { tall: tallGroup, steps: stepsGroup, scale: scaleGroup };
for (let i = 0; i < 11; i++) {
  const t = TREES[i], x = tx(i), y = top(t), sy = Y(midiOf(t.note));
  groups[`n${i + 1}`] = {
    tone: "acc",
    w: 3.4,
    items: [line(x, GROUND, x, y + 2 * R), circle(x, y + R, R), line(x - DX / 2 + 3, sy, x + DX / 2 - 3, sy)],
  };
}

writePlate("height", "Taller trees sing lower: Bell Hollow's 26 trees by height, and the 26 notes they get", { con, main, det, acc, lbl });
appendKeyed("height", groups);
