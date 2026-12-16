// The things of this film, each drawn once and used everywhere: on the plates, and in the
// scenes through src/scenes/_art.mjs. A shape is a list of SVG strings, back to front, with its
// own line weights, so that it can be reused at any size without its lines getting thin.
//
// Classes: m main line, d detail, c construction, a accent; pf paper fill (hides what is
// behind), if ink fill, lf accent fill, tf accent tint.
//
// Two states run through the whole film: dashed = planned, solid = built.

import { P, r1, rand } from "./lib.mjs";

const TAU = Math.PI * 2;

// ---------------------------------------------------------------- strokes
export const pth = (d, cls = "m", w = 2.6) => `<path class="${cls}" stroke-width="${w}" d="${d}"/>`;
export const seg = (x1, y1, x2, y2, cls = "m", w = 2.6) => `<line class="${cls}" stroke-width="${w}" x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}"/>`;
export const box = (x, y, w, h, rx = 0, cls = "m", sw = 2.6) => `<rect class="${cls}" stroke-width="${sw}" x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" rx="${r1(rx)}"/>`;
export const circ = (cx, cy, r, cls = "m", sw = 2.6) => `<circle class="${cls}" stroke-width="${sw}" cx="${r1(cx)}" cy="${r1(cy)}" r="${r1(r)}"/>`;
export const elp = (cx, cy, rx, ry, cls = "m", sw = 2.6) => `<ellipse class="${cls}" stroke-width="${sw}" cx="${r1(cx)}" cy="${r1(cy)}" rx="${r1(rx)}" ry="${r1(ry)}"/>`;
export const pts = (a, close = true) => `M${a.map(([x, y]) => P(x, y)).join("L")}${close ? "Z" : ""}`;
/** Many short lines as one path: they grow together. */
export const lines = (list, cls = "d", w = 1.3) => pth(list.map(([a, b, c, d]) => `M${P(a, b)}L${P(c, d)}`).join(""), cls, w);

/** Points along an ellipse, from angle a0 to a1 (radians, clockwise on screen). */
export const arcPts = (cx, cy, rx, ry, a0 = 0, a1 = TAU, n = 48) => Array.from({ length: n + 1 }, (_, i) => {
  const a = a0 + ((a1 - a0) * i) / n;
  return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)];
});
/** A polyline as dashes. Each dash is a subpath, so k.draw grows them together. */
export function dashD(p, on = 11, off = 8) {
  let d = "", left = on, pen = true;
  d += `M${P(...p[0])}`;
  for (let i = 1; i < p.length; i++) {
    let [x1, y1] = p[i - 1];
    const [x2, y2] = p[i];
    let L = Math.hypot(x2 - x1, y2 - y1);
    while (L > 1e-6) {
      const s = Math.min(left, L), x = x1 + ((x2 - x1) * s) / L, y = y1 + ((y2 - y1) * s) / L;
      d += pen ? `L${P(x, y)}` : `M${P(x, y)}`;
      x1 = x; y1 = y; L -= s; left -= s;
      if (left < 1e-6) { pen = !pen; left = pen ? on : off; }
    }
  }
  return d.replace(/M[^ML]*(?=M|$)/g, "");
}
export const dash = (p, cls = "d", w = 2.2, on, off) => pth(dashD(p, on, off), cls, w);

