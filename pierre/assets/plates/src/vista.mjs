// vista: THE CHANGE AS A ROAD OF TEXT, and the browser tab held up in front of it. Two lanes,
// because a diff has two sides: how a line was, and how it is now. The film opens on it with
// every line drawn and the tab empty; it closes on the same road with nothing drawn but the
// lines inside the tab. Two plates from one geometry, so the lit lines are the same lines.
//
//   node assets/plates/src/vista.mjs

import { line, path_, rect, circle, mono, note, writePlate, P, rand } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { tab } from "./parts.mjs";
import { TAB } from "./vista-geo.mjs";

// ---------------------------------------------------------------- the road, in four stretches
// [y near, left, right] to [y far, left, right]: each goes over a rise and comes out beyond it
const S = [
  { y0: 724, l0: 150, r0: 1290, y1: 400, l1: 776, r1: 1012, rows: 58 },
  { y0: 388, l0: 866, r0: 1032, y1: 346, l1: 952, r1: 1046, rows: 15 },
  { y0: 340, l0: 968, r0: 1034, y1: 318, l1: 1000, r1: 1040, rows: 7 },
  { y0: 314, l0: 1010, r0: 1036, y1: 303, l1: 1023, r1: 1036, rows: 0 },
];
const at = (s, y) => { const t = (s.y0 - y) / (s.y0 - s.y1); return [s.l0 + (s.l1 - s.l0) * t, s.r0 + (s.r1 - s.r0) * t]; };
/** The rows of text across a stretch: [y, x1, x2, weight] for each side of each line. */
const rows = (s, si) => {
  const out = [], H = s.y1 - (s.y0 - s.y1) * 0.42; // its own vanishing height, so rows crowd with distance
  const span = (s.y0 - H) / (s.y1 - H) - 1;
  for (let i = 0; i < s.rows; i++) {
    const y = H + (s.y0 - 10 - H) / (1 + (span * i) / s.rows);
    if (y <= s.y1 + 3) break;
    const [l, r] = at(s, y), w = r - l, mid = (l + r) / 2, sw = Math.max(0.9, (4.6 * w) / 1140);
    const block = Math.floor((i + si * 7) / 5), kind = rand(block, 12 + si); // lines come in runs: kept, taken out, put in
    const ind = [0, 0.05, 0.1, 0.1, 0.05, 0][(i + si) % 6] * w * 0.5, len = (0.36 + 0.5 * rand(i, 21 + si)) * (w * 0.5 - w * 0.06);
    if (rand(i, 41 + si) > 0.93) continue; // an empty line now and then
    const a = [y, l + w * 0.035 + ind, 0, sw], b = [y, mid + w * 0.035 + ind, 0, sw];
    a[2] = Math.min(mid - w * 0.02, a[1] + len); b[2] = Math.min(r - w * 0.025, b[1] + len);
    if (kind < 0.86 || (!si && i < 6)) out.push([...b, "new"]);
    if (kind > 0.2 || (!si && i < 6)) out.push([...a, "old"]);
  }
  return out;
};
const stroke = ([y, x1, x2, w]) => `<path d="M${P(x1, y)}L${P(x2, y)}" stroke-width="${w.toFixed(2)}"/>`;
const edge = (s, side) => line(s[side + "0"], s.y0, s[side + "1"], s.y1);
const middle = (s, n, near = 1e9) => { let d = ""; for (let i = 0; i < n; i++) { const y = (t) => s.y1 + (s.y0 - s.y1) * Math.pow(1 - t, 1.7); const y1 = y(i / n), y2 = y((i + 0.5) / n); if (Math.max(y1, y2) > near) continue; const m = (v) => { const [l, r] = at(s, v); return (l + r) / 2; }; d += `M${P(m(y1), y1)}L${P(m(y2), y2)}`; } return path_(d); };

