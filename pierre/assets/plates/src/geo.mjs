// Places shared by the plates and the scenes. The road is drawn to one scale in every frame
// that shows it: 391,316,711 px (103.5 km) from screen x 130 to 1790.
import fs from "node:fs";
export const DATA = JSON.parse(fs.readFileSync(new URL("./data.json", import.meta.url), "utf8"));
export const TOTAL = DATA.total;
export const PX_KM = (96 / 0.0254) * 1000; // CSS pixels in a kilometre, at 96 to the inch
export const km = (px) => px / PX_KM;

/** The road's plate: mounted at s, with its left edge at screen x, its line at plate y BASE. */
export const ROAD = { s: 1.0625, x: 110, w: 1700, h: 1062.5, BASE: 600, x0: 130, x1: 1790 };
/** Screen x of a place on the road, given in pixels from the top of the change. */
export const sx = (px) => ROAD.x0 + ((ROAD.x1 - ROAD.x0) * px) / TOTAL;
/** The same in plate units. */
export const rx = (px) => (sx(px) - ROAD.x) / ROAD.s;
/** Style for a road plate whose line sits at screen y. */
export const roadBox = (y) => `left:${ROAD.x}px;top:${(y - ROAD.BASE * ROAD.s).toFixed(1)}px;width:${ROAD.w}px;height:${ROAD.h}px`;

export const CHROME = 33_554_428; // the tallest element Chrome makes (lab 5)
export const MILL = { long: 12_000_000, slide: 11_000_000, land: 2_000_000 }; // CodeView.ts:741-777
export const HALF = 195_658_355;

/** A plate at 0.9, its y 40 at screen y 150. */
export const PL = { s: 0.9, x: 240, y: 114, w: 1440, h: 900 };
export const box = (m) => `left:${m.x}px;top:${m.y}px;width:${m.w}px;height:${m.h}px`;