// ---------------------------------------------------------------- a database: a drum
export function drum(cx, base, w, h) {
  const rx = w / 2, ry = rx * 0.27, t = base - h + ry, b = base - ry, R = `${r1(rx)},${r1(ry)}`, out = [];
  const front = (y, k = 1) => `M${P(cx - rx * k, y)}A${r1(rx * k)},${r1(ry * k)} 0 0 0 ${P(cx + rx * k, y)}`;
  out.push(pth(`M${P(cx - rx, t)}L${P(cx - rx, b)}A${R} 0 0 0 ${P(cx + rx, b)}L${P(cx + rx, t)}A${R} 0 0 0 ${P(cx - rx, t)}Z`, "m pf"));
  out.push(elp(cx, t, rx, ry, "m pf"), elp(cx, t, rx * 0.84, ry * 0.78, "d", 1.3));
  const bands = 3, bh = (b - t) / bands;
  for (let i = 1; i < bands; i++) out.push(pth(front(t + bh * i), "m", 2.2), pth(front(t + bh * i + 5), "d", 1.1));
  const hs = [];
  for (const q of [0.3, 0.43, 0.545, 0.645, 0.735, 0.815, 0.885, 0.945, -0.95, -0.885]) {
    const x = cx + rx * q, o = ry * Math.sqrt(1 - q * q);
    for (let i = 0; i < bands; i++) hs.push([x, t + bh * i + o + (i ? 10 : 5), x, t + bh * (i + 1) + o - 4]);
  }
  out.push(lines(hs));
  for (let i = 0; i < bands; i++) {
    const x = cx - rx * 0.62, y = t + bh * (i + 0.5) + ry * 0.86, pw = rx * 0.62, ph = Math.max(8, bh * 0.3);
    out.push(box(x, y - ph / 2, pw, ph, 2, "d", 1.4), circ(x + pw + rx * 0.14, y + 2, Math.max(1.8, rx * 0.035), "d", 1.4));
  }
  return out;
}
export function drumPlan(cx, base, w, h) {
  const rx = w / 2, ry = rx * 0.27, t = base - h + ry, b = base - ry;
  const f = (y) => arcPts(cx, y, rx, ry, Math.PI, 0, 30);
  return [dash(arcPts(cx, t, rx, ry)), dash([[cx - rx, t], ...f(b), [cx + rx, t]]), ...[1, 2].map((i) => dash(f(t + ((b - t) * i) / 3), "d", 1.8))];
}

// ---------------------------------------------------------------- a place for photos: a bucket
const rot = (cx, cy, deg) => {
  const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
  return (u, v) => [cx + u * c - v * s, cy + u * s + v * c];
};
export function photo(cx, cy, w, h, deg) {
  const q = rot(cx, cy, deg), x = w / 2, y = h / 2, m = w * 0.09;
  const ix = x - m, iy = y - m, f = (a) => a.map(([u, v]) => q(u, v));
  return [
    pth(pts(f([[-x, -y], [x, -y], [x, y], [-x, y]])), "m pf", 2.2),
    pth(pts(f([[-ix, -iy], [ix, -iy], [ix, iy], [-ix, iy]])), "d", 1.2),
    pth(pts(f([[-ix, iy * 0.62], [-ix * 0.42, -iy * 0.22], [-ix * 0.04, iy * 0.3], [ix * 0.34, -iy * 0.42], [ix, iy * 0.5]]), false), "d", 1.4),
    circ(...q(-ix * 0.5, -iy * 0.52), w * 0.07, "d", 1.3),
  ];
}
const pail = (cx, base, w) => {
  const rx = w / 2, ry = rx * 0.22, bh = w * 0.7, ty = base - bh, br = rx * 0.7, bry = br * 0.2;
  return { rx, ry, bh, ty, br, bry, by: base - bry };
};
export const bucketTop = (w) => w * 0.7 + w * 0.5; // how far the photos rise above the base
export function bucket(cx, base, w) {
  const { rx, ry, bh, ty, br, bry, by } = pail(cx, base, w), out = [];
  out.push(pth(`M${P(cx - rx, ty)}A${r1(rx)},${r1(ry)} 0 0 1 ${P(cx + rx, ty)}`, "m", 2.2));
  out.push(...photo(cx - rx * 0.46, ty - rx * 0.28, rx * 0.8, rx * 0.66, -14));
  out.push(...photo(cx + rx * 0.48, ty - rx * 0.3, rx * 0.8, rx * 0.66, 13));
  out.push(...photo(cx + rx * 0.02, ty - rx * 0.46, rx * 0.86, rx * 0.72, -3));
  out.push(pth(`M${P(cx - rx, ty)}A${r1(rx)},${r1(ry)} 0 0 0 ${P(cx + rx, ty)}L${P(cx + br, by)}A${r1(br)},${r1(bry)} 0 0 1 ${P(cx - br, by)}Z`, "m pf"));
  const at = (v) => rx + ((br - rx) * v); // half width at a height from the rim (0) to the foot (1)
  const arc = (v, cls, sw) => pth(`M${P(cx - at(v), ty + (by - ty) * v)}A${r1(at(v))},${r1(ry + (bry - ry) * v)} 0 0 0 ${P(cx + at(v), ty + (by - ty) * v)}`, cls, sw);
  out.push(arc(0.09, "m", 1.8), arc(0.83, "d", 1.4), arc(0.89, "d", 1.4));
  const hs = [];
  for (const q of [0.36, 0.5, 0.62, 0.72, 0.81, 0.89, 0.95, -0.95]) {
    const o = Math.sqrt(1 - q * q), yy = (v) => ty + (by - ty) * v + (ry + (bry - ry) * v) * o;
    hs.push([cx + at(0.13) * q, yy(0.13), cx + at(0.79) * q, yy(0.79)]);
  }
  out.push(lines(hs));
  const hx = rx * 0.985, hy = ty + bh * 0.05, dip = bh * 0.62;
  out.push(pth(`M${P(cx - hx, hy)}C${P(cx - rx * 0.86, hy + dip)} ${P(cx + rx * 0.5, hy + dip)} ${P(cx + hx, hy)}`, "m", 2));
  out.push(circ(cx - hx, hy, 4, "m pf", 2), circ(cx + hx, hy, 4, "m pf", 2));
  return out;
}
export function bucketPlan(cx, base, w) {
  const { rx, ry, ty, br, bry, by } = pail(cx, base, w);
  const ph = (px, py, pw, h, deg, cut) => { const q = rot(px, py, deg), x = pw / 2, y = h / 2; return dash([q(-x, cut), q(-x, -y), q(x, -y), q(x, cut)], "d", 1.8); };
  return [
    ph(cx - rx * 0.46, ty - rx * 0.28, rx * 0.8, rx * 0.66, -14, rx * 0.02),
    ph(cx + rx * 0.48, ty - rx * 0.3, rx * 0.8, rx * 0.66, 13, rx * 0.02),
    dash(arcPts(cx, ty, rx, ry)),
    dash([[cx - rx, ty], ...arcPts(cx, by, br, bry, Math.PI, 0, 24), [cx + rx, ty]]),
  ];
}

