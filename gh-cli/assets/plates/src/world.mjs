// world: THE RAILWAY AND THE TELEGRAPH. Two stations with their front walls taken away: yours
// (an easel, a Morse key, a signal, a siding called heron) and GitHub's (a hall with a plain
// notice board, a sounder, and the guide on a wagon on the main line). Two poles, one wire.
// Every part is a keyed group, so a scene can draw it on its word or leave it out:
//   <g class="K K-<part>"> holding <g class="f"> (the ground colour, hides what is behind),
//   "m" main lines, "d" detail, "c" construction lines, "t" lettering.
//
//   node assets/plates/src/world.mjs

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { line, circle, ellipse, rect, path_, polyline, hatch, P, r1, rand } from "./lib.mjs";
import { FLOOR, RAIL, HOUSE, EASEL, KEY, SIGNAL, HALL, SOUNDER, BOARD, NOTICE, BOOK, WIRE, span } from "./world-geo.mjs";

const parts = [];
/** One part: key, then [class, stroke width, ...marks] layers, from back to front. */
const part = (key, ...layers) => parts.push(`<g class="K K-${key}">\n${layers.map(([cls, w, ...marks]) => `<g class="${cls}" stroke-width="${w}">${marks.flat(Infinity).join("")}</g>`).join("\n")}\n</g>`);
const seq = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const text = (x, y, s, { size = 18, ls = 2, anchor = "middle", face = "mono", weight = 500 } = {}) => {
  const font = { mono: "JetBrains Mono, monospace", display: "Instrument Serif, serif", "serif-i": "Newsreader, serif" }[face];
  // letter-spacing also follows the last letter: shift a centred line back by half of it
  return `<text x="${r1(anchor === "middle" ? x + ls / 2 : x)}" y="${y}" text-anchor="${anchor}" font-size="${size}" letter-spacing="${ls}" class="${face}" font-family="${font}"${face === "mono" ? ` font-weight="${weight}"` : ""}${face === "serif-i" ? ' font-style="italic"' : ""} fill="currentColor" stroke="none">${s}</text>`;
};
/** Dashes along straight lines, as one path (a real dash array would fight the draw-on). */
const dashes = (pts, on = 10, off = 8) => {
  let d = "";
  for (let i = 0; i + 1 < pts.length; i++) {
    const [[x0, y0], [x1, y1]] = [pts[i], pts[i + 1]], L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L;
    for (let t = 0; t < L - 1; t += on + off) d += `M${P(x0 + ux * t, y0 + uy * t)}L${P(x0 + ux * Math.min(L, t + on), y0 + uy * Math.min(L, t + on))}`;
  }
  return path_(d);
};

// ---------------------------------------------------------------- the land behind
const ridge = (x0, x1, base, amp, seed, n = 14) => {
  const pts = seq(n + 1, (i) => [x0 + ((x1 - x0) * i) / n, base - amp * (0.62 + 0.38 * Math.sin((i / n) * 9)) * (0.5 + 0.5 * rand(i, seed))]);
  let d = `M${P(...pts[0])}`;
  for (let i = 1; i < pts.length; i++) { const [a, b] = [pts[i - 1], pts[i]]; d += `C${P(a[0] + (b[0] - a[0]) / 2, a[1])} ${P(a[0] + (b[0] - a[0]) / 2, b[1])} ${P(...b)}`; }
  return [d, pts];
};
const [r1d, p1] = ridge(58, 1862, 746, 96, 3, 36), [r2d] = ridge(58, 1862, 766, 44, 9, 26);
const shade = path_(p1.slice(1, -1).map(([x, y], i) => seq(5, (j) => `M${P(x + 4 + j * 7, y + 8 + j * 5 + 4 * rand(i, j))}L${P(x + 16 + j * 9, y + 26 + j * 6)}`).join("")).join(""));
const tree = (x, y, h) => `M${P(x, y)}L${P(x, y - h * 0.3)}M${P(x, y - h)}C${P(x - h * 0.24, y - h * 0.6)} ${P(x - h * 0.2, y - h * 0.26)} ${P(x, y - h * 0.24)}C${P(x + h * 0.2, y - h * 0.26)} ${P(x + h * 0.24, y - h * 0.6)} ${P(x, y - h)}`;
part("land",
  ["c", 1.5, path_(r1d), path_(r2d), line(58, FLOOR, 1862, FLOOR)],
  ["c", 1.1, shade, path_([[728, 776, 34], [746, 778, 26], [876, 770, 32], [892, 772, 22], [1012, 768, 28], [1030, 771, 20], [596, 774, 26], [84, 772, 30], [70, 776, 20], [1842, 772, 34]].map((t) => tree(...t)).join("")),
    path_(seq(34, (i) => { const x = 452 + i * 20.4 + 6 * rand(i, 2); return `M${P(x, FLOOR)}l-2 ${r1(-4 - 5 * rand(i, 4))}M${P(x + 4, FLOOR)}l2 ${r1(-3 - 5 * rand(i, 5))}`; }).join(""))]);

