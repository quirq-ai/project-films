// Things seen from close by: the book with the jobs written out, one page of it, the poster, a row of the
// file in the board's own shape, the hall's frame, the ten seats, the pole, the wire, a note.
// All in screen pixels. Solid is built, dashed is proposed.
import { ME, at, box, dbox, dcurve, display, dpoly, dring, g, hatch, mono, p, points, poly, pt, r1, raw, rbox, ring, serif, shade, walk } from "./kit.mjs";
import { PAGE, ROW, book, hand, mark, pawn, person, reaching } from "./parts.mjs";
import { JOBS } from "./market-geo.mjs";

/** A place that is wider than it is high: sx times in x. For a page that has to hold words. */
export const wide = (x, y, s, sx) => { const b = at(x, y, s), f = (px, py) => b(px * sx, py); f.s = s; f.deg = 0; return f; };
export const STATE = { w: "waiting", p: "in progress", d: "done" };

/** The jobs on a page. B: { x, s, sx, y } of the book's place. Returns one group a row: the name, the state in
 *  words and as a mark. alt: for a row that changes, its second state, in a group of its own. */
export function pageRows(id, B, states, { size = 29, left = 24, right = 34, alt = {}, small = 17, dy = 0 } = {}) {
  const y = (i) => B.y + ROW(i) * B.s + dy, x0 = B.x - (108 - left) * B.sx * B.s, x1 = B.x - right * B.sx * B.s * 0.5, r = size * 0.31, e = at(), w0 = x0 - 4;
  const st = (c, i) => [mono(e, x1 - r * 2.6, y(i) - 1, STATE[c], small, { anchor: "end", ls: 0.5 }), ...mark(e, x1, y(i) - size * 0.22, r, c)].join("");
  return JOBS.map((job, i) => `<g class="K rw" id="${id}-r${i}">${p(e, `M${w0} ${y(i) + size * 0.62}L${x1 + r + 4} ${y(i) + size * 0.62}`, 1, "thin")}${serif(e, x0, y(i) + 1, job, size)}<g class="st" id="${id}-s${i}">${st(states[i], i)}</g>${alt[i] ? `<g class="st" id="${id}-t${i}" opacity="0">${st(alt[i], i)}</g>` : ""}</g>`);
}
export const rowY = (B, i) => B.y + ROW(i) * B.s;

/** The left page only: the spine, and a strip of the right page up to a break line. */
export function halfBook(f, { q = 0.42 } = {}) {
  const X = (x) => r1(x * q), brk = `L${X(15)} -28L${X(23)} -52L${X(14)} -78L${X(22)} -104L${X(17)} -132`;
  return [
    p(f, `M-111 -135L-111 8C-76 1 -30 1 0 12C${X(8)} 8.6 ${X(14)} 6.4 ${X(20)} 4.8L${X(19)} -6${brk}L${X(17)} -136`, 2.2, "s2"),
    ...[2.2, 4.4, 6.6].map((k) => p(f, `M-108 ${-2 + k}C-76 ${-11 + k} -30 ${-11 + k} 0 ${k * 1.15}C${X(7)} ${-2.6 + k} ${X(13)} ${-4.6 + k} ${X(19)} ${-6 + k}`, 0.9)),
    p(f, PAGE.L, 2.2, "pa"), p(f, `M0 0C${X(7)} -2.6 ${X(13)} -4.7 ${X(19)} -6${brk}C${X(11)} -131.6 ${X(5)} -130 0 -128Z`, 1.6, "pa"),
    shade(f, [[-7, -2.8], [0, -1], [0, -127], [-7, -129.8]], 6, -45, 0.8), shade(f, [[0, -1], [X(9), -3], [X(9), -130], [0, -127]], 6, -45, 0.8),
  ];
}

