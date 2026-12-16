// The things in this film, each drawn once and used at any size: a bench with an agent's lamp, Nina and
// Tom from behind, a stand-in on a stool, two screens, a clock, the book, the pen and its chain.
// Every place is measured from the thing's own origin, up is minus.
import { ME, at, box, display, dpoly, dring, hatch, map, mono, p, poly, points, pt, raw, rbox, ring, serif, shade, walk } from "./kit.mjs";

const D = Math.PI / 180;
/** Two lines side by side: an arm. */
const arm = (f, a, b, r, w, cls) => { const n = Math.hypot(b[0] - a[0], b[1] - a[1]), x = (-(b[1] - a[1]) / n) * r, y = ((b[0] - a[0]) / n) * r; return poly(f, [[a[0] + x, a[1] + y], [b[0] + x, b[1] + y], [b[0] - x, b[1] - y], [a[0] - x, a[1] - y]], w, cls); };

// ---------------------------------------------------------------- the workshop: an agent is a lamp over its work
// Origin: the middle of the bench, on the floor. The lamp is lit while the agent works.
export const LAMP = (() => {
  const a = 60 * D, u = [Math.cos(a), Math.sin(a)], n = [-u[1], u[0]], J = [-36, -256], q = (l, r) => [J[0] + u[0] * l + n[0] * r, J[1] + u[1] * l + n[1] * r];
  return { J, q, b1: q(47, 29), b2: q(47, -29), bulb: q(48, 0) };
})();
export function desk(f, name, size = 16) {
  return [
    ...[-80, 71].flatMap((x) => [box(f, x, -103, 9, 103, 1.5, "bg")]),
    p(f, "M-71 -32L71 -32M-71 -27L71 -27", 1),
    box(f, -90, -113, 180, 11, 2.2, "bg"),
    shade(f, [[-90, -113], [90, -113], [90, -102], [-90, -102]], 6, -45, 0.8),
    ...(name ? [rbox(f, -76, -94, 152, 28, 3, 1.3, "pa"), mono(f, 0, -74.5, name, size * f.s, { anchor: "middle", weight: 500 })] : []),
  ];
}
export function lamp(f) {
  const { J, q, b1, b2 } = LAMP, s = [], a1 = q(10, 9), a2 = q(10, -9);
  s.push(p(f, "M-74 -113C-74 -125 -40 -125 -40 -113Z", 1.9, "s2"));
  s.push(arm(f, [-57, -121], [-84, -193], 2.4, 1.5, "bg"), arm(f, [-84, -193], J, 2.4, 1.5, "bg"));
  s.push(ring(f, -84, -193, 5, 5, 1.6, "bg"), ring(f, -57, -121, 4, 4, 1.4, "bg"));
  s.push(ring(f, ...LAMP.bulb, 9.5, 9.5, 1.5, "bulb"));
  const c1 = q(30, 12), c2 = q(30, -12);
  s.push(p(f, `M${a1.join(" ")}Q${c1.join(" ")} ${b1.join(" ")}L${b2.join(" ")}Q${c2.join(" ")} ${a2.join(" ")}Z`, 2.2, "bg"));
  for (const r of [0.2, 0.42, 0.62]) s.push(p(f, `M${q(12, -9 + 18 * r * 0.4).join(" ")}Q${q(30, -12 + 20 * r * 0.4).join(" ")} ${q(45, -27 + 56 * r * 0.4).join(" ")}`, 0.9));
  s.push(poly(f, [q(-4, 7), q(11, 8), q(11, -8), q(-4, -7)], 1.7, "s2"), ring(f, ...J, 3.6, 3.6, 1.3, "bg"));
  return s;
}
/** The light of the lamp, as a shape. */
export const cone = (f) => poly(f, [LAMP.b1, LAMP.b2, [86, -130], [86, -113], [-40, -113]], 1, "no glow");
/** Short strokes round the bulb: it's on. */
export const rays = (f) => raw([-26, -9, 9, 26].map((d) => { const a = (60 + d) * D, [x, y] = LAMP.bulb; return `M${pt(f(x + 17 * Math.cos(a), y + 17 * Math.sin(a)))}L${pt(f(x + 29 * Math.cos(a), y + 29 * Math.sin(a)))}`; }).join(""), 1.5, "ray");