// ---------------------------------------------------------------- the rails
const ties = (x0, x1, y0, y1, gap = 19) => path_(seq(Math.floor((x1 - x0) / gap) + 1, (i) => `M${P(x0 + i * gap + 3, y0)}L${P(x0 + i * gap - 3, y1)}`).join(""));
const ballast = (x0, x1, y, seed, n) => path_(seq(n, (i) => { const x = x0 + rand(i, seed) * (x1 - x0), yy = y + 7 * rand(i, seed + 1); return `M${P(x, yy)}l${r1(3 + 5 * rand(i, seed + 2))} 0`; }).join(""));
const R = RAIL, rails = (x0, x1, y) => [line(x0, y - 6, x1, y - 6), line(x0, y + 6, x1, y + 6)];
part("main",
  ["d", 2, ties(74, 1850, R.main - 11, R.main + 12)],
  ["m", 2.6, rails(64, 1856, R.main)],
  ["c", 1.2, ballast(70, 1850, R.main + 15, 11, 150)]);
/** A switch: both rails of a siding swing down to the main line (dir 1: to the right). */
const swing = (x, dir = 1, L = 104) => {
  const c = (y0, y1, o) => `M${P(x, y0)}C${P(x + dir * L * 0.45, y0)} ${P(x + dir * L * 0.5, y1)} ${P(x + dir * (L + o), y1)}`;
  return [path_(c(R.heron - 6, R.main - 6, 0)), path_(c(R.heron + 6, R.main + 6, 10))];
};
const swingTies = (x, dir = 1, L = 104) => path_(seq(6, (i) => { const t = (i + 0.5) / 6, s = t * t * (3 - 2 * t), y = R.heron + (R.main - R.heron) * s, xx = x + dir * L * t; return `M${P(xx + 4, y - 10)}L${P(xx - 4, y + 10)}`; }).join(""));
const buffer = (x, dir) => [path_(`M${P(x, R.heron + 8)}L${P(x, R.heron - 20)}M${P(x - dir * 22, R.heron + 8)}L${P(x, R.heron - 14)}`), rect(dir > 0 ? x - 3 : x - 5, R.heron - 25, 8, 12, 2)];
part("siding", ["d", 1.8, ties(452, 634, R.heron - 10, R.heron + 11), swingTies(644)], ["m", 2.6, rails(444, 644, R.heron), swing(644)]);
part("sidingacc", ["a", 3.4, rails(444, 644, R.heron), swing(644)]);
part("branch", ["d", 1.8, ties(890, 1126, R.heron - 10, R.heron + 11), swingTies(880, -1)], ["m", 2.6, rails(880, 1130, R.heron), swing(880, -1)]);
part("branchacc", ["a", 3.4, rails(880, 1130, R.heron), swing(880, -1)]);
part("bufferr", ["m", 2.6, buffer(1134, 1)]);
part("join", ["d", 1.8, swingTies(1130)], ["m", 2.6, swing(1130)]);
part("joinacc", ["a", 3.6, swing(1130)]);

