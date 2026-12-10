// tone: HOW A NOTE IS MADE (FIG. 6). Rosin's synth, from its own code in the served bundle
// (FACTS.md, "How a note is made"): no recordings; each string is a voice of two sawtooth
// oscillators (the second 5 cents sharp, at 0.35), a lowpass the code calls tone, a level, and
// a shared body of seven filters (highpass 190 Hz; peaks at 285, 470, 560 and 2,700 Hz; a dip
// at 1,500; lowpass 6 kHz), then 0.85 dry plus a 2.6 s reverb at 0.32, and a compressor. The
// body's curve is computed here with the Web Audio biquad formulas at 48 kHz. Bowing sets a
// vibrato (5.6 to 6 Hz by string, up to 16 cents, from 0.2 s) and a bandpassed noise at 2,800 Hz; a pluck
// jumps to 1.5 times the level in 2 ms and dies away with a time constant of 0.32 + 120 / f
// seconds (0.52 s for the D5 in the film), its tone falling from 14 to 2.2 times the note.
//
// Keyed groups the scene draws on its words: K-saw ("two sawtooth"), K-chain ("through
// filters"), K-body ("body"), K-bow ("Bowing", "vibrato"), K-pluck (after "noise").
//
//   node assets/plates/src/tone.mjs

import { W, line, circle, rect, path_, polyline, register, mono, note, arrow, hatch, ticks, P, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];

// ---------------------------------------------------------------- the body's response
const FS = 48000;
const BODY = [["highpass", 190, 0.7, 0], ["peaking", 285, 3, 6], ["peaking", 470, 2.4, 4], ["peaking", 560, 2.4, 3], ["peaking", 1500, 1.2, -4], ["peaking", 2700, 1.1, 6], ["lowpass", 6000, 0.6, 0]];
function coeffs([type, f0, Q, G]) {
  const w0 = (2 * Math.PI * f0) / FS, cw = Math.cos(w0), sw = Math.sin(w0);
  const A = 10 ** (G / 40), aQ = sw / (2 * Q), aQdB = sw / (2 * 10 ** (Q / 20));
  if (type === "lowpass") return [[(1 - cw) / 2, 1 - cw, (1 - cw) / 2], [1 + aQdB, -2 * cw, 1 - aQdB]];
  if (type === "highpass") return [[(1 + cw) / 2, -(1 + cw), (1 + cw) / 2], [1 + aQdB, -2 * cw, 1 - aQdB]];
  return [[1 + aQ * A, -2 * cw, 1 - aQ * A], [1 + aQ / A, -2 * cw, 1 - aQ / A]];
}
const CO = BODY.map(coeffs);
function db(f) {
  const w = (2 * Math.PI * f) / FS;
  let mag = 1;
  for (const [b, a] of CO) {
    const z = (c) => {
      const re = c[0] + c[1] * Math.cos(-w) + c[2] * Math.cos(-2 * w);
      const im = c[1] * Math.sin(-w) + c[2] * Math.sin(-2 * w);
      return Math.hypot(re, im);
    };
    mag *= z(b) / z(a);
  }
  return 20 * Math.log10(mag);
}

// ---------------------------------------------------------------- construction
for (const [x, y] of [[40, 40], [W - 40, 40], [40, 960], [W - 40, 960]]) con.push(register(x, y, 14));
con.push(line(60, 382, 1540, 382));
con.push(ticks(60, 382, 1540, 382, 74, 5, 5, 1));
lbl.push(mono(100, 128, "ONE STRING'S VOICE, BUILT IN THE BROWSER", { size: 19, ls: 3 }));

// panel frames (bottom row)
const panel = (x, y, w, h) => path_(`M${P(x, y + 24)}L${P(x, y)}L${P(x + 24, y)}M${P(x + w - 24, y)}L${P(x + w, y)}L${P(x + w, y + 24)}M${P(x, y + h - 24)}L${P(x, y + h)}L${P(x + 24, y + h)}M${P(x + w - 24, y + h)}L${P(x + w, y + h)}L${P(x + w, y + h - 24)}`);
con.push(panel(60, 420, 720, 440));
con.push(panel(840, 420, 700, 440));

