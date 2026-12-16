import { P, display, line, mono, path_, r1, writePlate } from "./lib.mjs";
import { BASE, PRIMES, RULE, RX, TWINS, WALK, X, Y } from "./climb-geo.mjs";
import { appendKeyed } from "./keyed.mjs";

const g = {}, con = [];
// height lines, every ten
for (let v = 10; v <= 50; v += 10) { let d = ""; for (let x = X(0) - 10; x < X(16) + 20; x += 14) d += `M${P(x, Y(v))}h4`; con.push(path_(d)); }
const ridge = [], shade = [], light = [];
const rnd = (n) => { const x = Math.sin(n * 91.7 + 4.2) * 43758.5; return x - Math.floor(x); };
for (let i = 0; i < 16; i++) {
  const [a, b] = [WALK[i], WALK[i + 1]], x1 = X(i), x2 = X(i + 1), y1 = Y(a), y2 = Y(b), down = b < a;
  // a ridge line with a little rock in it
  let d = `M${P(x1, y1)}`;
  const L = Math.hypot(x2 - x1, y2 - y1), n = Math.max(3, Math.round(L / 16)), nx = -(y2 - y1) / L, ny = (x2 - x1) / L;
  for (let k = 1; k < n; k++) { const t = k / n, o = (rnd(i * 31 + k) - 0.5) * 5; d += `L${P(x1 + (x2 - x1) * t + nx * o, y1 + (y2 - y1) * t + ny * o)}`; }
  ridge.push(path_(`${d}L${P(x2, y2)}`));
  // the side away from the light is hatched down to the foot, the lit side has a few lines
  const step = down ? 5.2 : 17, m = Math.max(1, Math.floor((x2 - x1) / step));
  let s = "";
  for (let k = 0; k < m; k++) {
    const t = (k + 0.5) / m, x = x1 + (x2 - x1) * t, y = y1 + (y2 - y1) * t + 5, h = BASE - y;
    if (h < 6) continue;
    const len = down ? h * (0.5 + 0.42 * rnd(i * 17 + k)) : h * (0.16 + 0.2 * rnd(i * 13 + k));
    s += `M${P(x, y)}L${P(x - len * 0.1, Math.min(BASE - 1, y + len))}`;
  }
  if (s) (down ? shade : light).push(path_(s).replace("<path", `<path data-i="${i}"`));
  // spurs: broken lines that run down from each top
  if (down && a >= 10) { let q = `M${P(x1, y1 + 4)}`, x = x1, y = y1 + 4; for (let k = 0; k < 7 && y < BASE - 20; k++) { x += (rnd(i * 7 + k) - 0.62) * 20; y += 18 + rnd(i * 5 + k) * 24; q += `L${P(x, Math.min(y, BASE - 8))}`; } light.push(path_(q).replace("<path", `<path data-i="${i}"`)); }
}
g.ghost = { w: 1.8, items: [path_(ridge.map((p) => / d="([^"]+)"/.exec(p)[1]).join("").replace(/(?!^)M[^L]+/g, ""))] }; // the way ahead, in pencil
g.base = { w: 2.6, items: [line(X(0) - 40, BASE, X(16) + 40, BASE)] };
g.light = { w: 1.1, items: light };
g.shade = { w: 1.1, items: shade };
g.ridge = { w: 2.8, items: ridge };
// numbers: over a top, under a dip, beside a slope
g.num = { w: 1, items: WALK.map((v, i) => {
  const up = i && WALK[i - 1] < v, next = WALK[i + 1], peak = up && next < v, dip = i && !up && next > v && v > 5;
  if (i === 0) return display(X(0) - 18, Y(7) + 8, "7", { anchor: "end", size: 74 });
  if (i === 16) return display(X(16) + 18, Y(1) + 4, "1", { anchor: "start", size: 74 });
  if (peak || v === 5) return display(X(i), Y(v) - 14, String(v), { anchor: "middle", size: 42 });
  if (dip) return display(X(i), Y(v) + 44, String(v), { anchor: "middle", size: 42 }).replace("<text", '<text data-dip="1"');
  return display(X(i) + 12, Y(v) - 8, String(v), { anchor: "start", size: 42 });
}) };
// the rule of numbers, a tick for each prime
g.rule = { w: 2, items: [line(RX(0), RULE.y, RX(100), RULE.y)] };
let t = ""; const ticks = [];
PRIMES.forEach((p, i) => { t += `M${P(RX(p), RULE.y)}v-14`; if (i % 9 === 8 || i === PRIMES.length - 1) { ticks.push(path_(t)); t = ""; } });
g.ticks = { w: 3, items: ticks };
g.arcs = { w: 3, items: TWINS.map(([a, b]) => path_(`M${P(RX(a), RULE.y - 19)}C${P(RX(a), RULE.y - 46)} ${P(RX(b), RULE.y - 46)} ${P(RX(b), RULE.y - 19)}`)) };
g.rnum = { w: 1, items: TWINS.filter(([a]) => a !== 3).map(([a, b]) => mono((RX(a) + RX(b)) / 2, RULE.y + 26, `${a} ${b}`, { anchor: "middle", size: 19, ls: -1 })) };
writePlate("climb", "Seven's walk as a ridge: 7, 22, 11, 34 ... 2, 1, and the primes that stand two apart", { con });
appendKeyed("climb", g);
