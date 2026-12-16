// Where everything is, so that plates and scenes agree. The box is drawn in its own units (520 wide,
// 400 high, plus its feet); a plate places it with { x, y, s }; a scene mounts the plate with
// { x, y, s } again (see src/scenes/_mount.mjs).

export const B = {
  W: 520, H: 400, FOOT: 14,
  T: 30, // how thick the wall is
  RO: 16, RI: 7, // its outer and inner corners
  SLOT: [139, 167], // the one opening on each side
  LINE: 153, // the height of the two thin arrows
  MON: [54, 56, 244, 176], SCR: [68, 70, 216, 138],
  SYS: [50, 264, 420, 84],
  MEM: [316, 56, 154, 84],
  DSK: [316, 162, 154, 92],
};
/** A point of the box in plate units. */
export const at = (b, x, y) => [b.x + x * b.s, b.y + y * b.s];
/** A rectangle of the box in plate units. */
export const rectAt = (b, [x, y, w, h]) => [b.x + x * b.s, b.y + y * b.s, w * b.s, h * b.s];

// Frames 07 to 10, 19 and 21: the agent's board, the box, the booth, the web, on one ground.
export const WORLD = {
  g: 651,
  box: { x: 405, y: 195.6, s: 1.1 },
  line: 195.6 + 153 * 1.1, // 363.9
  booth: { x: 1090, g: 651, y: 363.9 },
  web: { x: 1444, y: 394, r: 150, g: 651, win: [1336, 312, 216, 166] },
  board: { x: 10, w: 292 },
};

// Frames 08, 09 and 20: the same ground, seen further to the right and nearer to the booth.
export const GATE = {
  g: 651,
  box: { x: 130, y: 195.6, s: 1.1 },
  line: 363.9,
  booth: { x: 812, g: 651, y: 363.9, s: 1.25 },
  sign: [1014, 448, 246, 132],
  web: { x: 1430, y: 386, r: 160, g: 651, win: [1306, 298, 248, 190] },
};

// Frames 10 and 18: the small computer from close by.
export const NEAR = {
  g: 700,
  box: { x: 440, y: 161.8, s: 1.3 },
  line: 161.8 + 153 * 1.3, // 360.7
  board: { x: 10, w: 292 },
};

// Frames 12, 13 and 16: the same place as in the world; on the right what the sandbox leaves.
export const STORE = {
  g: 651,
  box: { x: 405, y: 195.6, s: 1.1 },
  line: 363.9,
  board: { x: 10, w: 292 },
  table: [1060, 560, 520], // left, top, width
  mem: [1096, 372, 196, 188], // the two files: left, top, width, height
  dsk: [1352, 412, 154, 148],
};

// Frame 14: two of them, side by side.
export const PAIR = {
  g: 651,
  a: { x: 172, y: 174.9, s: 1.15 },
  b: { x: 988, y: 174.9, s: 1.15 },
  line: 174.9 + 153 * 1.15, // 350.9
};

// Frame 02: the laptop, with three rooms that the program can walk into.
export const LAP = {
  scr: [540, 112, 1024, 500],
  wall: 946, // between the program's room and the three others
  rooms: [[946, 136, 594, 151], [946, 287, 594, 151], [946, 438, 594, 150]],
  sheet: [650, 226, 190, 254],
  thing: 1150, // the middle of each thing
};

// Frame 03: one floor under everything, a fence, and the hole.
export const FLOOR = {
  y: 590, h: 94,
  fence: [40, 282, 610],
  sheet: [238, 316, 192, 252],
  own: { x: 58, y: 196, s: 1.02 }, // the computer of its own: the same one, still without a wall
  hole: [516, 716], // down here, up there
  things: [[886, 576], [1166, 576], [1446, 576]],
  ts: 1.5, // how large they are
};

// Frame 04: a computer with a price, then one made of software inside a machine of steel.
export const STEEL = {
  g: 690,
  shop: { x: -6, y: 330, s: 0.78 },
  body: [520, 104, 1074, 570],
  box: { x: 596, y: 236, s: 0.98 },
  more: [{ x: 1234, y: 232, s: 0.46 }, { x: 1234, y: 451.3, s: 0.46 }],
};

// Frame 15: two clocks.
export const DIAL = { r: 186, y: 372, a: 420, b: 1180 };

// Frame 19: the booth twice; on the left a few addresses are allowed, on the right none.
export const ROUND = {
  g: 620,
  line: 400,
  halves: [0, 826].map((x) => ({ x, wall: [x, 214], booth: { x: x + 300, g: 620, y: 400, s: 1.0 }, web: { x: x + 668, y: 400, r: 98 } })),
};

// Frame 21: the small computer in the middle, above the closing row.
export const LAST = {
  g: 540,
  box: { x: 553, y: 146.7, s: 0.95 },
  line: 146.7 + 153 * 0.95, // 292
};
