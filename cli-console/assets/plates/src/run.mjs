// run: ONE PREVIEW, ONE RUN. What happens between Review and the process (src/lib/boundary.ts,
// src/lib/runner.ts). The browser reaches the console over loopback only; the console writes
// a preview (the exact command, its folder, two minutes to live); a confirmed preview is used
// once, and the program is spawned straight from an argument list, never through a shell.
// The limits along the bottom are runner.ts's own. The command is the local run's.
// Stations engrave first; K-1 to K-4 are drawn on the words that name them. K-4, no shell,
// is the accent.
//
//   node assets/plates/src/run.mjs

import { W, H, line, circle, rect, path_, centreLine, ticks, writing, register, mono, display, writePlate, P, arrow } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const CY = 420;

// ---------------------------------------------------------------- construction
// The axis breaks at the ticket, so it never runs through the ticket's lines of text.
con.push(centreLine(60, CY, 822, CY, [26, 6, 4, 6]));
con.push(centreLine(1162, CY, 1545, CY, [26, 6, 4, 6]));
con.push(ticks(300, 640, 1310, 640, 50, 6, 5, -1));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- A: your browser
main.push(rect(70, 330, 240, 180, 12));
main.push(line(70, 368, 310, 368));
for (const dx of [0, 16, 32]) det.push(circle(92 + dx, 349, 4.2));
det.push(rect(96, 388, 188, 30, 15));
det.push(writing(98, 446, 184, 3, 20, 2));
lbl.push(mono(190, 548, "YOUR BROWSER", { anchor: "middle", size: 19, ls: 3 }));

// ---------------------------------------------------------------- B: the console
main.push(rect(530, 340, 200, 160, 12));
det.push(path_(`M${P(568, 400)}L${P(592, 420)}L${P(568, 440)}`));
det.push(line(604, 444, 636, 444));
lbl.push(mono(630, 548, "THE CONSOLE", { anchor: "middle", size: 19, ls: 3 }));
main.push(arrow(740, CY, 822, CY, 12));

// ---------------------------------------------------------------- C: the preview, a ticket
const tk = (x1, y1, x2, y2, r, n) => `M${P(x1 + r, y1)}L${P(x2 - r, y1)}Q${P(x2, y1)} ${P(x2, y1 + r)}L${P(x2, CY - n)}A${n},${n} 0 0 0 ${P(x2, CY + n)}L${P(x2, y2 - r)}Q${P(x2, y2)} ${P(x2 - r, y2)}L${P(x1 + r, y2)}Q${P(x1, y2)} ${P(x1, y2 - r)}L${P(x1, CY + n)}A${n},${n} 0 0 0 ${P(x1, CY - n)}L${P(x1, y1 + r)}Q${P(x1, y1)} ${P(x1 + r, y1)}Z`;
main.push(path_(tk(832, 290, 1152, 550, 14, 16)));
det.push(line(852, 346, 1132, 346));
lbl.push(mono(992, 330, "PREVIEW", { anchor: "middle", size: 19, ls: 5, weight: 600 }));
lbl.push(mono(856, 390, "git status --short --branch", { size: 16, ls: 0 }));
lbl.push(mono(856, 424, "in garden-log/", { size: 16, ls: 0 }));
lbl.push(mono(856, 458, "expires in 2 min", { size: 16, ls: 0 }));

// ---------------------------------------------------------------- D: the program
main.push(rect(1250, 330, 290, 180, 12));
lbl.push(mono(1395, 392, "git", { anchor: "middle", size: 32, ls: 0, weight: 600 }));
lbl.push(mono(1395, 548, "THE PROGRAM", { anchor: "middle", size: 19, ls: 3 }));

// ---------------------------------------------------------------- the limits (runner.ts)
const LIM = [
  [300, "4", "RUNNING AT ONCE, AT MOST"],
  [640, "2 min", "PER RUN, THEN STOPPED"],
  [980, "512 KiB", "OF OUTPUT, THEN STOPPED"],
];
for (const [x, big, cap] of LIM) {
  main.push(rect(x, 676, 320, 130, 12));
  lbl.push(display(x + 160, 744, big, { anchor: "middle", size: 54 }));
  lbl.push(mono(x + 160, 786, cap, { anchor: "middle", size: 16, ls: 1.5 }));
}

writePlate("run", "One preview, one run: loopback only, a preview used once, the program spawned with no shell", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed
const lab = (x, y, s, o = {}) => mono(x, y, s, { anchor: "middle", size: 17, ls: 2, ...o });
appendKeyed("run", {
  // only this machine
  1: {
    w: 2.4,
    items: [
      arrow(320, CY, 520, CY, 12),
      lab(420, 398, "LOOPBACK ONLY"),
      lab(420, 452, "127.0.0.1", { size: 16, ls: 1 }),
      mono(190, 409, "127.0.0.1", { anchor: "middle", size: 16, ls: 0 }),
    ],
  },
  // used once
  2: {
    w: 2.6,
    items: [
      rect(900, 482, 184, 46, 6),
      mono(992, 513, "USED ONCE", { anchor: "middle", size: 20, ls: 3, weight: 600 }),
    ],
  },
  // confirmed, then spawned from an argument list
  3: {
    w: 2.4,
    items: [
      arrow(1162, CY, 1240, CY, 12),
      lab(1201, 398, "CONFIRMED", { size: 15, ls: 0 }),
      ...[["status", 1274, 66], ["--short", 1350, 76], ["--branch", 1436, 84]].flatMap(([t, x, w]) => [rect(x, 428, w, 34, 7), mono(x + w / 2, 451, t, { anchor: "middle", size: 15, ls: 0 })]),
      mono(1395, 490, "AN ARGUMENT LIST", { anchor: "middle", size: 15, ls: 1.5 }),
    ],
  },
  // no shell (the accent)
  4: {
    w: 3.2,
    items: [
      rect(1140, 206, 140, 56, 9),
      mono(1210, 241, "sh -c", { anchor: "middle", size: 22, ls: 0 }),
      // struck on a slant, so "sh -c" stays legible under the stroke
      path_(`M${P(1128, 272)}L${P(1292, 196)}`),
      mono(1210, 180, "NO SHELL", { anchor: "middle", size: 20, ls: 3, weight: 600 }),
    ],
  },
});
