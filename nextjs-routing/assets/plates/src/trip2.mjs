// trip2: ASKED BEFORE THE CLICK. The wire and the server of the trip plate, with room at the left for
// the phone and for the twelve places where the browser keeps what it has fetched.
//
//   node assets/plates/src/trip2.mjs

import { line, hatch, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { RACK2 as K2, BAY2, TRIP2, ground } from "./trip-geo.mjs";
import { rack, road } from "./trip-parts.mjs";

const x0 = 884, x1 = K2.x - 24;
const R = road(TRIP2, x0, x1), K = rack(K2, BAY2);
const main = [...R.main, ...K.main, line(480, ground(x0, TRIP2.g), x0, ground(x0, TRIP2.g)), line(x1, ground(x1, TRIP2.g), 1646, ground(x1, TRIP2.g))];
const det = [...R.det, ...K.det, hatch(K2.x + 4, K2.y + K2.h + 16, K2.w + 44, 10, 7, -30)];
// the middle stays free for a word, so the clouds of the long trip are left out
writePlate("trip2", "Asked before the click", { con: [], main, det, acc: [], lbl: [] });
appendKeyed("trip2", { there: { w: 3.6, items: [R.wire] }, back: { w: 3.6, items: [R.back] } });
