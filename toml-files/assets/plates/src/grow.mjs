// The orchard's parts, drawn with one pen: limbs, leaves, fruit, pickers, a slice of cake. Each
// function returns SVG strings in the colours of its group (currentColor), and gives a class to
// what a scene moves on its own:
//   .m  an opaque shape behind a drawing, so that the wires don't show through it
//   .o  an outline, drawn on     .b  bark, hatching and veins, drawn on after it
//   .lf a leaf, which unfolds from its own foot (data-o is that point)

import { P, r1, rand } from "./lib.mjs";

// ---------------------------------------------------------------- curves
const cr = (a, b, c, d, t) => [0, 1].map((i) => 0.5 * (2 * b[i] + (c[i] - a[i]) * t + (2 * a[i] - 5 * b[i] + 4 * c[i] - d[i]) * t * t + (3 * b[i] - a[i] - 3 * c[i] + d[i]) * t * t * t));
/** Points along a soft curve through pts. */
export function along(pts, per = 8) {
  const out = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[i], c = pts[i + 1], d = pts[Math.min(pts.length - 1, i + 2)];
    for (let j = 0; j < per; j++) out.push(cr(a, b, c, d, j / per));
  }
  out.push(pts[pts.length - 1]);
  return out;
}
/** A soft path through points. */
export function soft(q, move = true) {
  let d = move ? `M${P(...q[0])}` : `L${P(...q[0])}`;
  for (let i = 1; i < q.length - 1; i++) d += `Q${P(...q[i])} ${P((q[i][0] + q[i + 1][0]) / 2, (q[i][1] + q[i + 1][1]) / 2)}`;
  return d + `L${P(...q[q.length - 1])}`;
}

/** A limb along pts, from width w0 to w1: an opaque shape, its two edges, its bark. */
export function limb(pts, w0, w1, { seed = 1, per = 8, bark = 14, cap = true, knots = [], rough = 0.3 } = {}) {
  const s = along(pts, per), n = s.length, A = [], B = [], dir = [];
  // w0 may be a list: the width at each point
  const wide = Array.isArray(w0) ? along(w0.map((v) => [v, 0]), per).map((v) => v[0]) : null;
  s.forEach(([x, y], i) => {
    const a = s[Math.max(0, i - 1)], b = s[Math.min(n - 1, i + 1)], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const nx = -(b[1] - a[1]) / L, ny = (b[0] - a[0]) / L, u = i / (n - 1);
    const w = ((wide ? wide[i] : w0 + (w1 - w0) * u) / 2) * (1 + rough * (rand(i, seed) - 0.5));
    dir.push([nx, ny, w]);
    A.push([x + nx * w, y + ny * w]);
    B.push([x - nx * w, y - ny * w]);
  });
  const tip = cap ? `Q${P(s[n - 1][0] + (s[n - 1][0] - s[n - 2][0]) * 0.5, s[n - 1][1] + (s[n - 1][1] - s[n - 2][1]) * 0.5)} ${P(...B[n - 1])}` : "";
  const out = [`<path class="m" d="${soft(A)}${soft([...B].reverse(), false)}Z"/>`, `<path class="o" d="${soft(A)}${tip}"/>`, `<path class="o" d="${soft(B)}"/>`];
  out.push(`<path class="hot" d="${soft(A)}${tip}"/>`, `<path class="hot" d="${soft(B)}"/>`);
  let d = "";
  for (let j = 0; j < bark; j++) {
    const len = 2 + Math.floor(rand(j, seed + 3) * 5), i0 = Math.floor(rand(j, seed + 5) * Math.max(1, n - len - 1)), off = (rand(j, seed + 7) - 0.5) * 1.15;
    const q = [];
    for (let i = i0; i <= Math.min(n - 1, i0 + len); i++) q.push([s[i][0] + dir[i][0] * dir[i][2] * off, s[i][1] + dir[i][1] * dir[i][2] * off]);
    if (q.length > 1) d += soft(q);
  }
  if (d) out.push(`<path class="b" d="${d}"/>`);
  for (const [u, r] of knots) {
    const i = Math.round(u * (n - 1));
    out.push(`<path class="b" d="M${P(s[i][0] - r, s[i][1])}a${r1(r)},${r1(r * 0.7)} 0 1 0 ${r1(2 * r)},0a${r1(r)},${r1(r * 0.7)} 0 1 0 ${r1(-2 * r)},0M${P(s[i][0] - r * 0.4, s[i][1])}a${r1(r * 0.4)},${r1(r * 0.3)} 0 1 0 ${r1(0.8 * r)},0a${r1(r * 0.4)},${r1(r * 0.3)} 0 1 0 ${r1(-0.8 * r)},0"/>`);
  }
  return out.join("\n");
}