part("branchsign", ["s", 2, rect(618, 742, 64, 26, 3)], ["m", 2, path_(`M650 768V${R.heron - 8}`)], ["t", 0, text(650, 760, "heron", { size: 16, ls: 0.5, weight: 600 })]);
part("mainsign", ["t", 0, text(120, 833, "main", { size: 17, ls: 0.5, weight: 600, anchor: "start" }), text(1798, 833, "main", { size: 17, ls: 0.5, weight: 600, anchor: "end" })]);

// ---------------------------------------------------------------- your station
const H = HOUSE, [gx, gy] = H.ridge, xr = H.x + H.w;
const roofY = (x) => gy + 12 + Math.abs(x - gx) * 0.663;
part("house",
  ["f", 0, rect(112, FLOOR, 340, 17), rect(H.x, H.y, H.w, H.h), path_(`M108 566L${gx} ${gy}L452 566Z`)],
  ["m", 2.8, path_(`M106 568L${gx} ${gy}L454 568`), path_(`M124 568L${gx} ${gy + 13}L436 568`), path_("M106 568h18M454 568h-18"),
    rect(H.x, H.y + 8, 9, H.h - 8), rect(xr - 9, H.y + 8, 9, H.h - 8), line(108, FLOOR, 452, FLOOR), path_(`M112 ${FLOOR}v17h336v-17`), line(H.x - 4, H.y + 8, xr + 4, H.y + 8)],
  ["m", 2.2, path_(`M${gx} ${gy}v-16M${gx - 5} ${gy - 8}h10`), circle(gx, gy - 21, 4.5)],
  ["d", 1.3, line(H.x, H.y + 15, xr, H.y + 15),
    path_(seq(19, (i) => { const x = 136 + i * 16; return roofY(x) < H.y + 4 ? `M${x} ${r1(roofY(x) + 3)}V${H.y + 8}` : ""; }).join("")),
    path_(seq(12, (i) => `M${P(118 + i * 14, 560 - i * 9.3)}l5 -7`).join("") + seq(12, (i) => `M${P(442 - i * 14, 560 - i * 9.3)}l-5 -7`).join("")), // slates on the edge
    path_(`M${H.x + 9} 722H${xr - 9}M${H.x + 9} 728H${xr - 9}` + seq(17, (i) => `M${H.x + 23 + i * 16} 728V${FLOOR}`).join("")),
    path_(seq(11, (i) => `M${126 + i * 30} ${FLOOR}v17`).join("") + `M112 ${FLOOR + 8}h336`)],
  ["c", 1.1, hatch(H.x + 10, H.y + 17, 46, 60, 7), hatch(xr - 46, H.y + 17, 36, 44, 7, 45)]);
part("housesign", ["s", 2, rect(182, 520, 196, 34, 3)], ["d", 1, rect(186, 524, 188, 26, 2)], ["t", 0, text(280, 543, "YOUR COMPUTER", { size: 17, ls: 2, weight: 600 })]);
// the lamp: its light is a part of its own, so the station can be switched off
part("lamp", ["m", 2, path_(`M330 ${H.y + 15}v14M316 ${H.y + 41}q14 -22 28 0Z`)], ["d", 1.2, path_(`M324 ${H.y + 41}q6 9 12 0`)]);
part("light", ["a", 1.8, path_(seq(7, (i) => { const a = (Math.PI * (i + 1)) / 8; return `M${P(330 - Math.cos(a) * 20, H.y + 43 + Math.sin(a) * 14)}L${P(330 - Math.cos(a) * 33, H.y + 43 + Math.sin(a) * 25)}`; }).join(""))]);
part("dark", ["d", 1.1, hatch(H.x + 10, H.y + 16, H.w - 20, H.h - 18, 8)]);
// the easel (the drawing itself is put on it by the scenes)
const E = EASEL;
part("easel", ["m", 2.4, path_(`M${E.x + 18} ${E.y + E.h + 8}L${E.x + 4} ${FLOOR}M${E.x + E.w - 18} ${E.y + E.h + 8}L${E.x + E.w - 4} ${FLOOR}`), rect(E.x - 8, E.y + E.h, E.w + 16, 8, 2), path_(`M${E.x + E.w / 2} ${E.y}v-12M${E.x + E.w / 2 - 14} ${E.y - 12}h28`)],
  ["d", 1.3, path_(`M${E.x + E.w / 2} ${E.y + E.h + 8}L${E.x + E.w / 2} ${FLOOR}`)]);
