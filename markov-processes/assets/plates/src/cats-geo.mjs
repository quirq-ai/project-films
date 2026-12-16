// The film's five pages: tiger, lion, leopard, jaguar, cheetah, always in this order. Each is a
// head seen from the front, drawn here in the film's engraved line: outlines that the ink draws,
// and marks (stripes, spots, tear lines) that are filled shapes with pointed ends, the way a
// burin cuts them. A head lives in a box of 200 by 200 around (0, 0).
//
//   headSvg("tiger", { lod: 2 })    the full drawing, for a page
//   headSvg("tiger", { lod: 0 })    the few marks that still read at 40 pixels, for a table
//
// Classes: fb = filled with the paper, w = the page's own colour as a wash, lt = a paler wash,
// pc = a deeper one, m = main line, d = fine line, k = ink mark, eye / pu / gl = eye, pupil and
// its light (the pupil is dark by day and by night). The page's colour is var(--pc).

export const CATS = ["tiger", "lion", "leopard", "jaguar", "cheetah"];

const n = (v) => Math.round(v * 10) / 10;
const p = (x, y) => `${n(x)},${n(y)}`;
/** The same mark on both sides of the face. */
const both = (f) => f(1) + f(-1);

/** A cut that swells and ends in points: from a to b, bowing through c, w wide in the middle. */
export function cut([ax, ay], [cx, cy], [bx, by], w) {
  const dx = bx - ax, dy = by - ay, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
  return `<path class="k" d="M${p(ax, ay)}Q${p(cx + nx * w, cy + ny * w)} ${p(bx, by)}Q${p(cx - nx * w, cy - ny * w)} ${p(ax, ay)}Z"/>`;
}
/** A rounded spot, a little uneven. */
const spot = (x, y, r, a = 0, q = 0.78) => `<ellipse class="k" cx="${n(x)}" cy="${n(y)}" rx="${n(r)}" ry="${n(r * q)}" transform="rotate(${a} ${p(x, y)})"/>`;
/** A rosette: a broken ring of soft blots around a darker patch of coat; the jaguar's has a dot inside. */
export function rosette(x, y, r, { dot = false, a = 0, k = 3, w = 0.3, sq = 0.88, bare = false } = {}) {
  let out = `<g transform="translate(${p(x, y)}) rotate(${a}) scale(1 ${sq})">`;
  if (!bare) out += `<circle class="pc" r="${n(r * 0.86)}"/>`;
  for (let i = 0; i < k; i++) {
    const step = (Math.PI * 2) / k, j = Math.sin(i * 12.9 + x * 3.1 + y) * 0.12;
    const t0 = i * step + 0.16 + j, t1 = (i + 1) * step - 0.16 + j, tm = (t0 + t1) / 2, bow = 1 / Math.cos((t1 - t0) / 2);
    const R = r * (1 + w), q = r * (1 - w * 0.72), at = (t, d) => p(Math.cos(t) * d, Math.sin(t) * d);
    const fat = Math.min(0.2, (t1 - t0) * 0.14);
    out += `<path class="k" d="M${at(t0, r)}Q${at(t0 + fat, R)} ${at(tm, R * 1.02)}Q${at(t1 - fat, R)} ${at(t1, r)}Q${at(tm, q * bow * (k > 3 ? 1 : 0.92))} ${at(t0, r)}Z"/>`;
  }
  if (dot) out += `<circle class="k" r="${n(r * 0.22)}"/>`;
  return out + "</g>";
}