// ---------------------------------------------------------------- leaves
const turn = (x, y, a) => { const c = Math.cos((a * Math.PI) / 180), s = Math.sin((a * Math.PI) / 180); return ([u, v]) => P(x + u * c - v * s, y + u * s + v * c); };
/** A leaf whose foot is at x, y: a degrees from the right, L long. */
export function leaf(x, y, a, L = 40, fat = 0.3) {
  const W = L * fat, t = turn(x, y, a), f = 0.16 * L;
  const body = `M${t([f, 0])}C${t([L * 0.3, -W * 1.3])} ${t([L * 0.72, -W * 1.05])} ${t([L, 0])}C${t([L * 0.72, W * 1.05])} ${t([L * 0.3, W * 1.3])} ${t([f, 0])}Z`;
  let v = `M${t([0, 0])}L${t([L * 0.9, 0])}`;
  for (const u of [0.36, 0.52, 0.68]) for (const s of [-1, 1]) v += `M${t([L * u, 0])}L${t([L * (u + 0.13), s * W * 0.72])}`;
  return `<g class="lf" data-o="${r1(x)} ${r1(y)}"><path class="o" d="${body}"/><path class="b" d="${v}"/></g>`;
}
/** A spur with a few leaves: [x, y, [angles], length]. */
export const spur = (x, y, angles, L = 38, seed = 1) => angles.map((a, i) => leaf(x + (i - (angles.length - 1) / 2) * 3, y, a, L * (0.86 + 0.28 * rand(i + Math.round(x), seed)))).join("\n");

// ---------------------------------------------------------------- fruit. All hang from 0,0.
const APPLE = "M0,30C13,15 52,15 53,60C54,97 27,121 11,118C4,117 -4,117 -11,118C-27,121 -54,97 -53,60C-52,15 -13,15 0,30Z";
export const APPLE_MID = 68;
/** An apple, its stalk and a leaf. n: what is written on it. */
export const apple = (n = "40", { leafy = true, size = 60 } = {}) => `${leafy ? leaf(1, 16, -28, 42) : ""}
<path class="o body" d="${APPLE}"/><path class="o" d="M0,31C2,20 1,10 -2,0"/><path class="b" d="M-9,31C-4,36 5,36 10,31"/>
<path class="b sh" d="M45,52C49,70 44,91 31,105M37,45C41,64 37,86 25,104M46,70C45,80 42,88 37,95"/><path class="b sh" d="M-42,46C-45,56 -45,66 -43,74"/>
<text x="0" y="${APPLE_MID + size * 0.33}" text-anchor="middle" font-size="${size}" class="display">${n}</text>`;
const PEAR = "M0,18C13,18 16,30 19,44C23,62 44,70 44,95C44,119 25,130 0,130C-25,130 -44,119 -44,95C-44,70 -23,62 -19,44C-16,30 -13,18 0,18Z";
export const pear = (s, { size = 18 } = {}) => `${leaf(-1, 12, 205, 34)}
<path class="o body" d="${PEAR}"/><path class="o" d="M0,19C-1,11 2,5 1,0"/><path class="b" d="M-5,129C-3,125 3,125 5,129"/>
<path class="b sh" d="M37,82C42,98 36,114 22,122M30,78C34,92 30,108 18,118"/>
<text x="0" y="${95 + size * 0.36}" text-anchor="middle" font-size="${size}" class="mono" font-weight="600">${s}</text>`;
/** A banana hanging like a new moon: 200 high, its horns to the right. */
export const BANANA = { w: 150, h: 206 };
export const banana = () => `<path class="o body" d="M6,10C-3,14 -5,24 -14,36C-44,62 -62,96 -54,134C-45,174 0,204 58,199C66,198 70,190 64,185C61,182 56,183 50,182C14,172 -4,148 -4,114C-4,84 8,62 14,40C18,28 16,16 13,11Z"/>
<path class="o" d="M6,10C4,6 4,2 5,-2L15,-1C14,4 14,7 13,11"/>
<path class="b" d="M3,32C-26,62 -42,98 -34,132C-26,164 6,188 50,190M-5,36C-38,64 -52,98 -45,133C-37,168 4,194 56,194M9,44C-8,74 -20,100 -14,128C-8,154 14,174 46,184"/>
<path class="b sp" d="M-33,92l5,-9M-38,118l1,-10M-22,152l-7,-9M2,174l-9,-6M-16,78l6,-8"/>`;

