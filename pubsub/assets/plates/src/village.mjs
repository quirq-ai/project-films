// village: NO MIDDLE. At night. The server in the middle has a line to every house; then it goes
// dark, and the houses pass the news from neighbour to neighbour. Keyed groups: sky, spokes (the
// lines to the middle), wires (one <g class="wr" data-h> each: the telling it belongs to), houses
// (one <g class="hs" data-h> each, with its lit window in <g class="lit">), mid, news (the wires
// again, in the accent, only where they carry the news to a house that has not heard it).
//
//   node assets/plates/src/village.mjs

import { Sheet, line, poly, rect, rrect, circ, arc, hatch, path_, rand, r1 } from "./ink.mjs";
import { FIRST, HOPS, HOUSES, LINKS, MID } from "./village-geo.mjs";
import { plaque, tube } from "./parts.mjs";

const s = new Sheet("village", "A village at night, and the machine in the middle of it");
Object.assign(s.w, { sky: 1.6, spokes: 1.4, wires: 1.8, news: 2.6, houses: 2, mid: 2.2, midx: 1.1 });

// ---------------------------------------------------------------- hills, stars, a moon
const hill = (y, a, b, p) => poly(Array.from({ length: 86 }, (_, i) => { const x = 110 + i * 20; return [x, y + a * Math.sin(x / 210 + p) + b * Math.sin(x / 93 + p * 2)]; }));
for (const [y, a, b, p] of [[352, 9, 4, 0.4], [478, 8, 4, 2.1], [640, 7, 3, 4], [834, 4, 2, 1.2]]) s.add("con", hill(y, a, b, p), { w: 1.4 });
const star = (x, y, q) => `<path d="M${r1(x - q)} ${y}H${r1(x + q)}M${x} ${r1(y - q)}V${r1(y + q)}"/>`;
s.put(Array.from({ length: 34 }, (_, i) => { const x = r1(130 + rand(i, 1) * 1660), y = r1(208 + rand(i, 2) * 92); if (Math.hypot(x - 1552, y - 258) < 70) return ""; return rand(i, 3) < 0.4 ? star(x, y, 3 + rand(i, 4) * 4) : `<circle cx="${x}" cy="${y}" r="${r1(0.9 + rand(i, 5))}"/>`; }), "sky");
s.put(`<path class="sf" d="M1560 214C1534 222 1520 246 1526 270C1533 296 1560 310 1586 302C1564 298 1547 282 1543 262C1539 243 1546 225 1560 214Z"/>`, "sky");

// ---------------------------------------------------------------- lines: from the middle, then between neighbours
const top = ([x, y, q]) => [x, y - 74 * q];
const sag = (a, b, k) => { const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2 + Math.hypot(a[0] - b[0], a[1] - b[1]) * k; return `M${r1(a[0])} ${r1(a[1])}Q${r1(mx)} ${r1(my)} ${r1(b[0])} ${r1(b[1])}`; };
HOUSES.forEach((h) => s.put(`<path class="sp" d="${sag([MID.x, MID.y - MID.h + 10], top(h), 0.05)}"/>`, "spokes"));
for (const [a, b] of LINKS) {
  const [p, q] = HOPS[a] <= HOPS[b] ? [a, b] : [b, a];
  s.put(`<path class="wr" data-h="${HOPS[p]}" d="${sag(top(HOUSES[p]), top(HOUSES[q]), 0.07)}"/>`, "wires");
  if (HOPS[p] !== HOPS[q]) s.put(`<path class="nw a" data-h="${HOPS[p]}" d="${sag(top(HOUSES[p]), top(HOUSES[q]), 0.07)}"/>`, "news");
}