// ---------------------------------------------------------------- the surveyor's instrument: Terraform
/** Stands on (cx, base); h is its whole height. It measures and plans; it never builds. */
export function theodolite(cx, base, h) {
  const s = h / 208, X = (u) => cx + u * s, Y = (v) => base - v * s, out = [];
  const b = (x, y, w, hh, rx, cls, sw) => box(X(x), Y(y + hh), w * s, hh * s, rx * s, cls, sw);
  const leg = (tx, fx, fy) => [pth(pts([[X(tx - 5), Y(116)], [X(tx + 5), Y(116)], [X(fx + 2), Y(fy + 8)], [X(fx), Y(fy)], [X(fx - 2), Y(fy + 8)]]), "m pf", 2.2)];
  out.push(...leg(1, 10, -9));
  out.push(...leg(-13, -66, 0), ...leg(14, 72, 0));
  out.push(lines([[X(-15), Y(108), X(-60), Y(20)], [X(16), Y(108), X(66), Y(20)], [X(-41), Y(52), X(6), Y(47)], [X(6), Y(47), X(45), Y(52)]]));
  out.push(pth(`M${P(X(0), Y(114))}L${P(X(0), Y(84))}M${P(X(-4), Y(84))}L${P(X(4), Y(84))}L${P(X(0), Y(70))}Z`, "d", 1.4));
  out.push(b(-25, 114, 50, 8, 2, "m pf", 2.2));
  for (const x of [-18, -3.5, 11]) out.push(b(x, 122, 7, 10, 1, "d pf", 1.5));
  out.push(b(-23, 132, 46, 5, 1.5, "m pf", 2));
  out.push(elp(X(0), Y(142), 28 * s, 6.5 * s, "m pf", 2));
  out.push(lines(Array.from({ length: 11 }, (_, i) => { const a = Math.PI * (0.06 + 0.088 * i); return [X(28 * Math.cos(a)), Y(142 - 6.5 * Math.sin(a)), X(23 * Math.cos(a)), Y(142 - 4.6 * Math.sin(a))]; }), "d", 1.1));
  out.push(b(-22, 145, 8, 46, 2, "m pf", 2), b(14, 145, 8, 46, 2, "m pf", 2));
  out.push(b(-60, 180, 112, 19, 3, "m pf", 2.4), b(52, 176, 15, 27, 2, "m pf", 2.2), b(67, 179, 7, 21, 1.5, "d pf", 1.6), b(-74, 184, 14, 11, 2, "m pf", 2), b(-81, 186.5, 7, 6, 1, "d pf", 1.6));
  out.push(circ(X(0), Y(189.5), 15 * s, "m pf", 2), circ(X(0), Y(189.5), 10 * s, "d", 1.2), circ(X(0), Y(189.5), 2.6 * s, "d", 1.6));
  out.push(lines(Array.from({ length: 20 }, (_, i) => { const a = (TAU * i) / 20; return [X(14 * Math.cos(a)), Y(189.5 + 14 * Math.sin(a)), X(11 * Math.cos(a)), Y(189.5 + 11 * Math.sin(a))]; }), "d", 1));
  out.push(b(-13, 200, 26, 6, 3, "d pf", 1.5), elp(X(2), Y(203), 4 * s, 2 * s, "d", 1.2));
  return out;
}
/** Where its line of sight starts. */
export const eye = (cx, base, h) => [cx + (78 * h) / 208, base - (189.5 * h) / 208];

