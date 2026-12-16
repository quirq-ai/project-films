// The room every frame is set in, in screen pixels (1920x1080). Nothing here ever moves: the
// five jobs stand in five columns, login first, and the cabinet (the history) is on the right.

export const JOBS = ["login", "prices", "delivery", "search", "help"];
export const FILE = { login: "login.js", prices: "prices.js", delivery: "delivery.js", search: "search.js", help: "help.html" };
export const SAYS = { login: "Fix the login", prices: "Prices in cents", delivery: "Free delivery over 50", search: "Search ignores capitals", help: "Write the help page" };

// ---- the columns
export const PITCH = 262;
export const CX = [224, 486, 748, 1010, 1272];
export const LEFT = 112, RIGHT = 1384; // the long table, and everything that spans the five jobs

// ---- heights, from the top down
export const TAG = { y: 208, h: 40, w: 172 }; // the jobs' names
export const HEAD = 360; // the middle of an agent's helmet
export const TOP = { back: 434, front: 476, slab: 12 }; // a table's top, seen a little from above
export const FLOOR = 648;
export const LOW = { y: 668, b: 876 }; // the zone under the floor: marks, commands, numbers

// ---- the cabinet: 16 x 16 drawers, one for each first pair of digits of a commit's name
export const CAB = { x: 1458, y: 286, dw: 20, dh: 20 };
const HEX = "0123456789abcdef";
/** [x, y, w, h] of the drawer that a commit's name falls in. */
export const drawer = (id) => [CAB.x + HEX.indexOf(id[1]) * CAB.dw, CAB.y + HEX.indexOf(id[0]) * CAB.dh, CAB.dw, CAB.dh];
export const CABW = 16 * CAB.dw, CABH = 16 * CAB.dh;

// ---- a copy's own cabinet, under its table: a drawer is `cell` wide, the drawers start at y
export const COPY = { cell: 5.75, w: 92, y: 544, e: 4, cap: 10 };

// ---- what the lab wrote (lab/out.txt): the first commit, the five of the one folder, the five
// of the five desks, and the four joins that made a commit of their own
export const SHOP = "a1bb046";
export const ONE = { login: "cebfc21", prices: "3ccbaf0", delivery: "903a3b3", search: "3420a55", help: "79953a9" };
export const FIVE = { login: "cebfc21", prices: "bfb3073", delivery: "7c432ac", search: "8cb4e33", help: "ed74bfe" };
export const JOINS = ["9715bc1", "e4e2f7b", "e4c1a02", "926d971"];

// ---- the tally: five blocks of 10 x 10 marks, a block for each job under its own column
export const GRID = { step: 21, r: 7.4, y: 677 };
/** The middle of mark n (0 to 99) in job j's block. */
export const mark = (j, n) => [CX[j] + ((n % 10) - 4.5) * GRID.step, GRID.y + Math.floor(n / 10) * GRID.step];
// the column under the cabinet: a number, what it counts, and the small print
export const SIDE = { x: 1452, w: 356 };

// ---- the pile: a paper spike, its two sheets (front edge at y, w wide, d deep, leaning by k)
export const SPIKE = { cx: 960, base: 874, tip: 686, y: [822, 766], w: 360, d: 40, k: 16 };
