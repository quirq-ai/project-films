// The things this film is made of, in screen units (1920x1080). One staging for all of it: we
// stand at the water's edge and look out to sea. A step of the program is a barrel seen end on,
// so it is a circle wherever it is: on the quay (the list), in the sea (the graph) and on the
// landing (the order written last). The mark on its head says which step it is, and only the
// multiply is blue. A thin line means "needs"; a thick chain means "must wait". Never mixed.
//
// Used by the plates in this folder and, at build time, by the scenes.

import { rand, r1 as n } from "./lib.mjs";

export const R = 58; // a barrel's radius at full size
export const HY = 300; // the horizon
export const GY = 716; // the top of the quay, and of the landing: what barrels stand on
export const BY = GY - R - 2; // the middle of a barrel that stands there

/** The wharf: five places in a row (the list), its boards, and the boxes it is cut into. */
export const WHARF = {
  x0: 110, x1: 1810, hy: 520, back: 692, top: 724, beam: 752, foot: 858,
  r: 70, at: [300, 630, 960, 1290, 1620], cy: 642, // a barrel there: its size, places, height
  board: { w: 252, h: 84, y: 768 },
  box: { top: 540, at: [[204, 726], [864, 1386], [1524, 1716]] },
};

/** The landing: a jetty that forks after the test. One numbered place on the stem; the arm for
 *  "yes" goes out with three, the arm for "no" comes near with one. early: where a step could
 *  have stood before the test. */
export const LAND = {
  stem: { x0: 110, x1: 612, top: 682, foot: 806, at: [450], early: 195 },
  yes: { x0: 776, x1: 1810, top: 562, foot: 694, at: [1000, 1310, 1640] },
  no: { x0: 776, x1: 1252, top: 780, foot: 862, at: [1016] },
  board: { w: 208, h: 48, drop: 36 }, // under the deck's top edge
};
/** The paper of 1995, on the left of frame 02. */
export const SHEET = { x: 128, y: 214, w: 590, h: 650 };
/** The berth of 32 bits, seen from above, and the barge that is too long for it. Both to one
 *  scale: the berth is 2,147,483,647 long, the barge 50,000 x 50,000. */
export const BERTH = (() => {
  const x0 = 176, edge = 1460, room = 2 ** 31 - 1, load = 50000 * 50000;
  return { x0, edge, room, load, over: load - room, end: x0 + ((edge - x0) * load) / room, quay: [288, 334, 446, 492], hull: [345, 435] };
})();
/** Java's whole numbers as a dial: 0 at the top, and at the bottom the biggest meets the
 *  smallest. turn: how far 50,000 x 50,000 takes the hand, in degrees; reads: what it shows. */
export const DIAL = { x: 460, y: 536, r: 206, turn: (50000 * 50000 * 360) / 2 ** 32, reads: ((50000 * 50000 + 2 ** 31) % 2 ** 32) - 2 ** 31, max: 2 ** 31 - 1, min: -(2 ** 31) };
/** The middle of a barrel that stands on a deck. */
export const standing = (top, r = R) => top - 8 - r;

/** The plates are drawn in screen pixels too: screen() turns them into plate units, and the
 *  scenes mount them at STAGE, which turns them back. */
export const STAGE = { s: 1.0625, x: 110, y: 10 };
export const screen = (items) => [`<g transform="scale(${(1 / STAGE.s).toFixed(6)}) translate(${-STAGE.x} ${-STAGE.y})">`, ...items, "</g>"];