// a shelf with the Morse key, and the lead that climbs to the roof
const [kx, ky] = KEY;
part("shelf", ["m", 2.4, rect(kx - 48, ky, 98, 7, 1)], ["d", 1.4, path_(`M${kx + 44} ${ky + 7}v30M${kx + 44} ${ky + 37}L${kx + 8} ${ky + 7}`)]);
part("key",
  ["f", 0, rect(kx - 40, ky - 9, 78, 9, 2)],
  ["m", 2.2, rect(kx - 40, ky - 9, 78, 9, 2), path_(`M${kx + 2} ${ky - 9}v-17h9v17`), path_(`M${kx - 28} ${ky - 9}v-7h9v7`)],
  ["d", 1.3, circle(kx + 6.5, ky - 21, 2.6), path_(`M${kx + 26} ${ky - 9}v-9h7v9`)]);
part("lever", ["m", 3, path_(`M${kx - 33} ${ky - 23}L${kx + 33} ${ky - 20}`)], ["s", 2.2, path_(`M${kx - 44} ${ky - 33}h22q3 4 -2 8h-18q-5 -4 -2 -8Z`)]);
part("mast", ["f", 0, rect(374, 440, 12, 74)], ["m", 2.2, path_("M376 512V438M384 516V438"), path_("M374 438h12l-2 -8h-8Z"), circle(380, 424, 5)], ["d", 1.3, path_(`M384 440V520M380 438V560M380 575V${ky - 60}Q380 ${ky - 40} ${kx + 29} ${ky - 18}`)]);
const [sx, sy] = SIGNAL;
part("signal",
  ["m", 2.2, path_(`M${sx - 4} ${R.heron - 6}L${sx - 2.5} ${sy - 18}M${sx + 4} ${R.heron - 6}L${sx + 2.5} ${sy - 18}M${sx - 9} ${R.heron - 6}h18`), path_(`M${sx - 5} ${sy - 18}h10l-5 -9Z`)],
  ["d", 1.2, path_(seq(13, (i) => { const y = R.heron - 12 - i * 15, w = 3.8 - i * 0.12; return `M${P(sx - w, y)}L${P(sx + w, y - 8)}`; }).join("")), circle(sx, sy, 3.2)]);
part("arm", ["s", 2.2, path_(`M${sx - 8} ${sy - 7}H${sx + 52}L${sx + 46} ${sy}L${sx + 52} ${sy + 7}H${sx - 8}Z`)], ["a", 4, path_(`M${sx + 34} ${sy - 7}V${sy + 7}`)]);

// ---------------------------------------------------------------- poles and wire
const pole = (x, y) => [
  ["f", 0, path_(`M${x - 4} ${FLOOR}L${x - 3} ${y + 14}H${x + 3}L${x + 4} ${FLOOR}Z`)],
  ["m", 2.2, path_(`M${x - 4.5} ${FLOOR + 2}L${x - 3} ${y + 12}M${x + 4.5} ${FLOOR + 2}L${x + 3} ${y + 12}`), rect(x - 33, y + 24, 66, 7, 1), path_(`M${x - 5} ${y + 12}h10l-2 -8h-6Z`), circle(x, y, 4.5)],
  ["d", 1.3, path_(`M${x - 28} ${y + 31}L${x - 3} ${y + 56}M${x + 28} ${y + 31}L${x + 3} ${y + 56}`), path_([-26, 26].map((o) => `M${x + o - 5} ${y + 24}v-6h2v-5h6v5h2v6`).join("")),
    path_(seq(7, (i) => `M${x - 9} ${FLOOR - 40 - i * 34}h18`).join("")), path_(`M${x - 14} ${FLOOR + 2}h28`)]];
