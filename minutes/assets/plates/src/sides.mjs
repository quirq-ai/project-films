// sides: KNOWN, NOT GUESSED. The call's two tracks on one time axis, each phrase where it was
// really said (transcript.json, LOCAL RUN): Maya's three on the left channel, Theo's three on the
// right. Each track is transcribed on its own and the lines are put back in time order
// (minutes/listen.py:1-11, :197-206, :215). Then the limit: two people on the far end would still
// be one track, one label (README.md:57). Guides and the time axis engrave first; the scene draws
// you, them, merge, lines, limit on their words.
//
//   node assets/plates/src/sides.mjs

import { W, H, line, circle, rect, path_, centreLine, register, ticks, mono, note, writePlate, P, arrowHead } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
// time axis: 0 to 28 s across x 300 to 1460
const X = (t) => 300 + (t / 28) * 1160;
const YOU = 236, THEM = 376;
con.push(centreLine(110, YOU, 1500, YOU), centreLine(110, THEM, 1500, THEM));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));
main.push(line(X(0), 458, X(28), 458));
det.push(ticks(X(0), 458, X(28), 458, 28, 8, 5));
for (const t of [0, 10, 20, 28]) lbl.push(mono(X(t), 494, `0:${String(t).padStart(2, "0")}`, { anchor: "middle", size: 18, ls: 0 }));
writePlate("sides", "Known, not guessed: two tracks, each heard on its own", { con, main, det, acc, lbl });

// the real phrases (start, end) in seconds
const you = [[1.5, 5.28], [11.6, 13.46], [20.98, 23.92]];
const them = [[6.39, 10.53], [14.7, 19.94], [25.16, 26.56]];
const block = (a, b, y, h) => rect(X(a), y - h / 2, X(b) - X(a), h, 8);
const arrow = (x1, y1, x2, y2, s = 13) => path_(`M${P(x1, y1)}L${P(x2, y2)}` + arrowHead(x2, y2, Math.atan2(y2 - y1, x2 - x1), s));
// the merged lines, in time order: who and when, as the transcript shows them
const merged = [...you.map((p) => ["You", p]), ...them.map((p) => ["Other side", p])].sort((a, b) => a[1][0] - b[1][0]);
const LY = 560, LH = 36;

appendKeyed("sides", {
  you: {
    w: 2.6,
    items: [
      mono(270, YOU - 10, "LEFT", { anchor: "end", size: 20, ls: 3, weight: 600 }),
      note(270, YOU + 26, "Maya", { anchor: "end", size: 28 }),
      ...you.map(([a, b]) => block(a, b, YOU, 56)),
    ],
  },
  them: {
    w: 2.6,
    items: [
      mono(270, THEM - 10, "RIGHT", { anchor: "end", size: 20, ls: 3, weight: 600 }),
      note(270, THEM + 26, "Theo", { anchor: "end", size: 28 }),
      ...them.map(([a, b]) => block(a, b, THEM, 56)),
    ],
  },
  merge: {
    w: 2.0,
    items: [arrow(X(14), 512, X(14), 538), mono(X(14) + 20, 532, "IN TIME ORDER", { size: 18, ls: 3 })],
  },
  lines: {
    w: 3.0,
    items: merged.flatMap(([who, [a]], i) => {
      const y = LY + 16 + i * LH;
      const s = Math.floor(a);
      return [
        mono(X(0), y, `[0:${String(s).padStart(2, "0")}]`, { size: 20, ls: 0 }),
        mono(X(0) + 96, y, who, { size: 20, ls: 0, weight: 600 }),
        line(X(0) + (who === "You" ? 150 : 250), y - 7, X(0) + (who === "You" ? 150 : 250) + 260 + ((i * 97) % 180), y - 7),
      ];
    }),
  },
  limit: {
    w: 2.8,
    items: [
      circle(1268, 640, 24), path_(`M${P(1226, 712)}Q${P(1268, 664)} ${P(1310, 712)}`),
      circle(1346, 640, 24), path_(`M${P(1304, 712)}Q${P(1346, 664)} ${P(1388, 712)}`),
      rect(1210, 600, 236, 132, 12),
      note(1328, 774, "two people, one track:", { anchor: "middle", size: 28 }),
      mono(1328, 810, "OTHER SIDE", { anchor: "middle", size: 20, ls: 3, weight: 600 }),
    ],
  },
});
