// The one place this film happens in, in screen pixels (the plate is 1920 x 1080 and is mounted at
// 1:1). Your station is at the left, GitHub's at the right, the rails run below and one wire above.
// Plate and scenes both read their places from here, so nothing moves from frame 02 to frame 18.

export const FLOOR = 786; // the platforms' top
/** Wheels stand on these lines: the branch line (behind) and the main line (in front). */
export const RAIL = { heron: 815, main: 849 };

export const HOUSE = { x: 130, y: 560, w: 300, h: 226, ridge: [280, 446] };
export const EASEL = { x: 156, y: 586, w: 126, h: 168 }; // the drawing in your station
export const KEY = [370, 712]; // gh's Morse key: middle of its foot
export const SIGNAL = [456, 604]; // Git's signal arm: its pivot

export const HALL = { x: 1140, y: 350, w: 660, h: 436, crown: 214 };
export const SOUNDER = [1210, 640];
export const BOARD = { x: 1256, y: 372, w: 520, h: 322 };
export const NOTICE = { x: 1276, y: 394, w: 322, h: 280 }; // where a pull request is pinned
export const SLIPS = [{ x: 1614, y: 394, w: 146, h: 132 }, { x: 1614, y: 542, w: 146, h: 132 }]; // and bug reports
export const PHONE = { x: 512, y: 424, w: 184, h: 366 }; // your friend's phone, in the yard (15 and 17)
export const BOOK = { x: 1336, y: 708, w: 168, h: 104 }; // the guide, open, on a wagon on the main line

/** Wagons stand here (middle): on your siding, at GitHub's, and as two. */
export const STOP = { merged1: 1410, merged2: 1272, guide: 173,  yours: 545, theirs: 1045, first: 1066, second: 928, joined: 1236 };

/** The wire: your roof, two poles, GitHub's wall. Each span sags a little. */
export const WIRE = { a: [380, 424], p1: [704, 368], p2: [912, 368], b: [1128, 358], sag: 20 };
export const span = ([x0, y0], [x1, y1], sag = WIRE.sag) => `M${x0} ${y0}Q${(x0 + x1) / 2} ${(y0 + y1) / 2 + 2 * sag} ${x1} ${y1}`;
export const spans = () => [span(WIRE.a, WIRE.p1), span(WIRE.p1, WIRE.p2), span(WIRE.p2, WIRE.b)];
/** The whole wire as one path, from your roof to GitHub's wall. */
export const wirePath = () => {
  const q = ([x0, y0], [x1, y1]) => `Q${(x0 + x1) / 2} ${(y0 + y1) / 2 + 2 * WIRE.sag} ${x1} ${y1}`;
  return `M${WIRE.a.join(" ")}${q(WIRE.a, WIRE.p1)}${q(WIRE.p1, WIRE.p2)}${q(WIRE.p2, WIRE.b)}`;
};