part("poles", ...pole(...WIRE.p1), ...pole(...WIRE.p2));
[["wire0", WIRE.a, WIRE.p1], ["wire1", WIRE.p1, WIRE.p2], ["wire2", WIRE.p2, WIRE.b]].forEach(([k, a, b]) => part(k, ["m", 2.4, path_(span(a, b))]));

// the two names of the film, as signs: gh hangs from the wire, Git stands by the rails
part("ghsign", ["m", 2, path_("M790 386L787 402M826 386L829 402")], ["s", 2.2, rect(770, 402, 76, 48, 4)], ["d", 1.1, rect(774.5, 406.5, 67, 39, 2.5)], ["t", 0, text(808, 438, "gh", { size: 40, ls: 0, face: "display" })]);
part("gitsign", ["m", 2.2, path_("M784 798V808M832 798V808")], ["s", 2.2, rect(766, 750, 84, 48, 4)], ["d", 1.1, rect(770.5, 754.5, 75, 39, 2.5)], ["t", 0, text(808, 787, "Git", { size: 40, ls: 0, face: "display" })]);

// ---------------------------------------------------------------- GitHub's hall
const L = HALL, lr = L.x + L.w, cx = L.x + L.w / 2;
const column = (x) => [rect(x - 13, L.y + 16, 26, L.h - 32), rect(x - 18, L.y, 36, 16, 2), rect(x - 18, FLOOR - 16, 36, 16, 2)];
const flutes = (x) => path_([-6, 0, 6].map((o) => `M${x + o} ${L.y + 24}V${FLOOR - 24}`).join(""));
const arc = (rx, ry) => `M${cx - rx} 308A${rx} ${ry} 0 0 1 ${cx + rx} 308`;
part("hall",
  ["f", 0, rect(1122, FLOOR, 696, 17), rect(L.x + 6, L.y, L.w - 12, L.h), rect(1126, 308, 688, 42), path_(`${arc(330, 94)}Z`)],
  ["m", 2.8, path_(arc(330, 94)), path_(arc(314, 82)), rect(1124, 308, 692, 9, 1), rect(1132, 317, 676, 33), line(1118, FLOOR, 1822, FLOOR), path_(`M1122 ${FLOOR}v17h696v-17`), column(L.x + 18), column(lr - 18)],
  ["m", 2.2, path_(`M${cx} 214v-14M${cx - 6} 207h12`), circle(cx, 196, 4.5)],
  ["d", 1.4, path_(arc(210, 54)), path_(arc(92, 24)), path_(seq(13, (i) => { const a = (Math.PI * (i + 1)) / 14; return `M${P(cx - Math.cos(a) * 92, 308 - Math.sin(a) * 24)}L${P(cx - Math.cos(a) * 314, 308 - Math.sin(a) * 82)}`; }).join("")),
    path_(seq(47, (i) => `M${1140 + i * 14.2} 350v-7h7v7`).join("")), flutes(L.x + 18), flutes(lr - 18),
    path_(seq(24, (i) => `M${1136 + i * 29} ${FLOOR}v17`).join("") + `M1122 ${FLOOR + 8}h696`)],
  ["c", 1.2, path_(`M${L.x + 36} 716H${lr - 36}M${L.x + 36} 722H${lr - 36}` + seq(20, (i) => `M${L.x + 46 + i * 30} 722V${FLOOR - 22}`).join("")),
    path_(`M${L.x + 36} ${FLOOR - 22}H${lr - 36}` + seq(19, (i) => { const x = L.x + 60 + i * 30; return `M${x} ${FLOOR - 22}L${r1(cx + (x - cx) * 1.06)} ${FLOOR}`; }).join("")),
    hatch(L.x + 36, L.y + 2, 60, 46, 8), hatch(lr - 78, L.y + 2, 42, 24, 8, 45)]);
