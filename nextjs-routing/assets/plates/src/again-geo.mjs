// Frame 18 (plate units: mounted at (160, 100) at its own size): the whole film in one row, in the order in
// which it happened. Built: the table and the page. Seen: the trip to the place where the page waits. Then the click.
import { polesBetween, wirePoints } from "./trip-geo.mjs";

export const TABLE = { x: -34, y: 352, w: 206, row: 46 };
export const PAGE = { x: 226, y: 322, w: 150 }; // 1.28 times as high as wide
export const WAIT = { x: 678, y: 362, w: 98 };
export const CLICK = 800;
export const TOP = 252; // the row begins here
const G = { cx: 540, top: 538, R: 520 };
export const ROAD = { x0: 404, x1: 666 };
const POLES = polesBetween(ROAD.x0 + 6, ROAD.x1 - 6, 3, 152, G);
const posts = [[PAGE.x + PAGE.w + 8, 392], ...POLES.map(([x, y, h, a]) => [x + Math.sin(a) * (h - 10), y - Math.cos(a) * (h - 10)]), [WAIT.x - 2, 392]];
export const WAY = { poles: POLES, posts, wire: wirePoints(posts, 11, 6), g: G };
