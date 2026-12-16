// The plate library in screen coordinates: every point is moved by the mount's corner.
import * as lib from "./lib.mjs";
import { OX, OY } from "./tower-geo.mjs";

export const Q = (x, y) => lib.P(x - OX, y - OY);
export const line = (a, b, c, d) => lib.line(a - OX, b - OY, c - OX, d - OY);
export const circle = (x, y, r) => lib.circle(x - OX, y - OY, r);
export const ellipse = (x, y, rx, ry) => lib.ellipse(x - OX, y - OY, rx, ry);
export const rect = (x, y, w, h, rx) => lib.rect(x - OX, y - OY, w, h, rx);
export const path_ = lib.path_;
export const hatch = (x, y, w, h, s, a) => lib.hatch(x - OX, y - OY, w, h, s, a);
export const ticks = (a, b, c, d, ...r) => lib.ticks(a - OX, b - OY, c - OX, d - OY, ...r);
export const centreLine = (a, b, c, d, p) => lib.centreLine(a - OX, b - OY, c - OX, d - OY, p);
export const dimLine = (a, b, c, d) => lib.dimLine(a - OX, b - OY, c - OX, d - OY);
export const arrow = (a, b, c, d, s) => lib.arrow(a - OX, b - OY, c - OX, d - OY, s);
export const mono = (x, y, t, o) => lib.mono(x - OX, y - OY, t, o);
export const note = (x, y, t, o) => lib.note(x - OX, y - OY, t, o);
export const display = (x, y, t, o) => lib.display(x - OX, y - OY, t, o);
export const { rand, writePlate, r1 } = lib;
/** One path from many pieces. */
export const join = (ds) => lib.path_(ds.join(""));
export const M = (x1, y1, x2, y2) => `M${Q(x1, y1)}L${Q(x2, y2)}`;
/** A circle as path data, so that many can share one path. */
export const O = (x, y, r) => `M${Q(x - r, y)}a${r},${r} 0 1,0 ${2 * r},0a${r},${r} 0 1,0 ${-2 * r},0`;
/** An opaque shape, painted with the page behind a drawing. Not a stroke. */
export const solid = (d, cls = "solid") => `<path class="${cls}" d="${d}" stroke="none"/>`;
export const box = (x, y, w, h) => `M${Q(x, y)}h${w}v${h}h${-w}Z`;
