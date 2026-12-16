// world: THE SMALL COMPUTER, THE BOOTH OUTSIDE ITS WALL, AND THE WEB. The main view of the film
// (frames 07 to 10 and 21). The booth and the web are keyed, because they arrive on their words.
//
//   node assets/plates/src/world.mjs

import { line, path_, P, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { box, booth, arm, web, ground, layers, nameplate } from "./parts.mjs";
import { WORLD as W } from "./box-geo.mjs";

const b = box(W.box);
const g = ground(6, 1594, W.g, 2);
writePlate("world", "A small computer inside its wall", layers(g, b));

const all = (p) => [...p.main.map((x) => x), ...p.det.map((x) => x.replace(/\/>$/, ' stroke-width="1.3"/>')), ...p.lbl];
const bd = W.board;
appendKeyed("world", {
  legs: { w: 2.4, items: [line(bd.x + 46, 566, bd.x + 30, W.g), line(bd.x + bd.w - 46, 566, bd.x + bd.w - 30, W.g), line(bd.x + 40, 606, bd.x + bd.w - 40, 606)] },
  name: { w: 2.6, items: [...nameplate(W.box).main, ...nameplate(W.box).lbl] },
  booth: { w: 2.6, items: all(booth(W.booth)) },
  arm: { w: 2.6, items: arm(W.booth) },
  web: { w: 2.6, items: all(web(W.web)) },
});
