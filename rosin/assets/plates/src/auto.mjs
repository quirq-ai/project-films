// auto: SCORE TO STRINGS (FIG. 8). What Auto does with a Four Seasons movement, from the
// served bundle (FACTS.md, "Auto"): before playback BE() gives every solo note a string and a
// finger with the same rules as a touch (here the first notes of Spring I, worked with the
// app's own code, and its totals: 820 notes, 513 in first position); while it plays, a timer
// every 25 ms books each note due in the next 0.15 s on the audio clock and lights its string
// and finger when it sounds; the orchestra's four parts (one file, loaded the first time a
// season plays) are panned left to right around the solo violin, which stays in the centre.
//
// Keyed groups the scene draws on its words: K-score ("solo"), K-fing ("string", "finger"),
// K-clock ("playback"), K-parts ("four orchestra parts"), K-pan ("left to right").
//
//   node assets/plates/src/auto.mjs

import { W, line, circle, rect, path_, register, mono, note, arrow, ticks, P, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];

// ---------------------------------------------------------------- construction
for (const [x, y] of [[40, 40], [W - 40, 40], [40, 960], [W - 40, 960]]) con.push(register(x, y, 14));
const panel = (x, y, w, h) => path_(`M${P(x, y + 24)}L${P(x, y)}L${P(x + 24, y)}M${P(x + w - 24, y)}L${P(x + w, y)}L${P(x + w, y + 24)}M${P(x, y + h - 24)}L${P(x, y + h)}L${P(x + 24, y + h)}M${P(x + w - 24, y + h)}L${P(x + w, y + h)}L${P(x + w, y + h - 24)}`);
con.push(panel(60, 110, 700, 420));
con.push(panel(820, 110, 720, 420));
con.push(line(60, 576, 1540, 576));
con.push(ticks(60, 576, 1540, 576, 74, 5, 5, 1));
lbl.push(mono(92, 156, "BEFORE IT PLAYS: EVERY NOTE FINGERED", { size: 19, ls: 3 }));
lbl.push(mono(852, 156, "WHILE IT PLAYS: BOOKED JUST AHEAD", { size: 19, ls: 3 }));
lbl.push(mono(800, 622, "THE ORCHESTRA, LEFT TO RIGHT", { anchor: "middle", size: 19, ls: 3 }));