// ---------------------------------------------------------------- the picker: a hoop, a basket, a pole
const arc = (rx, ry, y, from, to) => `M${P(Math.cos(from) * rx, y + Math.sin(from) * ry)}A${rx},${ry} 0 0 1 ${P(Math.cos(to) * rx, y + Math.sin(to) * ry)}`;
export const HOOP = { rx: 64, ry: 16, deep: 84 };
/** Two drawings, one behind the fruit and one in front. The hoop's middle is at 0,0; len is the
 *  pole, from the hoop down. Its fingers stand around the rim. */
export function picker(len, { rx = HOOP.rx, ry = HOOP.ry, deep = HOOP.deep, pole = 13, foot = true } = {}) {
  const PI = Math.PI, bx = rx * 0.36, by = ry * 0.36;
  const rib = (a) => { const c = Math.cos(a), s = Math.sin(a); return `M${P(c * rx, s * ry)}Q${P(c * rx * 0.98, deep * 0.66 + s * ry * 0.6)} ${P(c * bx, deep + s * by)}`; };
  const fin = (a) => { const c = Math.cos(a), s = Math.sin(a), h = deep * 0.24; return `M${P(c * rx, s * ry)}C${P(c * rx * 1.1, s * ry - h * 0.5)} ${P(c * rx * 1.08, s * ry - h)} ${P(c * rx * 0.92, s * ry - h * 1.08)}`; };
  const R = (from, n, f) => Array.from({ length: n }, (_, i) => f(from + (PI * (i + 0.5)) / n)).join("");
  const back = `<path class="o" d="${arc(rx, ry, 0, PI, 2 * PI)}"/><path class="b" d="${R(PI, 5, rib)}${arc(rx * 0.9, ry * 0.85, deep * 0.46, PI, 2 * PI)}"/><path class="o fi" d="${R(PI, 5, fin)}"/>`;
  const h = pole / 2, f = deep + 20;
  const front = `<path class="m" d="M${P(-h, f)}L${P(h, f)}L${P(h, len)}L${P(-h, len)}Z"/><path class="o" d="${arc(rx, ry, 0, 0, PI)}"/><path class="b" d="${R(0, 7, rib)}${arc(rx * 0.9, ry * 0.85, deep * 0.46, 0, PI)}"/>
<path class="o" d="${arc(bx, by, deep, 0, PI)}M${P(-bx, deep)}L${P(-h - 2, f)}M${P(bx, deep)}L${P(h + 2, f)}"/><path class="o fi" d="${R(0, 5, fin)}"/>
<path class="o" d="M${P(-h - 2, f)}L${P(h + 2, f)}L${P(h + 2, f + 22)}L${P(-h - 2, f + 22)}Z"/><path class="b" d="M${P(-h - 2, f + 7)}L${P(h + 2, f + 7)}M${P(-h - 2, f + 14)}L${P(h + 2, f + 14)}"/>
<path class="o" d="M${P(-h, f + 22)}L${P(-h, len)}${foot ? `L${P(h, len)}` : ""}"/><path class="o" d="M${P(h, f + 22)}L${P(h, len)}"/>
<path class="b" d="M${P(-h * 0.3, f + 40)}L${P(-h * 0.2, f + 40 + (len - f) * 0.3)}M${P(h * 0.35, f + 70)}L${P(h * 0.3, f + 70 + (len - f) * 0.36)}"/>`;
  return { back, front };
}
/** A paper name tag on a string: its eye is at 0,0 and it hangs to the left (or right) of it. */
export function tag(s, { size = 38, side = -1, drop = 34, cls = "display" } = {}) {
  const w = s.length * size * (cls === "mono" ? 0.6 : 0.41) + 38, hh = size * 1.36, x = side < 0 ? -w - 14 : 14, n = 12;
  const L = x, Rr = x + w, y = drop - hh / 2, b = drop + hh / 2, nose = side < 0 ? Rr + n : L - n;
  const body = side < 0 ? `M${P(L, y)}L${P(Rr - 6, y)}L${P(nose, drop)}L${P(Rr - 6, b)}L${P(L, b)}Z` : `M${P(Rr, y)}L${P(L + 6, y)}L${P(nose, drop)}L${P(L + 6, b)}L${P(Rr, b)}Z`;
  const ex = side < 0 ? nose - 12 : nose + 12;
  return `<path class="b" d="M0,0C${P(side * -2, drop * 0.4)} ${P(ex - side * 6, drop * 0.5)} ${P(ex, drop)}"/><path class="o body" d="${body}"/><circle class="b" cx="${r1(ex)}" cy="${drop}" r="3.4"/><text x="${r1(side < 0 ? (L + Rr) / 2 - 4 : (L + Rr) / 2 + 4)}" y="${r1(drop + size * 0.35)}" text-anchor="middle" font-size="${size}" class="${cls}" font-weight="600">${s}</text>`;
}

