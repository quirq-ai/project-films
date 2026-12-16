// The small room on floor 67, enlarged: a wall of twenty-five places, five by five. The same
// drawing, in the same place on the screen, in 07, 10 and 14.
export const ROOMBOX = { x: 640, y: 236, w: 732, h: 608 };
export const HOLE = { x: 672, y: 284, w: 128, h: 100 };
export const hole = (i) => ({ x: HOLE.x + (i % 5) * HOLE.w, y: HOLE.y + Math.floor(i / 5) * HOLE.h });
/** The place SPIDER stands in: the middle one. */
export const MID = 12;
/** A card in a place. */
export const inHole = (i, w = 114) => ({ x: hole(i).x + (HOLE.w - w) / 2, y: hole(i).y + (HOLE.h - w * (176 / 300)) / 2 + 2, w });