// ---------------------------------------------------------------- the cloud, as land to build on
/** The arc from p to q that bulges to the left of the way you walk it, and its circle. */
function puff([x1, y1], [x2, y2], k) {
  const L = Math.hypot(x2 - x1, y2 - y1), r = L * k, h = Math.sqrt(Math.max(0, r * r - (L * L) / 4));
  const cx = (x1 + x2) / 2 - ((y2 - y1) / L) * h, cy = (y1 + y2) / 2 + ((x2 - x1) / L) * h;
  let a1 = Math.atan2(y1 - cy, x1 - cx), a2 = Math.atan2(y2 - cy, x2 - cx);
  if (a2 < a1) a2 += TAU;
  return { d: `A${r1(r)},${r1(r)} 0 0 1 ${P(x2, y2)}`, cx, cy, r, a1, a2 };
}
const arcD = (cx, cy, r, a1, a2) => `M${P(cx + r * Math.cos(a1), cy + r * Math.sin(a1))}A${r1(r)},${r1(r)} 0 ${a2 - a1 > Math.PI ? 1 : 0} 1 ${P(cx + r * Math.cos(a2), cy + r * Math.sin(a2))}`;
/** A cloud with a flat deck. (cx, y) is the middle of the deck, rx its half width, ry how deep
 *  the deck looks, depth how far the cloud hangs below, rise how high the far puffs stand. */
export function cloud(cx, y, rx, ry, depth, { seed = 3, back = 9, front = 9, rise = 0.5, rows = true } = {}) {
  const out = [], R = (i) => rand(i, seed), W = rx + ry * 0.9;
  const at = (n, from, to, o, j = 0.6) => Array.from({ length: n + 1 }, (_, i) => (i === 0 ? from : i === n ? to : from + ((to - from) * (i + (R(i + o) - 0.5) * j)) / n));
  const bow = (x, e = 0.5) => Math.max(0, 1 - ((x - cx) / W) ** 2) ** e, yl = y + ry * 0.35;
  const far = at(back, cx - W, cx + W, 10).map((x, i) => [x, i === 0 || i === back ? yl : y - ry * 0.78 * bow(x)]);
  const near = at(front, cx + W, cx - W, 40).map((x, i) => [x, i === 0 || i === front ? yl : y + ry * 0.6 + (depth - ry * 0.6) * bow(x, 0.36) * (0.8 + 0.2 * R(i + 90))]);
  let d = `M${P(...far[0])}`;
  for (let i = 1; i < far.length; i++) d += puff(far[i - 1], far[i], i === 1 || i === back ? 0.56 : 0.6 + rise * (0.2 + 0.8 * R(i + 70))).d;
  const puffs = [];
  for (let i = 1; i < near.length; i++) { const p = puff(near[i - 1], near[i], 0.54 + 0.2 * R(i + 120)); puffs.push(p); d += p.d; }
  out.push(pth(d + "Z", "m pf", 2.6));
  // engraver's shade: each near puff is turned by lines that follow it, longest at its edge
  const deckY = (x) => y + ry * Math.sqrt(Math.max(0, 1 - ((x - cx) / rx) ** 2));
  const shade = [], curls = [];
  for (const p of puffs) {
    const mid = (p.a1 + p.a2) / 2 - 0.12, half = (p.a2 - p.a1) / 2;
    for (let j = 1; j <= 5; j++) {
      const r = p.r - 4 - j * 5.2, h = half * (0.86 - j * 0.145);
      if (r > 8 && p.cy + r * Math.sin(mid) > deckY(p.cx) + 12) shade.push(arcD(p.cx, p.cy, r, mid - h, mid + h));
    }
    // and each ends in a curl that runs up into the cloud
    if (p !== puffs[0]) curls.push(arcD(p.cx, p.cy, p.r, p.a1 - 0.5, p.a1));
  }
  if (rows) {
    const mid = at(Math.max(3, front - 3), cx + W * 0.8, cx - W * 0.8, 200, 0.5).map((x) => [x, deckY(x) + (depth - ry) * (0.2 + 0.22 * bow(x)) ]);
    for (let i = 1; i < mid.length; i++) {
      const p = puff(mid[i - 1], mid[i], 0.56 + 0.08 * R(i + 220)), m = (p.a1 + p.a2) / 2, h = ((p.a2 - p.a1) / 2) * (0.5 + 0.22 * R(i + 240));
      if (p.cy + p.r < y + depth + 4) { curls.push(arcD(p.cx, p.cy, p.r, m - h, m + h * 0.8)); shade.push(arcD(p.cx, p.cy, p.r - 7, m - h * 0.62, m + h * 0.5), arcD(p.cx, p.cy, p.r - 13, m - h * 0.34, m + h * 0.3)); }
    }
  }
  out.push(...curls.map((c) => pth(c, "m", 1.9)), pth(shade.join(""), "d", 1.15));
  // the deck, with a tape measure along its near edge
  out.push(elp(cx, y, rx, ry, "d pf", 1.5));
  out.push(lines(Array.from({ length: 81 }, (_, i) => {
    const a = Math.PI * (0.05 + (0.9 * i) / 80), px = cx + rx * Math.cos(a), py = y + ry * Math.sin(a), nx = Math.cos(a) / rx, ny = Math.sin(a) / ry, n = Math.hypot(nx, ny), l = i % 5 ? 5 : 9;
    return [px, py, px - (nx / n) * l, py - (ny / n) * l];
  }), "d", 1.1));
  return out;
}

