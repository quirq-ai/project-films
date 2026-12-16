// The open book of frame 16: where its pages are and how they bend. Plate units.
export const SPINE = 800, EDGE = 704, TOP = 112, FOOT = 770;
/** How far a line on the page is moved down at distance d from the spine: it dips into the
 *  gutter and rises a little in the middle of the page. */
export const bend = (d) => 34 * Math.exp(-d / 36) - 15 * Math.sin(Math.PI * Math.min(1, d / EDGE));
/** A point on the left (side -1) or right (side 1) page: d from the spine, y before bending. */
export const on = (side, d, y) => [SPINE + side * d, y + bend(d)];
