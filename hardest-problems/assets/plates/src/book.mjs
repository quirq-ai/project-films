// An open book. The left page can be filled by a machine: 1,405 dots (what a count sees), then
// the lines of a proof with a tick for each row. The right page stays nearly empty, with a
// pencil on it: that part is for people.
import { P, line, path_, rand, writePlate } from "./lib.mjs";
import { EDGE, FOOT, SPINE, TOP, on } from "./book-geo.mjs";
import { appendKeyed } from "./keyed.mjs";

const along = (side, y, d0, d1, n = 40) => Array.from({ length: n + 1 }, (_, i) => P(...on(side, d0 + ((d1 - d0) * i) / n, y))).join("L");
const g = {};
const cover = [], pages = [], stack = [], shade = [];
for (const s of [-1, 1]) {
  // two edges and the long curves between them
  pages.push(path_(`M${along(s, TOP, 0, EDGE)}`), path_(`M${along(s, FOOT, 0, EDGE)}`), line(SPINE + s * EDGE, TOP, SPINE + s * EDGE, FOOT));
  for (let i = 1; i <= 6; i++) stack.push(path_(`M${along(s, FOOT + i * 5.5, 0, EDGE + i * 3.4)}L${P(SPINE + s * (EDGE + i * 3.4), TOP + i * 3)}`));
  const c = EDGE + 34;
  cover.push(path_(`M${P(SPINE + s * 30, FOOT + 62)}L${P(SPINE + s * (c - 14), FOOT + 46)}Q${P(SPINE + s * c, FOOT + 46)} ${P(SPINE + s * c, FOOT + 32)}L${P(SPINE + s * c, TOP + 6)}Q${P(SPINE + s * c, TOP - 8)} ${P(SPINE + s * (c - 14), TOP - 8)}L${P(SPINE + s * (EDGE - 6), TOP - 8)}`));
  // the shadow in the gutter
  for (let j = 0, d = ""; j < 84; j++) {
    const y = TOP + 14 + j * 7.9, l = 20 + 34 * rand(j, s + 3);
    d += `M${along(s, y, 2, l, 4)}`;
    if (j % 12 === 11) { shade.push(path_(d)); d = ""; }
  }
}
pages.push(line(SPINE, TOP + 34, SPINE, FOOT + 34));
cover.push(path_(`M${P(SPINE - 30, FOOT + 62)}Q${P(SPINE, FOOT + 78)} ${P(SPINE + 30, FOOT + 62)}`));
g.cover = { w: 3, items: cover };
g.pages = { w: 2.6, items: pages };
g.stack = { w: 1.1, items: stack };
g.shade = { w: 1.1, items: shade };

// 1,405 dots: 29 rows of 47 and one of 42, the number in the corner of the screen
const COLS = 47, ALL = 1405, rows = [];
for (let i = 0; i < ALL; i++) { const r = Math.floor(i / COLS), [x, y] = on(-1, 652 - (i % COLS) * 12.9, 218 + r * 17.9); (rows[r] ??= []).push(`M${P(x, y)}h0`); }
g.dots = { w: 7.4, items: rows.map((r) => path_(r.join(""))) };
g.doti = { w: 4.4, items: rows.map((r) => path_(r.join(""))) };

// the proof: 42 rows of strokes, and a tick before each
const proof = [], ticks = [];
for (let r = 0, n = 0; r < 42; r++) {
  const y = 216 + r * 12.65;
  let d = 634 - (r % 7 ? 18 * Math.floor(rand(r, 5) * 4) : 0), s = "";
  while (d > 62) { const l = Math.min(d - 54, 14 + 46 * rand(n++, 2)); s += `M${P(...on(-1, d, y))}L${P(...on(-1, d - l / 2, y))}L${P(...on(-1, d - l, y))}`; d -= l + 8; if (rand(n, 9) > 0.93) break; }
  proof.push(path_(s));
  const [tx, ty] = on(-1, 664, y);
  ticks.push(path_(`M${P(tx - 5, ty - 1)}l4 5l8 -11`));
}
g.proof = { w: 3, items: proof };
g.ticks = { w: 2.6, items: ticks };

// a pencil, left on the other page
const L = 330, T = 13; // length, half thickness
const pen = [path_(`M0 0L46 ${-T}L${L} ${-T}L${L} ${T}L46 ${T}Z`), line(46, -T, 46, T), line(50, -4.4, L - 46, -4.4), line(50, 4.4, L - 46, 4.4), line(L - 46, -T, L - 46, T), line(L - 38, -T, L - 38, T), path_(`M${L} ${-T}Q${L + 18} ${-T} ${L + 18} 0Q${L + 18} ${T} ${L} ${T}`)];
const lead = `M0 0L14 -4L14 4Z`;
const wood = []; for (let i = 0; i < 12; i++) wood.push(`M${P(54 + i * 19, 4.4)}l8 8.6`);
g.pencil = { w: 2.4, items: [`<g transform="translate(${P(1104, 728)}) rotate(-17)">${pen.join("")}</g>`] };
g.pencild = { w: 1.2, items: [`<g transform="translate(${P(1104, 728)}) rotate(-17)">${path_(wood.join(""))}${path_(lead)}</g>`] };
writePlate("book", "An open book: a page for machines and a page for people", {});
appendKeyed("book", g);
