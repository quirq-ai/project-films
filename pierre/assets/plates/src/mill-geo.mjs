// The treadmill's places, in plate units. A million pixels of page is MU units of belt.
import { MILL } from "./geo.mjs";
export const M = { x0: 120, y: 640, mu: 96, r: 44 };
/** Where a place on DiffsHub's page (in pixels from its top) sits on the belt. */
export const mx = (px) => M.x0 + (px / 1e6) * M.mu;
export const WIN = { w: 236, h: 214, bar: 28 }; // the tab that stands on the belt
export const SLIDE = mx(MILL.slide) - mx(MILL.land); // how far the belt carries you back
