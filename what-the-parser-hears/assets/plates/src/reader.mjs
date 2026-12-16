// reader: THE PARSER. A headset over a notepad: what it hears goes down on paper. The headset and the
// pad's back (the page itself is the scene's), the cable it listens through (K-in, from the file) and
// the one its notes leave by (K-out, to the board).
//
//   node assets/plates/src/reader.mjs

import { line, circle, rect, path_, hatch, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { READER, FILE, BOARD, onScreen } from "./stage-geo.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const X = READER.cx, Y = 290; // the middle of the ear cups

// ---------------------------------------------------------------- the headband: two bows and a pad
// Both end where they slide into the cups.
const bow = (w, y, c, d, top) => [[[-w, y], [-w + c, y - d], [-w * 0.54, top], [0, top]], [[0, top], [w * 0.54, top], [w - c, y - d], [w, y]]].map((q) => q.map(([a, b]) => [X + a, Y + b]));
const outer = bow(97, -52, 9, 27, -92), inner = bow(87, -44, 9, 24, -78);
const draw = (q) => `M${q[0][0]}C${q[0].slice(1).join(" ")} ${q[1].slice(1).join(" ")}`;
const on = (q, t) => { const [a, b, c, d] = q[t < 1 ? 0 : 1], u = t % 1, v = 1 - u; return [0, 1].map((i) => v * v * v * a[i] + 3 * v * v * u * b[i] + 3 * v * u * u * c[i] + u * u * u * d[i]); };
main.push(path_(draw(outer)), path_(draw(inner)));
det.push(path_(`M${X - 52},${Y - 72}C${X - 34},${Y - 66} ${X + 34},${Y - 66} ${X + 52},${Y - 72}`));
det.push(path_(`M${X - 46},${Y - 69}C${X - 30},${Y - 60} ${X + 30},${Y - 60} ${X + 46},${Y - 69}`));
for (let i = 1; i <= 13; i++) { const t = 0.3 + i * 0.1, [a, b] = on(outer, t), [c, d] = on(inner, t); det.push(line(a, b + 1.5, c, d - 1.5)); }
// ---------------------------------------------------------------- the two cups
for (const s of [-1, 1]) {
  const at = (d) => X + s * d, left = (d, w) => (s < 0 ? X - d - w : X + d);
  con.push(`<path class="F" d="M${at(84)},${Y - 34}H${at(112)}Q${at(124)},${Y - 34} ${at(124)},${Y - 20}V${Y + 24}Q${at(124)},${Y + 38} ${at(112)},${Y + 38}H${at(84)}Z"/>`);
  main.push(path_(`M${at(90)},${Y - 34}L${at(110)},${Y - 34}Q${at(124)},${Y - 34} ${at(124)},${Y - 20}L${at(124)},${Y + 24}Q${at(124)},${Y + 38} ${at(110)},${Y + 38}L${at(90)},${Y + 38}Z`));
  con.push(`<rect class="F" x="${left(68, 22)}" y="${Y - 28}" width="22" height="60" rx="9"/>`);
  main.push(rect(left(68, 22), Y - 28, 22, 60, 9));
  det.push(path_(`M${at(96)},${Y - 24}L${at(96)},${Y + 28}M${at(102)},${Y - 24}L${at(102)},${Y + 28}`));
  det.push(hatch(left(104, 16), Y - 24, 16, 52, 6, -45));
  det.push(path_(`M${at(74)},${Y - 18}L${at(74)},${Y + 22}M${at(80)},${Y - 21}L${at(80)},${Y + 25}`));
  main.push(rect(left(86, 18), Y - 52, 18, 18, 3)); // where the bow slides into the cup
  det.push(line(at(90), Y - 47, at(90), Y - 38), line(at(95), Y - 47, at(95), Y - 38), line(at(100), Y - 47, at(100), Y - 38));
}
// ---------------------------------------------------------------- the pad: its back, and the sheets under the page
con.push(`<path class="F" d="M${READER.x},${READER.pad + 8}H${READER.x + READER.w + 6}V${READER.b - 2}H${READER.x + 8}V${READER.b - 8}H${READER.x}Z"/>`);
main.push(rect(READER.x, READER.pad, READER.w, READER.b - READER.pad - 8, 7));
det.push(path_(`M${READER.x + 4},${READER.b - 5}L${READER.x + READER.w + 3},${READER.b - 5}L${READER.x + READER.w + 3},${READER.pad + 10}`));
det.push(path_(`M${READER.x + 8},${READER.b - 2}L${READER.x + READER.w + 6},${READER.b - 2}L${READER.x + READER.w + 6},${READER.pad + 14}`));

writePlate("reader", "The parser: a headset over a notepad", { con, main, det, acc, lbl });
const fx = FILE.x + FILE.w, bx = BOARD.x;
appendKeyed("reader", {
  in: { w: 3, items: [
    path_(`M${X - 112},${Y + 38}C${X - 112},${Y + 60} ${X - 148},${Y + 60} ${X - 152},${Y + 28}S${X - 168},${Y - 6} ${fx + 18},${Y - 6}`),
    rect(fx - 4, Y - 14, 22, 16, 3), line(fx + 4, Y - 13, fx + 4, Y + 1),
  ] },
  out: { w: 3, items: [
    rect(bx - 18, 462, 22, 16, 3), line(bx - 4, 463, bx - 4, 477),
    path_(`M${READER.x + READER.w + 4},496C${READER.x + READER.w + 16},496 ${READER.x + READER.w + 10},470 ${bx - 18},470`),
  ] },
});
onScreen("reader");