// ---------------------------------------------------------------- the land
/** A crest from (x1,y1) to (x2,y2) through points, as one smooth path. */
const crest = (pts) => { let d = `M${P(...pts[0])}`; for (let i = 1; i < pts.length - 1; i++) { const [x, y] = pts[i], [nx, ny] = pts[i + 1]; d += `Q${P(x, y)} ${P((x + nx) / 2, (y + ny) / 2)}`; } return path_(d + `L${P(...pts[pts.length - 1])}`); };
const far = crest([[20, 296], [140, 268], [250, 290], [360, 240], [470, 282], [620, 262], [760, 298], [900, 280], [1030, 303]]);
const far2 = crest([[1036, 302], [1150, 284], [1260, 296], [1370, 246], [1480, 284], [1580, 268]]);
const r3 = [crest([[560, 330], [700, 312], [840, 322], [1000, 318]]), crest([[1040, 318], [1180, 312], [1330, 326], [1580, 314]])];
const r2 = [crest([[20, 352], [230, 334], [520, 358], [760, 342], [952, 346]]), crest([[1046, 346], [1200, 350], [1400, 338], [1580, 352]])];
const r1 = [crest([[20, 432], [260, 396], [520, 420], [776, 400]]), crest([[1012, 400], [1220, 388], [1420, 420], [1580, 402]])];
/** Short slanted strokes down a slope under a crest, between x1 and x2. */
const slope = (x1, x2, yOf, n, l, seed, dx = -0.5) => { let d = ""; for (let i = 0; i < n; i++) { const x = x1 + ((x2 - x1) * (i + 0.6 * rand(i, seed))) / n, y = yOf(x), k = l * (0.45 + 0.55 * rand(i, seed + 1)); d += `M${P(x, y + 4)}L${P(x + dx * k, y + 4 + k)}`; } return path_(d); };
const lerp = (pts) => (x) => { for (let i = 1; i < pts.length; i++) if (x <= pts[i][0]) { const [a, b] = [pts[i - 1], pts[i]]; return a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0]); } return pts[pts.length - 1][1]; };
const shade = [
  slope(362, 462, lerp([[360, 258], [470, 278]]), 22, 22, 1), slope(142, 244, lerp([[140, 276], [250, 282]]), 18, 14, 2),
  slope(1372, 1474, lerp([[1370, 262], [1480, 280]]), 22, 20, 3), slope(622, 752, lerp([[620, 272], [760, 290]]), 18, 12, 4),
  slope(240, 740, lerp([[20, 350], [230, 342], [520, 350], [760, 346]]), 46, 16, 5), slope(1060, 1560, lerp([[1046, 347], [1200, 347], [1400, 344], [1580, 350]]), 46, 15, 6),
  slope(40, 740, lerp([[20, 430], [260, 408], [520, 412], [776, 401]]), 64, 26, 7), slope(1060, 1560, lerp([[1012, 400], [1220, 396], [1420, 410], [1580, 404]]), 52, 26, 8),
];
// grass beside the near stretch
let grass = "";
for (let i = 0; i < 120; i++) { const left = i % 2 === 0, y = 430 + 280 * Math.pow(rand(i, 31), 0.8), [l, r] = at(S[0], y); const x = left ? l - 24 - 300 * rand(i, 33) * ((y - 330) / 380) : r + 24 + 300 * rand(i, 33) * ((y - 330) / 380); if (x < 24 || x > 1576 || (x < 182 && y > 560)) continue; const k = 5 + 13 * ((y - 400) / 310); grass += `M${P(x, y)}L${P(x - k * 0.25, y - k)}M${P(x + k * 0.5, y)}L${P(x + k * 0.6, y - k * 0.8)}`; }
// posts along the right side, one wire between them
const post = (y) => { const [, r] = at(S[0], y), h = (y - 330) * 0.62, x = r + (y - 330) * 0.16; return { x, y, h }; };
const posts = [704, 586, 514, 468, 438, 418, 405].map(post);
const pole = posts.map((p) => path_(`M${P(p.x, p.y)}L${P(p.x, p.y - p.h)}M${P(p.x - p.h * 0.11, p.y - p.h * 0.93)}L${P(p.x + p.h * 0.11, p.y - p.h * 0.93)}`));
let wire = "";
for (let i = 1; i < posts.length; i++) { const a = posts[i - 1], b = posts[i]; wire += `M${P(a.x, a.y - a.h * 0.93)}Q${P((a.x + b.x) / 2, (a.y - a.h * 0.93 + b.y - b.h * 0.93) / 2 + a.h * 0.1)} ${P(b.x, b.y - b.h * 0.93)}`; }
// a milestone where the road starts, and a flag where it ends
const stone = [path_(`M${P(58, 700)}L${P(58, 622)}Q${P(58, 590)} ${P(100, 590)}Q${P(142, 590)} ${P(142, 622)}L${P(142, 700)}Z`), path_(`M${P(142, 622)}L${P(154, 612)}Q${P(152, 584)} ${P(112, 582)}Q${P(102, 582)} ${P(96, 590)}M${P(154, 612)}L${P(154, 692)}L${P(142, 700)}`)];
const flag = [path_(`M${P(1030, 303)}L${P(1030, 246)}L${P(1072, 256)}L${P(1030, 267)}`)];