// What each agent makes. sheet: the paper; art: the marks on it, drawn while the lamp is on.
export const work = {
  poster(f) {
    const c = points(f, "M15 -178Q40 -162 67 -181", 12);
    return { sheet: [p(f, "M52 -203L64 -113M58 -203L70 -113", 1), poly(f, [[9, -203], [68, -206], [73, -120], [14, -117]], 1.9, "pa")],
      art: [ring(f, 54, -191, 6.5, 6.5, 1.2, "s3"), raw("M" + c.map(pt).join("L"), 0.9), ...walk(c, 7, 4).map((q) => ring(ME, q[0], q[1] + 2.4 * f.s, 1.9 * f.s, 1.9 * f.s, 0.9, "k")), p(f, "M21 -160L63 -162M21 -149L64 -151", 2.6 * Math.max(1, f.s * 0.9)), p(f, "M28 -133L58 -134.5", 1.3)] };
  },
  map(f) {
    const art = [p(f, "M2 -134C22 -142 34 -124 50 -140C60 -150 70 -144 78 -150", 1.2)];
    [[8, -168], [24, -169], [40, -170], [56, -171], [10, -150], [26, -151], [56, -130], [38, -129], [20, -125]].forEach(([x, y], i) => art.push(box(f, x, y, 10, 8, 1.1, i % 3 ? "" : "s3")));
    return { sheet: [p(f, "M14 -180L8 -113M70 -183L80 -113", 1), poly(f, [[-4, -180], [80, -184], [84, -121], [0, -117]], 1.9, "pa")], art };
  },
  letters(f) {
    const sheet = [], art = [];
    [[2, -126, 74, 13], [6, -138, 70, 12]].forEach(([x, y, w, h]) => sheet.push(box(f, x, y, w, h, 1.4, "pa")));
    sheet.push(poly(f, [[8, -194], [74, -198], [77, -142], [11, -138]], 1.9, "pa"));
    art.push(p(f, "M8 -194L44 -166L74 -198", 1.2), p(f, "M11 -138L34 -163M77 -142L53 -167", 1), p(f, "M6 -132L60 -132M2 -120L58 -120", 0.8));
    return { sheet, art };
  },
};