/** A row of the file in the same shape as a row of the board, in solid ink. */
export function strip(id, x, y, names, gap, slats, h, job, state) {
  const e = ME, sx = x + names + gap, size = h * 0.56, full = state === "d";
  return `<g class="K" id="${id}">${box(e, x, y - h / 2, names, h, 2, "pa")}${serif(e, x + 18, y + size * 0.33, job, size)}${box(e, sx, y - h / 2, slats, h, 2, "pa")}<path class="${full ? "k" : "pa"} no" d="M${[[sx + 5, y - h / 2 + 5], [sx + slats - 5, y - h / 2 + 5], [sx + slats - 5, y + h / 2 - 5], [sx + 5, y + h / 2 - 5]].map(pt).join("L")}Z"/>${display(e, sx + slats / 2 + 2, y + h * 0.245, STATE[state].toUpperCase(), h * 0.72, { anchor: "middle", ls: h * 0.058, cls: full ? "inv" : "" })}</g>`;
}

/** The poster for the night market. x, y: its top left corner, w wide. */
export function poster(id, x, y, w) {
  const s = w / 250, f = at(x, y, s), c = points(f, "M26 98Q125 156 224 88", 16);
  const part = (n, items) => `<g class="K K-${n}" id="${id}-${n}">${items.flat(9).join("")}</g>`;
  return part("paper", [poly(f, [[0, 0], [250, 0], [250, 340], [0, 340]], 2.4, "pa"), poly(f, [[9, 9], [241, 9], [241, 331], [9, 331]], 1)])
    + part("pic", [ring(f, 200, 52, 22, 22, 1.8, "s3"), p(f, "M190 40C197 46 197 60 189 66", 0.9), raw("M" + c.map(pt).join("L"), 1.3), ...walk(c, 9, 8).map((q) => [p(ME, `M${r1(q[0])} ${r1(q[1])}L${r1(q[0])} ${r1(q[1] + 5 * s)}`, 1.2), ring(ME, q[0], q[1] + 10 * s, 5.4 * s, 5.4 * s, 1.4, "pa")]), p(f, "M28 44L34 44M31 41L31 47M62 30L68 30M65 27L65 33M108 52L114 52M111 49L111 55M146 28L150 28M148 26L148 30", 1.3)])
    + part("words", [display(f, 125, 190, "Night Market", 43 * s, { anchor: "middle" }), p(f, "M86 208L164 208", 1.2), serif(f, 125, 306, "twelve cooks, one band", 19 * s, { anchor: "middle" })])
    + part("date", [display(f, 125, 264, "Sunday 12 June", 37 * s, { anchor: "middle" })]);
}

// ---------------------------------------------------------------- the hall, from close by
/** The places in the close hall: ten seats under the board. */
export const CLOSE = { x: 1022, names: 318, gap: 14, slats: 372, y: 392, pitch: 47, h: 39 };
export const SEAT = { floor: 872, s: 0.8, x: (i) => 1040 + i * 77.8, nina: 0, tom: 7 };
/** Ten seats: Nina, Tom, and eight stand-ins. up: Nina's stool is empty. */
export function seats(id, { up = false, S = SEAT } = {}) {
  return Array.from({ length: 10 }, (_, i) => {
    const f = at(S.x(i), S.floor, S.s), who = i === S.nina ? "nina" : i === S.tom ? "tom" : "";
    if (who === "nina" && up) return `<g class="K" id="${id}-0">${[p(f, "M-20 -50L-26 0M20 -50L26 0M-23 -20L23 -20", 1.5), rbox(f, -29, -57, 58, 8, 3.5, 1.7, "bg")].join("")}</g>`;
    return `<g class="K${who ? "" : " pr"}" id="${id}-${i}">${(who ? person(f, who) : pawn(f)).join("")}</g>`;
  }).join("");
}
/** The hall round a board: its floor, its beam, and the wall on the right. */
export const hallFrame = (id, { x0 = 984, x1 = 1800, top = 322, floor = 872, hooks = [] } = {}) => `<g class="K pr" id="${id}">${[
  dpoly(ME, [[x0, floor], [x1, floor]], 2.4, "", false, 13, 7.5), dpoly(ME, [[x0, top], [x1, top], [x1, floor]], 2.4, "", false, 13, 7.5), dpoly(ME, [[x0, top + 10], [x1 - 12, top + 10], [x1 - 12, floor]], 1.4, "", false, 9, 6),
  ...hooks.map(([x, y]) => dpoly(ME, [[x, top + 10], [x, y]], 1.6, "", false, 6, 4))].join("")}</g>`;

