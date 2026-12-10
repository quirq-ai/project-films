// days: SEVEN OF THE EIGHTEEN DAYS. The campaign as scripts/story.gd defines it (:18 to :158):
// seven chapters, Days 1, 4, 10, 13, 14, 17 and 18, each two waves (one tick per 10
// soldiers, short for foot, taller for horse, tallest for elephants) and each with its own
// turn, in the game's words (the `objective` lines :26, :44, :63, :83, :103, :125, :145) and
// its commander (:72, :92, :112, :134, :154). Waves:
//   1  80 | 140                    4  120+40 | 160+90
//   10 160+50+10 | 200+80+20       13 120+30 | 60 (and the Chakravyuha's 108, commanders.gd)
//   14 160+60+10 | 180+80+16       17 200+90+20 | 220+100+30
//   18 240+100+30 | 300+140+40
//
//   node assets/plates/src/days.mjs

import { circle, line, path_, mono, note, writePlate, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const turns = { tone: "acc", w: 2.6, items: [], texts: [] };

const DAYS = [
  { d: 1, t: ["The Conches", "Sound"], w: [[80, 0, 0], [140, 0, 0]], turn: ["hold the camp", "against the vanguard"], g: "conch" },
  { d: 4, t: ["The Horsemen", "of Hastinapura"], w: [[120, 40, 0], [160, 90, 0]], turn: ["stop the cavalry"], g: "horse" },
  { d: 10, t: ["The Bed", "of Arrows"], w: [[160, 50, 10], [200, 80, 20]], turn: ["Shikhandi's standard", "disarms Bhishma"], who: "BHISHMA", g: "flag" },
  { d: 13, t: ["The", "Chakravyuha"], w: [[120, 30, 0], [60, 0, 0]], turn: ["break the wheel", "of three rings"], who: "DRONA", g: "rings" },
  { d: 14, t: ["Before", "Sunset"], w: [[160, 60, 10], [180, 80, 16]], turn: ["kill Jayadratha", "before sunset"], who: "JAYADRATHA", g: "sun" },
  { d: 17, t: ["Karna", ""], w: [[200, 90, 20], [220, 100, 30]], turn: ["his wheel sinks", "in soft ground"], who: "KARNA", g: "wheel" },
  { d: 18, t: ["The Last", "Day"], w: [[240, 100, 30], [300, 140, 40]], turn: ["only Bhima's mace", "can truly hurt him"], who: "DURYODHANA", g: "mace" },
];

// the eighteen days
const RX = (d) => 150 + ((d - 1) * 1300) / 17, RY = 176;
main.push(line(RX(1) - 20, RY, RX(18) + 20, RY));
for (let d = 1; d <= 18; d++) {
  con.push(line(RX(d), RY - 8, RX(d), RY + 8));
  lbl.push(mono(RX(d), RY - 20, String(d), { anchor: "middle", size: 14, ls: 0 }));
}
lbl.push(mono(110, 100, "THE EIGHTEEN DAYS OF THE WAR · SEVEN ARE PLAYED", { size: 17, ls: 4 }));

const CX = (i) => 200 + i * 205;
DAYS.forEach((D, i) => {
  const cx = CX(i);
  main.push(circle(RX(D.d), RY, 8));
  con.push(path_(`M${P(RX(D.d), RY + 10)}C${P(RX(D.d), RY + 40)} ${P(cx, RY + 30)} ${P(cx, RY + 66)}`));
  lbl.push(mono(cx, 286, `DAY ${D.d}`, { anchor: "middle", size: 20, ls: 4 }));
  D.t.forEach((s, k) => s && lbl.push(note(cx, 324 + k * 30, s, { anchor: "middle", size: 26 })));
  // the two waves: one tick per 10 soldiers
  D.w.forEach(([f, h, e], k) => {
    const y = 448 + k * 62;
    let x = cx - 92;
    lbl.push(mono(x - 14, y + 2, String(k + 1), { anchor: "end", size: 13, ls: 0 }));
    for (const [n, len] of [[f, 14], [h, 24], [e, 34]]) {
      for (let q = 0; q < n / 10; q++) { det.push(line(x, y, x, y - len)); x += 4; }
      if (n) x += 5;
    }
    lbl.push(mono(cx - 92, y + 22, String(f + h + e), { size: 13, ls: 1 }));
  });
  // the turn
  const gy = 640;
  const G = turns.items;
  if (D.g === "conch") G.push(path_(`M${P(cx - 18, gy + 10)}C${P(cx - 22, gy - 16)} ${P(cx + 14, gy - 24)} ${P(cx + 20, gy - 4)}C${P(cx + 24, gy + 12)} ${P(cx + 2, gy + 18)} ${P(cx - 4, gy + 6)}C${P(cx - 8, gy - 2)} ${P(cx + 4, gy - 8)} ${P(cx + 8, gy - 2)}`), line(cx - 18, gy + 10, cx - 30, gy + 16));
  if (D.g === "horse") G.push(path_(`M${P(cx - 18, gy + 16)}L${P(cx - 18, gy - 2)}A18 18 0 0 1 ${P(cx + 18, gy - 2)}L${P(cx + 18, gy + 16)}`), line(cx - 24, gy + 16, cx - 12, gy + 16), line(cx + 12, gy + 16, cx + 24, gy + 16));
  if (D.g === "flag") G.push(line(cx - 14, gy + 22, cx - 14, gy - 24), path_(`M${P(cx - 14, gy - 24)}L${P(cx + 20, gy - 16)}L${P(cx - 14, gy - 6)}`));
  if (D.g === "rings") G.push(circle(cx, gy, 8), circle(cx, gy, 15), circle(cx, gy, 22));
  if (D.g === "sun") G.push(line(cx - 30, gy + 8, cx + 30, gy + 8), path_(`M${P(cx - 16, gy + 8)}A16 16 0 0 1 ${P(cx + 16, gy + 8)}`), line(cx, gy - 14, cx, gy - 22), line(cx - 14, gy - 4, cx - 21, gy - 10), line(cx + 14, gy - 4, cx + 21, gy - 10));
  if (D.g === "wheel") G.push(circle(cx, gy, 18), circle(cx, gy, 4), line(cx - 18, gy, cx + 18, gy), line(cx, gy - 18, cx, gy + 18), line(cx - 34, gy + 8, cx + 34, gy + 8));
  if (D.g === "mace") G.push(line(cx - 20, gy + 20, cx + 6, gy - 6), circle(cx + 12, gy - 12, 10), line(cx - 24, gy + 16, cx - 16, gy + 24));
  D.turn.forEach((s, k) => turns.texts.push(note(cx, 706 + k * 28, s, { anchor: "middle", size: 23 })));
  if (D.who) turns.texts.push(mono(cx, 790, D.who, { anchor: "middle", size: 14, ls: 3 }));
});
// the key to the ticks
lbl.push(mono(110, 864, "WAVES 1 AND 2 · ONE TICK = 10 SOLDIERS:", { size: 14, ls: 2 }));
[["FOOT", 14], ["HORSE", 24], ["ELEPHANTS", 34]].forEach(([t, len], k) => {
  const x = 700 + k * 120;
  det.push(line(x, 864, x, 864 - len));
  lbl.push(mono(x + 10, 864, t, { size: 13, ls: 1 }));
});

writePlate("days", "Seven of the eighteen days, each two waves, each with its own turn", { con, main, det, acc, lbl });
appendKeyed("days", { turns });