// ---------------------------------------------------------------- people, from behind, on a stool
// Origin: the middle of the stool, on the floor. About 175 high.
const stool = (f, cls = "bg") => [p(f, "M-20 -50L-26 0M20 -50L26 0M-23 -20L23 -20", 1.5), rbox(f, -29, -57, 58, 8, 3.5, 1.7, cls)];
/** Legs and shoes, seen under the seat. */
const legs = (f) => [p(f, "M-15 -50L-13 -8L-5 -8L-4 -50M4 -50L5 -8L13 -8L15 -50", 1.4, "s2"), p(f, "M-14 -8C-18 -5 -18 0 -14 0L-4 0L-4 -8ZM4 -8L4 0L14 0C18 0 18 -5 14 -8Z", 1.4, "s3")];
export function person(f, who) {
  const s = [...legs(f), ...stool(f)];
  s.push(p(f, "M-28 -120C-38 -117 -42 -106 -43 -94L-45 -74C-45 -66 -35 -64 -32 -71L-27 -92Z", 1.9, "bg"), p(f, "M28 -120C38 -117 42 -106 43 -94L45 -74C45 -66 35 -64 32 -71L27 -92Z", 1.9, "bg"));
  s.push(p(f, "M-29 -56C-30 -74 -27 -88 -30 -106C-31 -119 -22 -125 -9 -128L9 -128C22 -125 31 -119 30 -106C27 -88 30 -74 29 -56Z", 2.2, "bg"));
  if (who === "nina") {
    s.push(shade(f, [[-29, -104], [29, -104], [28, -82], [-28, -82]], 5.5, -45, 0.8));
    s.push(p(f, "M-11 -127C-10 -119 10 -119 11 -127", 1.5), p(f, "M-29 -104C-10 -98 10 -98 29 -104M-28 -82C-10 -77 10 -77 28 -82M-43 -95L-28 -91M43 -95L28 -91", 1));
    s.push(p(f, "M-17 -146C-17 -166 17 -166 17 -146C17 -132 10 -124 0 -124C-10 -124 -17 -132 -17 -146Z", 2, "s2"));
    s.push(p(f, "M-12 -130C-9 -146 -5 -156 0 -161M12 -130C9 -146 5 -156 0 -161M0 -125L0 -161M-16 -142C-12 -152 -7 -158 0 -161M16 -142C12 -152 7 -158 0 -161", 0.9));
    s.push(ring(f, 0, -168, 8.5, 7.5, 1.9, "s2"), p(f, "M-6 -166C-2 -172 3 -172 6 -167M-4 -164C-1 -168 2 -168 5 -164", 0.9));
  } else {
    s.push(p(f, "M-12 -127C-8 -120 8 -120 12 -127", 1.5), p(f, "M0 -121L0 -57M-29 -110C-12 -104 12 -104 29 -110M-29 -64L29 -64", 1));
    s.push(p(f, "M-18 -143C-22 -147 -22 -138 -17 -137M18 -143C22 -147 22 -138 17 -137", 1.4));
    s.push(p(f, "M-8 -134L-9 -124C-5 -121 5 -121 9 -124L8 -134Z", 1.5, "bg"), p(f, "M-16 -150C-17 -139 -14 -132 -10 -129C-4 -126 4 -126 10 -129C14 -132 17 -139 16 -150Z", 1.9, "s2"), p(f, "M-12 -148L-9 -131M-6 -148L-5 -129M0 -148L0 -128M6 -148L5 -129M12 -148L9 -131", 0.9));
    s.push(p(f, "M-19 -147C-21 -165 -10 -170 0 -170C10 -170 21 -165 19 -147C10 -152 -10 -152 -19 -147Z", 2, "pa"), p(f, "M0 -170L0 -151M-9 -169C-12 -163 -13 -157 -12 -150M9 -169C12 -163 13 -157 12 -150", 0.9), ring(f, 0, -170, 2, 1.6, 1.2, "k"));
  }
  return s;
}
/** A stand-in on a stool: a pawn. Dashed, because its seat is part of the room we built to try the proposal. */
export function pawn(f) {
  const on = 7, off = 4.5, body = points(f, "M-20 -57C-18 -80 -9 -92 -8 -112L8 -112C9 -92 18 -80 20 -57L-20 -57", 10);
  return [dpoly(f, [[-20, -50], [-26, 0]], 1.4, "", false, on, off), dpoly(f, [[20, -50], [26, 0]], 1.4, "", false, on, off), dpoly(f, [[-29, -57], [29, -57], [29, -49], [-29, -49]], 1.4, "", true, on, off),
    raw("M" + body.map(pt).join("L") + "Z", 1, "no bg"), raw(dashPath(body, on, off), 1.8), ring(f, 0, -126, 15, 15, 1, "no bg"), dring(f, 0, -126, 15, 1.8, "", on, off)];
}
const dashPath = (ps, on, off) => { let d = "", left = 0, pen = true, start = true; for (let i = 1; i < ps.length; i++) { const a = ps[i - 1], b = ps[i], n = Math.hypot(b[0] - a[0], b[1] - a[1]); for (let t = 0; t < n - 1e-6; ) { const run = Math.min((pen ? on : off) - left, n - t), q = (x) => [a[0] + ((b[0] - a[0]) * x) / n, a[1] + ((b[1] - a[1]) * x) / n]; if (pen) { d += (start ? `M${pt(q(t))}` : "") + `L${pt(q(t + run))}`; start = false; } left += run; t += run; if (left >= (pen ? on : off) - 1e-6) { left = 0; pen = !pen; start = true; } } } return d; };