part("hallsign", ["s", 2.2, rect(1346, 299, 248, 54, 4)], ["d", 1.1, rect(1351, 304, 238, 44, 3)]);
part("github", ["t", 0, text(cx, 340, "GITHUB", { size: 40, ls: 9, face: "display" })]);
part("standin", ["t", 0, text(cx, 333, "A STAND-IN FOR GITHUB", { size: 16, ls: 1, weight: 600 })]);
// the sounder, where the wire ends, and a lamp over it
const [ox, oy] = SOUNDER, S = WIRE.b;
part("sounder",
  ["m", 2.4, rect(ox - 44, oy, 90, 7, 1), rect(ox - 34, oy - 9, 70, 9, 2), rect(ox - 26, oy - 35, 16, 26, 3), rect(ox - 6, oy - 35, 16, 26, 3), path_(`M${ox - 32} ${oy - 41}H${ox + 30}M${ox + 24} ${oy - 9}v-40h7v40`)],
  ["d", 1.3, path_(seq(6, (i) => `M${ox - 26} ${oy - 31 + i * 4}h16M${ox - 6} ${oy - 31 + i * 4}h16`).join("")), path_(`M${ox - 40} ${oy + 7}v26L${ox - 8} ${oy + 7}`),
    path_(`M${S[0]} ${S[1]}H${L.x + 36}Q${ox - 2} ${S[1]} ${ox - 2} ${S[1] + 22}V${oy - 41}`)],
  ["m", 2, circle(S[0], S[1], 5)]);
// the board, and the empty place on it
const B = BOARD, N = NOTICE;
part("board",
  ["s", 2.8, rect(B.x, B.y, B.w, B.h, 2)],
  ["m", 1.8, rect(B.x + 9, B.y + 9, B.w - 18, B.h - 18)],
  ["d", 1.2, path_(`M${B.x} ${B.y}l9 9M${B.x + B.w} ${B.y}l-9 9M${B.x} ${B.y + B.h}l9 -9M${B.x + B.w} ${B.y + B.h}l-9 -9`), circle(B.x + 40, B.y - 8, 3), circle(B.x + B.w - 40, B.y - 8, 3), path_(`M${B.x + 40} ${B.y - 8}v8M${B.x + B.w - 40} ${B.y - 8}v8`)],
  ["c", 1, path_(seq(13, (i) => { const y = B.y + 30 + i * 23; return `M${B.x + 14} ${y}C${B.x + 150} ${r1(y - 5 + 9 * rand(i, 1))} ${B.x + 330} ${r1(y + 6 - 10 * rand(i, 2))} ${B.x + B.w - 14} ${r1(y + 3 * rand(i, 3))}`; }).join(""))]);
part("place", ["a", 2.2, dashes([[N.x, N.y], [N.x + N.w, N.y], [N.x + N.w, N.y + N.h], [N.x, N.y + N.h], [N.x, N.y]], 12, 9)]);

// ---------------------------------------------------------------- the guide, on the main line
const K = BOOK, mid = K.x + K.w / 2;
const wheel = (x, y) => [circle(x, y, 15), circle(x, y, 4)];
const spokes = (x, y) => path_(seq(8, (i) => { const a = (i * Math.PI) / 4; return `M${P(x + Math.cos(a) * 4, y + Math.sin(a) * 4)}L${P(x + Math.cos(a) * 12, y + Math.sin(a) * 12)}`; }).join(""));
part("truck",
  ["f", 0, rect(K.x - 14, 812, K.w + 28, 14), circle(K.x + 26, 834, 15), circle(K.x + K.w - 26, 834, 15)],
  ["m", 2.4, rect(K.x - 14, 812, K.w + 28, 9, 1), wheel(K.x + 26, 834), wheel(K.x + K.w - 26, 834), path_(`M${K.x - 14} 817h-9M${K.x + K.w + 14} 817h9M${K.x - 23} 811v12M${K.x + K.w + 23} 811v12`)],
  ["d", 1.2, spokes(K.x + 26, 834), spokes(K.x + K.w - 26, 834), path_(`M${K.x + 46} 821v7h${K.w - 92}v-7`)]);
