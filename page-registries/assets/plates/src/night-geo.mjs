// The famous gate from the water: where it stands in its plate, and where things can hang from it.
export const NIGHT = { w: 1060, h: 668, cx: 530, base: 540, s: 29.5, hz: 452, moon: [984, 92, 38] };
/** Plate pixels of a point given in the gate's own units (metres from its middle, up from its feet). */
export const on = (x, y) => [NIGHT.cx + x * NIGHT.s, NIGHT.base - y * NIGHT.s];
