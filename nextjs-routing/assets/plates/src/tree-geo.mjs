// The star guide's folders (frames 06 and 09), in plate units: mounted at (160, 100) at their own size.
export const APP = { x: -40, y: 166, w: 776, h: 424, tab: 132 };
export const STARS = { x: 142, y: 236, w: 568, h: 332, tab: 150 };
export const NAME = { x: 166, y: 316, w: 256, h: 228, tab: 150 };
export const TONIGHT = { x: 436, y: 316, w: 250, h: 228, tab: 160 };
const inside = (f, w = 108) => ({ x: f.x + (f.w - w) / 2, y: f.y + 68, w, h: 132 });
export const SHEETS = { list: { x: APP.x + 36, y: 262, w: 108, h: 132 }, name: inside(NAME), tonight: inside(TONIGHT) };
/** The middle of each page file. */
export const MID = Object.fromEntries(Object.entries(SHEETS).map(([k, s]) => [k, [s.x + s.w / 2, s.y + s.h / 2]]));