writePlate("auto", "Score to strings: every solo note fingered before playback, notes booked 0.15 s ahead, four orchestra parts panned around the solo", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed parts
const groups = {};
const COL = [92, 210, 340, 470];
const ROWS = [
  ["0", "E5", "E", "OPEN"],
  ["0.5", "G#5", "E", "2, HIGH"],
  ["2", "F#5", "E", "1"],
  ["2.25", "E5", "E", "OPEN"],
  ["2.5", "B5", "E", "4"],
  ["4.25", "A5", "E", "3"],
];

// K-score: the movement and its first notes (beat, note)
{
  const items = [];
  items.push(note(92, 200, "Spring, I. Allegro: six of its first solo notes", { size: 26 }));
  items.push(mono(COL[0], 244, "BEAT", { size: 15, ls: 2 }));
  items.push(mono(COL[1], 244, "NOTE", { size: 15, ls: 2 }));
  items.push(`<g stroke-width="1.4">${line(92, 256, 728, 256)}</g>`);
  ROWS.forEach((r, i) => {
    const y = 286 + i * 32;
    items.push(mono(COL[0], y, r[0], { size: 18, ls: 1 }));
    items.push(mono(COL[1], y, r[1], { size: 18, ls: 1 }));
  });
  groups.score = { w: 1.6, items };
}

// K-fing: the string and finger each gets, and the movement's totals
{
  const items = [];
  items.push(mono(COL[2], 244, "STRING", { size: 15, ls: 2 }));
  items.push(mono(COL[3], 244, "FINGER", { size: 15, ls: 2 }));
  ROWS.forEach((r, i) => {
    const y = 286 + i * 32;
    items.push(mono(COL[2], y, r[2], { size: 18, ls: 1 }));
    items.push(mono(COL[3], y, r[3], { size: 18, ls: 1 }));
  });
  items.push(`<g stroke-width="1.4">${line(92, 470, 728, 470)}</g>`);
  items.push(mono(92, 496, "820 NOTES IN ALL: 513 IN FIRST POSITION, 102 OPEN,", { size: 15, ls: 1 }));
  items.push(mono(92, 520, "86 IN THIRD, 107 IN FIFTH, 12 IN SEVENTH", { size: 15, ls: 1 }));
  groups.fing = { w: 1.6, items };
}

// K-clock: every 25 ms, book the notes due in the next 0.15 s
{
  const items = [];
  const X0 = 880, NOW = 940, PX = 1000; // px per second
  const Y = 330;
  const x = (t) => NOW + t * PX;
  items.push(`<g stroke-width="2">${line(X0, Y, 1500, Y)}${arrow(1480, Y, 1508, Y, 10)}</g>`);
  items.push(mono(1508, Y + 32, "TIME", { anchor: "end", size: 15, ls: 2 }));
  // the timer's checks every 25 ms
  let d = "";
  for (let t = -0.05; t <= 0.15001; t += 0.025) d += `M${P(x(t), Y - 64)}L${P(x(t), Y - 50)}`;
  items.push(`<g stroke-width="1.6">${path_(d)}</g>`);
  items.push(mono(x(0.15) + 18, Y - 51, "A CHECK EVERY 25 MS", { size: 15, ls: 1 }));
  // now and the window
  items.push(`<g stroke-width="2.6">${line(NOW, Y - 40, NOW, Y + 40)}</g>`);
  items.push(mono(NOW, Y - 80, "NOW", { anchor: "middle", size: 15, ls: 2 }));
  items.push(`<g stroke-width="1.6">${path_(`M${P(NOW, Y - 30)}L${P(x(0.15), Y - 30)}L${P(x(0.15), Y + 30)}L${P(NOW, Y + 30)}`)}</g>`);
  items.push(mono(x(0.075), Y + 62, "NEXT 0.15 S: BOOKED", { anchor: "middle", size: 15, ls: 1 }));
  // notes: one inside the window (booked, solid), two still to come
  const nb = (t, solid) => `<g stroke-width="2.2">${rect(x(t), Y - 9, 104, 18, 3)}</g>${solid ? `<g stroke-width="1">${path_(`M${P(x(t) + 6, Y)}L${P(x(t) + 98, Y)}M${P(x(t) + 6, Y - 4)}L${P(x(t) + 98, Y - 4)}M${P(x(t) + 6, Y + 4)}L${P(x(t) + 98, Y + 4)}`)}</g>` : ""}`;
  items.push(nb(0.06, true), nb(0.321, false));
  items.push(mono(852, 430, "EACH BOOKED NOTE STARTS AND STOPS ON", { size: 15, ls: 1 }));
  items.push(mono(852, 454, "THE AUDIO CLOCK; ITS STRING AND FINGER", { size: 15, ls: 1 }));
  items.push(mono(852, 478, "LIGHT UP THE MOMENT IT SOUNDS.", { size: 15, ls: 1 }));
  groups.clock = { w: 2, items };
}

// the stage: pan -1 (left) to +1 (right)
const SX = (pan) => 800 + pan * 640;
const SY = 716;

// K-parts: the four parts and the solo
const PARTS = [
  [-0.45, "VIOLIN I", "705"],
  [-0.2, "VIOLIN II", "697"],
  [0, "SOLO", "820"],
  [0.2, "VIOLA", "450"],
  [0.45, "CELLO", "501"],
];
{
  const items = [];
  for (const [pan, name, n] of PARTS) {
    const x = SX(pan);
    items.push(`<g stroke-width="${name === "SOLO" ? 3 : 2.2}">${circle(x, SY, name === "SOLO" ? 15 : 11)}</g>`);
    items.push(mono(x, SY - 34, name, { anchor: "middle", size: 16, ls: 1.5 }));
    items.push(mono(x, SY + 44, `${n} NOTES`, { anchor: "middle", size: 15, ls: 1 }));
  }
  items.push(mono(92, 826, "EACH PART NOTE: TWO SAWTOOTHS 12 CENTS APART, THROUGH A LOWPASS.", { size: 15, ls: 1 }));
  items.push(mono(92, 850, "ALL 19,900 PART NOTES ARE ONE 233 KB FILE, LOADED THE FIRST TIME A SEASON PLAYS.", { size: 15, ls: 1 }));
  groups.parts = { w: 2, items };
}

// K-pan: the left to right axis and each part's pan
{
  const items = [];
  items.push(`<g stroke-width="1.6">${line(SX(-1), SY, SX(1), SY)}</g>`);
  let d = "";
  for (const p of [-1, -0.5, 0, 0.5, 1]) d += `M${P(SX(p), SY - 8)}L${P(SX(p), SY + 8)}`;
  items.push(`<g stroke-width="1.6">${path_(d)}</g>`);
  items.push(mono(SX(-1), SY + 44, "LEFT", { anchor: "middle", size: 15, ls: 3 }));
  items.push(mono(SX(1), SY + 44, "RIGHT", { anchor: "middle", size: 15, ls: 3 }));
  for (const [pan] of PARTS) items.push(mono(SX(pan), SY + 70, pan === 0 ? "0" : (pan > 0 ? "+" : "") + pan.toFixed(2), { anchor: "middle", size: 15, ls: 1 }));
  groups.pan = { w: 1.6, items };
}

appendKeyed("auto", groups);
