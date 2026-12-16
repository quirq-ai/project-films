// machines: the seven kinds of computer that the jobs of frame 06 are for, as small engravings on
// one shelf. No marks of any maker: their names stand under them, put in by the scene.
//
//   node assets/plates/src/machines.mjs

import { P, circle, hatch, line, path_, rect } from "./lib.mjs";
import { M, cls, dots, many, write } from "./write.mjs";

export const COLS = 7, CW = 107, BASE = 128;
const main = [], det = [], con = [];
const keyed = {};
const add = (i, name, fn) => { const m = [], d = []; fn(i * CW + CW / 2, m, d); keyed[name] = { sw: 2.2, items: m }; keyed[name + "-d"] = { sw: 1.15, items: d }; };
const pf = (s) => cls("pf", s), bf = (s) => cls("bf", s);
add(0, "win", (x, m, d) => { // a desktop screen on a foot, with a keyboard
  m.push(pf(rect(x - 42, 26, 84, 60, 3)), bf(rect(x - 36, 32, 72, 46, 1)), pf(path_(`M${P(x - 9, 86)}L${P(x - 13, 106)}H${x + 13}L${P(x + 9, 86)}Z`)), pf(rect(x - 26, 106, 52, 6, 2)), pf(path_(`M${P(x - 38, 117)}H${x + 38}L${P(x + 43, BASE)}H${x - 43}Z`)));
  d.push(many([[[x - 36, 121], [x + 36, 121]], [[x - 38, 124.5], [x + 38, 124.5]]]), hatch(x - 35, 33, 30, 44, 7, -50));
});
add(1, "mac", (x, m, d) => { // a laptop
  m.push(pf(path_(`M${P(x - 36, 46)}Q${P(x - 36, 42)} ${P(x - 32, 42)}H${x + 32}Q${P(x + 36, 42)} ${P(x + 36, 46)}V106H${x - 36}Z`)), bf(rect(x - 31, 47, 62, 54, 1)), pf(path_(`M${P(x - 36, 106)}H${x + 36}L${P(x + 46, 122)}Q${P(x + 46, BASE)} ${P(x + 41, BASE)}H${x - 41}Q${P(x - 46, BASE)} ${P(x - 46, 122)}Z`)));
  d.push(many([[[x - 33, 110], [x + 33, 110]], [[x - 35, 113.5], [x + 35, 113.5]], [[x - 37, 117], [x + 37, 117]]]), path_(`M${P(x - 11, BASE - 1)}L${P(x - 9, 121)}H${x + 9}L${P(x + 11, BASE - 1)}`), hatch(x - 30, 48, 26, 52, 7, -50));
});
add(2, "linux", (x, m, d) => { // a tower
  m.push(pf(path_(`M${P(x + 24, 24)}L${P(x + 36, 16)}V${BASE - 9}L${P(x + 24, BASE)}Z`)), pf(path_(`M${P(x - 28, 24)}L${P(x - 16, 16)}H${x + 36}L${P(x + 24, 24)}Z`)), pf(rect(x - 28, 24, 52, BASE - 24, 1)), rect(x - 21, 32, 38, 11, 1), rect(x - 21, 48, 38, 11, 1));
  d.push(many(Array.from({ length: 8 }, (_, i) => [[x - 20, 78 + i * 5], [x + 16, 78 + i * 5]])), dots([[x - 15, 68], [x - 5, 68]], 2.6), many(Array.from({ length: 13 }, (_, i) => [[x + 26, 26 + i * 8], [x + 34, 20 + i * 8]])), line(x - 17, 37.5, x + 5, 37.5), line(x - 17, 53.5, x + 5, 53.5));
});
add(3, "android", (x, m, d) => { // a phone with a round eye
  m.push(pf(rect(x - 24, 32, 48, BASE - 32, 7)), bf(rect(x - 19, 42, 38, BASE - 58, 1)));
  d.push(circle(x, 37, 1.8), many([[[x - 7, BASE - 8], [x + 7, BASE - 8]]]), hatch(x - 18, 43, 20, BASE - 60, 7, -50), line(x + 24.5, 58, x + 24.5, 72));
});
add(4, "chromeos", (x, m, d) => { // a light laptop, folded back like a tent
  m.push(pf(path_(`M${P(x - 4, 46)}L${P(x + 42, 46)}L${P(x + 47, BASE)}H${x + 12}Z`)), pf(path_(`M${P(x - 34, 46)}Q${P(x - 38, 46)} ${P(x - 38, 50)}L${P(x - 46, BASE - 4)}Q${P(x - 47, BASE)} ${P(x - 43, BASE)}H${x + 24}L${P(x + 34, 46)}Z`)), bf(path_(`M${P(x - 32, 53)}L${P(x - 40, BASE - 8)}H${x + 18}L${P(x + 26, 53)}Z`)));
  d.push(hatch(x - 31, 55, 24, 62, 7, -50), many([[[x + 36, 60], [x + 41, BASE - 6]], [[x + 40, 60], [x + 44, BASE - 6]]]));
});
add(5, "fuchsia", (x, m, d) => { // a screen on a speaker, for a kitchen shelf
  m.push(pf(path_(`M${P(x - 30, 104)}Q${P(x - 34, BASE)} ${P(x - 24, BASE)}H${x + 24}Q${P(x + 34, BASE)} ${P(x + 30, 104)}Z`)), pf(rect(x - 44, 50, 88, 58, 5)), bf(rect(x - 37, 57, 74, 44, 1)));
  d.push(dots(Array.from({ length: 15 }, (_, i) => [x - 21 + (i % 8) * 6 + (i > 7 ? 3 : 0), 114 + Math.floor(i / 8) * 6]), 0.9), hatch(x - 36, 58, 30, 42, 7, -50));
});
add(6, "ios", (x, m, d) => { // a phone with rounded corners
  m.push(pf(rect(x - 25, 30, 50, BASE - 30, 11)), bf(rect(x - 20.5, 34.5, 41, BASE - 39, 7.5)));
  d.push(rect(x - 8, 39, 16, 5, 2.5), many([[[x - 8, BASE - 9], [x + 8, BASE - 9]]]), hatch(x - 19, 50, 20, BASE - 70, 7, -50), line(x - 25.5, 56, x - 25.5, 64), line(x - 25.5, 69, x - 25.5, 77));
});
main.push(line(0, BASE + 1, COLS * CW, BASE + 1));
det.push(many(Array.from({ length: 62 }, (_, i) => [[6 + i * 12.1, BASE + 7], [i * 12.1, BASE + 2]])));
write("machines", "Seven kinds of computer on a shelf", { x: 0, y: 0, w: COLS * CW, h: 140 }, { con, main, det }, keyed);