// ---------------------------------------------------------------- the middle, with its three tubes
{
  const { x, y, w, h } = MID, x0 = x - w / 2, y0 = y - h;
  s.put(`<path class="bf" d="M${x0} ${y0}H${x0 + w}V${y}H${x0}Z"/><path class="bf" d="M${x0} ${y0}L${x0 + 14} ${y0 - 8}H${x0 + w + 14}V${y - 4}L${x0 + w} ${y}V${y0}Z"/><path d="M${x0} ${y0}H${x0 + w}L${x0 + w + 14} ${y0 - 8}"/><path class="bf" d="M${x0 - 6} ${y}H${x0 + w + 6}V${y - 9}H${x0 - 6}Z"/><path class="bf" d="M${x0 + 16} ${y0 + 14}H${x0 + w - 16}V${y0 + 42}H${x0 + 16}Z"/>`, "mid");
  for (let i = 0; i < 3; i++) {
    const tx = x0 + 22 + i * 52, n = [2, 3, 15][i];
    s.put(`<path class="bf" d="M${tx} ${y0 + 58}H${tx + 42}V${y0 + 168}H${tx}Z"/>${Array.from({ length: n }, (_, r) => `<path stroke-width="1.6" d="M${tx + 5} ${y0 + 163 - r * 6.6}H${tx + 37}"${i === 2 ? ' class="a"' : ""}/>`).join("")}`, "mid");
  }
  s.put(`<path stroke-width="1.2" d="M${x0 + 18} ${y0 + 182}H${x0 + w - 18}M${x0 + 18} ${y0 + 190}H${x0 + w - 18}M${x0 + 18} ${y0 + 198}H${x0 + w - 18}"/>`, "mid");
}

// ---------------------------------------------------------------- the houses, far ones first
HOUSES.map((h, i) => [h, i]).sort((a, b) => a[0][1] - b[0][1]).forEach(([[x, y, q], i]) => {
  const f = rand(i, 8) < 0.5 ? 1 : -1, W = (rand(i, 6) < 0.4 ? 104 : 92) * q, H = 54 * q, R = 46 * q, e = 10 * q;
  const p = (a, b) => `${r1(x + a * f)} ${r1(y + b)}`;
  const body = `M${p(-W / 2, 0)}L${p(-W / 2, -H)}L${p(0, -H - R)}L${p(W / 2, -H)}L${p(W / 2, 0)}Z`;
  const roof = `M${p(-W / 2 - e, -H + e * 0.86)}L${p(0, -H - R - 4 * q)}L${p(W / 2 + e, -H + e * 0.86)}L${p(W / 2 + e - 7 * q, -H + e * 0.86 + 6 * q)}L${p(0, -H - R + 9 * q)}L${p(-W / 2 - e + 7 * q, -H + e * 0.86 + 6 * q)}Z`;
  const chim = `M${p(W * 0.2, -H - R * 0.62)}L${p(W * 0.2, -H - R - 6 * q)}L${p(W * 0.34, -H - R - 6 * q)}L${p(W * 0.34, -H - R * 0.34)}Z`;
  const wx = -W * 0.22, ww = 30 * q, wy = -H * 0.86, wh = 28 * q;
  const win = `M${p(wx - ww / 2, wy)}L${p(wx + ww / 2, wy)}L${p(wx + ww / 2, wy + wh)}L${p(wx - ww / 2, wy + wh)}Z`;
  const bars = `M${p(wx, wy)}L${p(wx, wy + wh)}M${p(wx - ww / 2, wy + wh / 2)}L${p(wx + ww / 2, wy + wh / 2)}`;
  const door = `M${p(W * 0.12, 0)}L${p(W * 0.12, -34 * q)}L${p(W * 0.36, -34 * q)}L${p(W * 0.36, 0)}`;
  s.put(`<g class="hs" data-h="${HOPS[i]}"${i === FIRST ? ' id="vl-first"' : ""}><path class="bf" d="${chim}"/><path class="bf" d="${body}"/><path class="bf" d="${roof}"/><path class="bf" stroke-width="1.6" d="${win}"/><path class="bf" stroke-width="1.6" d="${door}"/><g class="lit"><path class="lf" stroke-width="2" d="${win}"/></g><path stroke-width="1.3" d="${bars}"/></g>`, "houses");
});
s.save();
