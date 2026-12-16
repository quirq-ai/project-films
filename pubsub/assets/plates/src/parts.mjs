// parts: the things that come back all through the film, drawn once. Each takes a sheet, where to
// stand (x, y is the middle of the base), a scale, and which layers its lines and its detail go on.

import { path_, place, line, poly, rect, rrect, circ, arc, hatch, ticks, writing, mono, disp, ital } from "./ink.mjs";

const at = (x, y, s, flip = 1) => ({ x, y, s, flip });

/** The kettle: sale 5,000, the one message the film follows. About 170 wide, 150 high at s = 1. */
export function kettle(sh, x, y, s = 1, { m = "acc", d = "acc", dw = 1.5, w, flip = 1, cover = true } = {}) {
  const o = at(x, y, s, flip), p = (str) => path_(str, o);
  const body = p("M-50 0C-64 -4 -70 -26 -62 -48C-56 -66 -42 -78 -26 -82L26 -82C42 -78 56 -66 62 -48C70 -26 64 -4 50 0Z")[0];
  const spout = p("M58 -32C78 -36 84 -60 101 -76L88 -86C75 -74 70 -62 56 -58Z")[0];
  const hOut = p("M-41 -74C-66 -156 66 -156 41 -74")[0], hIn = p("M-32 -79C-52 -139 52 -139 32 -79")[0];
  const add = (l, a, ww) => sh.add(l, a, ww ? { w: ww } : undefined);
  if (cover) { sh.cover({ pts: [...hOut.pts, ...hIn.pts.slice().reverse()] }); }
  add(m, hOut, w); add(m, hIn, w);
  const grip = p("M-27 -134C-11 -143 11 -143 27 -134L23 -117C9 -125 -9 -125 -23 -117Z")[0];
  if (cover) sh.cover(grip);
  add(m, grip, w);
  add(d, p("M-17 -138L-15 -121M-9 -140L-8 -122M0 -141L0 -123M9 -140L8 -122M17 -138L15 -121"), dw);
  if (cover) sh.cover(spout);
  add(m, spout, w);
  add(d, p("M66 -40C80 -44 84 -60 94 -70M91 -84L99 -78"), dw);
  if (cover) sh.cover(body);
  add(m, body, w);
  add(m, p("M-46 0L-41 8L41 8L46 0"), w);
  if (cover) sh.cover(p("M-29 -82C-26 -95 -12 -100 0 -100C12 -100 26 -95 29 -82Z")[0]);
  add(m, p("M-29 -82C-26 -95 -12 -100 0 -100C12 -100 26 -95 29 -82"), w);
  add(m, p("M-34 -82L34 -82"), w);
  add(m, place([circ(0, -107, 7)], o), w);
  add(d, p("M54 -12C63 -28 61 -50 47 -65M47 -8C56 -26 54 -50 41 -67M40 -5C49 -25 47 -50 35 -69M32 -3C41 -24 40 -48 30 -66M24 -2C32 -20 32 -40 26 -56M-57 -22C-60 -40 -54 -56 -42 -66M-50 -24C-52 -38 -47 -50 -38 -59M-18 -90C-12 -94 -4 -95 2 -95M-36 4L36 4"), dw);
}

/** The lamp: the next sale. About 90 wide, 130 high at s = 1. */
export function lamp(sh, x, y, s = 1, { m = "main", d = "det", w, dw, cover = true } = {}) {
  const o = at(x, y, s), p = (str) => path_(str, o);
  const add = (l, a, ww) => sh.add(l, a, ww ? { w: ww } : undefined);
  const shade = p("M-22 -128L22 -128L44 -78L-44 -78Z")[0], base = p("M-34 0C-34 -10 -14 -14 -6 -18L6 -18C14 -14 34 -10 34 0Z")[0];
  if (cover) { sh.cover(shade); sh.cover(base); sh.cover(p("M-5 -78L5 -78L5 -18L-5 -18Z")[0]); }
  add(m, shade, w); add(m, base, w);
  add(m, p("M-4 -78L-4 -62M4 -78L4 -62M-3 -38L-4 -18M3 -38L4 -18"), w);
  add(m, place([circ(0, -50, 11, 12)], o), w);
  add(d, p("M-14 -126L-28 -80M-6 -126L-12 -80M2 -126L4 -80M10 -126L18 -80M17 -126L31 -80M-30 -4L30 -4M14 -78L14 -58M2 -58C7 -52 7 -46 3 -41"), dw);
  add(d, place([circ(14, -55, 3)], o), dw);
}

/** A mantel clock, for the shop window. */
export function clock(sh, x, y, s = 1, { m = "main", d = "det" } = {}) {
  const o = at(x, y, s), p = (str) => path_(str, o);
  const body = p("M-34 0L-34 -44C-34 -88 34 -88 34 -44L34 0Z")[0];
  sh.cover(body);
  sh.add(m, body); sh.add(m, place([circ(0, -44, 23)], o));
  sh.add(d, place([circ(0, -44, 18)], o));
  sh.add(d, p("M0 -44L0 -58M0 -44L10 -38M-28 -10L28 -10M-28 -5L28 -5M-40 4L40 4L40 0L-40 0Z"));
}

