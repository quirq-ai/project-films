// stage: ONE CONTINUOUS SHOT. How the site stages its glass (README.md:35-43, and in the
// clone components/scroll-runtime.tsx:78-93, components/stage/choreography.ts:87-109,
// components/stage/choreo-tree.ts:45-60 and :118-228): every section registers as a beat;
// the viewport's centre turns the scroll into a fractional beat (the README's example, 1.42);
// one glass ribbon that never unmounts is re-staged from it (components/stage-page.tsx: "re-
// staged by scroll rather than swapped out between sections"). The channels are F11's, beside
// the recording. The pose names are the tree's leaves in order (hero, consumption, delivery,
// ledger, invite). Keyed: K-beats (the beat numbers and poses), K-eye (the viewport, the
// readout and its arrow to the ribbon) and K-ribbon (the accent).
//
//   node assets/plates/src/stage.mjs

import { line, circle, rect, path_, ticks, mono, note, display, writePlate, P, arrow, writing, r1 } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const SX = 170, SW = 300, SY = (i) => 150 + i * 136, SH = 124;
const POSES = ["hero", "consumption", "delivery", "ledger", "invite"];
const EYE = SY(1) + SH / 2 + 0.42 * 136; // between the centres of beats 1 and 2

// ---------------------------------------------------------------- construction
con.push(line(120, 118, 1480, 118));
con.push(ticks(120, 118, 1480, 118, 68, 6, 5, 1));
con.push(line(SX + SW / 2, 130, SX + SW / 2, SY(4) + SH + 12));

// ---------------------------------------------------------------- the page: five sections
for (let i = 0; i < 5; i++) {
  main.push(rect(SX, SY(i), SW, SH, 10));
  det.push(writing(SX + 22, SY(i) + 56, SW - 44, 3, 20, i + 2));
}
lbl.push(mono(SX + SW / 2, 104, "THE PAGE, SCROLLED", { anchor: "middle", size: 15, ls: 3 }));

// ---------------------------------------------------------------- the source
lbl.push(mono(800, 848, "AFTER README.md, ONE CONTINUOUS SHOT · THE SAMPLER IS components/stage/choreography.ts", { anchor: "middle", size: 14, ls: 1 }));

writePlate("stage", "One continuous shot: sections are beats, scroll is a fractional beat, one ribbon", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed parts
const beats = [];
for (let i = 0; i < 5; i++) {
  beats.push(mono(SX + 20, SY(i) + 30, `BEAT ${i}`, { size: 16, ls: 3 }));
  beats.push(note(SX + SW + 18, SY(i) + 70, POSES[i], { size: 24 }));
}
const eye = [
  rect(SX - 18, EYE - 68, SW + 36, 136, 6),
  mono(SX - 26, EYE + 5, "VIEWPORT", { anchor: "end", size: 14, ls: 2 }),
  circle(SX + SW + 18, EYE, 5),
  arrow(SX + SW + 18, EYE, 628, EYE, 12),
  rect(640, EYE - 52, 200, 104, 12),
  mono(740, EYE - 64, "FRACTIONAL BEAT", { anchor: "middle", size: 15, ls: 3 }),
  display(740, EYE + 24, "1.42", { anchor: "middle", size: 66 }),
  arrow(852, EYE, 948, EYE, 12),
];
// the ribbon: a loop whose two edges trade places twice, engraved with short rungs
const CX = 1215, CY = 400, A = 250, B = 92, Hh = 40, N = 180;
const edge = (s) => {
  let d = "";
  for (let k = 0; k <= N; k++) {
    const u = (k / N) * Math.PI * 2;
    const x = CX + A * Math.cos(u), y = CY + B * Math.sin(u) + s * Hh * Math.cos(2 * u);
    d += `${k ? "L" : "M"}${P(x, y)}`;
  }
  return path_(d);
};
let rungs = "";
for (let k = 0; k < 56; k++) {
  const u = (k / 56) * Math.PI * 2;
  const x = CX + A * Math.cos(u), y = CY + B * Math.sin(u);
  const h = Hh * Math.cos(2 * u);
  if (Math.abs(h) > 6) rungs += `M${P(x, y - h)}L${P(x, y + h)}`;
}
const ribbon = [
  edge(1), edge(-1), path_(rungs),
  mono(CX, 566, "ONE GLASS RIBBON, NEVER UNMOUNTED", { anchor: "middle", size: 17, ls: 3 }),
  note(CX, 610, "re-staged by scroll, never swapped out", { anchor: "middle", size: 26 }),
];
appendKeyed("stage", {
  beats: { w: 2.2, items: beats },
  eye: { w: 2.6, items: eye },
  ribbon: { w: 3.0, items: ribbon },
});
