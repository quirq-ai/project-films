// Plates "hill" and "houses": the town. The hill has the terraces, their walls, grass and trees; the
// paths are drawn by the stage between the two plates, because they belong to the film's argument
// (src/scenes/_stage.mjs). Each house is a keyed group (K-h-<part>), so a scene can bring it in alone.
//
// Fills are classes, so the page colours them for day and night: wall, roof, stone, glass, board,
// slope, leaf.
import { P, path_, rand, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { HOUSE, IDS, STREET, parts } from "./town-geo.mjs";

const L = (d, w, cls = "") => `<path${cls ? ` class="${cls}"` : ""} stroke-width="${w}" d="${d}"/>`;

// ---------------------------------------------------------------- the hill
// The end of each terrace, left and right, and the outline between them.
const END = [[118, 984], [258, 966], [322, 950], [566, 806]];
const left = [
  null,
  `C${P(214, 712)} ${P(166, 764)} ${P(140, 820)}C${P(132, 840)} ${P(124, 854)} ${P(118, 866)}`, // terrace 1 to the foot
  `C${P(304, 568)} ${P(270, 632)} ${P(258, 706)}`, // terrace 2 to 1
  `C${P(498, 390)} ${P(404, 424)} ${P(358, 476)}C${P(338, 500)} ${P(327, 522)} ${P(322, 546)}`, // terrace 3 to 2
];
const right = [
  null,
  `C${P(972, 748)} ${P(978, 812)} ${P(984, 866)}`,
  `C${P(960, 590)} ${P(964, 650)} ${P(966, 706)}`,
  `C${P(866, 392)} ${P(924, 446)} ${P(942, 508)}C${P(946, 524)} ${P(949, 536)} ${P(950, 546)}`,
];
const fills = [], con = [], main = [], det = [];
for (const k of [3, 2, 1]) {
  const [a, b] = END[k], y = STREET[k], [a0, b0] = END[k - 1], y0 = STREET[k - 1];
  // the left outline is written from the top down: close the shape with it, then the floor, then back
  fills.push(`<path class="slope s${k}" stroke="none" d="M${P(a, y)}${left[k]}L${P(b0, y0)}L${P(b, y)}Z"/>`, `<path class="slope s${k}" stroke="none" d="M${P(b, y)}${right[k]}L${P(a0, y0)}L${P(b, y)}Z"/>`);
  main.push(path_(`M${P(a, y)}${left[k]}`), path_(`M${P(b, y)}${right[k]}`));
}
/** The x where the hill's outline is at height y, on one side of slope k (for planting). */
const side = (d, x, y) => {
  const n = d.match(/-?[\d.]+/g).map(Number), pts = [[x, y]];
  let [px, py] = [x, y];
  for (let i = 0; i < n.length; i += 6) {
    const [a, b, c, e, f, g] = n.slice(i, i + 6);
    for (let t = 0.05; t <= 1.0001; t += 0.05) { const u = 1 - t; pts.push([u ** 3 * px + 3 * u * u * t * a + 3 * u * t * t * c + t ** 3 * f, u ** 3 * py + 3 * u * u * t * b + 3 * u * t * t * e + t ** 3 * g]); }
    [px, py] = [f, g];
  }
  return (yy) => { for (let i = 1; i < pts.length; i++) if (pts[i][1] >= yy) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; return x0 + ((x1 - x0) * (yy - y0)) / Math.max(0.01, y1 - y0); } return pts[pts.length - 1][0]; };
};
const LX = [0, 1, 2, 3].map((k) => (k ? side(left[k], END[k][0], STREET[k]) : null));
const RX = [0, 1, 2, 3].map((k) => (k ? side(right[k], END[k][1], STREET[k]) : null));