/** Every shape gets the length the draw-on counts in (build.mjs does this for plates only). */
export const pl = (s) => s.replace(/<(path|line|circle|ellipse|rect|polyline|polygon)\b(?![^>]*(?:pathLength|class="dsh))/g, '<$1 pathLength="100"');

// ------------------------------------------------------------------ the barrel
const SYM = {
  mul: ["M-20 -20L20 20", "M20 -20L-20 20"],
  add: ["M0 -27V27", "M-27 0H27"],
  test: ["M-14 -25L20 0L-14 25"],
  ret: ["M-22 8H11A14.5 14.5 0 0 0 11 -21H-5", "M-6 -9L-23 8L-6 25"],
};
export const NAME = { mul: "multiply", test: "test", add: "add", ret: "return", ret0: "return 0" };

/** A barrel's head, its middle at (0, 0). kind: mul, test, add, ret, ret0 (the same mark as ret). */
export function barrel(kind, r = R, o = {}) {
  const k = kind === "ret0" ? "ret" : kind, s = r / R;
  const at = (d) => d.replace(/-?\d+(\.\d+)?/g, (v) => n(v * s));
  let ticks = "", boards = "", shade = "";
  const N = r > 40 ? 30 : 20, hoop = r * 0.865;
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2 + 0.07;
    ticks += `M${n(Math.cos(a) * hoop)} ${n(Math.sin(a) * hoop)}L${n(Math.cos(a) * r)} ${n(Math.sin(a) * r)}`;
  }
  // the light comes from the upper left: the rim is darker at the lower right
  for (let i = 0; i < (r > 40 ? 15 : 8); i++) {
    const a = ((i + 0.5) / (r > 40 ? 15 : 8)) * 1.75 - 0.1;
    shade += `M${n(Math.cos(a) * hoop)} ${n(Math.sin(a) * hoop)}L${n(Math.cos(a) * r)} ${n(Math.sin(a) * r)}`;
  }
  for (const f of r > 40 ? [-0.6, -0.22, 0.2, 0.58] : [-0.35, 0.33]) {
    const h = Math.sqrt(hoop * hoop - f * f * r * r);
    boards += `M${n(f * r)} ${n(-h)}V${n(h)}`;
  }
  const w = o.w ?? (r > 40 ? 2.8 : 2.2);
  return `<g class="bar bar-${k}"><circle class="bd" r="${n(r)}" stroke-width="${w}"/><path class="bo" d="${boards}" stroke-width="1"/><circle class="hp" r="${n(hoop)}" stroke-width="${n(w * 0.55)}"/><path class="tk" d="${ticks}" stroke-width="1.1"/><path class="tk" d="${shade}" stroke-width="1.1"/>${SYM[k].map((d) => `<path class="sy" d="${at(d)}" stroke-width="${n(11.5 * s)}"/>`).join("")}</g>`;
}

/** The water in front of a floating barrel: it covers the lowest part, and laps at the sides. */
export function lap(r = R) {
  const y = r * 0.6, c = Math.sqrt(r * r - y * y) + 2, e = r + 2.6, s = r / R;
  const arcs = (x0, x1, yy, w) => {
    let d = "";
    const m = Math.max(1, Math.round((x1 - x0) / w)), st = (x1 - x0) / m;
    for (let i = 0; i < m; i++) d += `M${n(x0 + i * st + 2)} ${n(yy)}q${n(st / 2 - 2)} ${n(-5.5 * s)} ${n(st - 4)} 0`;
    return d;
  };
  return `<g class="lap"><path class="hide" d="M${n(-c)} ${n(y)}Q${n(-c / 2)} ${n(y - 6 * s)} 0 ${n(y)}T${n(c)} ${n(y)}A${n(e)} ${n(e)} 0 0 1 ${n(-c)} ${n(y)}Z"/><path class="wv" d="${arcs(-r * 1.36, r * 1.36, y, 30 * s)}" stroke-width="2"/><path class="wv" d="${arcs(-r * 0.98, r * 1.06, y + 13 * s, 30 * s)}" stroke-width="1.5"/><path class="wv" d="${arcs(-r * 0.5, r * 0.66, y + 25 * s, 28 * s)}" stroke-width="1.2"/></g>`;
}
/** The wedges that keep a barrel from rolling on the quay or the landing. */
export const chocks = (r = R) => {
  const s = r / R;
  const one = (k) => `<path class="bd" d="M${n(k * 56 * s)} ${n(r + 2)}L${n(k * 18 * s)} ${n(r + 2)}L${n(k * 43 * s)} ${n(r - 19 * s)}Z" stroke-width="2.2"/><path class="tk" d="M${n(k * 48 * s)} ${n(r - 2 * s)}L${n(k * 42 * s)} ${n(r - 12 * s)}M${n(k * 40 * s)} ${n(r - 1 * s)}L${n(k * 38 * s)} ${n(r - 8 * s)}" stroke-width="1.1"/>`;
  return `<g class="chk">${one(-1)}${one(1)}</g>`;
};
/** A place with nobody in it yet: the wedges and the outline of what will stand there. */
export const place = (r = R) => `<g class="plc"><circle class="dsh" r="${n(r)}" stroke-width="1.8"/>${chocks(r)}</g>`;
/** A small buoy with a letter: x or y, what the program is given. */
export const buoy = (letter, r = 34) => `<g class="buoy"><circle class="bd" r="${r}" stroke-width="2.4"/><circle class="hp" r="${n(r * 0.82)}" stroke-width="1.2"/><text x="0" y="${n(r * 0.36)}" text-anchor="middle" class="let" style="font-size:${n(r * 1.35)}px">${letter}</text></g>`;

/** A rowing boat with a lantern, seen from the side, the same at both ends; (0, 0) is at its
 *  middle on the water, and the hull ends where its first wave runs. The compiler, on its
 *  rounds at night. */
export const boat = () => `<g class="boat"><path class="bd" d="M-60 -19Q-45.1 0.2 -25.6 7.7Q-24 8.3 -22 9q10 5 20 0t20 0Q19 9.6 20 9.9Q43 3 60 -19Q31 -6 0 -6Q-31 -6 -60 -19Z" stroke-width="2.6"/><path d="M-60 -19Q-65 -25 -60 -30M60 -19Q65 -25 60 -30" stroke-width="2.4"/><path d="M-52 -11Q-30 4 0 5Q30 4 52 -11M-43 -3Q-24 8.4 0 9M14.4 7.6Q29.9 4.9 43 -3" stroke-width="1.2"/><path d="M0 -6V-18M-26 -6.6V-12H26V-6.6" stroke-width="2.2"/><path class="lamp" d="M-8 -38H8V-21H-8Z" stroke-width="2"/><path class="bd" d="M-11 -38L0 -48L11 -38ZM-10 -21H10V-17H-10Z" stroke-width="2"/><path class="wv" d="M-82 9q10 -5 20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0" stroke-width="2"/><path class="wv" d="M-46 17q9 -4 18 0t18 0t18 0t18 0t18 0" stroke-width="1.4"/></g>`;

// ------------------------------------------------------------------ lines between them
const cubic = ([a, b, c, d]) => (t) => {
  const u = 1 - t;
  return [0, 1].map((i) => u * u * u * a[i] + 3 * u * u * t * b[i] + 3 * u * t * t * c[i] + t * t * t * d[i]);
};
const mid = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
/** The piece of a cubic from t0 to t1. */
function piece([a, b, c, d], t0, t1) {
  const cut = ([p, q, r, s], t) => {
    const pq = mid(p, q, t), qr = mid(q, r, t), rs = mid(r, s, t), x = mid(pq, qr, t), y = mid(qr, rs, t), z = mid(x, y, t);
    return [[p, pq, x, z], [z, y, rs, s]];
  };
  const right = cut([a, b, c, d], t0)[1];
  return cut(right, (t1 - t0) / (1 - t0))[0];
}
/** A cubic between two circles, trimmed to their rims. from/to: [x, y, r]; bow bends it
 *  sideways (px); c1, c2 set the control points outright. */
export function between(from, to, { bow = 0, gap = 8, gapTo, c1, c2 } = {}) {
  const [x1, y1, r1] = from, [x2, y2, r2] = to, L = Math.hypot(x2 - x1, y2 - y1), nx = -(y2 - y1) / L, ny = (x2 - x1) / L;
  const cv = [[x1, y1], c1 ?? [x1 + (x2 - x1) * 0.35 + nx * bow * 1.33, y1 + (y2 - y1) * 0.35 + ny * bow * 1.33], c2 ?? [x1 + (x2 - x1) * 0.65 + nx * bow * 1.33, y1 + (y2 - y1) * 0.65 + ny * bow * 1.33], [x2, y2]];
  const f = cubic(cv);
  let t0 = 0, t1 = 1;
  while (t0 < 1 && Math.hypot(f(t0)[0] - x1, f(t0)[1] - y1) < r1 + gap) t0 += 0.002;
  while (t1 > 0 && Math.hypot(f(t1)[0] - x2, f(t1)[1] - y2) < r2 + (gapTo ?? gap)) t1 -= 0.002;
  return piece(cv, t0, t1);
}
export const dOf = ([a, b, c, d]) => `M${n(a[0])} ${n(a[1])}C${n(b[0])} ${n(b[1])} ${n(c[0])} ${n(c[1])} ${n(d[0])} ${n(d[1])}`;

/** A thin line as two path strings, the line and its head, from a step to what it needs. Each
 *  end is [x, y, radius]. Stands alone: the scenes carry it into their motion as text. */
export function tie([x1, y1, r1], [x2, y2, r2], bow = 0) {
  const f = (v) => Math.round(v * 10) / 10, L = Math.hypot(x2 - x1, y2 - y1) || 1;
  const mx = (x1 + x2) / 2 - ((y2 - y1) / L) * bow * 2, my = (y1 + y2) / 2 + ((x2 - x1) / L) * bow * 2;
  const a = Math.atan2(my - y1, mx - x1), b = Math.atan2(y2 - my, x2 - mx), h = 15;
  const sx = x1 + Math.cos(a) * (r1 + 8), sy = y1 + Math.sin(a) * (r1 + 8), ex = x2 - Math.cos(b) * (r2 + 9), ey = y2 - Math.sin(b) * (r2 + 9);
  const w = (k) => `${f(ex - Math.cos(b + k) * h)} ${f(ey - Math.sin(b + k) * h)}`;
  return [`M${f(sx)} ${f(sy)}Q${f(mx)} ${f(my)} ${f(ex)} ${f(ey)}`, `M${w(-0.42)}L${f(ex)} ${f(ey)}L${w(0.42)}`];
}
/** The same line, drawn. */
export const thread = (id, from, to, bow = 0, cls = "") => {
  const [d, hd] = tie(from, to, bow);
  return `<g class="nd ${cls}" id="${id}"><path class="cs" d="${d}" stroke-width="10"/><path class="ln" d="${d}" stroke-width="2.6"/><path class="ln" d="${hd}" stroke-width="2.6"/></g>`;
};

/** A thin line: the step at `from` needs the one at `to`. The small arrow is at what is needed. */
export function needs(id, cv, cls = "") {
  const [, , c, d] = cv, a = Math.atan2(d[1] - c[1], d[0] - c[0]), h = 15;
  const tip = [-0.42, 0.42].map((k) => [d[0] - Math.cos(a + k) * h, d[1] - Math.sin(a + k) * h]);
  return `<g class="nd ${cls}" id="${id}"><path class="cs" d="${dOf(cv)}" stroke-width="10"/><path class="ln" d="${dOf(cv)}" stroke-width="2.6"/><path class="ln" d="M${n(tip[0][0])} ${n(tip[0][1])}L${n(d[0])} ${n(d[1])}L${n(tip[1][0])} ${n(tip[1][1])}" stroke-width="2.6"/></g>`;
}
/** A thick chain: the thing at the end must wait for the one at the start. Links along the curve. */
export function chain(id, cv, { size = 1, cls = "" } = {}) {
  const f = cubic(cv), pts = [f(0)];
  let len = 0;
  const acc = [0];
  for (let i = 1; i <= 400; i++) { const p = f(i / 400), q = pts[i - 1]; len += Math.hypot(p[0] - q[0], p[1] - q[1]); pts.push(p); acc.push(len); }
  const at = (s) => { let i = 1; while (i < 400 && acc[i] < s) i++; const k = (s - acc[i - 1]) / (acc[i] - acc[i - 1] || 1), p = mid(pts[i - 1], pts[i], k); return [p, Math.atan2(pts[i][1] - pts[i - 1][1], pts[i][0] - pts[i - 1][0])]; };
  const pitch = 18 * size, m = Math.max(2, Math.round(len / pitch)), st = len / m;
  let links = "";
  for (let i = 0; i < m; i++) {
    const [p, a] = at((i + 0.5) * st), w = (i % 2 ? 17 : 27) * size, h = (i % 2 ? 0 : 15) * size, deg = n((a * 180) / Math.PI);
    links += i % 2
      ? `<g class="lk" transform="translate(${n(p[0])} ${n(p[1])}) rotate(${deg})"><path class="lf" d="M${n(-w / 2)} 0H${n(w / 2)}" stroke-width="${n(6.4 * size)}"/></g>`
      : `<g class="lk" transform="translate(${n(p[0])} ${n(p[1])}) rotate(${deg})"><rect class="lo" x="${n(-w / 2)}" y="${n(-h / 2)}" width="${n(w)}" height="${n(h)}" rx="${n(h / 2)}" stroke-width="${n(4 * size)}"/></g>`;
  }
  return `<g class="ch ${cls}" id="${id}"><path class="cs" d="${dOf(cv)}" stroke-width="${n(24 * size)}"/>${links}</g>`;
}

/** A road with a head: where the computer goes next. Hollow, so it is neither kind of line. */
export function road(id, cv) {
  const [, , c, d] = cv, a = Math.atan2(d[1] - c[1], d[0] - c[0]), ux = Math.cos(a), uy = Math.sin(a), L = 24, W = 17;
  const base = [d[0] - ux * L, d[1] - uy * L], body = [cv[0], cv[1], [c[0] - ux * L, c[1] - uy * L], base];
  const tri = `M${n(d[0])} ${n(d[1])}L${n(base[0] - uy * W)} ${n(base[1] + ux * W)}L${n(base[0] + uy * W)} ${n(base[1] - ux * W)}Z`;
  return `<g class="rd" id="${id}"><path class="cs" d="${dOf(body)}" stroke-width="19"/><path class="ro" d="${dOf(body)}" stroke-width="13"/><path class="ri" d="${dOf(body)}" stroke-width="8"/><path class="hd2" d="${tri}" stroke-width="2.6"/></g>`;
}

// ------------------------------------------------------------------ the sea's own strokes
/** Rows of engraved waves from y0 down to y1, bigger as they come nearer. Returns one path per row. */
export function waves(x0, x1, y0, y1, { seed = 1, dense = 1, hy = HY, skip = () => false } = {}) {
  const rows = [];
  let y = y0, i = 0;
  while (y < y1) {
    const z = (y - hy) / 580, l = 16 + z * 62, h = 1.6 + z * 6.5;
    let x = x0 + rand(i, seed) * l * 2, d = "";
    while (x < x1) {
      const run = 1 + Math.floor(rand(i * 31 + Math.round(x), seed + 3) * 2.6);
      for (let j = 0; j < run && x + l < x1; j++) {
        if (!skip(x, y, l)) d += `M${n(x)} ${n(y)}q${n(l / 2)} ${n(-h)} ${n(l)} 0`;
        x += l + 4;
      }
      x += l * (0.8 + 2.4 * rand(i * 17 + Math.round(x), seed + 7)) / dense;
    }
    if (d) rows.push(`<path d="${d}"/>`);
    y += 9 + z * 25;
    i++;
  }
  return rows;
}
