// tracks: TWO SIDES, TWO TRACKS. The microphone (Maya) and the shared tab's sound (Theo) go
// into the browser's ChannelMergerNode, input 0 and input 1, and come out as one recording
// with two channels, kept apart in tracks.webm: left your microphone, right the computer
// (minutes/web/recorder.js:136-140, minutes/store.py:3-11). The merger engraves first, an empty
// place; the scene draws each side on its word: mic, left, tab, right, file, quote.
//
//   node assets/plates/src/tracks.mjs

import { W, H, line, circle, rect, path_, centreLine, file, register, mono, note, writePlate, P, arrowHead } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
con.push(centreLine(240, 200, 240, 820), centreLine(740, 200, 740, 820), centreLine(1260, 200, 1260, 820));
con.push(centreLine(110, 510, 1500, 510));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// the merger: an empty box with two inputs and two outputs, there from the first second
main.push(rect(600, 390, 280, 240, 16));
for (const y of [460, 560]) {
  main.push(circle(600, y, 8));
  main.push(circle(880, y, 8));
}
det.push(line(624, 510, 856, 510));
lbl.push(mono(740, 368, "ChannelMergerNode", { anchor: "middle", size: 24, ls: 0.5, weight: 600 }));
writePlate("tracks", "Two sides, two tracks: microphone left, the tab's sound right", { con, main, det, acc, lbl });

const cubic = (x1, y1, cx1, cy1, cx2, cy2, x2, y2, s = 13) =>
  path_(`M${P(x1, y1)}C${P(cx1, cy1)} ${P(cx2, cy2)} ${P(x2, y2)}` + arrowHead(x2, y2, Math.atan2(y2 - cy2, x2 - cx2), s));
const bars = (x0, y0, n, up, seed) => {
  let d = "";
  for (let i = 0; i < n; i++) {
    const h = 8 + 34 * Math.abs(Math.sin(i * 0.9 + seed)) * (Math.sin(i * 0.35 + seed) > -0.2 ? 1 : 0.15);
    d += `M${P(x0 + i * 12, y0)}L${P(x0 + i * 12, y0 + (up ? -h : h))}`;
  }
  return path_(d);
};

appendKeyed("tracks", {
  mic: {
    w: 2.6,
    items: [
      rect(222, 236, 36, 84, 18),
      path_(`M${P(206, 286)}Q${P(206, 344)} ${P(240, 344)}Q${P(274, 344)} ${P(274, 286)}`),
      line(240, 344, 240, 372), line(214, 372, 266, 372),
      line(232, 258, 248, 258), line(232, 274, 248, 274), line(232, 290, 248, 290),
      cubic(300, 300, 440, 300, 470, 460, 586, 460),
      mono(240, 424, "YOUR MICROPHONE", { anchor: "middle", size: 22, ls: 3 }),
      note(240, 462, "Maya", { anchor: "middle", size: 30 }),
      mono(624, 467, "0", { size: 20, ls: 0, weight: 600 }),
    ],
  },
  tab: {
    w: 2.6,
    items: [
      rect(130, 586, 220, 136, 10),
      line(130, 614, 350, 614),
      rect(142, 592, 74, 16, 4),
      path_(`M${P(204, 652)}L${P(220, 652)}L${P(240, 636)}L${P(240, 696)}L${P(220, 680)}L${P(204, 680)}Z`),
      path_(`M${P(256, 650)}A20 20 0 0 1 ${P(256, 682)}`),
      path_(`M${P(266, 640)}A32 32 0 0 1 ${P(266, 692)}`),
      cubic(360, 654, 470, 654, 480, 560, 586, 560),
      mono(240, 764, "THE TAB'S SOUND", { anchor: "middle", size: 22, ls: 3 }),
      note(240, 802, "Theo", { anchor: "middle", size: 30 }),
      mono(624, 567, "1", { size: 20, ls: 0, weight: 600 }),
    ],
  },
  left: {
    w: 2.6,
    items: [
      path_(`M${P(894, 460)}L${P(1124, 460)}` + arrowHead(1124, 460, 0, 13)),
      mono(1008, 442, "LEFT · YOU", { anchor: "middle", size: 18, ls: 1.5 }),
    ],
  },
  right: {
    w: 2.6,
    items: [
      path_(`M${P(894, 560)}L${P(1124, 560)}` + arrowHead(1124, 560, 0, 13)),
      mono(1012, 596, "RIGHT · OTHER SIDE", { anchor: "middle", size: 18, ls: 1.5 }),
    ],
  },
  file: {
    w: 3.0,
    items: [
      file(1140, 360, 240, 300, 0.2),
      line(1166, 510, 1354, 510),
      bars(1172, 500, 15, true, 1.3),
      bars(1172, 520, 15, false, 4.1),
      mono(1260, 704, "tracks.webm", { anchor: "middle", size: 26, ls: 0.5, weight: 600 }),
      note(1260, 744, "one file, two sides", { anchor: "middle", size: 30 }),
    ],
  },
  quote: {
    w: 2.0,
    items: [
      note(800, 816, "\u201cleft is your microphone, right is the computer\u201d", { anchor: "middle", size: 28 }),
      mono(1186, 816, "RECORDER.JS", { size: 16, ls: 3 }),
    ],
  },
});