for (const k of [3, 2, 1]) {
  const [a, b] = END[k], y = STREET[k], y0 = STREET[k - 1];
  // the street, and the wall that holds it up
  main.push(path_(`M${P(a - 4, y)}H${b + 4}`));
  det.push(path_(`M${P(a, y + 7)}H${b}`), path_(`M${P(a + 1, y + 20)}H${b - 1}`));
  let stones = "";
  for (let x = a + 8, i = 0; x < b - 8; i++) {
    const w = 13 + rand(i, k) * 15, j = 2.2 * (rand(i, k + 9) - 0.5);
    stones += `M${P(x, y + 7)}L${P(x + j, y + 20)}`;
    if (rand(i, k + 4) > 0.62) stones += `M${P(x + 3, y + 13.5)}H${(x + w - 3).toFixed(1)}`;
    x += w;
  }
  det.push(L(stones, 0.9));
  // grass on the slope: tufts of two or three blades, thicker towards the right, where the light is not
  let g1 = "", g2 = "";
  for (let i = 0; i < 300; i++) {
    const v = rand(i, k + 20), yy = y + 30 + v * (y0 - y - 42), xa = LX[k](yy) + 8, xb = RX[k](yy) - 8, u = rand(i, k + 21) ** 0.82, x = xa + u * (xb - xa);
    const h = 4 + rand(i, k + 22) * 5, lean = (rand(i, k + 23) - 0.5) * 3;
    const tuft = `M${P(x, yy)}q${P(lean - 1.5, -h * 0.6)} ${P(lean - 2.4, -h)}M${P(x + 2.4, yy)}q${P(lean * 0.4, -h * 0.7)} ${P(lean + 0.6, -h * 1.15)}${rand(i, k + 24) > 0.5 ? `M${P(x + 4.6, yy)}q${P(lean + 1, -h * 0.5)} ${P(lean + 2.6, -h * 0.85)}` : ""}`;
    if (i % 2) g1 += tuft; else g2 += tuft;
  }
  det.push(L(g1, 0.9), L(g2, 0.9));
  // the side away from the light: short strokes, closer together towards the edge
  let shade = "";
  for (let i = 0; i < 190; i++) {
    const yy = y + 26 + rand(i, k + 30) * (y0 - y - 34), xb = RX[k](yy) - 3, x = xb - rand(i, k + 31) ** 2.1 * 190, q = 6 + rand(i, k + 32) * 9;
    shade += `M${P(x, yy)}l${P(-q * 0.5, q)}`;
  }
  det.push(L(shade, 0.8));
  // the lie of the land: long thin lines along the slope
  for (const q of [0.34, 0.58, 0.8]) {
    const yy = y + q * (y0 - y), xa = LX[k](yy), xb = RX[k](yy);
    con.push(path_(`M${P(xa + 4, yy)}C${P(xa + (xb - xa) * 0.3, yy - 7)} ${P(xa + (xb - xa) * 0.66, yy + 9)} ${P(xb - 4, yy - 1)}`));
  }
}
// the foot
main.push(path_("M108,866H996"));
let foot = "";
for (let i = 0; i < 58; i++) { const x = 114 + i * 15.2 + rand(i, 50) * 6; foot += `M${P(x, 872 + rand(i, 51) * 3)}h${(5 + rand(i, 52) * 12).toFixed(1)}${rand(i, 53) > 0.55 ? `M${P(x + 4, 879)}h${(4 + rand(i, 54) * 8).toFixed(1)}` : ""}`; }
det.push(L(foot, 1));

// ---------------------------------------------------------------- trees and bushes
const cypress = (x, y, h, s) => {
  const w = h * 0.17;
  let inner = "";
  for (let i = 0; i < 9; i++) { const t = 0.12 + i * 0.09, ww = w * Math.sin(Math.PI * Math.min(1, t * 0.95 + 0.06)) * 0.9; inner += `M${P(x + ww * 0.1, y - 5 - h * t)}q${P(ww * 0.5, -1)} ${P(ww * 0.8, -6 - rand(i, s) * 3)}`; }
  return [L(`M${P(x - 1.5, y)}V${(y - 6).toFixed(1)}M${P(x + 1.5, y)}V${(y - 6).toFixed(1)}`, 1.3), L(`M${P(x, y - h)}C${P(x + w * 0.5, y - h * 0.82)} ${P(x + w * 1.15, y - h * 0.4)} ${P(x + w * 0.5, y - 5)}Q${P(x, y - 3)} ${P(x - w * 0.5, y - 5)}C${P(x - w * 1.15, y - h * 0.4)} ${P(x - w * 0.5, y - h * 0.82)} ${P(x, y - h)}Z`, 1.5, "leaf"), L(inner, 0.9)];
};
const bush = (x, y, r, s) => {
  const n = 5;
  let d = `M${P(x - r, y)}`;
  for (let i = 0; i < n; i++) { const a0 = Math.PI * (1 - i / n), a1 = Math.PI * (1 - (i + 1) / n), k = r * (0.62 + 0.14 * rand(i, s)); d += `A${k.toFixed(1)},${k.toFixed(1)} 0 0 1 ${P(x + r * Math.cos(a1), y - r * 0.92 * Math.sin(a1))}`; void a0; }
  let inner = "";
  for (let i = 0; i < 7; i++) inner += `M${P(x - r * 0.3 + rand(i, s + 3) * r * 1.1, y - r * 0.2 - rand(i, s + 4) * r * 0.6)}q3,-3 6,-1`;
  return [L(`${d}Z`, 1.4, "leaf"), L(inner, 0.9)];
};
const trees = [
  ...cypress(592, 386, 46, 1), ...bush(792, 386, 9, 2),
  ...cypress(934, 546, 42, 4),
  ...bush(480, 546, 9, 5), ...bush(642, 546, 8, 6), ...bush(802, 546, 9, 7),
  ...cypress(284, 706, 46, 8), ...bush(308, 706, 8, 28), ...cypress(498, 706, 46, 9), ...cypress(520, 706, 38, 10), ...cypress(536, 706, 30, 11),
  ...bush(756, 706, 9, 12), ...cypress(902, 706, 46, 13), ...cypress(920, 706, 34, 26), ...bush(944, 706, 10, 14),
  ...bush(152, 866, 10, 15), ...cypress(304, 866, 40, 16), ...bush(326, 866, 9, 17),
  ...cypress(490, 866, 46, 18), ...cypress(508, 866, 36, 19), ...bush(534, 866, 9, 20),
  ...cypress(692, 866, 44, 21), ...bush(716, 866, 10, 22), ...cypress(896, 866, 48, 23), ...cypress(916, 866, 36, 24), ...bush(946, 866, 11, 25), ...bush(966, 866, 8, 27),
];
writePlate("hill", "A hill with four terraces", { con: [...fills, ...con], main, det });
appendKeyed("hill", { trees: { w: 1.4, items: trees } });