part("book",
  ["s", 2.4, path_(`M${mid} ${K.y + 8}C${mid - 22} ${K.y - 4} ${K.x + 24} ${K.y - 4} ${K.x} ${K.y + 4}V${K.y + 98}C${K.x + 24} ${K.y + 90} ${mid - 22} ${K.y + 90} ${mid} ${K.y + 102}C${mid + 22} ${K.y + 90} ${K.x + K.w - 24} ${K.y + 90} ${K.x + K.w} ${K.y + 98}V${K.y + 4}C${K.x + K.w - 24} ${K.y - 4} ${mid + 22} ${K.y - 4} ${mid} ${K.y + 8}Z`)],
  ["m", 1.8, line(mid, K.y + 8, mid, K.y + 102)],
  ["d", 1.2, path_(`M${K.x - 5} ${K.y + 9}V${K.y + 104}H${K.x + K.w + 5}V${K.y + 9}`), path_([1, 2, 3].map((i) => `M${mid - i * 3.4} ${K.y + 20}V${K.y + 94}`).join(""))]);
// page two: the wren (with one wing drawn and one still missing), and the empty page beside it
const wx = K.x + 40, wy = K.y + 48;
part("wren",
  ["m", 1.9, path_(`M${wx - 20} ${wy - 8}C${wx - 14} ${wy - 20} ${wx} ${wy - 18} ${wx + 8} ${wy - 6}L${wx + 25} ${wy - 22}L${wx + 20} ${wy + 2}C${wx + 14} ${wy + 18} ${wx - 12} ${wy + 18} ${wx - 18} ${wy + 2}Z`), path_(`M${wx - 20} ${wy - 8}l-12 1l12 4`), path_(`M${wx - 4} ${wy + 14}v12M${wx + 5} ${wy + 14}v12M${wx - 10} ${wy + 27}h22`)],
  ["d", 1.2, circle(wx - 13, wy - 8, 1.6), path_(`M${wx - 24} ${wy + 34}h44M${wx - 24} ${wy + 39}h30`), path_(`M${wx + 12} ${wy - 4}l8 -9M${wx + 15} ${wy}l6 -8`)]);
part("wing", ["a", 1.6, dashes([[wx - 6, wy - 3], [wx + 12, wy - 1], [wx + 2, wy + 9], [wx - 6, wy - 3]], 3.5, 3)]);
part("gap", ["a", 1.8, dashes([[mid + 12, K.y + 12], [K.x + K.w - 10, K.y + 10], [K.x + K.w - 10, K.y + 86], [mid + 12, K.y + 88], [mid + 12, K.y + 12]], 7, 6)]);

// ---------------------------------------------------------------- night
const star = (i) => { const x = 130 + rand(i, 21) * 1330, y = 186 + rand(i, 22) * 250, s = 1.5 + 2.6 * rand(i, 23); return (x > 1100 && y > 200) || (y > 400 && x < 460) ? "" : `M${P(x - s, y)}h${r1(2 * s)}M${P(x, y - s)}v${r1(2 * s)}`; };
part("night", ["c", 1.5, path_(seq(74, star).join(""))]);

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" data-plate="world" aria-label="Your station and GitHub's, the rails between them and one telegraph wire">
${parts.join("\n")}
</svg>
`;
const out = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "world.svg");
fs.writeFileSync(out, svg);
console.log(`world.svg  ${(svg.length / 1024).toFixed(1)} KB, ${parts.length} parts`);
