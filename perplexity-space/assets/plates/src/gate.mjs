// gate: THE BOOTH FROM NEARER. The box on the left, the gateway outside its wall, the notice of what
// is allowed, the web. Frames 08, 09 and 20.
//
//   node assets/plates/src/gate.mjs

import { writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { box, booth, arm, web, sign, ground, layers, nameplate } from "./parts.mjs";
import { GATE as G } from "./box-geo.mjs";

const all = (p) => [...p.main, ...(p.det ?? []).map((x) => x.replace(/\/>$/, ' stroke-width="1.3"/>')), ...(p.lbl ?? [])];
writePlate("gate", "The gateway: a booth outside the wall", layers(ground(6, 1594, G.g, 2), box(G.box)));
appendKeyed("gate", {
  name: { w: 2.6, items: [...nameplate(G.box).main, ...nameplate(G.box).lbl] },
  booth: { w: 2.6, items: all(booth(G.booth)) },
  arm: { w: 2.6, items: arm(G.booth) },
  sign: { w: 2.6, items: all(sign(G.sign, G.g, "ALLOWED")) },
  web: { w: 2.6, items: all(web(G.web)) },
});
