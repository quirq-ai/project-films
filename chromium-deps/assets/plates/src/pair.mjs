// Plate "pair": two people, two browser windows with room for a list (frame 02).
//
//   node assets/plates/src/pair.mjs

import { writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { flat } from "./pen.mjs";
import { person, win } from "./parts.mjs";
import { LEFT, RIGHT, TOP } from "./pair-geo.mjs";

const group = (p, w = 1.5) => [...p.main, `<g stroke-width="${w}">${p.det.join("")}</g>`];
writePlate("pair", "Two people, two browsers", {});
appendKeyed("pair", {
  winA: { w: 2.6, items: group(win(flat(LEFT, TOP, 1))) },
  winB: { w: 2.6, items: group(win(flat(RIGHT, TOP, 1))) },
  manA: { w: 2.4, items: group(person(flat(LEFT + 6, TOP - 142, 1.12))) },
  manB: { w: 2.4, items: group(person(flat(RIGHT + 6, TOP - 142, 1.12))) },
});
