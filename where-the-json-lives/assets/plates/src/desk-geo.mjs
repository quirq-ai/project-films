// Where everything is at the desk, for 09 to 13 (screen pixels).
export const G = {
  win: [120, 214, 400, 340], // the glass: x, y, w, h
  cal: [572, 226, 128, 150],
  sh: { x: 1396, w: 410, h: 146, rows: [346, 498, 650, 792] }, // the shelves; rows: where things stand
  top: 796, face: 814, base: 884, // the desk: its top, its front, the floor
  file: [742, 702, 436, 94], // the drawer that stands on the desk: 1042.json
  umb: [1774, 616, 0.79], // the umbrella on shelf 3, lying down: the end of its handle, and its scale
};
/** The cards: the one in the drawer, and the copy each program takes. Same size, same height. */
export const CARD = { w: 414, font: 24, lh: 35, pad: [20, 26], y: 306, mid: 753, left: 300, right: 1206 };