/** Nina on her feet, from behind, her right arm up with the pole. Origin: between her feet. */
export function reaching(f) {
  const s = [];
  s.push(p(f, "M-17 -96L-15 -8L-4 -8L-1 -84L3 -84L6 -8L17 -8L18 -96Z", 1.9, "s2"), p(f, "M-16 -8C-21 -6 -21 0 -17 0L-3 0L-4 -8ZM6 -8L5 0L19 0C23 0 23 -6 18 -8Z", 1.7, "s3"));
  s.push(p(f, "M-31 -163C-42 -159 -46 -147 -47 -135L-49 -101C-49 -93 -39 -91 -36 -98L-30 -130Z", 1.9, "bg"), p(f, "M-47 -136L-32 -131", 1));
  s.push(p(f, "M-27 -88C-27 -118 -36 -132 -36 -150C-36 -161 -22 -166 -9 -170L9 -170C20 -167 28 -166 33 -172L52 -205L63 -199L46 -160C40 -148 31 -140 28 -126C27 -112 28 -100 28 -88C12 -82 -12 -82 -27 -88Z", 2.2, "bg"));
  s.push(shade(f, [[-34, -150], [32, -150], [29, -130], [-31, -130]], 5.5, -45, 0.8), p(f, "M-34 -150C-12 -142 12 -142 33 -152M-31 -130C-10 -124 10 -124 29 -130", 1));
  s.push(p(f, "M-11 -169C-10 -161 10 -161 11 -169", 1.5));
  s.push(p(f, "M-17 -188C-17 -208 17 -208 17 -188C17 -174 10 -166 0 -166C-10 -166 -17 -174 -17 -188Z", 2, "s2"));
  s.push(p(f, "M-12 -172C-9 -188 -5 -198 0 -203M12 -172C9 -188 5 -198 0 -203M0 -167L0 -203M-16 -184C-12 -194 -7 -200 0 -203M16 -184C12 -194 7 -200 0 -203", 0.9));
  s.push(ring(f, 0, -210, 8.5, 7.5, 1.9, "s2"), p(f, "M-6 -208C-2 -214 3 -214 6 -209M-4 -206C-1 -210 2 -210 5 -206", 0.9));
  return s;
}
/** Her hand, over the pole. */
export const hand = (f) => [p(f, "M50 -203C48 -212 54 -219 61 -216C68 -213 68 -203 63 -198Z", 1.8, "bg"), p(f, "M54 -212L64 -209M53 -208L65 -205", 0.9)];

// ---------------------------------------------------------------- their own screens
// Origin: the middle of the screen. The rows on it are a copy of the list: name, and a mark for the state.
export const mark = (f, x, y, r, state) => state === "d" ? [ring(f, x, y, r, r, 1.4, "k")] : state === "p" ? [ring(f, x, y, r, r, 1.4, "pa"), p(f, `M${x} ${y - r}C${x + r * 0.55} ${y - r} ${x + r} ${y - r * 0.55} ${x + r} ${y}C${x + r} ${y + r * 0.55} ${x + r * 0.55} ${y + r} ${x} ${y + r}Z`, 0.8, "k")] : [ring(f, x, y, r, r, 1.4, "pa")];
export function laptop(f, states = "pppddd") {
  const s = [rbox(f, -80, -50, 160, 100, 6, 2, "bg"), box(f, -72, -43, 144, 86, 1.2, "pa"), p(f, "M-96 51L96 51L88 59L-88 59Z", 1.8, "s1")];
  [...states].forEach((c, i) => { const y = -33 + i * 13; s.push(p(f, `M-62 ${y}L${[8, 22, 30, 16, 4, -4][i]} ${y}`, i ? 1.3 : 2.4)); s.push(...mark(f, 56, y, 4.2, c)); });
  return s;
}
export function phone(f, states = "dppddd") {
  const s = [rbox(f, -34, -60, 68, 120, 9, 2, "bg"), box(f, -28, -50, 56, 98, 1.2, "pa"), p(f, "M-8 -55L8 -55", 1.4)];
  [...states].forEach((c, i) => { const y = -40 + i * 15; s.push(p(f, `M-22 ${y}L${[4, 8, 10, 6, 2, 0][i]} ${y}`, i ? 1.3 : 2.4)); s.push(...mark(f, 19, y, 4.2, c)); });
  return s;
}
/** A clock that counts thirty seconds. The hand is drawn by the scene. */
export function clock(f, r = 26) {
  const t = Array.from({ length: 30 }, (_, i) => { const a = (i * 12 - 90) * D, q = i % 5 ? 0.86 : 0.74; return `M${pt(f(r * q * Math.cos(a), r * q * Math.sin(a)))}L${pt(f(r * 0.95 * Math.cos(a), r * 0.95 * Math.sin(a)))}`; }).join("");
  return [ring(f, 0, 0, r, r, 2, "pa"), raw(t, r > 40 ? 1.5 : 1), ring(f, 0, 0, r * 0.07, r * 0.07, 1.2, "k")];
}

