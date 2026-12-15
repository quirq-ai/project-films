// The ten piles of frames 06 and 14, in screen pixels: one column for each harness, alphabetical,
// on one base line. A pile's height is its number of pages, to scale.
export const PILES = { x0: 327, pitch: 155, w: 104, dx: 24, dy: 34, base: 668, t: 17.5 };
export const colX = (i) => PILES.x0 + PILES.pitch * i;