writePlate("tone", "How a note is made: two sawtooth waves, a tone filter, a level, the body's seven filters, a room; bow and pluck", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed parts
const groups = {};
const CY = 250; // the chain's centre line
const box = (x, w, top, bottom, glyph = "") => [
  `<g stroke-width="2.4">${rect(x, CY - 34, w, 68, 6)}</g>${glyph}`,
  mono(x + w / 2, CY - 46, top, { anchor: "middle", size: 18, ls: 3 }),
  ...(bottom ? [mono(x + w / 2, CY + 62, bottom, { anchor: "middle", size: 15, ls: 1 })] : []),
];

// K-saw: two sawtooth oscillators, the second 5 cents sharp at 0.35
{
  const saw = (x, y, w, h, n) => {
    const pts = [];
    for (let i = 0; i < n; i++) {
      const x0 = x + (i * w) / n, x1 = x + ((i + 1) * w) / n;
      pts.push([x0, y + h], [x1, y], [x1, y + h]);
    }
    return polyline(pts);
  };
  groups.saw = {
    w: 2.2,
    items: [
      `<g stroke-width="2.4">${rect(100, 176, 150, 50, 6)}${rect(100, 276, 150, 50, 6)}</g>`,
      `<g stroke-width="2">${saw(114, 186, 122, 30, 4)}${saw(114, 290, 122, 22, 4)}</g>`,
      mono(100, 164, "SAWTOOTH AT THE NOTE", { size: 16, ls: 1.5 }),
      mono(100, 352, "SAWTOOTH, +5 CENTS, × 0.35", { size: 16, ls: 1.5 }),
      `<g stroke-width="2">${path_(`M${P(250, 201)}L${P(282, 201)}L${P(282, 238)}M${P(250, 301)}L${P(282, 301)}L${P(282, 262)}`)}${arrow(282, CY, 318, CY, 10)}</g>`,
    ],
  };
}

// K-chain: tone, level, body, room, compressor, out
{
  const items = [];
  // lowpass glyph
  const lp = (x) => `<g stroke-width="1.8">${path_(`M${P(x + 14, CY - 6)}L${P(x + 64, CY - 6)}C${P(x + 84, CY - 6)} ${P(x + 92, CY + 6)} ${P(x + 106, CY + 22)}`)}</g>`;
  items.push(...box(320, 120, "TONE", "LOWPASS", lp(320)));
  items.push(`<g stroke-width="2">${arrow(440, CY, 486, CY, 10)}</g>`);
  // level glyph: a fader
  items.push(...box(488, 110, "LEVEL", "", `<g stroke-width="1.8">${path_(`M${P(510, CY + 16)}L${P(576, CY - 16)}L${P(576, CY + 16)}Z`)}</g>`));
  items.push(`<g stroke-width="2">${arrow(598, CY, 644, CY, 10)}</g>`);
  // body: a small copy of its curve
  const mini = [];
  for (let i = 0; i <= 60; i++) {
    const f = 100 * 100 ** (i / 60);
    mini.push([660 + (i / 60) * 168, CY + 4 - Math.max(-30, Math.min(14, db(f))) * 1.6]);
  }
  items.push(...box(646, 196, "BODY", "7 FILTERS, SHARED", `<g stroke-width="1.8">${polyline(mini)}</g>`));
  items.push(`<g stroke-width="2">${arrow(842, CY, 888, CY, 10)}</g>`);
  // room: dry and reverb
  items.push(...box(890, 190, "ROOM", "0.85 DRY + REVERB", `<g stroke-width="1.6">${path_(`M${P(906, CY)}L${P(920, CY - 20)}L${P(934, CY)}`)}${polyline(Array.from({ length: 24 }, (_, i) => [940 + i * 5.6, CY + (i % 2 ? 1 : -1) * 18 * Math.exp(-i / 9)]))}</g>`));
  items.push(mono(985, CY + 82, "2.6 S, AT 0.32", { anchor: "middle", size: 15, ls: 1 }));
  items.push(`<g stroke-width="2">${arrow(1080, CY, 1126, CY, 10)}</g>`);
  items.push(...box(1128, 190, "COMPRESSOR", "ABOVE -10 DB, 6 : 1", `<g stroke-width="1.8">${path_(`M${P(1150, CY + 22)}L${P(1218, CY - 10)}L${P(1296, CY - 18)}`)}</g>`));
  items.push(`<g stroke-width="2">${arrow(1318, CY, 1364, CY, 10)}</g>`);
  // speaker
  items.push(`<g stroke-width="2.4">${path_(`M${P(1370, CY - 14)}L${P(1390, CY - 14)}L${P(1414, CY - 34)}L${P(1414, CY + 34)}L${P(1390, CY + 14)}L${P(1370, CY + 14)}Z`)}</g><g stroke-width="1.8">${path_(`M${P(1432, CY - 18)}Q${P(1446, CY)} ${P(1432, CY + 18)}M${P(1450, CY - 30)}Q${P(1472, CY)} ${P(1450, CY + 30)}`)}</g>`);
  groups.chain = { w: 2.4, items };
}

// K-body: the body's response, 100 Hz to 10 kHz
{
  const items = [];
  const X0 = 140, X1 = 740, Y0 = 640, S = 9; // 0 dB line, px per dB
  const fx = (f) => X0 + ((Math.log10(f) - 2) / 2) * (X1 - X0);
  const pts = [];
  for (let i = 0; i <= 240; i++) {
    const f = 100 * 100 ** (i / 240);
    pts.push([fx(f), Y0 - Math.max(-22, db(f)) * S]);
  }
  items.push(mono(100, 462, "THE BODY: SEVEN FILTERS IN A ROW", { size: 19, ls: 3 }));
  items.push(`<g stroke-width="1.2" stroke-dasharray="3 6">${line(X0, Y0, X1, Y0)}</g>`);
  items.push(mono(X0 - 12, Y0 + 6, "0 DB", { anchor: "end", size: 15, ls: 1 }));
  let g = "";
  for (const f of [100, 1000, 10000]) g += `M${P(fx(f), 812)}L${P(fx(f), 824)}`;
  for (const f of [200, 300, 500, 2000, 3000, 5000]) g += `M${P(fx(f), 816)}L${P(fx(f), 824)}`;
  items.push(`<g stroke-width="1.2">${line(X0, 824, X1, 824)}${path_(g)}</g>`);
  for (const [f, s] of [[100, "100 HZ"], [1000, "1 KHZ"], [10000, "10 KHZ"]]) items.push(mono(fx(f), 846, s, { anchor: "middle", size: 15, ls: 1 }));
  items.push(`<g stroke-width="3">${polyline(pts)}</g>`);
  const tag = (f, s, dy) => mono(fx(f), Y0 - db(f) * S + dy, s, { anchor: "middle", size: 15, ls: 0.5 });
  items.push(tag(285, "285", -14), tag(530, "470 560", -14), tag(1500, "1,500", 26), tag(2700, "2,700", -14));
  items.push(mono(fx(150), 786, "HIGHPASS 190", { anchor: "middle", size: 15, ls: 0.5 }));
  items.push(mono(fx(7400), 786, "LOWPASS 6,000", { anchor: "middle", size: 15, ls: 0.5 }));
  groups.body = { w: 3, items };
}

// time axis for the two envelopes
const TX0 = 900, TS = 360; // px per second
const tx = (t) => TX0 + t * TS;
const env = (f, base, h, t1) => {
  const pts = [];
  for (let i = 0; i <= 320; i++) {
    const t = (i / 320) * t1;
    pts.push([tx(t), base - f(t) * h]);
  }
  return polyline(pts);
};

// K-bow: vibrato and noise into the voice; the bowed level
{
  const items = [];
  const base = 600, h = 52, rel = 1.15;
  const L = (t) => (t < rel ? 1 - Math.exp(-t / 0.04) : (1 - Math.exp(-rel / 0.04)) * Math.exp(-(t - rel) / 0.07));
  items.push(mono(870, 462, "BOW", { size: 19, ls: 3 }));
  items.push(mono(970, 462, "SWELLS, HOLDS, STOPS WHEN YOU LET GO", { size: 15, ls: 1 }));
  items.push(`<g stroke-width="1.2">${line(TX0, base, tx(1.6), base)}${line(TX0, base, TX0, base - 110)}</g>`);
  items.push(`<g stroke-width="3">${env(L, base, h, 1.6)}</g>`);
  // vibrato from 0.2 s: a wavy band over the held level
  const vib = [];
  for (let i = 0; i <= 160; i++) {
    const t = 0.2 + (i / 160) * (rel - 0.2);
    const a = 1 - Math.exp(-(t - 0.2) / 0.22);
    vib.push([tx(t), base - h - 18 - Math.sin(t * 2 * Math.PI * 5.6) * 7 * a]);
  }
  items.push(`<g stroke-width="1.8">${polyline(vib)}</g>`);
  items.push(mono(tx(0.68), base - h - 40, "VIBRATO 5.6 TO 6 HZ, FROM 0.2 S", { anchor: "middle", size: 15, ls: 1 }));
  items.push(`<g stroke-width="1">${hatch(TX0 + 2, base - 46, 30, 44, 6, -45)}</g>`);
  items.push(mono(TX0 + 40, base - 12, "NOISE", { size: 15, ls: 1 }));
  items.push(mono(tx(rel), base + 24, "LET GO", { anchor: "middle", size: 15, ls: 1 }));
  items.push(`<g stroke-width="1.2" stroke-dasharray="3 5">${line(tx(rel), base - h - 4, tx(rel), base + 6)}</g>`);
  // into the chain: the LFO to the saws, the noise to the level
  items.push(`<g stroke-width="1.6" stroke-dasharray="5 6">${path_(`M${P(78, 251)}L${P(64, 251)}`)}</g>`);
  items.push(`<g stroke-width="2">${circle(70, 251, 16)}${path_(`M${P(60, 251)}Q${P(65, 241)} ${P(70, 251)}T${P(80, 251)}`)}</g>`);
  items.push(`<g stroke-width="1.6">${arrow(86, 251, 98, 214, 8)}${arrow(86, 251, 98, 288, 8)}</g>`);
  items.push(`<g stroke-width="2">${rect(508, 324, 70, 36, 5)}</g><g stroke-width="1">${hatch(512, 328, 62, 28, 6, -45)}</g>`);
  items.push(`<g stroke-width="1.6">${arrow(543, 324, 543, 288, 8)}</g>`);
  items.push(mono(590, 348, "NOISE, 2,800 HZ", { size: 15, ls: 1 }));
  groups.bow = { w: 2.6, items };
}

// K-pluck: the plucked level and its falling tone
{
  const items = [];
  const base = 820, h = 52, tc = 0.32 + 120 / 587.33;
  const L = (t) => (t < 0.02 ? 1.5 * (1 - Math.exp(-t / 0.002)) : 1.5 * Math.exp(-(t - 0.02) / tc));
  items.push(mono(870, 672, "PLUCK", { size: 19, ls: 3 }));
  items.push(mono(1000, 672, "JUMPS UP, THEN DIES AWAY BY ITSELF", { size: 15, ls: 1 }));
  items.push(`<g stroke-width="1.2">${line(TX0, base, tx(1.6), base)}${line(TX0, base, TX0, base - 110)}</g>`);
  items.push(`<g stroke-width="3">${env(L, base, h, 1.6)}</g>`);
  items.push(mono(tx(0.05), base - 1.5 * h - 12, "× 1.5 IN 2 MS", { size: 15, ls: 1 }));
  items.push(mono(tx(0.55), base - 82, "FADES: 0.32 + 120 / PITCH SECONDS", { size: 15, ls: 1 }));
  items.push(mono(tx(0.55), base - 60, "TONE FALLS FROM 14 × TO 2.2 × THE NOTE", { size: 15, ls: 1 }));
  for (const [t, s] of [[0, "0"], [0.5, "0.5"], [1, "1"], [1.5, "1.5 S"]]) items.push(mono(tx(t), base + 24, s, { anchor: "middle", size: 15, ls: 1 }));
  groups.pluck = { w: 2.6, items };
}

appendKeyed("tone", groups);
