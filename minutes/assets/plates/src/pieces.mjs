// pieces: A PIECE EVERY SECOND. The page's MediaRecorder hands over a piece every 1000 ms
// (minutes/web/recorder.js:163); the page sends each with PUT .../chunk?offset= (recorder.js:39-79);
// the program appends it and flushes it to disk (minutes/store.py:109-136). The call's first six
// seconds as six pieces; the sixth carried offset 55986 in the LOCAL RUN (FACTS.md). The guides,
// the empty belt and the program's empty window engrave first; the scene draws each part on its word: page, p1 to p6, put,
// prog, disk (the accent), measured.
//
//   node assets/plates/src/pieces.mjs

import { W, H, line, ellipse, rect, path_, centreLine, register, writing, mono, note, writePlate, P, arrowHead } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const Y = 432; // the belt's centre line
con.push(centreLine(100, Y, 1500, Y), centreLine(250, 250, 250, 640), centreLine(1200, 250, 1200, 820));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));
// the belt: six empty slots, one a second, there from the start
const X0 = 452, STEP = 86, SZ = 64;
for (let i = 0; i < 6; i++) det.push(rect(X0 + i * STEP, Y - SZ / 2, SZ, SZ, 6));
main.push(line(X0 - 14, Y + SZ / 2 + 14, X0 + 5 * STEP + SZ + 14, Y + SZ / 2 + 14));
// the program's window waits empty from the start; its insides and name come on its word
main.push(rect(1050, 332, 300, 200, 12));
main.push(line(1050, 362, 1350, 362));
writePlate("pieces", "A piece every second: page, program, disk", { con, main, det, acc, lbl });

const arrow = (x1, y1, x2, y2, s = 13) => path_(`M${P(x1, y1)}L${P(x2, y2)}` + arrowHead(x2, y2, Math.atan2(y2 - y1, x2 - x1), s));
const groups = {
  page: {
    w: 2.6,
    items: [
      rect(110, 332, 280, 200, 12),
      line(110, 362, 390, 362),
      rect(122, 339, 80, 16, 4),
      rect(126, 376, 70, 140, 6),
      writing(212, 392, 160, 5, 22, 3),
      arrow(394, Y, 438, Y),
      mono(250, 576, "THE PAGE", { anchor: "middle", size: 24, ls: 4, weight: 600 }),
      mono(250, 612, "MediaRecorder start(1000)", { anchor: "middle", size: 19, ls: 0 }),
    ],
  },
  put: {
    w: 2.4,
    items: [
      arrow(X0 + 5 * STEP + SZ + 10, Y, 1042, Y),
      mono(X0 + (5 * STEP + SZ) / 2, Y - 62, "PUT /api/recordings/\u2026/chunk?offset=55986", { anchor: "middle", size: 19, ls: 0 }),
    ],
  },
  prog: {
    w: 2.6,
    items: [
      path_(`M${P(1076, 392)}L${P(1092, 404)}L${P(1076, 416)}`),
      line(1100, 418, 1124, 418),
      writing(1076, 448, 240, 3, 24, 9),
      mono(1200, 576, "THE PROGRAM", { anchor: "middle", size: 24, ls: 4, weight: 600 }),
      mono(1200, 612, "python -m minutes", { anchor: "middle", size: 19, ls: 0 }),
    ],
  },
  disk: {
    w: 3.0,
    items: [
      arrow(1200, 636, 1200, 680),
      ellipse(1200, 712, 110, 24),
      path_(`M${P(1090, 712)}L${P(1090, 800)}A110 24 0 0 0 ${P(1310, 800)}L${P(1310, 712)}`),
      path_(`M${P(1090, 742)}A110 24 0 0 0 ${P(1310, 742)}`),
      path_(`M${P(1090, 772)}A110 24 0 0 0 ${P(1310, 772)}`),
      mono(1062, 752, "DISK", { anchor: "end", size: 24, ls: 4, weight: 600 }),
      note(1062, 790, "append, then fsync", { anchor: "end", size: 28 }),
    ],
  },
  measured: {
    w: 2.0,
    items: [note(X0 + (5 * STEP + SZ) / 2, 556, "measured here: one every 1.02 s", { anchor: "middle", size: 28 })],
  },
};
// the six pieces: the call's seconds 0:01 to 0:06, hatched as they fill their slots
for (let i = 0; i < 6; i++) {
  const x = X0 + i * STEP;
  let d = "";
  for (let k = 10; k < SZ + SZ; k += 12) d += `M${P(x + Math.max(0, k - SZ) + 4, Y - SZ / 2 + Math.min(k, SZ) - 4)}L${P(x + Math.min(k, SZ) - 4, Y - SZ / 2 + Math.max(0, k - SZ) + 4)}`;
  groups[`p${i + 1}`] = { w: 2.2, items: [rect(x + 6, Y - SZ / 2 + 6, SZ - 12, SZ - 12, 4), path_(d), mono(x + SZ / 2, Y + SZ / 2 + 46, `0:0${i + 1}`, { anchor: "middle", size: 19, ls: 0 })] };
}
appendKeyed("pieces", groups);
