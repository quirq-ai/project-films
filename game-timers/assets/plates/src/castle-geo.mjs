// Our own castle, in screen pixels: the castle and tower plates are mounted at 0,0 and full size,
// so a plate's numbers are the screen's numbers. Every frame takes its places from here.
export const GROUND = 852;
export const GATE = { x0: 132, x1: 364, tw: 64, top: 628, wall: 676, arch: [248, 34, 768] }; // arch: middle, radius, spring
export const BACK = { cx: 268, r: 46, top: 478, apex: 356, pole: 306 };
export const WALL1 = { x: 364, w: 82, top: 716 };
export const KEEP = { x: 446, w: 204, top: 452, para: 420 };
export const WALL2 = { x: 650, w: 126, top: 716 };
// the new tower: a stump until it is finished
export const NEW = { cx: 838, r: 62, stump: 738, top: 470, apex: 314, pole: 258 };
export const POLES = [736, 800, 876, 940];
export const DECKS = [764, 676, 588, 500];
// the sundial on the keep: the foot of its rod, and the length of an hour line
export const DIAL = { x: 548, y: 568, R: 76 };

// A sundial on a wall that faces south, at 47 degrees north. The angle of the shadow from straight
// down, for a number of hours after noon: to the left in the morning, to the right in the afternoon.
export const LAT = 47;
export const shadowAt = (h) => (Math.atan2(Math.cos((LAT * Math.PI) / 180) * Math.sin((h * Math.PI) / 12), Math.cos((h * Math.PI) / 12)) * 180) / Math.PI;
/** A point on the line of an hour, r from the foot of the rod. */
export const onDial = (h, r, d = DIAL) => { const a = (shadowAt(h) * Math.PI) / 180; return [d.x + r * Math.sin(a), d.y + r * Math.cos(a)]; };

// the same dial, close up (frame 05): the pin at five o'clock stands at the height of the number beside it
export const BIG = { x: 556, y: 372, R: 378 };
// The pin stands where the line of five o'clock meets the outer ring: onDial(5, R).

// The hill cut open (frames 02 and 17): the castle at k of its size, its ground at y = ground.
// x0 to x1 is the flat part it stands on, vault is the cellar under it.
export const CUT = { k: 0.52, x: 264, y: 27, ground: 470, x0: 322, x1: 800, vault: { x: 556, r: 176, spring: 660, rise: 146, floor: 862 } };