/** A plot on the deck: four pegs and the string between them. */
export function pegs(cx, y, w, d, hgt = 20) {
  const c = [[-0.5, 0.5], [0.5, 0.5], [0.43, -0.5], [-0.43, -0.5]].map(([u, v]) => [cx + w * u, y + d * v]);
  const top = c.map(([x, yy]) => [x, yy - hgt * 0.72]);
  return [pth(pts(top), "d", 1.2), lines(c.map(([x, yy]) => [x, yy, x, yy - hgt]), "m", 2.8)];
}
/** A planned thing that has no shape yet: a dashed crate. */
export function crate(cx, base, w, h, d = 0.3, cls = "a", sw = 2.4, on = 11, off = 8) {
  const x0 = cx - w / 2, x1 = cx + w / 2, k = w * d, y0 = base - h, up = k * 0.55;
  return [
    dash([[x0, base], [x0, y0], [x1, y0], [x1, base], [x0, base]], cls, sw, on, off),
    dash([[x0, y0], [x0 + k, y0 - up], [x1 + k, y0 - up], [x1, y0]], cls, sw, on, off),
    dash([[x1 + k, y0 - up], [x1 + k, base - up], [x1, base]], cls, sw, on, off),
  ];
}

// ---------------------------------------------------------------- the strip of sixteen places
export const STRIP = (cw) => ({ ch: Math.round(cw * 1.42), cap: Math.round(cw * 0.62), w: cw * 16 + 2 * Math.round(cw * 0.62) });
/** Where the sixteen places are, for a strip whose left end is at x. */
export const places = (x, cw) => Array.from({ length: 16 }, (_, i) => x + STRIP(cw).cap + cw * (i + 0.5));

/** A numbered flag on a pole; its number is text, centred 25 right of the pole and 75 up. */
export const flag = (x, y) => [seg(x, y, x, y - 104, "m", 3), circ(x, y - 107, 3.4, "m pf", 2), pth(`M${P(x + 1.5, y - 102)}L${P(x + 80, y - 76)}L${P(x + 1.5, y - 49)}Z`, "m pf", 2.4), lines([[x - 10, y + 1, x + 10, y + 1]], "m", 2.4)];

