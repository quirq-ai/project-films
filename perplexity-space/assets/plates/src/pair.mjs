// pair: TWO SMALL COMPUTERS, THE SAME IN EVERYTHING BUT THEIR MEMORY. Frame 14.
//
//   node assets/plates/src/pair.mjs

import { writePlate } from "./lib.mjs";
import { box, ground, layers, nameplate } from "./parts.mjs";
import { PAIR as Q } from "./box-geo.mjs";

writePlate("pair", "Two small computers side by side", layers(ground(6, 1594, Q.g, 3), box(Q.a), box(Q.b), nameplate(Q.a, "STARTED FRESH", 244), nameplate(Q.b, "WOKEN FROM ITS FILES", 360)));
