// The crowd of frame 01, in screen pixels: six rows, the nearest in front. One of them is slow.
export const MOUTH = [612, 470];
const ROWS = [
  { y: 296, n: 12, s: 0.9 }, { y: 376, n: 11, s: 1.02 }, { y: 464, n: 11, s: 1.14 },
  { y: 564, n: 10, s: 1.28 }, { y: 676, n: 9, s: 1.43 }, { y: 800, n: 8, s: 1.6 },
];
const X0 = 884, X1 = 1770;
export const CROWD = ROWS.flatMap(({ y, n, s }, r) => {
  const pad = (r % 2 ? 46 : 8) * s, step = (X1 - X0 - 2 * pad) / (n - 1);
  return Array.from({ length: n }, (_, i) => ({ r, i, x: X0 + pad + i * step, y, s }));
});
export const SLOW = CROWD.findIndex((c) => c.r === 3 && c.i === 4);
