// codebook: THE PARSER'S LIST. An open book, ways to say yes on the left and ways to say no on the
// right. The words in it are the scene's: the first edition holds 22, the second 6.
//
//   node assets/plates/src/codebook.mjs

import { line, rect, path_, writePlate } from "./lib.mjs";
import { BOOK, onScreen } from "./stage-geo.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const { x, w, top, b, mid, rows } = BOOK, X = x + w;
// the cover
con.push(`<path class="F" d="M${x},${top + 4}H${X}V${b}H${x}Z"/>`);
main.push(rect(x, top + 4, w, b - top - 4, 8));
det.push(path_(`M${x + 6},${b - 6}L${mid - 14},${b - 6}Q${mid},${b - 6} ${mid},${b - 1}Q${mid},${b - 6} ${mid + 14},${b - 6}L${X - 6},${b - 6}`));
// the sheets under the page, then the two pages
for (const [i, q] of [8, 4].entries()) {
  const y = top - 4 + i * 2;
  main.push(path_(`M${x + 14 + i * 4},${y + 14}L${x + 14 + i * 4},${b - 12 - i * 2}`), path_(`M${X - 14 - i * 4},${y + 14}L${X - 14 - i * 4},${b - 12 - i * 2}`));
}
const L = x + 22, R = X - 22, t = top + 2, u = b - 18;
const page = (a, s) => `M${a},${t + 6}C${a + s * 130},${t - 12} ${mid - s * 120},${t - 8} ${mid},${t + 16}V${u + 10}C${mid - s * 120},${u - 5} ${a + s * 130},${u - 8} ${a},${u}Z`;
con.push(`<path class="P" d="${page(L, 1)}"/>`, `<path class="P" d="${page(R, -1)}"/>`);
main.push(path_(page(L, 1).replace("V", "L" + mid + ",").replace(/Z$/, `L${L},${t + 6}`)), path_(page(R, -1).replace("V", "L" + mid + ",").replace(/Z$/, `L${R},${t + 6}`)));
// the fold, shaded
for (let i = 0; i < 11; i++) { const y = t + 30 + i * 15; det.push(line(mid - 15, y - 4, mid - 2, y + 2), line(mid + 2, y + 2, mid + 15, y - 4)); }
// a rule under each heading, and one line for each row
for (const [a, c] of [[L + 26, mid - 34], [mid + 34, R - 26]]) {
  main.push(line(a, rows[0] - 30, c, rows[0] - 30));
  for (const y of rows) con.push(line(a, y + 6, c, y + 6));
}
writePlate("codebook", "The parser's list of ways to say yes and no", { con, main, det, acc, lbl });
onScreen("codebook");