/** Nina with the pole: from her hand up to the ring of a slat. (hx, hy): her place, s her size; (tx, ty): the pin. */
export function poleAt(hx, hy, s, tx, ty) {
  const f = at(hx, hy, s), a = f(57, -207), n = Math.hypot(tx - a[0], ty - a[1]), u = [(tx - a[0]) / n, (ty - a[1]) / n], q = [-u[1], u[0]], low = [a[0] - u[0] * 46, a[1] - u[1] * 46], w = 5;
  const side = (k, e0, e1) => [[low[0] + q[0] * w * k - u[0] * e0, low[1] + q[1] * w * k - u[1] * e0], [tx + q[0] * w * k - u[0] * e1, ty + q[1] * w * k - u[1] * e1]];
  const [A, B] = side(1, 0, 10), [C, D] = side(-1, 0, 10);
  return { a, pole: [`<path class="no pa" d="M${[A, B, D, C].map(pt).join("L")}Z"/>`, dpoly(ME, [A, B], 2.2, "", false, 13, 5), dpoly(ME, [C, D], 2.2, "", false, 13, 5), p(ME, `M${r1(A[0])} ${r1(A[1])}L${r1(C[0])} ${r1(C[1])}M${r1(B[0])} ${r1(B[1])}L${r1(D[0])} ${r1(D[1])}`, 2.2), p(ME, `M${r1(tx)} ${r1(ty + 10)}L${r1(tx)} ${r1(ty + 2)}C${r1(tx)} ${r1(ty - 12)} ${r1(tx + 16)} ${r1(ty - 12)} ${r1(tx + 15)} ${r1(ty + 1)}`, 3)], nina: reaching(f), hand: hand(f) };
}

/** A wire through its corners, with a small wheel at each corner it turns round. */
export function wire(id, ps, { wheels = [], on = 9, off = 6, w = 2 } = {}) {
  const d = [];
  ps.forEach((q, i) => {
    if (!i) { d.push(`M${pt(q)}`); return; }
    const a = ps[i - 1], b = ps[i + 1];
    if (!b) { d.push(`L${pt(q)}`); return; }
    const r = 13, na = Math.hypot(q[0] - a[0], q[1] - a[1]), nb = Math.hypot(b[0] - q[0], b[1] - q[1]);
    d.push(`L${pt([q[0] - ((q[0] - a[0]) / na) * r, q[1] - ((q[1] - a[1]) / na) * r])}Q${pt(q)} ${pt([q[0] + ((b[0] - q[0]) / nb) * r, q[1] + ((b[1] - q[1]) / nb) * r])}`);
  });
  const path = d.join("");
  return `<g class="pr wr" id="${id}">${dcurve(ME, path, w, "", on, off)}<path class="no" id="${id}-p" d="${path}" stroke="none"/>${wheels.map(([x, y]) => ring(ME, x, y, 7, 7, 1.6, "bg") + ring(ME, x, y, 1.8, 1.8, 1.2, "k")).join("")}</g>`;
}
/** A note: a small slip with one line on it. x, y: its middle. */
export const note = (id, x, y, words, { w = 226, h = 46, size = 25 } = {}) => `<g class="K pr" id="${id}"><path class="no pa" d="M${x - w / 2} ${y - h / 2}H${x + w / 2 - 14}L${x + w / 2} ${y - h / 2 + 14}V${y + h / 2}H${x - w / 2}Z"/>${dpoly(ME, [[x - w / 2, y - h / 2], [x + w / 2 - 14, y - h / 2], [x + w / 2, y - h / 2 + 14], [x + w / 2, y + h / 2], [x - w / 2, y + h / 2]], 1.9, "", true, 9, 5.5)}<text class="serif-i" x="${x}" y="${y + size * 0.3}" font-size="${size}" text-anchor="middle">${words}</text></g>`;