// What differs from head to head: how wide the skull and jaw are, where the eyes sit, how long
// the muzzle is, how big the ears are.
const SHAPE = {
  tiger: { top: -74, brow: 56, cheek: 73, jaw: 47, chin: 84, eye: [31, -14], ew: 14, muz: 25, nose: 17, ear: [55, -66, 23] },
  lion: { top: -66, brow: 48, cheek: 58, jaw: 40, chin: 88, eye: [26, -14], ew: 12, muz: 25, nose: 18, ear: [52, -56, 19] },
  leopard: { top: -72, brow: 50, cheek: 62, jaw: 40, chin: 82, eye: [28, -13], ew: 13.5, muz: 22, nose: 14.5, ear: [50, -68, 21] },
  jaguar: { top: -66, brow: 58, cheek: 78, jaw: 56, chin: 84, eye: [31, -12], ew: 13, muz: 28, nose: 18, ear: [60, -58, 19] },
  cheetah: { top: -68, brow: 46, cheek: 56, jaw: 33, chin: 74, eye: [26, -14], ew: 13, muz: 19, nose: 13.5, ear: [50, -54, 19] },
};

function skull(kind) {
  const s = SHAPE[kind];
  const side = (k) => [
    `C${p(k * s.brow * 0.62, s.top - 2)} ${p(k * (s.brow + 6), s.top + 14)} ${p(k * (s.brow + 10), s.top + 40)}`,
    `C${p(k * (s.cheek + 3), -14)} ${p(k * (s.cheek + 3), 18)} ${p(k * s.cheek, 26)}`,
    `C${p(k * (s.cheek - 6), 48)} ${p(k * (s.jaw + 8), 62)} ${p(k * s.jaw, 66)}`,
    `C${p(k * (s.jaw - 14), s.chin)} ${p(k * 12, s.chin + 2)} ${p(0, s.chin + 2)}`,
  ].join("");
  return { whole: `M${p(0, s.top)}${side(1)}M${p(0, s.top)}${side(-1)}`, closed: `M${p(0, s.top)}${side(1)}L${p(0, s.chin + 2)}L${p(0, s.top)}${side(-1)}Z` };
}

function ears(kind, lod) {
  const { ear: [x, y, r], brow, top } = SHAPE[kind];
  return both((k) => {
    const cx = k * x, o = [];
    o.push(`<path class="fb w m" d="M${p(cx - k * r * 0.95, y + r * 0.55)}C${p(cx - k * r * 1.1, y - r * 1.1)} ${p(cx + k * r * 1.75, y - r * 1.25)} ${p(k * (brow + 8.5), top + 42)}"/>`);
    if (lod) o.push(`<path class="d" d="M${p(cx - k * r * 0.5, y + r * 0.35)}C${p(cx - k * r * 0.5, y - r * 0.65)} ${p(cx + k * r * 0.95, y - r * 0.75)} ${p(cx + k * r * 0.62, y + r * 0.72)}"/>`);
    if (lod > 1) o.push(`<path class="d" d="M${p(cx - k * r * 0.1, y + r * 0.55)}L${p(cx - k * r * 0.02, y - r * 0.12)}M${p(cx + k * r * 0.16, y + r * 0.7)}L${p(cx + k * r * 0.2, y + r * 0.05)}M${p(cx + k * r * 0.4, y + r * 0.85)}L${p(cx + k * r * 0.38, y + r * 0.3)}"/>`);
    return o.join("");
  });
}