/** A glass tube with brass collars: returns its inside, [x, y, w, h]. */
export function tube(sh, cx, top, bottom, w, { m = "main", d = "det", collar = 16, lip = 10 } = {}) {
  const x = cx - w / 2;
  sh.cover(rect(x, top, w, bottom - top));
  sh.add(m, line(x, top, x, bottom)); sh.add(m, line(x + w, top, x + w, bottom));
  sh.add(d, [line(x + 6, top + 6, x + 6, bottom - 6), line(x + 12, top + 30, x + 12, top + (bottom - top) * 0.45), line(x + w - 6, top + 6, x + w - 6, bottom - 6)]);
  for (const y of [top - collar, bottom]) {
    const c = rrect(x - lip, y, w + 2 * lip, collar, 4);
    sh.solid(m, c);
    sh.add(d, [line(x - lip + 6, y + collar * 0.35, x + w + lip - 6, y + collar * 0.35), line(x - lip + 6, y + collar * 0.68, x + w + lip - 6, y + collar * 0.68)]);
    sh.add(d, [circ(x - lip + 12, y + collar / 2, 2.6), circ(x + w + lip - 12, y + collar / 2, 2.6)]);
  }
  return [x, top, w, bottom - top];
}

/** An engraved plaque with screws; the name on it is the scene's. */
export function plaque(sh, cx, cy, w, h, { m = "main", d = "det" } = {}) {
  const o = rrect(cx - w / 2, cy - h / 2, w, h, 8);
  sh.solid(m, o);
  sh.add(d, rrect(cx - w / 2 + 6, cy - h / 2 + 6, w - 12, h - 12, 5));
  for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    const x = cx + a * (w / 2 - 16), y = cy + b * (h / 2 - 16);
    sh.add(d, [circ(x, y, 4), line(x - 3, y - 3, x + 3, y + 3)]);
  }
}

/** A run of pipe along points, with collars: two walls and a highlight. Right angles only. */
export function pipe(sh, pts, w = 20, { m = "main", d = "det", collars = [], bend = 18, wm } = {}) {
  // offset the centre line by +-w/2, rounding the corners
  const side = (o) => {
    const out = [];
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i], a = pts[i - 1], b = pts[i + 1];
      const dir = (u, v) => { const L = Math.hypot(v[0] - u[0], v[1] - u[1]); return [(v[0] - u[0]) / L, (v[1] - u[1]) / L]; };
      if (!a || !b) { const t = a ? dir(a, p) : dir(p, b); out.push([p[0] - t[1] * o, p[1] + t[0] * o]); continue; }
      const t1 = dir(a, p), t2 = dir(p, b), turn = Math.sign(t1[0] * t2[1] - t1[1] * t2[0]);
      const r = bend - turn * o, c = [p[0] - t1[0] * bend + -t1[1] * turn * bend, p[1] - t1[1] * bend + t1[0] * turn * bend];
      const a0 = Math.atan2(p[1] - t1[1] * bend - c[1], p[0] - t1[0] * bend - c[0]);
      for (let k = 0; k <= 6; k++) { const an = a0 + (turn * Math.PI * k) / 12; out.push([c[0] + r * Math.cos(an), c[1] + r * Math.sin(an)]); }
    }
    return poly(out);
  };
  const L = side(-w / 2), R = side(w / 2);
  sh.cover({ pts: [...L.pts, ...R.pts.slice().reverse()] });
  sh.add(m, L, wm ? { w: wm } : undefined); sh.add(m, R, wm ? { w: wm } : undefined);
  sh.add(d, side(-w / 2 + w * 0.26));
  for (const [x, y, v] of collars) {
    const c = v ? rect(x - w / 2 - 4, y - 7, w + 8, 14) : rect(x - 7, y - w / 2 - 4, 14, w + 8);
    sh.solid(m, c, wm ? { w: wm } : undefined);
    sh.add(d, v ? line(x - w / 2 - 4, y, x + w / 2 + 4, y) : line(x, y - w / 2 - 4, x, y + w / 2 + 4));
  }
}

/** Earth under the floor: short strokes, denser near the ground. */
export function earth(sh, x0, x1, y0, y1, d = "con") {
  sh.each(d, hatch(rect(x0, y0, x1 - x0, y1 - y0), 13, -52, { fade: 0.16, seed: 3 }), { w: 1.1 });
}

/** A sale as a small ticket: the kettle on it, or lines. Goes on a keyed layer, filled. */
export const ticket = (x, y, w = 92, h = 58, cls = "") => `<rect class="sf ${cls}" x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="6" stroke-width="2.2"/>`;
