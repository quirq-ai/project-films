// Hooley's result as a stone slab on two columns: one is his proof, the other is the word IF.
// Beside it, how primes are spread: the count of primes up to 100 and Riemann's curve.
export const SLAB = { x: 60, y: 150, w: 800, h: 178 };
export const COL = { left: { x: 150, w: 128 }, right: { x: 640, w: 128 }, top: 328, foot: 716 };
export const GRAPH = { x0: 1060, y0: 668, ux: 6.2, uy: 16.4, n: 100 };
const zeta = (s) => { let t = 0; for (let n = 1; n < 400; n++) t += Math.pow(n, -s); return t + Math.pow(400, 1 - s) / (s - 1); };
const Z = Array.from({ length: 80 }, (_, k) => (k ? zeta(k + 1) : 0));
/** Riemann's count of primes up to x (Gram's series). */
export const R = (x) => { const L = Math.log(x); let t = 1, p = 1; for (let k = 1; k < 80; k++) { p *= L / k; t += p / (k * Z[k]); } return t; };
export const primes = Array.from({ length: 99 }, (_, i) => i + 2).filter((n) => { for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; });
