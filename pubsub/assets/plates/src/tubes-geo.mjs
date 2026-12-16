// The server in the middle, close up, in screen pixels (the tubes and tank plates and the scenes).
export const T = {
  x: 190, w: 800, top: 274, floor: 868,
  up: { y: 226, x1: 590, w: 40 }, // the pipe from the shop
  cx: [352, 590, 828], tw: 170, t0: 402, t1: 752, // the three glass tubes
  slab: 8, rows: 43, kettle: 3, // the pile: rows of 8 px, and the kettle's row from the bottom
  out: [806, 832, 858], // the pipes to the three desks, at the right
  right: 1040, // where labels start
};
/** The y of a level in a tube: 0 is empty, 1 is full. */
export const level = (f) => T.t1 - 4 - f * T.slab * T.rows;
