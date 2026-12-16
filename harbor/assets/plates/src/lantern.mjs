// Plate "lantern": the night round. A rail over the quay, and a lantern that hangs from it on a
// runner. It is drawn over crate 1; a scene moves it along the rail from there.
import { path_, rect, circle, writePlate, hatch } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { FILES } from "./stage-geo.mjs";

export const RAIL = 352, X = FILES[0].cx;
writePlate("lantern", "A rail over the quay with a lantern on a runner", {
  main: [path_(`M112,${RAIL}H1040`)],
  det: [path_(`M112,${RAIL + 5}H1040`), path_(`M112,${RAIL - 9}V${RAIL + 14}M1040,${RAIL - 9}V${RAIL + 14}`)],
});
const t = 408; // the lantern's cap
let chain = "";
for (let y = RAIL + 14; y < t - 10; y += 9) chain += `M${X},${y}a2.6,4.6 0 1,0 0.1,0`;
appendKeyed("lantern", {
  body: { w: 2.2, items: [
    `<rect class="tagbox" x="${X - 20}" y="${RAIL - 7}" width="40" height="19" rx="4"/>`, circle(X - 10, RAIL + 2.5, 4), circle(X + 10, RAIL + 2.5, 4),
    `<path stroke-width="1.3" d="${chain}"/>`,
    `<path class="cap" d="M${X - 9},${t}H${X + 9}L${X + 30},${t + 24}H${X - 30}Z"/>`, path_(`M${X - 7},${t}V${t - 8}H${X + 7}V${t}`),
    `<path class="glass" d="M${X - 25},${t + 24}V${t + 88}H${X + 25}V${t + 24}Z"/>`,
    `<path stroke-width="1.3" d="M${X - 8},${t + 24}V${t + 88}M${X + 8},${t + 24}V${t + 88}"/>`,
    `<path class="cap" d="M${X - 31},${t + 88}H${X + 31}V${t + 98}H${X - 31}Z"/>`, path_(`M${X - 20},${t + 98}V${t + 104}H${X + 20}V${t + 98}`),
  ] },
  flame: { w: 1.4, items: [`<path class="petals" d="M${X},${t + 34}C${X + 4},${t + 48} ${X + 11},${t + 54} ${X + 11},${t + 66}A11,11 0 0,1 ${X - 11},${t + 66}C${X - 11},${t + 56} ${X - 3},${t + 50} ${X},${t + 34}Z"/>`] },
});
