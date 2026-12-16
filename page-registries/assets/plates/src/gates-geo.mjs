// Where the two gates stand in the opening landscape (gates.mjs), and the size of each one's own
// plate. `cx` and `base` are the foot of a gate inside its plate, `s` its pixels a unit.
export const LAND = { w: 1700, h: 676, famous: [452, 474], road: [1335, 490] };
export const GATE = {
  famous: { w: 580, h: 424, cx: 290, base: 400, s: 22 },
  road: { w: 360, h: 288, cx: 180, base: 280, s: 25 },
};
/** Left and top of a gate's plate inside the landscape. */
export const spot = (id) => [LAND[id][0] - GATE[id].cx, LAND[id][1] - GATE[id].base];