function eyes(kind, lod) {
  const { eye: [x, y], ew } = SHAPE[kind];
  const h = ew * 0.62;
  return both((k) => {
    const inn = [k * (x - ew), y + 4], out = [k * (x + ew), y - 3];
    const o = [`<path class="eye m" d="M${p(...inn)}Q${p(k * (x - 2), y - h * 1.7)} ${p(...out)}Q${p(k * (x + 1), y + h * 1.5)} ${p(...inn)}Z"/>`];
    o.push(`<circle class="pu" cx="${n(k * (x - 0.5))}" cy="${n(y - 0.6)}" r="${n(ew * 0.37)}"/>`);
    if (lod > 1) o.push(`<circle class="gl" cx="${n(k * (x - 0.5) + 1.7)}" cy="${n(y - 2.6)}" r="1.5"/>`);
    // the upper lid, heavy, running on towards the nose
    o.push(`<path class="k" d="M${p(k * (x - ew - 3), y + 8)}Q${p(k * (x - ew + 1), y)} ${p(k * (x - 3), y - h * 1.05)}Q${p(k * (x + ew * 0.7), y - h * 1.1)} ${p(k * (x + ew + 3.5), y - 4.5)}Q${p(k * (x + ew * 0.5), y - h * 1.75)} ${p(k * (x - 4), y - h * 1.6)}Q${p(k * (x - ew), y - 3)} ${p(k * (x - ew - 3), y + 8)}Z"/>`);
    if (lod > 1) o.push(`<path class="d" d="M${p(k * (x - ew * 0.7), y + h * 1.5)}Q${p(k * (x + 1), y + h * 2.3)} ${p(k * (x + ew * 0.9), y + h * 0.9)}"/>`);
    return o.join("");
  });
}

function muzzle(kind, lod) {
  const { muz: r, nose: w, eye: [ex, ey], ew, chin } = SHAPE[kind];
  const ny = 24, o = [];
  // the pale muzzle and chin, then the whisker pads and the bridge of the nose
  if (lod) o.push(`<path class="lt" d="M${p(0, ny + 8)}${[1, -1].map((k) => `${k < 0 ? `L${p(0, ny + 8)}` : ""}C${p(k * (w + 6), ny - 2)} ${p(k * (r + 19), ny + 8)} ${p(k * (r + 13), ny + 28)}C${p(k * (r + 8), ny + 40)} ${p(k * 18, chin - 3)} ${p(0, chin - 3)}`).join("")}Z"/>`);
  o.push(both((k) => `<path class="${lod ? "d" : "d"}" d="M${p(k * (w + 1), ny + 5)}C${p(k * (r + 14), ny + 4)} ${p(k * (r + 17), ny + 26)} ${p(k * (r + 5), ny + 36)}"/>`));
  if (lod) o.push(both((k) => `<path class="d" d="M${p(k * (ex - ew - 1), ey + 12)}C${p(k * (w * 0.75), ey + 22)} ${p(k * (w * 0.72), ny - 12)} ${p(k * (w + 1), ny - 1)}"/>`));
  // nose
  o.push(`<path class="k" d="M${p(-w, ny)}Q${p(-w * 0.5, ny - 5)} ${p(0, ny - 3.5)}Q${p(w * 0.5, ny - 5)} ${p(w, ny)}Q${p(w * 0.75, ny + 9)} ${p(3, ny + 14)}L${p(-3, ny + 14)}Q${p(-w * 0.75, ny + 9)} ${p(-w, ny)}Z"/>`);
  if (lod > 1) o.push(both((k) => `<path class="nl" d="M${p(k * w * 0.3, ny + 6)}Q${p(k * w * 0.55, ny + 1.5)} ${p(k * w * 0.74, ny + 3.6)}"/>`));
  // mouth
  o.push(`<path class="m" d="M${p(0, ny + 13)}L${p(0, ny + 25)}"/>` + both((k) => `<path class="m" d="M${p(0, ny + 25)}C${p(k * 6, ny + 36)} ${p(k * (r - 4), ny + 37)} ${p(k * (r + 4), ny + 27)}"/>`));
  if (lod) o.push(`<path class="d" d="M${p(-11, ny + 41)}Q${p(0, ny + 49)} ${p(11, ny + 41)}"/>`);
  if (lod > 1) {
    const dots = [];
    for (let row = 0; row < 3; row++) for (let i = 0; i < 4 - (row === 2 ? 1 : 0); i++) dots.push([w * 0.55 + 6 + i * (r * 0.28), ny + 12 + row * 6.4 - i * 0.9]);
    o.push(both((k) => dots.map(([x, y]) => `<circle class="k" cx="${n(k * x)}" cy="${n(y)}" r="1.35"/>`).join("")));
    // chin hairs
    o.push(`<path class="d" d="M${p(-8, chin - 4)}L${p(-6, chin + 5)}M${p(-2.5, chin - 3)}L${p(-2, chin + 7)}M${p(3, chin - 3)}L${p(3, chin + 7)}M${p(8, chin - 4)}L${p(7, chin + 5)}"/>`);
  }
  return o.join("");
}

