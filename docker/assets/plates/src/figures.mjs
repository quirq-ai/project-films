// The parts the plates share, so that the same thing is always drawn the same way.
//
//   pawn      a process: a turned figure. What it is running changes; the base it stands on
//             (the process number) never does.
//   crowdFig  the same figure, small, for the hall
//   cabin     the small booth: what stands between a process and the rest of the machine
//   lantern   the helper's light
//   carrier   what runs on the relay's wire

import { P, r1, path_, line, rect, circle } from "./lib.mjs";

// ---------------------------------------------------------------- the pawn
// Half width of the figure at each height, both as a share of its full height.
const PROFILE = [
  [0, 0.262], [0.04, 0.268], [0.05, 0.262], [0.056, 0.232], [0.066, 0.243], [0.086, 0.25], [0.104, 0.24], [0.115, 0.212],
  [0.135, 0.188], [0.165, 0.163], [0.2, 0.142], [0.25, 0.121], [0.31, 0.105], [0.38, 0.095], [0.45, 0.091], [0.52, 0.0925],
  [0.575, 0.099], [0.61, 0.111], [0.635, 0.13], [0.655, 0.157], [0.668, 0.168], [0.69, 0.17], [0.7, 0.16], [0.708, 0.128], [0.722, 0.098], [0.735, 0.089],
];
const HEAD = { y: 0.858, r: 0.14 };
/** Half width (share of h) at height t (share of h), up to the neck. */
export const widthAt = (t) => {
  for (let i = 1; i < PROFILE.length; i++) {
    const [a, wa] = PROFILE[i - 1], [b, wb] = PROFILE[i];
    if (t <= b) return wa + ((wb - wa) * (t - a)) / (b - a || 1);
  }
  return PROFILE[PROFILE.length - 1][1];
};
/** A smooth path through points (Catmull-Rom as cubic Beziers). */
export const smooth = (pts, close = false) => {
  let d = `M${P(...pts[0])}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] ?? p2;
    d += `C${P(p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6)} ${P(p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6)} ${P(...p2)}`;
  }
  return d + (close ? "Z" : "");
};
const sag = (cx, y, w, s) => `M${P(cx - w, y)}Q${P(cx, y + s)} ${P(cx + w, y)}`;

/**
 * The figure, standing at (cx, base), h tall. Returns { body, main, shade, runc, sh }:
 *   body   the closed silhouette (give it a fill to hide what is behind)
 *   main   the outline and the rings
 *   shade  the engraver's shading down the right side
 *   runc / sh   two textures for the body: the same figure, running a different program
 */
export function pawn(cx, base, h) {
  const X = (w) => cx + w * h, Y = (t) => base - t * h;
  const right = PROFILE.map(([t, w]) => [X(w), Y(t)]), left = PROFILE.map(([t, w]) => [X(-w), Y(t)]);
  const hy = Y(HEAD.y), hr = HEAD.r * h, nw = 0.089 * h, ny = Y(0.735);
  const a = Math.asin(Math.min(1, nw / hr));
  const hx = hr * Math.sin(a), hyb = hy + hr * Math.cos(a);
  const body = path_(`${smooth(right)}L${P(cx + hx, hyb)}A${r1(hr)},${r1(hr)} 0 1 0 ${P(cx - hx, hyb)}L${P(...left[left.length - 1])}${smooth([...left].reverse()).replace(/^M/, "L")}Z`);
  const main = [
    path_(smooth(right)), path_(smooth(left)), line(left[0][0], left[0][1], right[0][0], right[0][1]),
    path_(`M${P(cx + nw, ny)}L${P(cx + hx, hyb)}A${r1(hr)},${r1(hr)} 0 1 0 ${P(cx - hx, hyb)}L${P(cx - nw, ny)}`),
  ];
  const s = 0.016 * h;
  const rings = [0.05, 0.056, 0.104, 0.115, 0.61, 0.655, 0.7, 0.708].map((t) => path_(sag(cx, Y(t), widthAt(t) * h, s)));
  const shade = [];
  for (let t = 0.128; t < 0.6; t += 0.0165) {
    const w = widthAt(t) * h, k = 0.34 + 0.22 * Math.abs(Math.sin(t * 40));
    shade.push(path_(`M${P(cx + w * k, Y(t) + s * 0.8)}Q${P(cx + w * 0.72, Y(t) + s * 0.55)} ${P(cx + w * 0.97, Y(t))}`));
  }
  for (const t of [0.012, 0.022, 0.032, 0.07, 0.08, 0.09, 0.668, 0.678, 0.688]) {
    const w = widthAt(t) * h;
    shade.push(path_(`M${P(cx + w * 0.42, Y(t) + s * 0.7)}Q${P(cx + w * 0.72, Y(t) + s * 0.5)} ${P(cx + w * 0.97, Y(t))}`));
  }
  for (let i = 0; i < 9; i++) {
    const r = hr * (0.93 - i * 0.07), a0 = -0.42 + i * 0.02, a1 = 1.12 - i * 0.05;
    shade.push(path_(`M${P(cx + r * Math.cos(a0), hy + r * Math.sin(a0))}A${r1(r)},${r1(r)} 0 0 1 ${P(cx + r * Math.cos(a1), hy + r * Math.sin(a1))}`));
  }
  // the two textures, cut to the body
  const cut = (slope, step, t0, t1) => {
    const out = [];
    for (let c = t0 - 0.5; c < t1 + 0.5; c += step) {
      let seg = null;
      const flush = () => { if (seg && seg.length > 1) out.push(`M${P(...seg[0])}L${P(...seg[seg.length - 1])}`); seg = null; };
      for (let x = -0.25; x <= 0.25; x += 0.004) {
        const t = c + slope * x;
        if (t > t0 && t < t1 && Math.abs(x) < widthAt(t) - 0.006) (seg ??= []).push([X(x), Y(t)]);
        else flush();
      }
      flush();
    }
    return out;
  };
  const group = (a, n = 10) => Array.from({ length: Math.ceil(a.length / n) }, (_, i) => path_(a.slice(i * n, i * n + n).join("")));
  const runc = [...group(cut(0.9, 0.028, 0.122, 0.6)), ...group(cut(-0.9, 0.056, 0.122, 0.6))];
  const sh = [];
  for (let t = 0.135; t < 0.6; t += 0.028) sh.push(path_(sag(cx, Y(t), (widthAt(t) - 0.008) * h, s * 0.9)));
  return { body, main: [...main, ...rings], shade, runc, sh };
}

/** One small figure as path data: { body, head, hatch } (joined by the caller, a row at a time). */
export function crowdFig(cx, base, h, hatched = false) {
  const X = (w) => cx + w * h, Y = (t) => base - t * h;
  const pts = [[0, 0.25], [0.07, 0.25], [0.1, 0.19], [0.2, 0.135], [0.4, 0.095], [0.56, 0.1], [0.63, 0.165], [0.685, 0.165], [0.71, 0.085]];
  const R = pts.map(([t, w]) => P(X(w), Y(t))), L = pts.map(([t, w]) => P(X(-w), Y(t))).reverse();
  const r = 0.15 * h, hy = Y(0.845);
  let hatch = `M${P(X(-0.25), Y(0.075))}L${P(X(0.25), Y(0.075))}M${P(X(-0.15), Y(0.655))}L${P(X(0.15), Y(0.655))}`;
  if (hatched) for (const t of [0.16, 0.25, 0.34, 0.43, 0.52]) hatch += `M${P(X(-widthAt(t) * 0.9), Y(t))}L${P(X(widthAt(t) * 0.95), Y(t))}`;
  return { body: `M${R.join("L")}L${L.join("L")}Z`, head: `M${P(cx - r, hy)}a${r1(r)},${r1(r)} 0 1 0 ${r1(2 * r)},0a${r1(r)},${r1(r)} 0 1 0 ${r1(-2 * r)},0Z`, hatch };
}

// ---------------------------------------------------------------- the small booth
/**
 * A booth standing at (cx, base), w wide and h tall, front open, three covered windows a side.
 * Returns { back (a silhouette to fill), main, det }.
 */
export function cabin(cx, base, w, h) {
  const l = cx - w / 2, r = cx + w / 2, top = base - h * 0.8, eave = w * 0.09, peak = base - h;
  const back = path_(`M${P(l - eave, top)}L${P(cx, peak)}L${P(r + eave, top)}L${P(r, top)}L${P(r, base)}L${P(l, base)}L${P(l, top)}Z`);
  const iw = w * 0.2; // the side walls' depth on paper
  const main = [
    path_(`M${P(l, base)}L${P(l, top)}L${P(r, top)}L${P(r, base)}Z`),
    path_(`M${P(l - eave, top)}L${P(cx, peak)}L${P(r + eave, top)}Z`),
    path_(`M${P(l + iw, base - h * 0.06)}L${P(l + iw, top + h * 0.07)}L${P(r - iw, top + h * 0.07)}L${P(r - iw, base - h * 0.06)}`),
    path_(`M${P(l, base)}L${P(l + iw, base - h * 0.06)}L${P(r - iw, base - h * 0.06)}L${P(r, base)}`),
    path_(`M${P(l, top)}L${P(l + iw, top + h * 0.07)}`), path_(`M${P(r, top)}L${P(r - iw, top + h * 0.07)}`),
  ];
  let sh = "";
  const y0 = top + h * 0.12, y1 = base - h * 0.14, n = 3, gap = (y1 - y0) * 0.06, wh = (y1 - y0 - gap * 2) / n;
  for (let i = 0; i < n; i++) {
    const a = y0 + i * (wh + gap), b = a + wh;
    for (const [x0, x1] of [[l + iw * 0.22, l + iw * 0.82], [r - iw * 0.82, r - iw * 0.22]]) {
      sh += `M${P(x0, a)}L${P(x1, a)}L${P(x1, b)}L${P(x0, b)}Z`;
      for (let y = a + wh * 0.16; y < b - 1; y += wh * 0.16) sh += `M${P(x0, y)}L${P(x1, y)}`;
    }
  }
  let roof = "";
  for (let i = 1; i < 7; i++) {
    const k = i / 7;
    roof += `M${P(l - eave + (cx - l + eave) * k, top - (top - peak) * k + 2)}L${P(l - eave + (cx - l + eave) * k, top - 2)}M${P(r + eave - (r + eave - cx) * k, top - (top - peak) * k + 2)}L${P(r + eave - (r + eave - cx) * k, top - 2)}`;
  }
  return { back, main, det: [path_(sh), path_(roof)] };
}

// ---------------------------------------------------------------- the helper's lantern
/** Hangs from (x, y). Returns { main, rays }. */
export function lantern(x, y, s = 1) {
  const a = (dx, dy) => P(x + dx * s, y + dy * s);
  return {
    main: [
      path_(`M${a(0, 0)}L${a(0, 8)}M${a(-9, 18)}Q${a(0, 2)} ${a(9, 18)}`),
      path_(`M${a(-18, 26)}L${a(-9, 18)}L${a(9, 18)}L${a(18, 26)}Z`),
      path_(`M${a(-15, 26)}L${a(-19, 62)}L${a(19, 62)}L${a(15, 26)}M${a(0, 26)}L${a(0, 62)}`),
      path_(`M${a(-22, 62)}L${a(22, 62)}L${a(18, 70)}L${a(-18, 70)}Z`),
    ],
    rays: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => {
      const t = (i / 12) * Math.PI * 2 + 0.26, c = [x, y + 44 * s];
      return path_(`M${P(c[0] + Math.cos(t) * 36 * s, c[1] + Math.sin(t) * 36 * s)}L${P(c[0] + Math.cos(t) * (i % 2 ? 50 : 58) * s, c[1] + Math.sin(t) * (i % 2 ? 50 : 58) * s)}`);
    }),
  };
}

// ---------------------------------------------------------------- the carrier on the wire
/** A small cable car: two wheels on the wire at (x, y), a hanger, and a box for a slip of paper. */
export function carrier(x, y, s = 1) {
  const a = (dx, dy) => P(x + dx * s, y + dy * s);
  const box = `M${a(-44, 38)}Q${a(-44, 32)} ${a(-38, 32)}L${a(38, 32)}Q${a(44, 32)} ${a(44, 38)}L${a(40, 80)}Q${a(39, 88)} ${a(31, 88)}L${a(-31, 88)}Q${a(-39, 88)} ${a(-40, 80)}Z`;
  return {
    fill: path_(box),
    main: [
      path_(`M${a(-30, -7)}L${a(30, -7)}`), circle(x - 20 * s, y - 7 * s, 7 * s), circle(x + 20 * s, y - 7 * s, 7 * s),
      path_(`M${a(-4, -7)}L${a(-4, 22)}L${a(-30, 32)}M${a(4, -7)}L${a(4, 22)}L${a(30, 32)}`),
      path_(box),
    ],
    det: [path_(`M${a(-43, 44)}L${a(43, 44)}`)],
  };
}
