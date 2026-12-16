// wheel: THE CLOCK OF THE NIGHT SKY. A star wheel: a ring for the hours, a plate with an opening whose edge is
// the horizon of Greenwich, and a pointer. The sky that turns behind the opening is the scene's. At the right
// the scale of frames 13 and 16. Keyed: "trip" (the request and its answer), "point" (the pointer).
//
//   node assets/plates/src/wheel.mjs

import { line, circle, path_, mono, P, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { tripBar, msScale } from "./trip-parts.mjs";
import { C, DISC, RIM, horizon, MS, CLICK, AXIS, TRIP } from "./wheel-geo.mjs";

const { main, det, lbl } = msScale({ CLICK, AXIS, MS }, TRIP.y - 14);
const at = ([x, y]) => P(C.x + x, C.y + y);
const ring = (pts) => path_(pts.map((p, i) => (i ? "L" : "M") + at(p)).join("") + "Z");

main.push(circle(C.x, C.y, RIM), circle(C.x, C.y, DISC), circle(C.x, C.y, RIM + 7));
// the opening, with the thickness of the plate: short strokes all along its edge
main.push(ring(horizon()));
const inner = horizon(0, 160), outer = horizon(9, 160);
for (let k = 0; k < 8; k++) det.push(path_(Array.from({ length: 20 }, (_, i) => { const j = k * 20 + i; return `M${at(inner[j])}L${at(outer[j])}`; }).join("")));
det.push(ring(horizon(9)));
// where the pole is, and the four directions
det.push(path_(`M${P(C.x - 7, C.y)}L${P(C.x + 7, C.y)}M${P(C.x, C.y - 7)}L${P(C.x, C.y + 7)}`));
const H = horizon(0, 4), far = [[0, 18.5], [21, 5], [0, -18], [-21, 5]];
["S", "W", "N", "E"].forEach((s, i) => lbl.push(mono(C.x + H[i][0] + far[i][0], C.y + H[i][1] + far[i][1] + (i % 2 ? 1 : 5), s, { anchor: "middle", size: 15, ls: 0, weight: 600 })));
writePlate("wheel", "The clock of the night sky", { con: [], main, det, acc: [], lbl });

appendKeyed("wheel", {
  trip: { w: 2.4, items: tripBar(CLICK, TRIP.y, TRIP.w, TRIP.h) },
  point: { w: 3, items: [line(C.x, C.y - RIM - 14, C.x, C.y - RIM + 1), line(C.x, C.y - DISC - 1, C.x, C.y - DISC + 13), path_(`M${P(C.x - 11, C.y - RIM - 26)}L${P(C.x + 11, C.y - RIM - 26)}L${P(C.x, C.y - RIM - 8)}Z`)] },
});