function whiskers(kind, lod) {
  if (!lod) return "";
  const { muz: r } = SHAPE[kind];
  const set = lod > 1 ? [[30, 22, 104, 14], [32, 28, 110, 30], [32, 34, 106, 47], [29, 39, 94, 62]] : [[30, 24, 98, 18], [31, 33, 98, 42]];
  return both((k) => set.map(([x, y, x2, y2]) => `<path class="d wh" d="M${p(k * (x - 25 + r), y + 12)}Q${p(k * (x + 34), y + 4)} ${p(k * x2, y2 + 10)}"/>`).join(""));
}

// ------------------------------------------------------------------ the five coats
const COAT = {
  tiger(lod) {
    const o = [];
    if (lod) o.push(both((k) => `<path class="lt" d="M${p(k * 17, -24)}C${p(k * 20, -40)} ${p(k * 46, -42)} ${p(k * 50, -20)}C${p(k * 40, -30)} ${p(k * 26, -32)} ${p(k * 17, -24)}Z"/><path class="lt" d="M${p(k * 44, 14)}C${p(k * 58, 12)} ${p(k * 68, 24)} ${p(k * 66, 40)}C${p(k * 60, 54)} ${p(k * 50, 60)} ${p(k * 40, 60)}C${p(k * 46, 44)} ${p(k * 48, 30)} ${p(k * 44, 14)}Z"/>`));
    // the mark on the brow: three bows around a line, then the sides
    o.push(cut([0, -74], [0.5, -56], [0, -34], lod ? 3.2 : 5));
    o.push(both((k) => cut([k * 3, -62], [k * 17, -69], [k * 33, -61], lod ? 3.6 : 5.5) + cut([k * 3, -51], [k * 18, -57], [k * 36, -45], lod ? 3.6 : 5.5)));
    if (lod) o.push(both((k) => cut([k * 4, -41], [k * 13, -45], [k * 22, -38], 2.6)));
    // cheeks: cuts that start at the edge and run in
    const side = lod
      ? [[[67, -38], [56, -38], [48, -27], 3.6], [[74, -18], [64, -20], [52, -11], 4], [[76, 2], [64, -3], [50, 4], 4], [[75, 21], [62, 15], [47, 20], 4], [[66, 41], [58, 33], [47, 34], 3.6], [[53, 58], [49, 51], [42, 49], 3]]
      : [[[70, -30], [58, -32], [48, -20], 5.5], [[76, 0], [62, -6], [48, 2], 5.5], [[72, 28], [60, 18], [46, 24], 5.5]];
    o.push(both((k) => side.map(([a, c, b, w]) => cut([k * a[0], a[1]], [k * c[0], c[1]], [k * b[0], b[1]], w)).join("")));
    if (lod > 1) o.push(both((k) => cut([k * 27, -36], [k * 36, -38], [k * 43, -31], 2.2) + cut([k * 8, -4], [k * 11, 4], [k * 10, 13], 1.5)));
    return o.join("");
  },
  lion(lod) {
    const o = [];
    if (lod > 1) {
      o.push(both((k) => `<path class="d" d="M${p(k * 8, -60)}C${p(k * 9, -50)} ${p(k * 12, -42)} ${p(k * 15, -36)}M${p(k * 17, -58)}C${p(k * 20, -48)} ${p(k * 25, -42)} ${p(k * 30, -38)}M${p(k * 46, -10)}C${p(k * 48, 2)} ${p(k * 48, 12)} ${p(k * 44, 24)}M${p(k * 52, -4)}C${p(k * 54, 8)} ${p(k * 53, 18)} ${p(k * 49, 30)}"/>`));
      o.push(`<path class="d" d="M0,-62L0,-38M-3.5,-10C-4,2 -5,10 -8,18M3.5,-10C4,2 5,10 8,18"/>`);
    }
    return o.join("");
  },
  leopard(lod) {
    const o = [];
    const brow = lod ? [[0, -60, 3.6], [10, -55, 3.2], [20, -62, 3.4], [6, -45, 3], [17, -45, 3], [29, -52, 3.4], [28, -38, 2.8], [39, -42, 3.2], [40, -57, 3]] : [[0, -56, 5], [17, -60, 5], [14, -42, 4.5], [33, -50, 5]];
    o.push(both((k) => brow.map(([x, y, r], i) => (x === 0 && k < 0 ? "" : spot(k * x, y, r, k * (20 + i * 13)))).join("")));
    const ring = lod ? [[52, -22, 7], [55, 2, 7.5], [50, 25, 7], [39, 45, 5.4]] : [[52, -8, 10], [47, 24, 10]];
    o.push(both((k) => ring.map(([x, y, r], i) => rosette(k * x, y, r, { a: k * (30 + i * 40), k: 3, w: lod ? 0.38 : 0.5 })).join("")));
    if (lod > 1) o.push(both((k) => [[44, -32, 2.4], [43, 10, 2.3], [39, 32, 2.2], [58, 14, 2]].map(([x, y, r], i) => spot(k * x, y, r, i * 30)).join("")));
    return o.join("");
  },
  jaguar(lod) {
    const o = [];
    const brow = lod ? [[0, -54, 4], [12, -57, 3.6], [8, -42, 3.4], [23, -50, 3.8], [21, -37, 3], [35, -44, 3.6]] : [[0, -52, 5.5], [18, -52, 5.5]];
    o.push(both((k) => brow.map(([x, y, r], i) => (x === 0 && k < 0 ? "" : spot(k * x, y, r, k * (15 + i * 17)))).join("")));
    const ring = lod ? [[52, -36, 8], [63, -13, 9.5], [64, 13, 10], [57, 38, 9], [40, 55, 6.5]] : [[60, -14, 13], [58, 22, 13]];
    o.push(both((k) => ring.map(([x, y, r], i) => rosette(k * x, y, r, { dot: true, a: k * (10 + i * 35), k: 4, w: lod ? 0.36 : 0.44 })).join("")));
    return o.join("");
  },
  cheetah(lod) {
    const o = [];
    // the tear lines: from the inner corner of each eye to the mouth
    const t = lod ? 3.4 : 5.4;
    o.push(both((k) => `<path class="k" d="M${p(k * 10, -9)}C${p(k * 10, 8)} ${p(k * 18, 20)} ${p(k * 22.5, 50)}L${p(k * (22.5 + t * 0.4), 50)}C${p(k * (19 + t), 26)} ${p(k * (13 + t), 8)} ${p(k * (14 + t * 0.3), -5)}Z"/>`));
    const dots = lod
      ? [[0, -56, 2.6], [9, -60, 2.4], [18, -55, 2.6], [27, -59, 2.3], [5, -47, 2.4], [14, -45, 2.4], [24, -47, 2.5], [34, -50, 2.4], [9, -36, 2.1], [19, -35, 2.1], [31, -38, 2.3], [42, -39, 2.3], [47, -27, 2.4], [49, -13, 2.5], [44, -2, 2.2], [51, 1, 2.4], [45, 12, 2.4], [50, 17, 2.2], [42, 25, 2.2], [37, 36, 2]]
      : [[0, -54, 4], [15, -52, 4], [30, -50, 4], [8, -38, 3.6], [46, -26, 4], [47, 0, 4]];
    o.push(both((k) => dots.map(([x, y, r], i) => (x === 0 && k < 0 ? "" : spot(k * x, y, r, i * 23, 0.88))).join("")));
    return o.join("");
  },
};

