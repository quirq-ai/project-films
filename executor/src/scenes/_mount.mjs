// Plate placement shared by the plate scenes: 1600x1000 at 0.9, its y 40 at screen y 150
// (Book's placement, book/src/scenes/_mount.mjs).
export const PL = { s: 0.9, x: 240, y: 114, w: 1440, h: 900 };
export const PX = (x) => Math.round(PL.x + x * PL.s);
export const PY = (y) => Math.round(PL.y + y * PL.s);