// ---------------------------------------------------------------- the book
// Origin: the foot of the spine. One page is 108 wide and about 130 high. The list is on the left page.
export const PAGE = { L: "M0 0C-30 -11 -76 -11 -108 -2L-108 -131C-76 -140 -30 -140 0 -128Z", R: "M0 0C30 -11 76 -11 108 -2L108 -131C76 -140 30 -140 0 -128Z" };
export const ROW = (i) => -112 + i * 17.6; // the line of writing of row i
export function book(f, { fine = false } = {}) {
  const s = [p(f, "M-115 -137L-115 9C-76 1 -30 1 0 12C30 1 76 1 115 9L115 -137", 2.2, "s2")];
  for (const k of fine ? [2.2, 4.4, 6.6] : [3.2, 6.2]) s.push(p(f, `M-108 ${-2 + k}C-76 ${-11 + k} -30 ${-11 + k} 0 ${k * 1.15}C30 ${-11 + k} 76 ${-11 + k} 108 ${-2 + k}`, 0.9));
  s.push(p(f, PAGE.L, 2.2, "pa"), p(f, PAGE.R, 2.2, "pa"));
  const a = fine ? 7 : 13, b = fine ? 5 : 9;
  s.push(shade(f, [[-a, -0.4 * a], [0, -1], [0, -127], [-a, -127 - 0.4 * a]], fine ? 6 : 4.5, -45, 0.8), shade(f, [[0, -1], [b, -0.4 * b], [b, -127 - 0.4 * b], [0, -127]], fine ? 6 : 4.5, -45, 0.8));
  return s;
}
/** The rows of the list as plain strokes, for the small book. marks: the states, "dppddd". */
export const rows = (f) => [0, 1, 2, 3, 4, 5].map((i) => p(f, `M-97 ${ROW(i)}C-76 ${ROW(i) - 4} -58 ${ROW(i) - 5} ${[-44, -36, -34, -42, -54, -50][i]} ${ROW(i) - 5}`, i ? 1.4 : 2.6));
export const markAt = (i) => [-24, ROW(i) - 4.2];

// The pen lies along x: its point at the origin, its body to the right. 120 long.
export function pen(f, { fine = false } = {}) {
  const s = [p(f, "M0 0L18 -5L18 5Z", 1.7, "pa"), p(f, "M4 0L14 0", 1), ring(f, 13, 0, 1.2, 1.2, 1, "k"), poly(f, [[18, -5], [28, -5.6], [28, 5.6], [18, 5]], 1.6, "s2")];
  s.push(p(f, "M28 -6L100 -7.5C108 -7.5 112 -4 112 0C112 4 108 7.5 100 7.5L28 6Z", 2.2, "s3"));
  s.push(p(f, "M60 -6.6L60 6.6M64 -6.7L64 6.7M100 -7.4L100 7.4", 1.2), p(f, "M30 2.6L98 3.6M30 4.6L98 5.6", 0.8));
  if (fine) s.push(p(f, "M30 -3.8L58 -4.4M66 -4.6L98 -5.2", 0.8), p(f, "M66 -7.6C74 -11 90 -11 96 -9.6", 1.6));
  s.push(ring(f, 117, 0, 4.6, 4.6, 1.8));
  return s;
}
/** A chain along a curve (its d in screen pixels). */
export function chain(d, n, size = 5, w = 1.3) {
  return walk(points(ME, d, 40), n, size).map(([x, y, a], i) => (i % 2 ? p(at(x, y, 1, a), `M${-size * 0.95} 0L${size * 0.95} 0`, w * 1.5) : ring(at(x, y, 1, a), 0, 0, size, size * 0.58, w)));
}
export { D, arm };
