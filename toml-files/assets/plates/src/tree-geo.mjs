// Where everything on the wall is, in the film's own pixels (the plates here are 1920 x 1080 and
// lie over the whole frame, so a plate's numbers are the screen's numbers). The branches never
// move: every scene and every plate takes its places from here.

export const WIRE = [262, 381, 500];
export const GROUND = 612;
export const WALL = { x0: 736, x1: 1806, y0: 206 };
export const TRUNK = 1100;
/** Middle of each name plate on its branch. */
export const NAME = { project: [1012, 381], tool: [1188, 500], balck: [1494, 262] };
/** Where a fruit hangs from: the point on the branch. */
export const HANG = { name: [800, 388], version: [906, 388], apple: [1680, 268] };
/** The line Black's picker stands on, and how high its hoop goes: under the branch for tools, and
 *  up at the fruit. */
export const BLACK = { x: 1680, stop: 546, fruit: 404 };
