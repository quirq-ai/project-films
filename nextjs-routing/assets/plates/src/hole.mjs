// hole: ONE FRAME FOR TWELVE PAGES. The shared part of the star pages, cut out of thick board: the opening has
// a depth, so that it reads as a hole and not as a white field. Under it, at the right, the scale of frame 13.
// Keyed: "frame" (the board), "cut" (the opening with its depth), "trip" (the one small request).
//
//   node assets/plates/src/hole.mjs

import { line, rect, path_, hatch, P, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { tripBar, msScale } from "./trip-parts.mjs";
import { FRAME as F, HOLE as H, MS, CLICK, AXIS, TRIP } from "./hole-geo.mjs";

const { main, det, lbl } = msScale({ CLICK, AXIS, MS }, TRIP.y - 14);
writePlate("hole", "One frame for twelve pages", { con: [], main, det, acc: [], lbl });

const D = 13; // how thick the board is
const board = [
  rect(F.x, F.y, F.w, F.h, 12),
  path_(`M${P(F.x + F.w, F.y + 12)}L${P(F.x + F.w + 9, F.y + 20)}L${P(F.x + F.w + 9, F.y + F.h + 2)}Q${P(F.x + F.w + 9, F.y + F.h + 9)} ${P(F.x + F.w, F.y + F.h + 9)}L${P(F.x + 16, F.y + F.h + 9)}L${P(F.x + 8, F.y + F.h)}`),
  line(F.x, F.y + F.head, F.x + F.w, F.y + F.head),
  '<g stroke-width="1.8">' + line(F.x + 22, F.y + 23, F.x + 104, F.y + 23) + line(F.x + 122, F.y + 23, F.x + 158, F.y + 23) + rect(F.x + F.w - 92, F.y + 12, 70, 21, 4) + "</g>",
];
const cut = [
  rect(H.x, H.y, H.w, H.h, 3),
  path_(`M${P(H.x, H.y)}L${P(H.x + D, H.y + D)}L${P(H.x + D, H.y + H.h - 1)}M${P(H.x + D, H.y + D)}L${P(H.x + H.w - 1, H.y + D)}`),
  '<g stroke-width="1.3">' + hatch(H.x + 8, H.y + 1, H.w - 12, D - 2, 6, -60) + hatch(H.x + 1, H.y + 8, D - 2, H.h - 12, 6, -30) + "</g>",
];
appendKeyed("hole", { frame: { w: 2.6, items: board }, cut: { w: 2.4, items: cut }, trip: { w: 2.4, items: tripBar(CLICK, TRIP.y, TRIP.w, TRIP.h) } });
