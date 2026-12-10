// Plate placement shared by the plate scenes: 1600x1000 at 0.9, its y 40 at screen y 150.
// PX and PY map plate coordinates to the screen, for anything a scene lays over a plate.
export const PL = { s: 0.9, x: 240, y: 114, w: 1440, h: 900 };
export const PX = (x) => Math.round(PL.x + x * PL.s);
export const PY = (y) => Math.round(PL.y + y * PL.s);