// ---------------------------------------------------------------- a slice of cake, 64 x 58
export const cake = () => `<path class="o body" d="M4,30L50,14C58,20 61,25 61,31L61,50L4,50Z"/><path class="o" d="M4,30L61,31"/><path class="b" d="M4,40L61,40.5M4,43L61,43.5"/>
<path class="o" d="M4,31c3,6 7,6 9,0c3,8 8,8 11,0c2,5 7,5 9,0c3,7 8,7 11,0c2,5 6,5 8,0c2,4 6,4 9,0"/>
<circle class="o body" cx="37" cy="11" r="6.5"/><path class="b" d="M37,5C38,1 41,-1 44,-2M34,9C35,8 36,7.4 37.5,7.4"/><path class="b" d="M12,47l2,-1M24,46l2,1M38,47l2,-1M50,46l2,1"/>`;
/** A small four-pointed star, r from its middle. */
export const star = (x, y, r) => `<path class="o body" d="M${P(x, y - r)}Q${P(x + r * 0.16, y - r * 0.16)} ${P(x + r, y)}Q${P(x + r * 0.16, y + r * 0.16)} ${P(x, y + r)}Q${P(x - r * 0.16, y + r * 0.16)} ${P(x - r, y)}Q${P(x - r * 0.16, y - r * 0.16)} ${P(x, y - r)}Z"/>`;

// ---------------------------------------------------------------- name plates, and writing a plate
/** A name plate nailed to a branch, its middle at x, y. */
export const plate = (x, y, s, { size = 25, cls = "" } = {}) => {
  const w = s.length * size * 0.6 + 34, h = size * 1.64;
  return `<g class="np ${cls}" data-o="${r1(x)} ${r1(y)}"><rect class="o body" x="${r1(x - w / 2)}" y="${r1(y - h / 2)}" width="${r1(w)}" height="${r1(h)}" rx="5"/><rect class="hot fill" x="${r1(x - w / 2)}" y="${r1(y - h / 2)}" width="${r1(w)}" height="${r1(h)}" rx="5"/><circle class="b" cx="${r1(x - w / 2 + 8)}" cy="${r1(y)}" r="2"/><circle class="b" cx="${r1(x + w / 2 - 8)}" cy="${r1(y)}" r="2"/><text x="${r1(x)}" y="${r1(y + size * 0.34)}" text-anchor="middle" font-size="${size}" class="mono tx" font-weight="600">${s}</text></g>`;
};
/** The name of a setting, over its fruit. */
export const key = (x, y, s, { size = 23, cls = "" } = {}) => `<text x="${r1(x)}" y="${r1(y)}" text-anchor="middle" font-size="${size}" class="mono tx key ${cls}" font-weight="500">${s}</text>`;
export const at = (x, y, s, cls = "") => `<g class="${cls}" transform="translate(${r1(x)} ${r1(y)})">${s}</g>`;
/** Shapes outside a plate need their own pathLength (the build adds it inside one). */
export const pl = (s) => s.replace(/<(path|line|circle|ellipse|rect|polyline|polygon)\b(?![^>]*pathLength)/g, '<$1 pathLength="100"');