// ---------------------------------------------------------------- the houses
const WALLS = {
  stone(x0, y0, w, hh, s, free) {
    let d = "";
    for (let i = 0; i < 34; i++) { const x = x0 + 5 + rand(i, s) * (w - 16), y = y0 + 8 + rand(i, s + 1) * (hh - 13), q = 5 + rand(i, s + 2) * 6; if (free(x, y, q)) d += `M${P(x, y)}q${P(q * 0.5, -3)} ${P(q, 0)}q${P(0.4, 2.8)} ${P(-q * 0.4, 3)}`; }
    for (let y = y0 + hh - 2; y > y0 + 8; y -= 9) d += `M${P(x0, y)}h7v-5h-7M${P(x0 + w, y)}h-7v-5h7`;
    return d;
  },
  brick(x0, y0, w, hh, s, free) {
    let d = "";
    for (let y = y0 + 7, r = 0; y < y0 + hh - 2; y += 5.2, r++) for (let x = x0 + 4 + (r % 2) * 5; x < x0 + w - 9; x += 10) if (rand(Math.round(x * 3 + y), s) > 0.52 && free(x, y, 8)) d += `M${P(x, y)}h7.4`;
    return d;
  },
  plank(x0, y0, w, hh, s, free) {
    let d = "";
    for (let x = x0 + 7; x < x0 + w - 3; x += 7) { const ok = [0.2, 0.5, 0.8].every((q) => free(x, y0 + hh * q, 1)); if (ok) d += `M${P(x, y0 + 5)}V${(y0 + hh - 4).toFixed(1)}`; else if (free(x, y0 + hh - 7, 1)) d += `M${P(x, y0 + hh - 10)}v6`; }
    return d;
  },
  timber(x0, y0, w, hh, s, free) {
    let d = `M${P(x0 + 5, y0 + 4)}V${y0 + hh}M${P(x0 + w - 5, y0 + 4)}V${y0 + hh}M${P(x0, y0 + 6)}H${x0 + w}`;
    for (const q of [0.06, 0.5, 0.94]) { const x = x0 + w * q; if (free(x, y0 + hh * 0.5, 3)) d += `M${P(x - 2, y0 + 6)}V${y0 + hh}M${P(x + 2, y0 + 6)}V${y0 + hh}`; }
    d += `M${P(x0 + 5, y0 + hh - 13)}H${(x0 + w - 5).toFixed(1)}`;
    return d;
  },
};
/** Keep a mark out of the door and the window. */
const clear = (p) => (x, y, q) => [p.win, p.door].every(([a, b, w, h]) => x + q < a - 4 || x > a + w + 4 || y < b - 5 || y > b + h + 4);

