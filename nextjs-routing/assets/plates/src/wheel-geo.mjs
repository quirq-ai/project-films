// Frame 17: a star wheel, the old clock of the night sky (plate units: mounted at (160, 100) at its own size).
// The pole is its middle, a star stands as far out as it stands away from the pole, and the wheel turns
// once in 24 hours under a fixed pointer. What lies inside the curve is above the horizon in Greenwich.
// The same sum as height() in lab/site/lib/stars.js, so the wheel and the page always agree.
import { REAL } from "./sky-real.mjs";

export const C = { x: 224, y: 388 };
export const DISC = 226, RIM = 262; // the sky, and the ring of hours around it
export const DEG = DISC / 147; // one degree away from the pole
const rad = Math.PI / 180, LAT = 51.48;

/** How far the sky has turned over Greenwich, in degrees. */
export const turn = (now) => (280.46061837 + 360.98564736629 * (now / 86400000 - 10957.5)) % 360;
/** A place in the sky on the wheel at that turn: south is down, east is left, as you see it looking up. */
export const onWheel = ([ra, dec], th) => {
  const r = (90 - dec) * DEG, h = (th - ra) * rad;
  return [r * Math.sin(h), r * Math.cos(h)];
};
/** The horizon: where a star stands exactly at height 0. `out` moves the curve outwards. */
export const horizon = (out = 0, n = 120) =>
  Array.from({ length: n }, (_, i) => {
    const h = (i * 2 * Math.PI) / n, dec = Math.atan(-Math.cos(h) / Math.tan(LAT * rad)) / rad, r = (90 - dec) * DEG + out;
    return [r * Math.sin(h), r * Math.cos(h)];
  });
/** The stars of one constellation on the wheel. */
export const onSky = (slug, th) => REAL[slug].map((s) => onWheel(s, th));

// the same scale in milliseconds as in frames 13 and 16, in the same place
export { MS, CLICK, AXIS, TRIP } from "./hole-geo.mjs";