/** A hand bell on a counter: (cx, base) is the middle of its foot. */
export function bell(cx, base, s = 1) {
  const r = 27 * s;
  return [
    pth(`M${P(cx - r, base - 8 * s)}A${r1(r)},${r1(r)} 0 0 1 ${P(cx + r, base - 8 * s)}Z`, "m pf", 2.4),
    box(cx - r - 5 * s, base - 8 * s, 2 * r + 10 * s, 8 * s, 3 * s, "m pf", 2.2),
    pth(`M${P(cx, base - 8 * s - r)}L${P(cx, base - 16 * s - r)}`, "m", 2.4),
    elp(cx, base - 18 * s - r, 7 * s, 3.4 * s, "m pf", 2),
    pth(`M${P(cx + r * 0.42, base - 8 * s - r * 0.78)}A${r1(r * 0.86)},${r1(r * 0.86)} 0 0 1 ${P(cx + r * 0.8, base - 12 * s)}`, "d", 1.4),
  ];
}
export function gear(cx, cy, r, n, a0 = 0, cls = "m pf", sw = 2) {
  const p = [];
  for (let i = 0; i < n; i++) for (const [t, k] of [[0.06, 1], [0.44, 1], [0.56, 1.17], [0.94, 1.17]]) { const a = a0 + (TAU * (i + t)) / n; p.push([cx + r * k * Math.cos(a), cy + r * k * Math.sin(a)]); }
  return [pth(pts(p), cls, sw), circ(cx, cy, r * 0.62, "d", 1.3), circ(cx, cy, r * 0.2, "m", 1.8), lines(Array.from({ length: 5 }, (_, i) => { const a = a0 + (TAU * i) / 5; return [cx + r * 0.24 * Math.cos(a), cy + r * 0.24 * Math.sin(a), cx + r * 0.6 * Math.cos(a), cy + r * 0.6 * Math.sin(a)]; }), "d", 1.5)];
}

// ---------------------------------------------------------------- the hatch: a provider
/** Tools on a workshop wall, each about 100 tall, hanging from (x, y). */
export const spanner = (x, y, s = 1) => [pth(`M${P(x - 5 * s, y + 22 * s)}L${P(x - 5 * s, y + 74 * s)}C${P(x - 20 * s, y + 82 * s)} ${P(x - 18 * s, y + 104 * s)} ${P(x - 6 * s, y + 106 * s)}L${P(x - 6 * s, y + 92 * s)}L${P(x + 6 * s, y + 92 * s)}L${P(x + 6 * s, y + 106 * s)}C${P(x + 18 * s, y + 104 * s)} ${P(x + 20 * s, y + 82 * s)} ${P(x + 5 * s, y + 74 * s)}L${P(x + 5 * s, y + 22 * s)}Z`, "m pf", 2), circ(x, y + 11 * s, 12 * s, "m pf", 2), circ(x, y + 11 * s, 5.5 * s, "d", 1.4)];
export const hammer = (x, y, s = 1) => [box(x - 4.5 * s, y + 12 * s, 9 * s, 94 * s, 3 * s, "m pf", 2), pth(`M${P(x - 27 * s, y + 2 * s)}h${r1(38 * s)}q${r1(9 * s)},${r1(1 * s)} ${r1(14 * s)},${r1(10 * s)}q${r1(-6 * s)},${r1(7 * s)} ${r1(-14 * s)},${r1(8 * s)}h${r1(-38 * s)}z`, "m pf", 2), lines([[x - 18 * s, y + 3 * s, x - 18 * s, y + 19 * s], [x - 2 * s, y + 70 * s, x - 2 * s, y + 100 * s]], "d", 1.2)];
export const square = (x, y, s = 1) => [pth(`M${P(x - 24 * s, y)}L${P(x - 24 * s, y + 92 * s)}L${P(x + 34 * s, y + 92 * s)}Z`, "m pf", 2), pth(`M${P(x - 13 * s, y + 36 * s)}L${P(x - 13 * s, y + 81 * s)}L${P(x + 13 * s, y + 81 * s)}Z`, "d", 1.4), lines(Array.from({ length: 9 }, (_, i) => [x - 24 * s, y + (14 + 8 * i) * s, x - (i % 2 ? 20 : 18) * s, y + (14 + 8 * i) * s]), "d", 1.1)];

/**
 * A workshop behind a roller shutter. (x, y, w, h) is the opening; k scales the small parts.
 *   wall     bricks, the housing of the roller, the frame and the counter
 *   inside   what stands behind the shutter: it knows a database and a place for photos
 *   shutter  the slats, in a window of their own: move .K-shutter > svg > g up to open it
 *   sign     a blank board above
 */
