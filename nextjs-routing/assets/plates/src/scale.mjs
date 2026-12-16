// scale: THE SAME TRIP, BEFORE THE CLICK OR AFTER IT. The click is the zero of one scale in milliseconds.
// The trip is the road of the other plates, drawn as long as it takes. Keyed: "before" and "after" are the
// same trip in the two rows, "none" is the empty place in the second one.
//
//   node assets/plates/src/scale.mjs

import { line, rect, path_, mono, P, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { tripBar } from "./trip-parts.mjs";
import { dashes } from "./folder-parts.mjs";
import { MS, CLICK, BAR, TRIP, AXIS } from "./scale-geo.mjs";

const con = [], main = [], det = [], lbl = [];
// the scale after the click
main.push(line(CLICK, AXIS, CLICK + 152 * MS, AXIS));
let small = "", big = "";
for (let t = 0; t <= 150; t += 10) {
  const x = CLICK + t * MS;
  if (t % 50) small += `M${P(x, AXIS)}L${P(x, AXIS + 9)}`;
  else {
    big += `M${P(x, AXIS - 6)}L${P(x, AXIS + 14)}`;
    lbl.push(mono(x + (t ? 0 : 14), AXIS + 33, t === 150 ? "150 ms" : String(t), { anchor: t ? "middle" : "start", size: 19, ls: 0.5 }));
  }
}
det.push(path_(small), path_(big));
// before it there is no scale: the line is broken off
con.push(dashes([[-40, AXIS], [CLICK - 70, AXIS]], 14, 12));
main.push(path_(`M${P(CLICK - 60, AXIS + 11)}L${P(CLICK - 48, AXIS - 11)}M${P(CLICK - 46, AXIS + 11)}L${P(CLICK - 34, AXIS - 11)}`), line(CLICK - 36, AXIS, CLICK, AXIS));
// the click, all the way down
main.push(line(CLICK, 98, CLICK, 680));
writePlate("scale", "The same trip, before the click or after it", { con, main, det, acc: [], lbl });

const ex = TRIP.before, ey = BAR.b;
appendKeyed("scale", {
  before: { w: 2.4, items: tripBar(TRIP.before, BAR.a, TRIP.w, BAR.h) },
  after: { w: 2.4, items: tripBar(CLICK, BAR.b, TRIP.w, BAR.h) },
  none: { w: 2, items: [dashes([[ex, ey], [ex + TRIP.w, ey], [ex + TRIP.w, ey + BAR.h], [ex, ey + BAR.h], [ex, ey]], 11, 10)] },
});
