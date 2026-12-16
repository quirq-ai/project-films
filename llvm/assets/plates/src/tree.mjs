// tree: WHAT BELONGS WHERE. The 29 parts clang makes of sum.c, hung from the function down
// (lab/out.txt, step 3). Boxes are for words of the file, dots for the six reads the compiler adds.
// Every level is a keyed group, so the tree grows on the voice, and the adding is one more on top.
//
//   node assets/plates/src/tree.mjs

import { line, circle, rect, path_, centreLine, hatch, mono, writePlate, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { ADDING, NODES, TREE, node, pos, text } from "./tree-geo.mjs";
import { WORDS } from "../../../src/scenes/_lab.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const R = 9, H = 42;
const halfW = (n) => Math.max(21, text(n, WORDS).length * 7.6 + 13);
// clang's own names for five of the parts: which side of the box, and how far out
const KINDS = [["fn", 1], ["for", 1.25], ["add", 1], ["idx", 1], ["ret", -1]];
const kindX = (id, dx) => pos(node(id))[0] + dx * (halfW(node(id)) + 16);
// the levels: dashes that stop short of everything written or drawn on them
for (let l = 0; l < 8; l++) {
  const y = TREE.y + l * TREE.dy;
  const taken = NODES.filter((n) => n.level === l).map((n) => { const [x] = pos(n); return n.tok === null ? [x - R - 6, x + R + 6] : [x - halfW(n) - 8, x + halfW(n) + 14]; });
  for (const [id, dx] of KINDS) if (node(id).level === l) { const x = kindX(id, dx), w = node(id).kind.length * 11.4; taken.push(dx > 0 ? [x - 30, x + w + 10] : [x - w - 10, x + 30]); }
  if (l >= 3) taken.push([0, 340], [1012, 1058]); // the caption, and the bracket of the loop
  if (l === 6) taken.push([770, 1058]); // "again, for every number"
  if (l === 0) taken.push([1000, 1600]); // frame 06 asks its question here
  taken.sort((a, b) => a[0] - b[0]);
  let from = 20, d = "";
  for (const [a, b] of [...taken, [1580, 1580]]) {
    if (a - from > 14) d += centreLine(from, y, a, y, [3, 9]).slice(9, -3);
    from = Math.max(from, b);
  }
  con.push(path_(d));
}
writePlate("tree", "What belongs where", { con, main, det, acc, lbl });

/** An edge leaves the bottom of the parent and enters the top of the child with one shoulder. */
const edge = (n) => {
  const p = node(n.parent), [x1, y1] = pos(p), [x2, y2] = pos(n);
  const a = y1 + (p.tok === null ? R : H / 2), b = y2 - (n.tok === null ? R : H / 2), m = (y1 + y2) / 2;
  return path_(Math.abs(x1 - x2) < 0.5 ? `M${P(x1, a)}L${P(x2, b)}` : `M${P(x1, a)}L${P(x1, m)}L${P(x2, m)}L${P(x2, b)}`);
};
const shape = (n) => {
  const [x, y] = pos(n);
  return n.tok === null ? circle(x, y, R) : rect(x - halfW(n), y - H / 2, halfW(n) * 2, H, 7);
};
/** A tag's thickness: a thin edge to the right and below. */
const edgeOf = (n) => {
  if (n.tok === null) return "";
  const [x, y] = pos(n), w = halfW(n), h = H / 2, d = 5;
  return `<path stroke-width="1.2" d="M${P(x + w, y - h + 7)}L${P(x + w + d, y - h + 7 + d)}L${P(x + w + d, y + h + d)}L${P(x - w + 7 + d, y + h + d)}L${P(x - w + 7, y + h)}"/>`;
};
const tag = (n, svg) => svg.replace(/^<(\w+)/, `<$1 data-n="${n.id}"`);
const groups = {};
for (let l = 0; l < 8; l++) {
  const on = NODES.filter((n) => n.level === l);
  groups["e" + l] = { w: 1.8, items: on.filter((n) => n.parent).map((n) => tag(n, edge(n))) };
  groups["n" + l] = { w: 2.4, items: [...on.map((n) => tag(n, shape(n))), ...on.filter((n) => n.tok !== null).map((n) => tag(n, edgeOf(n)))] };
}
const add = NODES.filter((n) => ADDING.has(n.id));
groups.adde = { w: 3.6, items: add.map(edge) };
groups.addn = { w: 3.6, items: add.map(shape) };
// the loop: a ring round `for`, and the turn back to it
const [fx, fy] = pos(node("for"));
groups.loop = { w: 3.6, items: [rect(fx - halfW(node("for")) - 9, fy - H / 2 - 9, halfW(node("for")) * 2 + 18, H + 18, 12)] };
// the words themselves, for the frame that starts from the finished tree (05 flies its own in)
groups.words = { items: NODES.filter((n) => n.tok !== null).map((n) => { const [x, y] = pos(n); return tag(n, mono(x, y + 9, text(n, WORDS), { anchor: "middle", size: 24.5, ls: 0, weight: 500 })); }) };
// clang's own names for the parts that matter here
groups.kinds = { items: KINDS.map(([id, dx]) => mono(kindX(id, dx), pos(node(id))[1] + 7, node(id).kind, { size: 19, ls: 0, anchor: dx > 0 ? "start" : "end" })) };
// the bracket beside what is done again for every number
groups.again = { w: 3.6, items: [path_(`M${P(1050, 426)}Q${P(1034, 426)} ${P(1034, 442)}L${P(1034, 690)}L${P(1020, 706)}L${P(1034, 722)}L${P(1034, 792)}Q${P(1034, 808)} ${P(1050, 808)}`)] };
appendKeyed("tree", groups);
