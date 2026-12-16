// again: THE SAME STEPS, WHEN THEY REALLY HAPPENED. Two spans of time before the click, the line of the click
// itself, and the road that the page has already travelled. Keyed: "built" and "seen" are the spans, "go" the
// arrow from the table to the page, "road" the trip.
//
//   node assets/plates/src/again.mjs

import { line, path_, arrow, P, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { road } from "./trip-parts.mjs";
import { TABLE, PAGE, WAIT, CLICK, TOP, ROAD, WAY } from "./again-geo.mjs";

writePlate("again", "The same steps, when they really happened", { con: [], main: [line(CLICK, TOP, CLICK, 600)], det: [], acc: [], lbl: [] });
const span = (x0, x1) => path_(`M${P(x0, TOP + 50)}L${P(x0, TOP + 38)}L${P(x1, TOP + 38)}L${P(x1, TOP + 50)}`);
const r = road(WAY, ROAD.x0, ROAD.x1);
appendKeyed("again", {
  built: { w: 2, items: [span(TABLE.x, PAGE.x + PAGE.w)] },
  seen: { w: 2, items: [span(ROAD.x0, WAIT.x + WAIT.w)] },
  go: { w: 3, items: [arrow(TABLE.x + TABLE.w + 8, TABLE.y + TABLE.row * 2.5, PAGE.x - 8, TABLE.y + TABLE.row * 2.5, 12)] },
  road: { w: 2.4, items: [...r.main, '<g stroke-width="1.4">' + r.det.join("") + "</g>"] },
});