const T = TAB, t = tab(T.x, T.y, T.w, T.h, T.bar, 128);
const road = S.flatMap((s) => [edge(s, "l"), edge(s, "r")]);
const text = S.flatMap((s, i) => rows(s, i));

// ---------------------------------------------------------------- the open: everything drawn
writePlate("vista", "The whole change as a road of text", {
  con: [far, far2, ...r3],
  main: [...stone, ...flag, ...road, ...r2, ...r1],
  det: [...text.sort((a, b) => b[0] - a[0]).map(stroke), middle(S[0], 12), ...shade, path_(grass), ...pole, `<path d="${wire}" stroke-width="1"/>`],
  lbl: [note(100, 642, "Linux", { anchor: "middle", size: 27 }), mono(100, 676, "v6.0", { anchor: "middle", size: 22, ls: 0, weight: 600 }), mono(1084, 262, "v7.0", { size: 22, ls: 0, weight: 600 })],
});
appendKeyed("vista", { tab: { w: 3.4, items: [...t.frame, ...t.cross] } });

// ---------------------------------------------------------------- the close: only what you see
const dashed = (x1, y1, x2, y2, on = 11, off = 9) => { const L = Math.hypot(x2 - x1, y2 - y1); let d = ""; for (let q = 0; q < L; q += on + off) { const e = Math.min(L, q + on); d += `M${P(x1 + ((x2 - x1) * q) / L, y1 + ((y2 - y1) * q) / L)}L${P(x1 + ((x2 - x1) * e) / L, y1 + ((y2 - y1) * e) / L)}`; } return path_(d); };
const ix0 = T.x + 10, ix1 = T.x + T.w - 10, iy0 = T.y + T.bar + 8, iy1 = T.y + T.h - 8;
const lit = text.filter(([y]) => y > iy0 && y < iy1).map(([y, x1, x2, w, k]) => [y, Math.max(ix0, x1), Math.min(ix1, x2), w, k]).filter(([, a, b]) => b - a > 34);
writePlate("vista-count", "The same road, with nothing drawn but what the tab shows", {
  con: [far, far2, ...r3, ...r2, ...r1],
  main: [...S.slice(0, 3).flatMap((s) => [dashed(s.l0, s.y0, s.l1, s.y1), dashed(s.r0, s.y0, s.r1, s.y1)]), ...stone, ...flag],
  det: [middle(S[0], 12, T.y + T.h)], // no dash in front of the tab: alone there, it reads as a slip of the pen
  lbl: [note(100, 642, "Linux", { anchor: "middle", size: 27 }), mono(100, 676, "v6.0", { anchor: "middle", size: 22, ls: 0, weight: 600 }), mono(1084, 262, "v7.0", { size: 22, ls: 0, weight: 600 })],
});
appendKeyed("vista-count", { tab: { w: 3.4, items: [...t.frame, ...t.cross] }, lit: { w: 3, items: lit.map(stroke) } });
void rect; void circle;