/** An engraver's shade: fine lines that follow the right side of the jaw. */
function shade(kind) {
  const s = SHAPE[kind], o = [];
  for (let i = 1; i <= 5; i++) {
    const g = i * 3.7, y0 = 44 + i * 3.2;
    o.push(`M${p(s.cheek - 7 - g * 0.9, y0)}C${p(s.jaw + 6 - g, 63)} ${p(s.jaw - 4 - g, s.chin - 10)} ${p(s.jaw - 18 - g * 1.2, s.chin - 4.5 + i * 0.4)}`);
  }
  return `<path class="d sh" d="${o.join("")}"/>`;
}

/** The lion's mane: two rows of pointed locks, behind the face. */
function mane(lod) {
  const lock = (a, r0, r1, w, lean) => {
    const t = (a * Math.PI) / 180, at = (ang, r) => [Math.cos(ang) * r, Math.sin(ang) * r * 1.02 + 6];
    const L = at(t - w, r0), R = at(t + w, r0), tip = at(t + lean, r1), c1 = at(t - w * 0.9, (r0 + r1) / 2), c2 = at(t + w * 1.1, (r0 + r1) / 2 + 4);
    return `M${p(...L)}Q${p(...c1)} ${p(...tip)}Q${p(...c2)} ${p(...R)}`;
  };
  const row = (count, r0, r1, w, seed) => {
    let out = "";
    for (let i = 0; i < count; i++) {
      const a = -90 + (360 / count) * (i + (seed ? 0.5 : 0));
      const down = Math.sin((a * Math.PI) / 180); // longer below, shorter over the brow
      const j = Math.sin(i * 12.9898 + seed * 78.2) * 5;
      const side = Math.cos((a * Math.PI) / 180) >= 0 ? 1 : -1;
      out += `<path class="fb w m" d="${lock(a, r0, r1 + down * 7 + j, w, side * 0.1)}"/>`;
      if (lod > 1) {
        const t = (a * Math.PI) / 180;
        out += `<path class="d" d="M${p(Math.cos(t) * (r0 + 6), Math.sin(t) * (r0 + 6) + 6)}L${p(Math.cos(t + side * 0.06) * (r1 - 10 + down * 7), Math.sin(t + side * 0.06) * (r1 - 10 + down * 7) + 6)}"/>`;
      }
    }
    return out;
  };
  return lod ? row(22, 62, 98, 0.17, 1) + row(18, 54, 80, 0.2, 0) : row(13, 56, 94, 0.28, 0);
}
/** The tiger's ruff: fur that stands out under the cheeks. */
const ruff = (lod) =>
  both((k) => `<path class="fb w m" d="M${p(k * 71, 2)}L${p(k * 86, 18)}L${p(k * 74, 22)}L${p(k * 84, 38)}L${p(k * 69, 38)}L${p(k * 74, 55)}L${p(k * 58, 52)}L${p(k * 57, 68)}L${p(k * 42, 62)}"/>`) + (lod ? "" : "");

/** One head, centred at (0, 0) in a 200 by 200 box. */
export function headSvg(kind, { lod = 2 } = {}) {
  const { whole, closed } = skull(kind);
  return [
    `<g class="cat cat-${kind}">`,
    kind === "lion" ? mane(lod) : "",
    ears(kind, lod),
    kind === "tiger" ? ruff(lod) : "",
    `<path class="fb w ns" d="${closed}"/>`,
    ...whole.split(/(?=M)/).map((d) => `<path class="m" d="${d}"/>`),
    COAT[kind](lod),
    lod > 1 ? shade(kind) : "",
    eyes(kind, lod),
    muzzle(kind, lod),
    whiskers(kind, lod),
    "</g>",
  ].join("");
}
