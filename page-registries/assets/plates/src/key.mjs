// key: THE TABLE WITH TWO COLUMNS. The map's key, beside the plan in every frame from 04 on. On the
// left a label, on the right how to draw it. More than 150 rows in the real one, cut to these; the
// drawings are the map's own signs. Each row's two cells are keyed groups (K-l-bench, K-d-bench), so
// that a scene fills the columns one after the other and frame 08 adds the last row.
//
//   node assets/plates/src/key.mjs
import { writeBox } from "./box.mjs";
import { d, hatchIn, pack } from "./cut.mjs";
import { DRAW_X, FOOT, HEAD, KH, KM, KW, LABEL, RH, ROWS, rowY, SPLIT } from "./key-geo.mjs";
import { sign } from "./signs.mjs";

const u = 19.5, con = [], main = [], lbl = [], keyed = {};
const t = (x, y, s, cls, size, extra = "") => `<text x="${x}" y="${y}" class="${cls}" font-size="${size}" fill="currentColor" ${extra}>${s}</text>`;
main.push(`<path d="${d([[1, 1], [KW - 1, 1], [KW - 1, KH - 1], [1, KH - 1]], true)}"/>`);
con.push(`<path d="${d([[KM, KM], [KW - KM, KM], [KW - KM, KH - KM], [KM, KH - KM]], true)}"/>`);
const tick = [];
for (let x = KM, i = 0; x < KW - KM; x += u, i++) if (i % 2 === 0) for (const y of [KM / 2, KH - KM / 2]) tick.push([[x, y], [Math.min(KW - KM, x + u), y]]);
for (let y = KM, i = 0; y < KH - KM; y += u, i++) if (i % 2 === 0) for (const x of [KM / 2, KW - KM / 2]) tick.push([[x, y], [x, Math.min(KH - KM, y + u)]]);
con.push(`<g class="bar">${pack(tick, 6).join("")}</g>`);
// the table's own lines: a heavy one under the heads, light ones between the rows
main.push(`<path class="hl" d="M${KM},${KM + HEAD}H${KW - KM}"/>`, `<path class="vl" d="M${SPLIT},${KM}V${FOOT}"/>`);
ROWS.slice(1).forEach((id) => con.push(`<path class="rl" d="M${KM},${rowY(id)}H${KW - KM}"/>`));
main.push(`<path class="hl" d="M${KM},${FOOT}H${KW - KM}"/>`);
lbl.push(`<g class="h-l">${t(36, KM + 52, "A label", "display", 40)}</g>`, `<g class="h-d">${t(DRAW_X, KM + 52, "How to draw it", "display", 40, 'text-anchor="middle"')}</g>`);

const small = (x, y, s) => t(x, y, s, "mono dim", 17, 'letter-spacing="0.4"');
for (const id of ROWS) {
  const y = rowY(id), [word, label] = LABEL[id];
  const extra = id === "fence" ? `<text x="${36 + 68}" y="${y + 41}" class="serif-i dim" font-size="27" fill="currentColor">in a fence</text>` : "";
  keyed[`l-${id}`] = { w: 1, items: [t(36, y + 41, word, "display", 38), extra, small(37, y + 67, label)].filter(Boolean) };
  if (id === "building") {
    // a building keeps its own outline, whatever it is
    const cx = DRAW_X, cy = y + RH / 2, p = [[cx - 46, cy - 22], [cx + 12, cy - 22], [cx + 12, cy - 8], [cx + 46, cy - 8], [cx + 46, cy + 22], [cx - 46, cy + 22]];
    keyed[`d-${id}`] = { w: 2, items: [`<path d="${d(p, true)}"/>`, `<path class="kh" d="${hatchIn(p, 7, -45).map((l) => d(l)).join("")}"/>`] };
  } else keyed[`d-${id}`] = { w: 1, items: [sign(id, DRAW_X, y + RH / 2, id === "tree" ? 48 : id === "fence" ? 54 : 56)] };
}
// the row that waits
const e = rowY("cgate");
keyed.wait = { w: 1.4, items: [[KM + 14, SPLIT - 14], [SPLIT + 14, KW - KM - 14]].map(([a, b]) => {
  const out = []; const y0 = e + 13, y1 = e + RH - 13;
  for (let x = a; x < b; x += 13) out.push([[x, y0], [Math.min(b, x + 7), y0]], [[x, y1], [Math.min(b, x + 7), y1]]);
  for (let y = y0; y < y1; y += 13) out.push([[a, y], [a, Math.min(y1, y + 7)]], [[b, y], [b, Math.min(y1, y + 7)]]);
  return `<path d="${out.map((l) => d(l)).join("")}"/>`;
}) };
writeBox("key", "The table: a label, and how to draw it", KW, KH, { con, main, lbl }, keyed);

// The same table for a made-up shop (frame 13): other labels, the same two columns, and no row for a
// price. shop-key.svg: groups K-l-<id>, K-d-<id>, and the same K-wait.
const shop = {}, SHOP = ["picture", "name", "text", "sizes", "button"];
SHOP.forEach((id, i) => {
  const y = KM + HEAD + RH * i, cx = DRAW_X, cy = y + RH / 2;
  shop[`l-${id}`] = { w: 1, items: [t(36, y + 41, id, "display", 38), small(37, y + 67, `type=${id}`)] };
  const draw = {
    picture: [`<path d="M${cx - 34},${cy - 25}h68v50h-68z"/>`, `<path d="M${cx - 34},${cy + 14}l20,-19l13,12l12,-16l23,25"/>`, `<circle cx="${cx - 17}" cy="${cy - 12}" r="5"/>`],
    name: [t(cx, cy + 18, "Aa", "display", 54, 'stroke="none" text-anchor="middle"')],
    text: [`<path d="M${cx - 36},${cy - 18}h72M${cx - 36},${cy - 6}h72M${cx - 36},${cy + 6}h72M${cx - 36},${cy + 18}h40"/>`],
    sizes: [-30, 0, 30].map((dx) => `<path d="M${cx + dx - 12},${cy - 12}h24v24h-24z"/>`),
    button: [`<path d="M${cx - 42},${cy - 17}h84v34h-84z" fill="currentColor"/>`],
  }[id];
  shop[`d-${id}`] = { w: 2, items: draw };
});
shop.wait = keyed.wait;
writeBox("shop-key", "A shop's table: a label, and how to draw it", KW, KH, { con, main, lbl }, shop);
