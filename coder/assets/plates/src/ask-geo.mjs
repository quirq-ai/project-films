// Where things are in the ask plate. Numbers are screen pixels; the plate is mounted at (160, 108),
// so the plate file subtracts that.
export const OFF = [160, 108];
export const FLOOR = 345; // the floor of the four halls
export const S = 0.62; // the house's scale here
export const HALL = [125, 565, 1005, 1445]; // left walls, one hall a server
export const BAYS = [56, 167, 279]; // the three workers in a hall
export const TB = { x: 740, y: 424, w: 440, head: 44, row: 56, n: 6 };
export const rowTop = (i) => TB.y + TB.head + TB.row * i;
// Who asks: the middle worker of each hall, the side of the table it comes down on, its lane, and
// the row it ends in. It hops over every row above that one.
export const ASK = [
  { hall: 1, side: -1, lane: 706, turn: 384, row: 0 },
  { hall: 2, side: 1, lane: 1214, turn: 384, row: 1 },
  { hall: 0, side: -1, lane: 676, turn: 408, row: 2 },
  { hall: 3, side: 1, lane: 1244, turn: 408, row: 3 },
].map((a) => ({ ...a, from: HALL[a.hall] + BAYS[1] }));
export const SLOT = { x: 776, dy: 46 }; // a badge's bottom middle in a row
// The two grids: 300 jobs each, 25 in a row.
export const GRID = { y: 412, cell: 30, cols: 25, rows: 12, xa: 120, xb: 1050 };
