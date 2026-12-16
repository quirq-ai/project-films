// shore: THE SHORE, SEEN FROM ABOVE. The real shore of the two gates, engraved from the map's own
// data (shore-data.json): the coast with its water lines, the roads, the hill. What the key draws is
// in keyed groups of its own, so that a scene can bring each kind in when its row says so:
//   K-bld (buildings), K-great (the famous gate's plain shape), K-tree, K-dots (every record as a
//   dot), K-names (the two gates' names, in every frame)
//
//   node assets/plates/src/shore.mjs
import { cut, d, hatchIn, inside, length, pack, rings, thin } from "./cut.mjs";
import { BUILDINGS, COAST, FAMOUS_ID, M, NAMES, PH, PW, RECORDS, ROADS, STREAMS, TREES, WOOD, S } from "./shore-geo.mjs";
import { writeBox } from "./box.mjs";

const win = [[M, M], [PW - M, M], [PW - M, PH - M], [M, PH - M]];
const CART = [24, PH - 168, 214, 144]; // the title block, in the corner the data does not reach
const cart = [[CART[0] - 8, CART[1] - 8], [CART[0] + CART[2] + 8, CART[1] - 8], [CART[0] + CART[2] + 8, PH], [0, PH], [0, CART[1] - 8]];
// the names keep a clearing: no line runs through them
const clear = Object.values(NAMES).map((n) => [[n.x - n.text.length * 12.7 - 8, n.y - 24], [n.x + 14, n.y - 24], [n.x + 14, n.y + 12], [n.x - n.text.length * 12.7 - 8, n.y + 12]]);
const blds = BUILDINGS.map((b) => b.p);
const fit = (lines, also = []) => lines.flatMap((l) => cut(l, [win], "in")).flatMap((l) => cut(l, [cart, ...also])).filter((l) => length(l) > 2);

// ------------------------------------------------------------------ the sea
// three stretches of coast join up, sea on the right; close them far outside the sheet
const coast = [...COAST[1], ...COAST[2].slice(1), ...COAST[0].slice(1)];
const end = coast[coast.length - 1], first = coast[0];
const sea = [...coast, [-900, end[1]], [-900, -900], [first[0], -900]];
const isSea = (x, y) => inside([x, y], sea);
const water = rings([coast], [4.5, 9.5, 15.5, 23, 32.5, 44.5], [-60, -60, PW + 60, PH + 60], isSea, 2);

const con = [], main = [], det = [], lbl = [];
main.push(...fit([coast], []).map((l) => `<path d="${d(l)}"/>`));
water.forEach((ls, i) => det.push(`<g class="w w${i + 1}">${pack(fit(ls, [...blds, ...clear]), [10, 8, 7, 6, 5, 4][i]).join("")}</g>`));

// ------------------------------------------------------------------ roads
const wide = new Set(["residential", "unclassified", "secondary"]);
const shift = (p, o) => p.map((q, i) => {
  const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  return [q[0] - ((b[1] - a[1]) / L) * o, q[1] + ((b[0] - a[0]) / L) * o];
});
const road = ROADS.filter((r) => wide.has(r.k)), path = ROADS.filter((r) => !wide.has(r.k));
// a road's two edges, left out where another road runs through
const strip = (p, w) => [...shift(p, w), ...shift(p, -w).reverse()];
const strips = road.map((r) => strip(r.p, 2.7));
const edges = road.flatMap((r, i) => [3, -3].flatMap((o) => cut(shift(r.p, o), strips.filter((_, j) => j !== i))));
det.push(`<g class="rd">${pack(fit(edges, [...blds, ...clear]).filter((l) => length(l) > 4), 16).join("")}</g>`);
const dash = (l, on = 5, off = 4) => {
  const out = []; let t = 0, cur = [l[0]], draw = true, left = on;
  for (let i = 1; i < l.length; i++) {
    let [ax, ay] = l[i - 1]; const [bx, by] = l[i]; let L = Math.hypot(bx - ax, by - ay);
    while (L > left) { const k = left / L, p = [ax + (bx - ax) * k, ay + (by - ay) * k]; if (draw) { cur.push(p); out.push(cur); } cur = [p]; draw = !draw; [ax, ay] = p; L -= left; left = draw ? on : off; }
    left -= L; if (draw) cur.push([bx, by]);
  }
  if (draw && cur.length > 1) out.push(cur);
  return out;
};
det.push(`<g class="pt">${pack(fit(path.map((r) => r.p), [...blds, ...clear]).flatMap((l) => dash(thin(l, 0.5))), 8).join("")}</g>`);
det.push(`<g class="st">${pack(fit(STREAMS, blds), 3).join("")}</g>`);

