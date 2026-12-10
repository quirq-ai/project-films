// beat: ONE NOTE PER BEAT. The composer (app.pretty.js:4175 to :4283): a song of up to 32
// trees (DT) saved in the browser as tree ids and a tempo (key grovesong.song.v1); playing
// books each note on the audio clock while it is less than 0.15 s ahead (OT), checked every
// 25 ms, one beat (60 / bpm) apart, at velocity 0.85, and loops (index % length). The song is
// the one made in the live session: trees 142, 121, 135, 133, 18 at 96 bpm (D4 F♯4 A4 E4 D5).
// Keyed groups: K-beat (beat ticks and the 0.625 s dimension), K-now (the playhead with its
// 0.15 s window, moved by the scene), K-timer (the 25 ms checks), K-loop (back to the first
// tree), K-b1 to K-b5 (a ring per note, flashed as it sounds).
//
//   node assets/plates/src/beat.mjs

import { line, circle, rect, path_, register, mono, note, display, writePlate, P, W, H, hatch, arrowHead, dimLine } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const SONG = [
  { id: 142, note: "D4", voice: "KALIMBA" },
  { id: 121, note: "F♯4", voice: "KALIMBA" },
  { id: 135, note: "A4", voice: "HANDPAN" },
  { id: 133, note: "E4", voice: "HANDPAN" },
  { id: 18, note: "D5", voice: "BELLS" },
];

const con = [], main = [], det = [], acc = [], lbl = [];
// no registration marks: the plate is placed large, between the figure line and the captions

// ---------------------------------------------------------------- the song: 32 slots
lbl.push(mono(100, 116, "THE SONG: UP TO 32 TREES, IN THE ORDER TAPPED", { size: 17, ls: 3 }));
const SX = (j) => 120 + j * 44, SY = 180;
const slots = []; // drawn after the timeline, whose notes are heard from the first second
for (let j = 0; j < 32; j++) {
  if (j < SONG.length) {
    slots.push(rect(SX(j) - 18, SY - 18, 36, 36, 6));
    lbl.push(mono(SX(j), SY + 5, SONG[j].note, { anchor: "middle", size: 13, ls: 0, weight: 600 }));
  } else det.push(rect(SX(j) - 18, SY - 18, 36, 36, 6));
}
lbl.push(mono(SX(31) + 18, SY + 44, "32", { anchor: "end", size: 13, ls: 0 }));
lbl.push(mono(100, 292, "SAVED IN THE BROWSER AS TREE IDS 142, 121, 135, 133, 18 AND 96 BPM", { size: 14, ls: 1 }));

// back to the first tree after the last (keyed)
const loopD = `M${P(SX(4), SY + 22)}C${P(SX(4), SY + 74)} ${P(SX(0), SY + 74)} ${P(SX(0), SY + 24)}`;
const loopGroup = {
  tone: "acc",
  w: 2.4,
  items: [path_(loopD + arrowHead(SX(0), SY + 24, -Math.PI / 2, 10))],
  texts: [note(SX(4) + 30, SY + 66, "then back to the first, until you stop", { size: 22 })],
};

// ---------------------------------------------------------------- one turn of the song in time
const BX = (b) => 200 + b * 250; // 0.625 s per beat, 400 units a second
const AX = 560, NY = 466;
main.push(line(160, AX, 1500, AX));
SONG.forEach((s, b) => {
  main.push(circle(BX(b), NY, 30));
  lbl.push(display(BX(b), NY + 12, s.note, { anchor: "middle", size: 32 }));
  lbl.push(mono(BX(b), NY + 58, `${s.voice} · ${s.id}`, { anchor: "middle", size: 13, ls: 1 }));
  con.push(line(BX(b), NY + 30, BX(b), AX));
});
main.push(...slots);
// the sixth beat is the first tree again
det.push(circle(BX(5), NY, 30));
lbl.push(display(BX(5), NY + 12, "D4", { anchor: "middle", size: 32 }));
lbl.push(mono(BX(5), NY + 58, "AGAIN", { anchor: "middle", size: 13, ls: 2 }));
con.push(line(BX(5), NY + 30, BX(5), AX));

// beats (keyed): ticks, times, and one beat's length
const beatItems = [], beatTexts = [];
const T = ["0", "0.625", "1.25", "1.875", "2.5", "3.125 S"];
for (let b = 0; b <= 5; b++) {
  beatItems.push(line(BX(b), AX - 14, BX(b), AX + 14));
  beatTexts.push(mono(BX(b), AX + 40, T[b], { anchor: "middle", size: 14, ls: 0 }));
}
beatItems.push(...dimLine(BX(0), 742, BX(1), 742).split("\n"));
beatTexts.push(mono((BX(0) + BX(1)) / 2, 776, "ONE BEAT = 60 / 96 = 0.625 S", { anchor: "middle", size: 14, ls: 1 }));
const beatGroup = { tone: "main", w: 2.2, items: beatItems, texts: beatTexts };

// the 25 ms checks (keyed)
let ticks = "";
for (let x = BX(0); x <= BX(5) + 0.1; x += 10) ticks += `M${P(x, 660)}L${P(x, 670)}`;
const timerGroup = {
  tone: "det",
  w: 1.1,
  items: [path_(ticks)],
  texts: [mono(BX(5), 700, "A TIMER CHECKS EVERY 25 MS", { anchor: "end", size: 13, ls: 2 })],
};

// the playhead and its 0.15 s window, drawn at time 0; the scene moves it (keyed)
const WIN = 0.15 * 400;
const nowGroup = {
  tone: "acc",
  w: 2.6,
  items: [line(BX(0), 400, BX(0), 640), rect(BX(0), 420, WIN, 220), ...hatch(BX(0), 420, WIN, 220, 10, -45).split("\n")],
  texts: [mono(BX(0), 390, "NOW", { anchor: "middle", size: 14, ls: 2 }), mono(BX(0) + WIN + 8, 634, "BOOKED 0.15 S AHEAD", { size: 13, ls: 1 })],
};

// rings for the notes as they sound (keyed)
const groups = { beat: beatGroup, timer: timerGroup, now: nowGroup, loop: loopGroup };
SONG.forEach((s, b) => (groups[`b${b + 1}`] = { tone: "acc", w: 3.4, items: [circle(BX(b), NY, 40)] }));

lbl.push(note(160, 846, "each note at velocity 0.85, on the Web Audio clock", { size: 22 }));

writePlate("beat", "One note per beat: the composer books each note just ahead on the audio clock, and loops", { con, main, det, acc, lbl });
appendKeyed("beat", groups);
