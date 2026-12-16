// Three wheels in mesh: the digits of 1/7, 1/17 and 1/19, one digit to a tooth (lab steps 1, 2).
// All teeth have one size, so each wheel is as large as its run is long, and one tooth of one
// wheel moves one tooth of the others.
import { P, r1 } from "./lib.mjs";

export const PITCH = 110;
export const TEETH = { w6: "142857", w16: "0588235294117647", w18: "052631578947368421" };
const R = (n) => (n * PITCH) / (2 * Math.PI);
const away = (c, d, deg) => ({ x: c.x - d * Math.cos((deg * Math.PI) / 180), y: c.y + d * Math.sin((deg * Math.PI) / 180) });
const c18 = { x: 1385, y: 478 }, c16 = away(c18, R(18) + R(16), 4.6), c6 = away(c16, R(16) + R(6), 20);
// phase: a tooth of one meets a gap of the next
const dir = (a, b) => Math.atan2(b.y - a.y, b.x - a.x);
const p6 = dir(c6, c16), p16 = dir(c16, c6) + Math.PI / 16, t = dir(c16, c18);
const off = (((t - p16) / ((2 * Math.PI) / 16)) % 1 + 1) % 1; // where the 16 stands at its other mesh, in teeth
const p18 = dir(c18, c16) + (Math.PI * 2 * (0.5 + off)) / 18;
export const WHEELS = {
  w6: { ...c6, n: 6, r: R(6), phase: p6, turn: 1 },
  w16: { ...c16, n: 16, r: R(16), phase: p16, turn: -1 },
  w18: { ...c18, n: 18, r: R(18), phase: p18, turn: 1 },
};
const pol = (c, r, a) => [c.x + r * Math.cos(a), c.y + r * Math.sin(a)];
/** Outline of a wheel with n teeth. */
export function gear(c, { add = 23, ded = 27 } = {}) {
  const u = (2 * Math.PI) / c.n, rt = c.r + add, rr = c.r - ded, slim = c.n < 10 ? 0.84 : 1, wr = (PITCH * 0.255 * slim) / rr, wt = (PITCH * 0.175 * slim) / rt;
  let d = "";
  for (let k = 0; k < c.n; k++) {
    const a = c.phase + k * u;
    d += `${k ? "L" : "M"}${P(...pol(c, rr, a - wr))}L${P(...pol(c, rt, a - wt))}A${r1(rt)} ${r1(rt)} 0 0 1 ${P(...pol(c, rt, a + wt))}L${P(...pol(c, rr, a + wr))}A${r1(rr)} ${r1(rr)} 0 0 1 ${P(...pol(c, rr, a + u - wr))}`;
  }
  return d + "Z";
}
/** One digit per tooth, in the order in which they pass a fixed pointer. */
export function digits(c, s, size = 40) {
  const u = (2 * Math.PI) / c.n;
  return [...s].map((ch, i) => {
    const a = c.phase - c.turn * i * u, [x, y] = pol(c, c.r - 3, a);
    return `<text class="display" font-family="Instrument Serif, serif" font-size="${size}" text-anchor="middle" fill="currentColor" stroke="none" transform="translate(${r1(x)} ${r1(y)}) rotate(${r1((a * 180) / Math.PI + 90)})" y="${r1(size * 0.34)}">${ch}</text>`;
  });
}
