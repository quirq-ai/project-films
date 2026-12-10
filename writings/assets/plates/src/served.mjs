// served: SERVED AS FILES. How the site is served (README.md 8, vercel.json, the live
// headers on 10 Dec 2026): the repo as it is, handed to any static host. Vercel is pinned
// to plain files (vercel.json: framework null, an empty install and build command, the
// output directory "."); the live copy answers with server: Caddy and cache-control:
// no-cache; on your own machine, python3 -m http.server 8000, and a post also opens
// straight from file://. Keyed groups, drawn on their words:
//   K-1 Vercel ("Vercel"), K-2 its empty build command, the accent ("nothing"),
//   K-3 the live copy ("Caddy").
//
//   node assets/plates/src/served.mjs

import { W, H, line, circle, rect, path_, ticks, register, mono, note, writePlate, P, folder, file, arrowHead } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];

// ---------------------------------------------------------------- construction
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));
con.push(line(560, 180, 560, 820));
con.push(ticks(110, 790, 470, 790, 18, 5, 3, 1));

// ---------------------------------------------------------------- the repo, as it is
lbl.push(mono(110, 210, "THE REPO, AS IS", { size: 20, ls: 5 }));
main.push(folder(110, 240, 360, 520, 0.36));
const FILES = ["index.html", "posts.json", "<slug>/index.html", "vercel.json"];
FILES.forEach((s, i) => {
  const y = 350 + i * 86;
  det.push(file(146, y - 30, 30, 40, 0.3));
  lbl.push(mono(192, y, s, { size: 20, ls: 0.5 }));
});
lbl.push(note(110, 840, "no build step to run", { size: 25 }));

// ---------------------------------------------------------------- the three hosts
const HX = 690, HW = 790;
const arrowTo = (y) => path_(`M${P(486, y)}L${P(HX - 16, y)}` + arrowHead(HX - 16, y, 0, 12));
// on your own machine (base)
main.push(rect(HX, 640, HW, 180, 12));
main.push(arrowTo(730));
lbl.push(mono(HX + 32, 684, "ON YOUR MACHINE", { size: 20, ls: 5 }));
lbl.push(mono(HX + 32, 734, "python3 -m http.server 8000", { size: 21, ls: 0.5 }));
lbl.push(note(HX + 32, 784, "and a post opens straight from file://", { size: 25 }));

writePlate("served", "Served as files: the repo as it is, on Vercel, on Caddy, or on your own machine", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed parts
const groups = {
  // K-1: Vercel, pinned to plain files by vercel.json
  1: {
    w: 2.4,
    items: [
      rect(HX, 170, HW, 220, 12),
      arrowTo(280),
      mono(HX + 32, 214, "VERCEL  ·  vercel.json", { size: 20, ls: 3 }),
      mono(HX + 32, 266, "\"framework\": null", { size: 21, ls: 0.5 }),
      mono(HX + 32, 360, "\"outputDirectory\": \".\"", { size: 21, ls: 0.5 }),
    ],
  },
  // K-2: the empty build command, the accent
  2: {
    w: 3.0,
    items: [
      mono(HX + 32, 313, "\"buildCommand\": \"\"", { size: 21, ls: 0.5 }),
      path_(`M${P(HX + 30, 324)}L${P(HX + 290, 324)}`),
      note(HX + 330, 313, "builds nothing", { size: 25 }),
    ],
  },
  // K-3: the live copy, as its headers say
  3: {
    w: 2.4,
    items: [
      rect(HX, 420, HW, 190, 12),
      arrowTo(515),
      mono(HX + 32, 464, "THE LIVE COPY  ·  10 DEC 2026", { size: 20, ls: 3 }),
      mono(HX + 32, 516, "server: Caddy", { size: 21, ls: 0.5 }),
      mono(HX + 32, 566, "cache-control: no-cache", { size: 21, ls: 0.5 }),
    ],
  },
};
appendKeyed("served", groups);
