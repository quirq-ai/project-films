// chain: ONE PROGRAM, REWRITTEN. The eight forms of sum.c in the film, as sheets standing on one
// line, with the chip at the end. Nothing is made up: every stroke is as long as the real line it
// stands for (lab/out.txt), so the first list is 33 strokes, the improved one 12, the finished one
// 46. The line they stand on is the answer.
//
//   node assets/plates/src/chain.mjs

import { line, circle, rect, path_, centreLine, ticks, writePlate, P, arrowHead } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { CHAIN, CHIP_AT, left, mid } from "./chain-geo.mjs";
import { NODES, node } from "./tree-geo.mjs";
import { BYTES, CODE, FILE, FIRST, LAST, TWELVE, WORDS, bare } from "../../../src/scenes/_lab.mjs";

const { w: W, base: B, row: ROW } = CHAIN, PAD = 12;
const con = [], main = [], det = [], acc = [], lbl = [];
con.push(line(-40, B + 9, 1640, B + 9), ticks(-40, B + 9, 1640, B + 9, 112, 5, 8, 1));

const groups = {}, top = {};
/** A sheet of height h standing on the line, with its thickness, and what is written on it. */
const sheet = (i, h, items) => {
  const x = left(i), y = B - h, d = 5;
  top[i] = y;
  groups["s" + i] = { w: 2.4, items: [rect(x, y, W, h, 5), `<path stroke-width="1.2" d="M${P(x + W, y + 7)}L${P(x + W + d, y + 7 + d)}L${P(x + W + d, B)}"/>`] };
  groups["k" + i] = { w: 2.1, items };
  return y;
};
const list = (i, steps) => {
  const y = B - (steps.length * ROW + 2 * PAD - 2);
  sheet(i, steps.length * ROW + 2 * PAD - 2, steps.map((s, r) => line(left(i) + PAD, y + PAD + 1.5 + r * ROW, left(i) + PAD + Math.max(5, Math.min(W - 2 * PAD, bare(s).length * 1.5)), y + PAD + 1.5 + r * ROW)));
};

// 0. the file: six lines, indented as they are
{
  const y = B - 128, u = (W - 2 * PAD) / 29;
  sheet(0, 128, FILE.map((l, r) => { const a = l.length - l.trimStart().length; return line(left(0) + PAD + a * u, y + 20 + r * 18, left(0) + PAD + l.length * u, y + 20 + r * 18); }));
}
// 1. the 41 words, each a box, in the same lines
{
  const y = B - 128, u = 3.55, boxes = [];
  let at = 0;
  FILE.forEach((l, r) => {
    let x = left(1) + 8, rest = l.trim();
    while (rest) {
      const t = WORDS[at++];
      boxes.push(rect(x, y + 13 + r * 18, Math.max(4.6, t.length * u + 1.6), 11.5, 1.5));
      x += Math.max(4.6, t.length * u + 1.6) + 2.6;
      rest = rest.slice(rest.indexOf(t) + t.length).trim();
    }
  });
  if (boxes.length !== 41) throw new Error("the chain draws " + boxes.length + " words");
  sheet(1, 128, boxes.map((b) => b.replace("<rect", '<rect stroke-width="1.5"')));
}
// 2. the tree of 29 parts
{
  const y = B - 148, q = (n) => [left(2) + 12 + n.col * 11.8, y + 16 + n.level * 16.6];
  const edges = NODES.filter((n) => n.parent).map((n) => { const [a, b] = q(node(n.parent)), [c, d] = q(n), m = (b + d) / 2; return `<path stroke-width="1.3" d="M${P(a, b)}L${P(a, m)}L${P(c, m)}L${P(c, d)}"/>`; });
  sheet(2, 148, [...edges, ...NODES.map((n) => circle(...q(n), n.tok === null ? 1.4 : 2.7).replace("<circle", '<circle fill="currentColor"'))]);
}
list(3, FIRST.steps);
list(4, TWELVE.steps);
list(5, LAST.steps);
// 6. the 41 instructions: a short word, then where it works
{
  const h = CODE.length * ROW + 2 * PAD - 2, y = B - h;
  sheet(6, h, CODE.map((c, r) => { const [op, ...rest] = c.text.split(" "), yy = y + PAD + 1.5 + r * ROW, x = left(6) + PAD; return path_(`M${P(x, yy)}L${P(x + op.length * 3.6, yy)}` + (rest.length ? `M${P(x + 34, yy)}L${P(x + 34 + Math.min(84, rest.join(" ").length * 3.4), yy)}` : "")); }));
}
// 7. the 164 bytes, sixteen to a row as in the file
{
  const c = 7.4, rows = Math.ceil(BYTES.length / 16), h = rows * c + 2 * PAD - 1, y = B - h;
  sheet(7, h, BYTES.map((_, i) => rect(left(7) + PAD + (i % 16) * c + 0.8, y + PAD + Math.floor(i / 16) * c, 5.2, 5.2, 0.8).replace("<rect", `<rect stroke-width="1.1" fill="currentColor"`)));
}
// 8. the chip
{
  const x = left(8) + 15, s = 112, y = B - s - 15, n = 6, legs = [];
  for (let i = 0; i < n; i++) {
    const t = 13 + (i * (s - 26)) / (n - 1);
    for (const [a, b, c, d] of [[x + t, y, 0, -1], [x + t, y + s, 0, 1], [x, y + t, -1, 0], [x + s, y + t, 1, 0]]) legs.push(line(a, b, a + c * 13, b + d * 13));
  }
  groups.s8 = { w: 2.4, items: [rect(x, y, s, s, 6), rect(x + 28, y + 28, s - 56, s - 56, 3), ...legs] };
  const wires = [];
  for (let i = 0; i < 5; i++) { const t = 13 + (i * (s - 26)) / 4, u = 34 + (i * (s - 68)) / 4; wires.push(line(x + t, y + 7, x + u, y + 23), line(x + t, y + s - 7, x + u, y + s - 23), line(x + 7, y + t, x + 23, y + u), line(x + s - 7, y + t, x + s - 23, y + u)); }
  groups.k8 = { w: 1.2, items: [...wires, rect(x + 34, y + 34, s - 68, s - 68, 2)] };
}
// the arrows from one form to the next
for (let i = 0; i < CHIP_AT; i++) { const a = left(i) + W + 11, b = left(i + 1) - 5 + (i === 7 ? 4 : 0), y = B - 42; groups["a" + i] = { w: 2.4, items: [path_(`M${P(a, y)}L${P(b, y)}` + arrowHead(b, y, 0, 10))] }; }
// the answer, under all of them
groups.base = { w: 4, items: [line(-40, B + 9, 1640, B + 9)] };
// a centre line over each, down to its top edge
top[8] = B - 142;
for (let i = 0; i <= CHIP_AT; i++) con.push(centreLine(mid(i), 140, mid(i), top[i] - 12, [4, 9]));
writePlate("chain", "One program, rewritten", { con, main, det, acc, lbl });
appendKeyed("chain", groups);
