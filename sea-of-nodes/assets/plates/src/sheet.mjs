// sheet: THE PAPER. The first page of the 1995 paper, engraved, not copied: the title and the
// names are real and the scene sets them in type; the text is ruled strokes, and the small
// figure is our own four lines as circles, light arrows and thick ones. Drawn in screen pixels.
//
//   node assets/plates/src/sheet.mjs

import { writePlate, writing, rand, r1 as n } from "./lib.mjs";
import { screen, SHEET as P } from "./parts.mjs";

const main = [], det = [], con = [];
const { x, y, w, h } = P, f = 46;
// two sheets behind, then the page with a turned corner
for (const [d, a] of [[16, 10], [8, 5]]) con.push(`<path d="M${x + w} ${y + a + 24}H${x + w + d}V${y + h + a}H${x + d}V${y + h}"/>`);
main.push(`<path class="tim" d="M${x} ${y}H${x + w - f}L${x + w} ${y + f}V${y + h}H${x}Z"/>`, `<path d="M${x + w - f} ${y}V${y + f}H${x + w}"/>`);
det.push(`<path d="M${x + w - f} ${y + f}L${x + w - 6} ${y + f - 4}M${x + w - f} ${y + f - 9}L${x + w - 14} ${y + f - 12}M${x + w - f} ${y + f - 18}L${x + w - 23} ${y + f - 21}"/>`);
// two columns of text, the figure in the right one
const cx = [x + 44, x + w / 2 + 14], cw = w / 2 - 58, top = y + 306;
det.push(writing(cx[0], top, cw, 14, 19, 3));
det.push(writing(cx[1], top + 206, cw, 4, 19, 8));
main.push(`<rect x="${cx[1]}" y="${top - 8}" width="${cw}" height="188" rx="3"/>`);
const at = { a: [0.27, 0.2], b: [0.73, 0.2], m: [0.5, 0.5], c: [0.16, 0.6], d: [0.7, 0.82], e: [0.3, 0.86] }, R = 12;
const q = (k) => [cx[1] + at[k][0] * cw, top - 8 + at[k][1] * 188];
const link = (a, b) => { const [x1, y1] = q(a), [x2, y2] = q(b), L = Math.hypot(x2 - x1, y2 - y1), u = (x2 - x1) / L, v = (y2 - y1) / L; return `M${n(x1 + u * (R + 2))} ${n(y1 + v * (R + 2))}L${n(x2 - u * (R + 3))} ${n(y2 - v * (R + 3))}`; };
for (const k of Object.keys(at)) main.push(`<circle cx="${n(q(k)[0])}" cy="${n(q(k)[1])}" r="${R}"/>`);
for (const [a, b] of [["m", "a"], ["m", "b"], ["d", "m"], ["c", "a"]]) det.push(`<path d="${link(a, b)}"/>`);
main.push(`<path d="${link("c", "e")}" stroke-width="5"/>`);
writePlate("sheet", "The paper of 1995: its first page", { con: screen(con), main: screen(main), det: screen(det) });