// ------------------------------------------------------------------ the hill: strokes that run down from its edge
const hill = WOOD[0], H = [];
for (let i = 0; i < hill.length; i++) {
  const a = hill[i], b = hill[(i + 1) % hill.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
  for (let t = 2; t < L; t += 5.2) {
    const x = a[0] + ((b[0] - a[0]) * t) / L, y = a[1] + ((b[1] - a[1]) * t) / L, n = [-(b[1] - a[1]) / L, (b[0] - a[0]) / L];
    const s = inside([x + n[0] * 3, y + n[1] * 3], hill) ? 1 : -1, j = Math.round(x * 7 + y * 3);
    const u = 10 + ((j * 37) % 11) * 0.9;
    H.push([[x + n[0] * 2 * s, y + n[1] * 2 * s], [x + n[0] * u * s, y + n[1] * u * s]]);
    if (j % 2) H.push([[x + n[0] * (u + 5) * s, y + n[1] * (u + 5) * s], [x + n[0] * (u + 13) * s, y + n[1] * (u + 13) * s]]);
  }
}
det.push(`<g class="hl">${pack(H.flatMap((l) => cut(l, [hill], "in")).flatMap((l) => cut(l, [...blds, ...road.map((r) => strip(r.p, 5))])), 10).join("")}</g>`);

// ------------------------------------------------------------------ the sheet: border, title block, scale
const bars = (n, f) => Array.from({ length: n }, (_, i) => f(i)).filter(Boolean);
const u = 10 * S; // one bar is ten metres
con.push(`<path d="${d([[M, M], [PW - M, M], [PW - M, PH - M], [M, PH - M]], true)}"/>`);
const tick = [];
for (let i = 0; M + i * u < PW - M; i += 2) for (const y of [M / 2, PH - M / 2]) tick.push([[M + i * u, y], [Math.min(PW - M, M + (i + 1) * u), y]]);
for (let i = 0; M + i * u < PH - M; i += 2) for (const x of [M / 2, PW - M / 2]) tick.push([[x, M + i * u], [x, Math.min(PH - M, M + (i + 1) * u)]]);
con.push(`<g class="bar">${pack(tick, 8).join("")}</g>`);
main.push(`<path d="${d([[1, 1], [PW - 1, 1], [PW - 1, PH - 1], [1, PH - 1]], true)}"/>`);

const [cx, cy, cw, ch] = CART, t = (x, y, s, cls, size, extra = "") => `<text x="${x}" y="${y}" class="${cls}" font-size="${size}" fill="currentColor" ${extra}>${s}</text>`;
con.push(`<path d="${d([[cx, cy], [cx + cw, cy], [cx + cw, cy + ch], [cx, cy + ch]], true)}"/>`);
lbl.push(t(cx + 16, cy + 36, "Miyajima, Japan", "serif-i", 27));
const b0 = cx + 17, by = cy + 66, b5 = 50 * S;
det.push(`<path d="M${b0},${by}h${b5}M${b0},${by - 6}v12M${b0 + b5},${by - 6}v12M${b0 + b5 / 2},${by - 4}v8"/>`);
lbl.push(t(b0 + b5 + 12, by + 5, "50 M", "mono", 15, 'letter-spacing="2"'));
lbl.push(t(cx + 16, cy + 106, "© OpenStreetMap", "mono", 15, 'letter-spacing="0.6"'));
lbl.push(t(cx + 16, cy + 127, "contributors", "mono", 15, 'letter-spacing="0.6"'));
const nx = cx + cw - 24, ny = cy + 112; // north is up
det.push(`<path d="M${nx},${ny + 14}V${ny - 12}M${nx - 6},${ny - 3}L${nx},${ny - 13}L${nx + 6},${ny - 3}"/>`);
lbl.push(t(nx, ny - 20, "N", "mono", 15, 'text-anchor="middle"'));

// ------------------------------------------------------------------ what the key draws
const bld = fit(BUILDINGS.map(({ p }) => [...p, p[0]]));
const shade = BUILDINGS.filter((b) => b.id !== FAMOUS_ID).flatMap(({ p }) => hatchIn(p, 4.4, -45));
const great = BUILDINGS.find((b) => b.id === FAMOUS_ID).p;
const greatShade = hatchIn(great, 3.4, -45);
const isGreat = (l) => inside([(l[0][0] + l[1][0]) / 2, (l[0][1] + l[1][1]) / 2], [[440, 130], [530, 130], [530, 230], [440, 230]]);
const tree = ([x, y]) => `M${(x - 4.6).toFixed(1)},${y.toFixed(1)}a4.6,4.6 0 1,1 9.2,0a4.6,4.6 0 1,1 -9.2,0M${(x + 0.6).toFixed(1)},${(y + 2.6).toFixed(1)}l2.4,-1.8`;
const ts = [...TREES].filter(([x, y]) => inside([x, y], win) && !inside([x, y], cart)).sort((a, b) => a[0] - b[0]), n = 14, per = Math.ceil(ts.length / n);

const name = (k) => { const v = NAMES[k]; return `<g class="nm nm-${k}"><path d="M${v.from}L${v.to}"/>${t(v.x, v.y, v.text, "mono", 17, 'text-anchor="end" letter-spacing="2.5" font-weight="500"')}</g>`; };
writeBox("shore", "The shore of the two gates, seen from above", PW, PH, { con, main, det, lbl }, {
  bld: { w: 1.2, items: [`<g class="bo">${pack(bld.filter((l) => !isGreat(l)), 26).join("")}</g>`, `<g class="bh">${pack(fit(shade), 26).join("")}</g>`] },
  great: { w: 1.4, items: [`<path d="${d(great, true)}"/>`, `<path class="gh" d="${greatShade.map((l) => d(l)).join("")}"/>`] },
  tree: { w: 1.1, items: Array.from({ length: n }, (_, i) => `<path d="${ts.slice(i * per, (i + 1) * per).map(tree).join("")}"/>`) },
  names: { w: 1.5, items: [name("road"), name("famous")] },
  dots: { w: 5.4, items: pack(RECORDS.filter((p) => !inside(p, cart)).map(([x, y]) => [[x, y], [x + 0.01, y]]), 14, (l) => l[0][0] * 0.7 - l[0][1]) },
});
console.log(`${RECORDS.length} records on the sheet, ${RECORDS.filter((p) => inside(p, cart)).length} of them under the title block`);
console.log(`${ts.length} of ${TREES.length} trees on the sheet, ${bld.length} building outlines`);