/** The drawings a house is made of. */
function house(id, seed) {
  const p = parts(id), { h, k, x0, top } = p, W = h.w, out = [];
  const eave = 8, yR = h.ridge, inset = 7;
  // chimney, behind the roof
  const [cx, cy] = p.chimney, cw = h.row === 3 ? 18 : 15;
  out.push(L(`M${P(cx - cw / 2, yR + 8)}V${cy + 5}h${cw}V${yR + 8}Z`, 1.7, "stone"), L(`M${P(cx - cw / 2 - 3, cy + 5)}v-5h${cw + 6}v5Z`, 1.6, "stone"));
  out.push(L(`M${P(cx - cw / 2, cy + 10)}h${cw}M${P(cx - cw / 2, cy + 15)}h${cw}M${P(cx - 2, cy + 5)}v5M${P(cx + 3, cy + 10)}v5M${P(cx + cw / 2 - 3, cy + 5)}V${yR + 4}`, 0.9));
  // walls
  out.push(L(`M${P(x0, top)}H${x0 + W}V${h.y}H${x0}Z`, 2.1, "wall"));
  out.push(L(WALLS[k.wall](x0, top, W, h.wall, seed, clear(p)), 0.9));
  let shade = "";
  for (let i = 0; i < 5; i++) { const x = x0 + W - 3 - i * 3.2; if (p.win[0] + p.win[2] + 3 < x && p.door[0] + p.door[2] + 3 < x) shade += `M${P(x, top + 4)}V${(h.y - 2 - i * 5).toFixed(1)}`; }
  out.push(L(shade, 0.8));
  // roof: two slopes' worth of tiles, darker to the right
  const rx0 = x0 - eave, rx1 = x0 + W + eave, tx0 = x0 + inset - 3, tx1 = x0 + W - inset + 3, yE = top + 4;
  out.push(L(`M${P(tx0, yR)}H${tx1}L${P(rx1, yE)}H${rx0}Z`, 2.1, "roof"));
  const rows = Math.round((yE - yR) / 8), rh = (yE - yR) / rows;
  let tiles = "", dark = "";
  for (let r = 1; r < rows; r++) {
    const y = yR + r * rh, q = r / rows, a = tx0 + (rx0 - tx0) * q, b = tx1 + (rx1 - tx1) * q;
    if (k.tile === "slate") {
      tiles += `M${P(a, y)}H${b.toFixed(1)}`;
      for (let x = a + 5 + (r % 2) * 5; x < b - 3; x += 10) tiles += `M${P(x, y - rh + 0.5)}V${y.toFixed(1)}`;
    } else {
      const n = Math.round((b - a) / 8.6), s = (b - a) / n;
      tiles += `M${P(a, y)}`;
      for (let i = 0; i < n; i++) tiles += `q${P(s / 2, 4.4)} ${P(s, 0)}`;
    }
    for (let i = 0; i < 6; i++) { const x = b - 3 - i * 3.1 - rand(i + r, seed) * 2; dark += `M${P(x, y - 1)}l1.4,${(-rh + 3).toFixed(1)}`; }
  }
  out.push(L(tiles, 0.9), L(dark, 0.8), L(`M${P(rx0, yE)}v3.4H${rx1}v-3.4`, 1.3, "wall"));
  let under = "";
  for (let x = x0 + 3; x < x0 + W - 1; x += 3.4) under += `M${P(x, yE + 4)}v${(2 + rand(Math.round(x), seed) * 2.4).toFixed(1)}`;
  out.push(L(under, 0.8));
  // door
  const [dx, dy, dw, dh] = p.door;
  out.push(L(k.arch ? `M${P(dx, h.y)}V${dy + 6}Q${P(dx + dw / 2, dy - 5)} ${P(dx + dw, dy + 6)}V${h.y}Z` : `M${P(dx, h.y)}V${dy}h${dw}V${h.y}Z`, 1.6, "door"));
  out.push(L(`M${P(dx + dw * 0.34, dy + 5)}V${h.y}M${P(dx + dw * 0.67, dy + 5)}V${h.y}M${P(dx - 4, h.y)}h${dw + 8}`, 0.8), `<circle stroke-width="1.1" cx="${(dx + dw - 4).toFixed(1)}" cy="${(h.y - dh * 0.42).toFixed(1)}" r="1.2"/>`);
  // window
  const [wx, wy, ww, wh] = p.win;
  out.push(L(`M${P(wx - 2.5, wy - 2.5)}h${ww + 5}v${wh + 5}h${-ww - 5}Z`, 1.3, "wall"), L(`M${P(wx, wy)}h${ww}v${wh}h${-ww}Z`, 1.5, "glass"));
  if (h.row !== 3) out.push(L(`M${P(wx + ww / 2, wy)}v${wh}M${P(wx, wy + wh / 2)}h${ww}`, 1.2, "bar"));
  out.push(L(`M${P(wx - 5, wy + wh + 4)}h${ww + 10}`, 1.8));
  // name board
  const [bx, by, bw, bh] = p.board;
  out.push(L(`M${P(bx, by)}h${bw.toFixed(1)}v${bh}h${(-bw).toFixed(1)}Z`, 1.3, "board"));
  out.push(`<text x="${h.x}" y="${(by + bh / 2 + p.fs * 0.33).toFixed(1)}" text-anchor="middle" font-size="${p.fs}" font-weight="${h.big || h.row === 3 ? 600 : 500}" class="mono nm" font-family="JetBrains Mono, ui-monospace, monospace" fill="currentColor">${id}</text>`);
  return out;
}
writePlate("houses", "Twelve workshops, each with a chimney", {});
appendKeyed("houses", Object.fromEntries([...IDS].reverse().map((id, i) => [`h-${id}`, { w: 1.6, items: house(id, i * 7 + 3) }])));
