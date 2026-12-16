// The shelf of finished pieces: 4 boards of 8 places, 31 jars (the pieces of the toy browser) and one
// place left over. It is drawn at X; frame 10 moves it to the middle of the picture.
export const SH = { x: 130, y: 214, cols: 8, rows: 4, px: 98, py: 161, w: 74, h: 116 };
export const SHW = SH.cols * SH.px;
/** The corner of place n (0 to 31), left to right, top to bottom. */
export const place = (n) => [SH.x + (n % SH.cols) * SH.px + (SH.px - SH.w) / 2, SH.y + (Math.floor(n / SH.cols) + 1) * SH.py - SH.h - 8];
export const MINE = 13, SPARE = 31;                                   // the piece this film follows; the empty place
export const BIG = { x: 1030, y: 226, w: 770, h: 648 };                // the one jar seen up close in frame 09
export const TAG = { x: 1082, y: 372, w: 666, h: 372, rows: [430, 528, 596, 690] }; // its label, and the rows' middles
export const SHIFT = 438;                                             // how far right the shelf stands in frame 10, and at the start of 09
// the machines that made the pieces (frame 09): where each stands on the screen, and the middle of its screen
export const MAKERS = [
  { kind: "desk", x: 164, y: 270, s: 0.96 }, { kind: "laptop", x: 1462, y: 280, s: 1 },
  { kind: "laptop", x: 160, y: 598, s: 1 }, { kind: "desk", x: 1460, y: 590, s: 0.96 },
].map((m) => ({ ...m, cx: m.x + (m.kind === "desk" ? 112 : 150) * m.s, cy: m.y + (m.kind === "desk" ? 74 : 81) * m.s }));
/** Which of them made the piece in place n: the nearest. */
export const maker = (n) => (n % SH.cols < SH.cols / 2 ? 0 : 1) + (n < (SH.cols * SH.rows) / 2 ? 0 : 2);
