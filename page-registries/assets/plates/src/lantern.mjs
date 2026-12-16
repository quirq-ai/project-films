// lantern: A PAPER LANTERN, the thing a made-up shop sells in frame 13 (410 x 548). An ordinary round
// one: a paper skin over hoops, a cap above and below, a cord and a tassel. No real product is drawn.
//
//   node assets/plates/src/lantern.mjs
import { writeBox } from "./box.mjs";
import { r1 } from "./cut.mjs";
import { H, W } from "./lantern-geo.mjs";

const cx = 205, top = 112, bot = 412, n = 17, mid = (top + bot) / 2, half = (bot - top) / 2;
const hw = (y) => 64 + 62 * Math.sqrt(Math.max(0, 1 - ((y - mid) / half) ** 2)); // half the width at a height
const sag = (y) => 10 + 5 * ((y - mid) / half); // a hoop is seen a little from below
const hoop = (y, a = 0, b = Math.PI) => { // the front of a hoop, from its left end to its right end
  const R = hw(y), p = [];
  for (let i = 0; i <= 24; i++) { const t = Math.PI - a - ((b - a) * i) / 24; p.push(`${r1(cx + R * Math.cos(t))},${r1(y + sag(y) * Math.sin(t))}`); }
  return `M${p.join("L")}`;
};
const ys = Array.from({ length: n + 1 }, (_, i) => top + ((bot - top) * i) / n);
const main = [], det = [], con = [];
// the skin bulges a little between two hoops
const edge = (s) => `M${ys.map((y, i) => (i ? `Q${r1(cx + s * (hw((y + ys[i - 1]) / 2) + 5.5))},${r1((y + ys[i - 1]) / 2)} ` : "") + `${r1(cx + s * hw(y))},${r1(y)}`).join("")}`;
main.push(`<path d="${edge(-1)}"/>`, `<path d="${edge(1)}"/>`);
// the paper itself, without a line, up to the rims of the caps: a scene fills it when the light is on
const right = [];
for (let i = n; i > 0; i--) right.push(`Q${r1(cx + hw((ys[i] + ys[i - 1]) / 2) + 5.5)},${r1((ys[i] + ys[i - 1]) / 2)} ${r1(cx + hw(ys[i - 1]))},${r1(ys[i - 1])}`);
con.push(`<path class="skin" stroke="none" d="${edge(-1)}L${cx - 60},${bot + 4}A60,10 0 0 0 ${cx + 60},${bot + 4}L${r1(cx + hw(bot))},${bot}${right.join("")}L${cx + 60},${top - 2}A60,9 0 0 1 ${cx - 60},${top - 2}Z"/>`);
ys.slice(1, -1).forEach((y) => det.push(`<path class="hp" d="${hoop(y)}"/>`));
// the folds of the paper, closer together where the skin turns away
for (let i = 0; i < n; i++) {
  const a = ys[i], b = ys[i + 1], out = [];
  for (const [from, to, step] of [[38, 84, 5.5], [-84, -60, 8]]) for (let q = from; q <= to; q += step) {
    const x = (y) => cx + hw(y) * Math.sin((q * Math.PI) / 180), dy = (y) => sag(y) * Math.cos((q * Math.PI) / 180);
    out.push(`M${r1(x(a))},${r1(a + dy(a) + 2.5)}L${r1(x(b))},${r1(b + dy(b) - 2.5)}`);
  }
  det.push(`<path class="fo" d="${out.join("")}"/>`);
}
// the caps
const cap = (y, h, R, r) => [`M${cx - R},${y}V${y + h}`, `M${cx + R},${y}V${y + h}`, `M${cx - R},${y}A${R},${r} 0 0 1 ${cx + R},${y}A${R},${r} 0 0 1 ${cx - R},${y}Z`, `M${cx - R},${y + h}A${R},${r} 0 0 0 ${cx + R},${y + h}`].map((p) => `<path d="${p}"/>`);
main.push(...cap(top - 22, 20, 60, 9), ...cap(bot + 4, 20, 60, 10).filter((_, i) => i !== 2), `<path d="M${cx - 60},${bot + 4}A60,10 0 0 0 ${cx + 60},${bot + 4}"/>`);
for (const [y, h] of [[top - 22, 20], [bot + 4, 20]]) det.push(`<path class="fo" d="${Array.from({ length: 12 }, (_, i) => { const q = ((28 + i * 5) * Math.PI) / 180, x = cx + 60 * Math.sin(q), s = 9.5 * Math.cos(q); return `M${r1(x)},${r1(y + s + 1.5)}V${r1(y + h + s - 1.5)}`; }).join("")}"/>`);
// the cord, its ring, the tassel
main.push(`<path d="M${cx},0V${top - 52}"/>`, `<circle cx="${cx}" cy="${top - 44}" r="8"/>`, `<path d="M${cx},${top - 36}L${cx - 34},${top - 23}M${cx},${top - 36}L${cx + 34},${top - 23}"/>`);
main.push(`<path d="M${cx},${bot + 34}V${bot + 52}"/>`, `<circle cx="${cx}" cy="${bot + 59}" r="7"/>`);
det.push(`<path d="${Array.from({ length: 9 }, (_, i) => `M${r1(cx - 5 + i * 1.25)},${bot + 66}Q${r1(cx - 9 + i * 2.25)},${bot + 90} ${r1(cx - 11 + i * 2.75)},${bot + 122 - Math.abs(i - 4) * 1.2}`).join("")}"/>`);
writeBox("lantern", "A paper lantern", W, H, { con, main, det });
