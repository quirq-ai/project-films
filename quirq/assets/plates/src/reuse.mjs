// reuse: REUSE FIRST. CONTRIBUTING.md:112-117 as a staircase, tried from the top: reply in
// place, extend a channel, open a sub-channel, open a channel. Each step is a keyed group
// (K-1 to K-4) the scene draws on the word that names it; K-t, in the accent, marks where the
// tanker request landed: a new channel (step 4, a new deliverable) with its build as a
// sub-channel (step 3, its own output and owner). FACTS.md, "How it works".
//
//   node assets/plates/src/reuse.mjs

import { W, line, circle, rect, path_, ticks, folder, file, writing, arrow, register, mono, note, writePlate, P, arrowHead } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const X = (i) => 130 + i * 335; // tread start
const Y = (i) => 262 + i * 150; // tread height
const TW = 335;

// ---------------------------------------------------------------- construction
con.push(line(60, 150, W - 60, 150));
con.push(ticks(60, 150, W - 60, 150, 70, 5, 5, -1));
con.push(arrow(82, 236, 82, 820, 12));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, 960], [W - 40, 960]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the staircase
for (let i = 0; i < 4; i++) {
  main.push(line(X(i), Y(i), X(i) + TW, Y(i)));
  if (i < 3) main.push(line(X(i) + TW, Y(i), X(i) + TW, Y(i + 1)));
  det.push(ticks(X(i) + 12, Y(i) + 6, X(i) + TW - 12, Y(i) + 6, 22, 4, 100, 1));
}
main.push(line(X(3) + TW, Y(3), X(3) + TW, Y(3) + 70));
lbl.push(mono(60, 128, "TRY IN THIS ORDER", { size: 17, ls: 4 }));
lbl.push(mono(W - 60, 128, "CONTRIBUTING.md · BEFORE OPENING ANYTHING, REUSE", { size: 15, ls: 3, anchor: "end" }));

writePlate("reuse", "Reuse first: reply in place, extend a channel, open a sub-channel, open a channel", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- the four steps (keyed)
const STEPS = [
  ["REPLY IN PLACE", "answer it in the channel", "it was posted in"],
  ["EXTEND A CHANNEL", "its Input covers the ask,", "or does with a sentence added"],
  ["OPEN A SUB-CHANNEL", "part of the work needs its", "own output and its own owner"],
  ["OPEN A CHANNEL", "a new deliverable that no", "channel's Input covers"],
];
const glyph = (i, gx, gy) => {
  // gx, gy: the glyph's bottom centre, standing on the tread
  if (i === 0) {
    // a message and its reply, in place
    return [
      path_(`M${P(gx - 62, gy - 92)}L${P(gx + 30, gy - 92)}Q${P(gx + 38, gy - 92)} ${P(gx + 38, gy - 84)}L${P(gx + 38, gy - 52)}Q${P(gx + 38, gy - 44)} ${P(gx + 30, gy - 44)}L${P(gx - 40, gy - 44)}L${P(gx - 52, gy - 32)}L${P(gx - 50, gy - 44)}L${P(gx - 62, gy - 44)}Q${P(gx - 70, gy - 44)} ${P(gx - 70, gy - 52)}L${P(gx - 70, gy - 84)}Q${P(gx - 70, gy - 92)} ${P(gx - 62, gy - 92)}Z`),
      writing(gx - 58, gy - 76, 84, 2, 14, 2),
      path_(`M${P(gx - 6, gy - 36)}L${P(gx + 62, gy - 36)}Q${P(gx + 70, gy - 36)} ${P(gx + 70, gy - 28)}L${P(gx + 70, gy - 10)}Q${P(gx + 70, gy - 2)} ${P(gx + 62, gy - 2)}L${P(gx + 54, gy - 2)}L${P(gx + 60, gy + 6)}L${P(gx + 44, gy - 2)}L${P(gx - 6, gy - 2)}Q${P(gx - 14, gy - 2)} ${P(gx - 14, gy - 10)}L${P(gx - 14, gy - 28)}Q${P(gx - 14, gy - 36)} ${P(gx - 6, gy - 36)}Z`),
      writing(gx - 4, gy - 22, 60, 1, 0, 4),
    ];
  }
  if (i === 1) {
    // a channel whose README gains a sentence
    return [
      folder(gx - 66, gy - 84, 112, 80),
      file(gx - 8, gy - 104, 58, 74),
      writing(gx, gy - 86, 40, 3, 11, 6),
      path_(`M${P(gx + 70, gy - 56)}L${P(gx + 70, gy - 32)}M${P(gx + 58, gy - 44)}L${P(gx + 82, gy - 44)}`),
    ];
  }
  if (i === 2) {
    // a channel with a smaller channel inside it
    return [folder(gx - 70, gy - 92, 140, 90), folder(gx - 18, gy - 58, 74, 50), writing(gx - 8, gy - 30, 50, 2, 10, 8)];
  }
  // a new channel
  return [
    folder(gx - 66, gy - 90, 132, 88),
    circle(gx + 62, gy - 86, 20),
    path_(`M${P(gx + 62, gy - 96)}L${P(gx + 62, gy - 76)}M${P(gx + 52, gy - 86)}L${P(gx + 72, gy - 86)}`),
  ];
};
const groups = {};
STEPS.forEach(([label, n1, n2], i) => {
  const x = X(i), y = Y(i), gx = x + TW / 2;
  groups[i + 1] = {
    w: 2.4,
    items: [
      ...glyph(i, gx, y - 10),
      circle(x + 26, y - 42, 19),
      mono(x + 26, y - 35.5, String(i + 1), { anchor: "middle", size: 20, ls: 0, weight: 600 }),
      mono(x + 6, y + 42, label, { size: 21, ls: 2 }),
      note(x + 6, y + 76, n1, { size: 23 }),
      note(x + 6, y + 104, n2, { size: 23 }),
    ],
  };
});
// where the tanker request landed: step 4 for the channel, step 3 for its build
const pin = (gx, top, text) => [
  mono(gx, top, text, { anchor: "middle", size: 18, ls: 1 }),
  path_(`M${P(gx, top + 10)}L${P(gx, top + 34)}${arrowHead(gx, top + 34, Math.PI / 2, 9)}`),
];
groups.t = {
  w: 2.6,
  items: [...pin(X(3) + TW / 2, Y(3) - 160, "tanker-mooring-simulator"), ...pin(X(2) + TW / 2 + 6, Y(2) - 158, "its build")],
};
appendKeyed("reuse", groups);