export function hatch(x, y, w, h, { k = 1, bricks = [], ledge = 46 } = {}) {
  const X = x + w, Yb = y + h, wall = [], inside = [], slats = [], sign = [];
  // ---- inside: a small room, then the bench with what it can make
  const ix = 54 * k, iy = 34 * k, ib = 92 * k;
  inside.push(box(x, y, w, h, 0, "m pf", 2));
  inside.push(box(x + ix, y + iy, w - 2 * ix, h - iy - ib, 0, "d", 1.5), lines([[x, y, x + ix, y + iy], [X, y, X - ix, y + iy], [x, Yb, x + ix, Yb - ib], [X, Yb, X - ix, Yb - ib]], "d", 1.5));
  const sh = [];
  for (let i = 0; i < 15; i++) { const t = (i + 0.5) / 15; sh.push([x + ix * t, y + iy * t + 3, x + ix * t, Yb - ib * t - 3]); }
  for (let i = 0; i < 7; i++) { const t = (i + 0.5) / 15; sh.push([X - ix * t, y + iy * t + 3, X - ix * t, Yb - ib * t - 3]); }
  inside.push(lines(sh, "d", 1));
  // ---- the shutter: slats, a bar with a grip
  const n = Math.round(h / (21 * k)), sl = h / n;
  slats.push(box(0, 0, w, h, 0, "m pf", 2));
  slats.push(lines(Array.from({ length: n - 1 }, (_, i) => [0, sl * (i + 1), w, sl * (i + 1)]), "m", 2));
  slats.push(lines(Array.from({ length: n - 1 }, (_, i) => [0, sl * (i + 1) + 4.5 * k, w, sl * (i + 1) + 4.5 * k]), "d", 1));
  slats.push(box(0, h - sl, w, sl, 0, "m pf", 2.4), box(w / 2 - 46 * k, h - sl * 0.72, 92 * k, sl * 0.46, 4 * k, "m pf", 2));
  const shutter = [`<svg x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" viewBox="0 0 ${r1(w)} ${r1(h)}" overflow="hidden"><g class="slats">${slats.join("")}</g></svg>`];
  // ---- the wall
  const b = [], bw = 58 * k, bh = 20 * k;
  for (const [px, py, rows, seed] of bricks) for (let r = 0; r < rows; r++) {
    const c = 1 + Math.floor(rand(r, seed) * 2.2), o = (r % 2) * bw * 0.5;
    for (let i = 0; i < c; i++) b.push([px + o + i * bw, py + r * bh, px + o + (i + 1) * bw - 4, py + r * bh], [px + o + i * bw, py + r * bh, px + o + i * bw, py + (r + 1) * bh - 3]);
  }
  if (b.length) wall.push(lines(b, "c", 1.4));
  wall.push(box(x - 12 * k, y - 4 * k, 12 * k, h + 4 * k, 0, "m pf", 2.2), box(X, y - 4 * k, 12 * k, h + 4 * k, 0, "m pf", 2.2));
  wall.push(box(x - 24 * k, y - 42 * k, w + 48 * k, 42 * k, 5 * k, "m pf", 2.6), lines([[x - 12 * k, y - 32 * k, X + 12 * k, y - 32 * k], [x - 12 * k, y - 10 * k, X + 12 * k, y - 10 * k]], "d", 1.2));
  for (const sx of [x - 12 * k, X + 12 * k]) wall.push(circ(sx, y - 21 * k, 4 * k, "d pf", 1.4));
  wall.push(box(x - ledge * k, Yb, w + (ledge + 40) * k, 22 * k, 3 * k, "m pf", 2.8), lines([[x - (ledge - 6) * k, Yb + 8 * k, X + 34 * k, Yb + 8 * k], [x - (ledge - 24) * k, Yb + 14 * k, X + 10 * k, Yb + 14 * k]], "d", 1));
  for (const sx of [x - (ledge - 46) * k + (ledge > 80 ? -10 : 30) * k, X - 30 * k]) wall.push(pth(`M${P(sx - 9 * k, Yb + 22 * k)}L${P(sx - 9 * k, Yb + 72 * k)}Q${P(sx + 5 * k, Yb + 62 * k)} ${P(sx + 9 * k, Yb + 22 * k)}Z`, "m pf", 2.2));
  // ---- the sign
  const sw = w * 0.74, shh = 66 * k, sx = x + (w - sw) / 2, sy = y - 42 * k - 22 * k - shh;
  for (const cx of [sx + 40 * k, sx + sw - 40 * k]) sign.push(lines([[cx, sy + shh, cx, y - 42 * k]], "m", 2.6), circ(cx, sy + 12 * k, 3 * k, "d", 1.4));
  sign.push(box(sx, sy, sw, shh, 6 * k, "m pf", 2.8), box(sx + 7 * k, sy + 7 * k, sw - 14 * k, shh - 14 * k, 3 * k, "d", 1.2));
  return { wall, inside, shutter, sign, SIGN: [sx, sy, sw, shh] };
}
/** The same workshop, small: frames 09, 13 and 20. k as in hatch(). */
export function smallHatch(x, y, w, h, k = 0.7, { ledge = 130 } = {}) {
  const r = hatch(x, y, w, h, { k, ledge }), Yb = y + h;
  return {
    room: [r.inside, gear(x + w * 0.27, y + h * 0.36, 34 * k, 12, 0), gear(x + w * 0.27 + 54 * k, y + h * 0.36 + 25 * k, 20 * k, 8, 0.2), drum(x + w * 0.56, Yb - 8 * k, 136 * k, 158 * k), bucket(x + w * 0.8, Yb - 8 * k, 92 * k)],
    shutter: r.shutter, wall: r.wall, sign: r.sign, bell: bell(x - (ledge - 46) * k, Yb, 1.35 * k), SIGN: r.SIGN, BELL: [x - (ledge - 46) * k, Yb],
  };
}

