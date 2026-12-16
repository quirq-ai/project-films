// Thirty days (frame 17), in plate units: thirty moons over two places on the desk.
export const DESK4 = 716;
export const NOW = { x: 36, y: 372, w: 288, h: 332 };
export const THEN = { x: 1276, y: 372, w: 288, h: 332 };
export const MOON = 15;
export const DAYS = Array.from({ length: 30 }, (_, i) => {
  const a = ((148 - (116 * i) / 29) * Math.PI) / 180;
  return [800 + 690 * Math.cos(a), 590 - 452 * Math.sin(a)];
});
