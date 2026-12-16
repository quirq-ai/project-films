// Figures that more than one plate draws: a bridge, a whirl, a nucleus. Each returns lists of
// SVG strings per layer, so the map carries them small and the close-ups carry them large.
import { P, circle, hatchCircle, line, path_, r1 } from "./lib.mjs";

/** An arched bridge from x1 to x2 at deck height y. `n` arches, `h` from deck to water. */
export function bridge(x1, x2, y, { n = 5, h = 30, rise = 10, rail = 7, tick = 7 } = {}) {
  const L = x2 - x1, deck = (x) => y - rise * (1 - Math.pow((2 * (x - x1)) / L - 1, 2));
  const curve = (dy) => { let d = ""; for (let i = 0; i <= 24; i++) { const x = x1 + (L * i) / 24; d += `${i ? "L" : "M"}${P(x, deck(x) + dy)}`; } return path_(d); };
  const main = [curve(0), curve(4.5)], det = [curve(-rail)], foot = y + h;
  const w = L / n, pier = Math.min(7, w * 0.13);
  for (let i = 0; i < n; i++) {
    const a = x1 + i * w + pier, b = x1 + (i + 1) * w - pier, top = Math.max(deck(a), deck(b)) + 9, rx = (b - a) / 2;
    const ry = Math.min(rx, foot - top - 2);
    main.push(path_(`M${P(a, foot)}L${P(a, top + ry)}A${r1(rx)} ${r1(ry)} 0 0 1 ${P(b, top + ry)}L${P(b, foot)}`));
  }
  let posts = "";
  for (let x = x1 + tick / 2; x < x2; x += tick) posts += `M${P(x, deck(x))}L${P(x, deck(x) - rail)}`;
  det.push(path_(posts));
  let stone = "";
  for (let i = 1; i < n; i++) { const x = x1 + i * w; for (let k = 0; k < 4; k++) { const yy = deck(x) + 12 + k * ((foot - deck(x) - 12) / 4); stone += `M${P(x - pier, yy)}L${P(x + pier, yy)}`; } }
  if (stone) det.push(path_(stone));
  return { main, det };
}

/** A whirl: `arms` lines that wind from radius R down to r0. */
export function whirl(cx, cy, R, { arms = 9, r0 = 5, wind = 2.6, squash = 0.86, seed = 0.3 } = {}) {
  const out = [];
  for (let k = 0; k < arms; k++) {
    const a0 = (k / arms) * Math.PI * 2 + seed, big = R * (k % 3 === 0 ? 1 : k % 3 === 1 ? 0.86 : 0.94), small = r0 * (1 + (k % 2) * 1.6);
    let d = "";
    const N = 64;
    for (let i = 0; i <= N; i++) {
      const t = i / N, r = big * Math.pow(small / big, t), a = a0 + wind * Math.log(big / r);
      d += `${i ? "L" : "M"}${P(cx + r * Math.cos(a), cy + r * Math.sin(a) * squash)}`;
    }
    out.push(path_(d));
  }
  return out;
}

/** A nucleus: balls back to front, each hiding what is behind it. Every other kind is hatched. */
export function nucleus(cx, cy, R, { r = R * 0.36, hatch = 5 } = {}) {
  const spots = [];
  const ring = (n, rad, turn) => { for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2 + turn; spots.push([cx + rad * Math.cos(a), cy + rad * Math.sin(a) * 0.94]); } };
  ring(9, R * 0.74, 0.2);
  ring(5, R * 0.42, 0.75);
  spots.push([cx, cy]);
  return spots.map(([x, y], i) => {
    const solid = `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="var(--bg)"/>`;
    return { ball: solid, shade: i % 2 ? hatchCircle(x, y, r * 0.92, hatch, -45) : path_(`M${P(x - r * 0.3, y)}L${P(x + r * 0.3, y)}M${P(x, y - r * 0.3)}L${P(x, y + r * 0.3)}`), hatched: i % 2 === 1 };
  });
}

/** A compass rose with eight points. */
export function rose(cx, cy, R) {
  const main = [circle(cx, cy, R * 0.62), circle(cx, cy, R * 0.16)], det = [circle(cx, cy, R * 0.56)];
  for (let k = 0; k < 8; k++) {
    const a = (k * Math.PI) / 4, L = k % 2 ? R * 0.62 : R, w = k % 2 ? 0.2 : 0.24;
    const tip = [cx + L * Math.sin(a), cy - L * Math.cos(a)], side = (s) => [cx + R * 0.2 * Math.sin(a + s * Math.PI * w), cy - R * 0.2 * Math.cos(a + s * Math.PI * w)];
    const [l, rr] = [side(-1), side(1)];
    main.push(path_(`M${P(...l)}L${P(...tip)}L${P(...rr)}`));
    let h = "";
    for (let i = 1; i < 7; i++) { const t = i / 7, p = [cx + (tip[0] - cx) * t, cy + (tip[1] - cy) * t], q = [rr[0] + (tip[0] - rr[0]) * t, rr[1] + (tip[1] - rr[1]) * t]; h += `M${P(...p)}L${P(...q)}`; }
    det.push(path_(h));
    det.push(line(cx + R * 0.16 * Math.sin(a), cy - R * 0.16 * Math.cos(a), tip[0], tip[1]));
  }
  return { main, det };
}