// ---------------------------------------------------------------- the ledger: the state
/** One bound page: the sheets under it, a stitched spine on the left, a heading rule, and a line
 *  under each row. `rules` are the y values of the lines, or [y, end] for a line that stops early. */
export function page(x, y, w, h, rules = [], { head = 58, spine = 34, sheets = 2 } = {}) {
  const out = [];
  for (let i = sheets; i > 0; i--) out.push(box(x + 7 * i, y + 7 * i, w, h, 5, "m pf", 1.8));
  out.push(box(x, y, w, h, 5, "m pf", 2.8));
  out.push(lines([[x + spine, y + 2, x + spine, y + h - 2], [x + spine - 5, y + 2, x + spine - 5, y + h - 2]], "d", 1.3));
  const n = Math.round(h / 46), st = [];
  for (let i = 0; i < n; i++) st.push([x + 6, y + (h * (i + 0.28)) / n, x + spine - 11, y + (h * (i + 0.28)) / n], [x + 6, y + (h * (i + 0.28)) / n + 7, x + spine - 11, y + (h * (i + 0.28)) / n + 7]);
  out.push(lines(st, "m", 2));
  if (head) out.push(lines([[x + spine + 14, y + head, x + w - 18, y + head], [x + spine + 14, y + head + 5, x + w - 18, y + head + 5]], "d", 1.5));
  if (rules.length) out.push(lines(rules.map((v) => [v].flat()).map(([v, end = x + w - 18]) => [x + spine + 14, v, end, v]), "c", 1.5));
  return out;
}
/** A picture light over a page: the shade (its top at y) and two rods down to the page at y2. */
export function lamp(cx, y, w, y2) {
  const x = cx - w / 2, out = [];
  for (const u of [-0.24, 0.24]) out.push(box(cx + w * u - 3.5, y + 24, 7, y2 - y - 24, 0, "m pf", 2));
  out.push(pth(`M${P(x, y + 34)}L${P(x, y + 17)}Q${P(x, y)} ${P(x + 17, y)}L${P(x + w - 17, y)}Q${P(x + w, y)} ${P(x + w, y + 17)}L${P(x + w, y + 34)}Z`, "m pf", 2.8));
  out.push(lines([[x + 10, y + 11, x + w - 10, y + 11], [x + 5, y + 18, x + w - 5, y + 18], [x + 3, y + 26, x + w - 3, y + 26]], "d", 1.2));
  return out;
}
/** Its tube, lit. */
export const bulb = (cx, y, w) => [lines([[cx - w / 2 + 16, y + 39, cx + w / 2 - 16, y + 39]], "a", 3.6)];
