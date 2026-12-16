// Seven's walk in the Collatz puzzle as a mountain ridge (lab step 1), and the primes up to 100
// on a rule, with an arc over every two that stand two apart.
export const WALK = [7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1];
export const X0 = -52, DX = 73, BASE = 666, UY = 9;
export const X = (i) => X0 + i * DX, Y = (v) => BASE - v * UY;
export const RULE = { x0: -112, y: 802, u: 13.2 };
export const RX = (n) => RULE.x0 + n * RULE.u;
export const PRIMES = Array.from({ length: 99 }, (_, i) => i + 2).filter((n) => { for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; });
export const TWINS = PRIMES.filter((p) => PRIMES.includes(p + 2)).map((p) => [p, p + 2]);
