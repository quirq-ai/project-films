// The stopwatch of frames 11, 12 and 14 (plate units; mounted at 0.9 at 60,114). One turn is 600 ns.
export const MOUNT = { s: 0.9, x: 60, y: 114 };
export const WATCH = { cx: 311, cy: 500, r: 226, dial: 188, turn: 600 };
/** The point at `ns` on a circle of radius r round the dial (0 at the top, clockwise). */
export const onDial = (ns, r) => { const a = (ns / WATCH.turn) * 2 * Math.PI; return [WATCH.cx + r * Math.sin(a), WATCH.cy - r * Math.cos(a)]; };
