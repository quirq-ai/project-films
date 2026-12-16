// book: THE RULE BOOK. An open book on a table, its two pages left blank for type: the scene
// sets them. In frame 06 the left page is the title and the right page is section 13.2, what a
// browser does; in 22 the left page turns to 13.1, what a writer should do. The ribbon is the accent.
//
//   node assets/plates/src/book.mjs

import { line, path_, centreLine, hatch, writePlate, P } from "./lib.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const G = 800, m = (x) => 2 * G - x; // mirror
const curve = (dy, x0 = 170, top = true) => top
  ? (f) => `${P(f(G), 240 + dy)}C${P(f(700), 194 + dy)} ${P(f(420), 190 + dy)} ${P(f(x0), 214 + dy)}`
  : (f) => `${P(f(G), 800 + dy)}C${P(f(700), 754 + dy)} ${P(f(420), 750 + dy)} ${P(f(x0), 774 + dy)}`;
const id = (x) => x;

con.push(centreLine(G, 110, G, 880));
con.push(centreLine(110, 214, 1490, 214));

// ---------------------------------------------------------------- the two pages
for (const f of [id, m]) main.push(path_(`M${curve(0)(f)}L${P(f(170), 774)}`), path_(`M${curve(0, 170, false)(f)}`));
main.push(line(G, 240, G, 800));

// ---------------------------------------------------------------- the pages underneath, and the cover
for (const f of [id, m]) {
  for (let i = 1; i <= 5; i++) det.push(path_(`M${curve(i * 5, 170 - i * 5, false)(f)}L${P(f(170 - i * 5), 214 + i * 4)}`));
  main.push(path_(`M${P(f(170), 206)}L${P(f(134), 208)}L${P(f(134), 808)}C${P(f(420), 786)} ${P(f(690), 790)} ${P(f(G - 16), 836)}`));
}
main.push(path_(`M${P(G - 16, 836)}Q${P(G, 846)} ${P(G + 16, 836)}`));

// ---------------------------------------------------------------- the shadow in the gutter
for (const s of [-1, 1]) {
  let d = "";
  for (let y = 252; y < 794; y += 9) {
    const L = 34 + 9 * Math.sin(y * 0.024) + 5 * Math.sin(y * 0.9);
    d += `M${P(G + s * 3, y)}L${P(G + s * L, y - L * 0.36)}`;
  }
  det.push(path_(d));
}
// the outer edges, lightly shaded
for (const f of [id, m]) {
  let d = "";
  for (let y = 226; y < 770; y += 12) d += `M${P(f(174), y)}L${P(f(188), y - 2)}`;
  det.push(path_(d));
}

// ---------------------------------------------------------------- the table it lies on
main.push(line(60, 866, 1540, 866));
det.push(hatch(134, 869, 1332, 13, 8, -40));

// ---------------------------------------------------------------- the ribbon
acc.push(path_(`M${P(G + 5, 236)}C${P(G + 24, 400)} ${P(G + 4, 620)} ${P(G + 22, 800)}L${P(G + 30, 872)}L${P(G + 42, 856)}L${P(G + 56, 868)}L${P(G + 46, 800)}C${P(G + 30, 620)} ${P(G + 48, 400)} ${P(G + 27, 228)}`));

writePlate("book", "An open rule book", { con, main, det, acc, lbl });
