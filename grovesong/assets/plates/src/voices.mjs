// voices: NINE VOICES. Grovesong's nine instruments as a table, one row per region, in the
// app's own order (the instrument list `ww`, .src/served/app.pretty.js:1 to :11). For each:
// what it is built from (oscillators, noise, a plucked string), how (the voice function,
// app.pretty.js:111 to :310), and the shape of its D4 as the app's own code makes it, dry
// (tools/envelopes.mjs, each row scaled to its own peak). The three ingredients are keyed
// groups (K-osc, K-noise, K-pluck) the scene draws on their words; each row has a keyed
// accent (K-r1 to K-r9) the scene lights when that row's note plays.
//
//   node assets/plates/src/voices.mjs

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { W, H, line, circle, path_, polyline, hatchCircle, register, mono, note, display, writePlate, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const ENV = JSON.parse(fs.readFileSync(path.resolve(here, "../../../tools/out/envelopes.json"), "utf8"));

const con = [], main = [], det = [], acc = [], lbl = [];

// [id, name, region, uses {o: oscillators, n: noise, p: plucked string}, how, line 2]
const ROWS = [
  ["bells", "Bells", "Bell Hollow", "o", "a sine, modulated by a sine at 3.5×,", "and partials at 2.002× and 3.003×"],
  ["handpan", "Handpan", "Handpan Heath", "on", "sines at 1×, 2.003×, 2.997×, 0.5×,", "and a tap of noise"],
  ["glass", "Glass", "Glass Glade", "o", "sines at 1×, 2.756×,", "5.404× and 8.933×"],
  ["kalimba", "Kalimba", "Kalimba Copse", "on", "a sine sliding down into pitch,", "sines at 3.02×, 6.1×, a noise click"],
  ["harp", "Harp", "Harp Hill", "p", "a plucked string: a burst of noise", "in a loop that softens as it repeats"],
  ["marimba", "Marimba", "Marimba Wood", "on", "sines at 1×, 1.004×, 3.93×, 9.2×,", "and a low knock of noise"],
  ["koto", "Koto", "Koto Grove", "pn", "a brighter, shorter plucked string,", "bent into pitch, and a tap of noise"],
  ["choir", "Choir", "Choir Crest", "o", "three detuned sawtooths, band-passed", "at 730, 1090, 2440 Hz, with vibrato"],
  ["flute", "Flute", "Flute Fen", "on", "sines at 1×, 2×, 3× with vibrato,", "and a breath of noise"],
];

const TOP = 150, RH = 70;
const X = { mark: 100, name: 136, o: 452, n: 522, p: 592, recipe: 642, env0: 1100, env1: 1544 };
const ENV_A = 25;

// ---------------------------------------------------------------- construction
// no registration marks: the plate is placed large, between the figure line and the captions
con.push(line(72, TOP - 6, 1552, TOP - 6));
for (let i = 1; i < ROWS.length; i++) con.push(line(72, TOP + i * RH - 1, 1552, TOP + i * RH - 1));
con.push(line(72, TOP + ROWS.length * RH - 1, 1552, TOP + ROWS.length * RH - 1));
for (const x of [X.o, X.n, X.p]) con.push(line(x, TOP + 4, x, TOP + ROWS.length * RH - 8));
// time axis under the shapes: 0 to 1.8 s
const AX = TOP + ROWS.length * RH + 14;
const tx = (s) => X.env0 + ((X.env1 - X.env0) * s) / 1.8;
con.push(line(X.env0, AX, X.env1, AX));
for (let s = 0; s <= 1.8001; s += 0.1) {
  const major = Math.abs(s - Math.round(s * 2) / 2) < 1e-6;
  con.push(line(tx(s), AX, tx(s), AX + (major ? 12 : 6)));
}

// ---------------------------------------------------------------- the rows
const groups = {};
ROWS.forEach(([id, name, region, uses, r1, r2], i) => {
  const y0 = TOP + i * RH, yc = y0 + 35;
  main.push(circle(X.mark, yc, 16));
  lbl.push(mono(X.mark, yc + 6, String(i + 1), { anchor: "middle", size: 17, ls: 0, weight: 600 }));
  lbl.push(display(X.name, y0 + 34, name, { size: 36 }));
  lbl.push(note(X.name + 2, y0 + 58, region, { size: 21 }));
  for (const k of ["o", "n", "p"]) if (!uses.includes(k)) det.push(circle(X[k], yc, 2));
  lbl.push(mono(X.recipe, y0 + 31, r1, { size: 19, ls: 0.2 }));
  lbl.push(mono(X.recipe, y0 + 56, r2, { size: 19, ls: 0.2 }));

  // the D4's shape: peak level per 10 ms, scaled to the row's own peak
  const v = ENV.voices[id];
  const env = v.env.map((e) => e / v.peak);
  const xs = env.map((_, k) => X.env0 + ((X.env1 - X.env0) * k) / (env.length - 1));
  const top = env.map((e, k) => [xs[k], yc - Math.max(0.6, e * ENV_A)]);
  const bot = env.map((e, k) => [xs[k], yc + Math.max(0.6, e * ENV_A)]);
  main.push(polyline(top));
  main.push(polyline(bot));
  let d = "";
  for (let k = 0; k < env.length; k += 2) if (env[k] * ENV_A > 1.5) d += `M${P(xs[k], yc - env[k] * ENV_A)}L${P(xs[k], yc + env[k] * ENV_A)}`;
  if (d) det.push(path_(d));
  det.push(line(X.env0, yc, X.env1, yc));

  // keyed accent for the listening beat: a ring on the number and the shape traced over
  groups[`r${i + 1}`] = { tone: "acc", w: 3, items: [circle(X.mark, yc, 23), polyline(top)] };
});

// ---------------------------------------------------------------- the three ingredients (keyed)
const HEAD = 104;
const glyph = {
  o: () => {
    let d = "";
    for (let k = 0; k <= 40; k++) d += `${k ? "L" : "M"}${P(X.o - 22 + k * 1.1, HEAD - Math.sin((k / 40) * Math.PI * 4) * 9)}`;
    return path_(d);
  },
  n: () => {
    const pts = [];
    for (let k = 0; k <= 16; k++) pts.push([X.n - 22 + k * 2.75, HEAD + (((k * 37) % 11) / 11 - 0.5) * 20]);
    return polyline(pts);
  },
  p: () => path_(`M${P(X.p - 24, HEAD)}L${P(X.p - 4, HEAD + 9)}L${P(X.p + 24, HEAD)}`) + circle(X.p - 24, HEAD, 2.5) + circle(X.p + 24, HEAD, 2.5),
};
const NAMES = { o: "OSC", n: "NOISE", p: "PLUCK" };
for (const k of ["o", "n", "p"]) {
  const items = [glyph[k]()];
  ROWS.forEach(([, , , uses], i) => {
    if (!uses.includes(k)) return;
    const yc = TOP + i * RH + 35;
    items.push(circle(X[k], yc, 9.5));
    items.push(hatchCircle(X[k], yc, 9.5, 4.2, -45));
  });
  groups[{ o: "osc", n: "noise", p: "pluck" }[k]] = { tone: "acc", w: 2.4, items, texts: [mono(X[k], 78, NAMES[k], { anchor: "middle", size: 15, ls: 2 })] };
}

// ---------------------------------------------------------------- labels
lbl.push(mono(X.name, 128, "VOICE · WHERE", { size: 16, ls: 3 }));
lbl.push(mono(X.recipe, 128, "HOW IT IS BUILT", { size: 16, ls: 3 }));
lbl.push(mono(X.env0, 128, "ITS D4, DRY", { size: 16, ls: 3 }));
lbl.push(mono(X.env1, 128, "293.66 HZ", { anchor: "end", size: 16, ls: 3 }));
for (const s of [0, 0.5, 1, 1.5]) lbl.push(mono(tx(s), AX + 32, s === 0 ? "0" : `${s.toFixed(1)} S`, { anchor: "middle", size: 15, ls: 1 }));
lbl.push(note(X.recipe, AX + 32, "no recordings: computed as you play", { size: 22 }));

writePlate("voices", "Nine voices: what each instrument is built from, and the shape of its D4", { con, main, det, acc, lbl });
appendKeyed("voices", groups);
