// Plate "hatch": a row of serving hatches with the shelf behind them, somebody who asks, the build
// program, the code they ask about and what they say (frame 11).
//
//   node assets/plates/src/hatch.mjs

import { writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { flat } from "./pen.mjs";
import { code, desk, hatch, helper } from "./parts.mjs";
import { BUB, FILE, H1, H2, H3, PROG, WHO } from "./hatch-geo.mjs";

const q = flat(0, 0, 1), group = (p, w = 1.4) => [...p.main, `<g stroke-width="${w}">${p.det.join("")}</g>`];
const a = hatch(q, H1, { seed: 1, mine: 3 }), b = hatch(q, H2, { seed: 2, mine: 1 }), c = hatch(q, H3, { seed: 3, mine: 4 });

// the asker from behind: two helpers, one with a cap
const p = flat(WHO.x, WHO.y, WHO.s), one = helper(p, { cap: true }), two = helper(p);

// made-up signs: a language nobody else reads
const sign = [
  (g) => g.ring(17, 17, 14) + g.ring(17, 17, 3),
  (g) => g.d("M", [8, 3], "L", [8, 23], "C", [8, 34], [27, 34], [27, 21]) + g.poly([[20, 5], [27, 5]]),
  (g) => g.d("M", [25, 3], "C", [3, 6], [3, 28], [25, 31]) + g.poly([[13, 17], [31, 17]]),
  (g) => g.d("M", [2, 12], "C", [8, 3], [13, 3], [17, 12], "C", [21, 21], [27, 21], [32, 12]) + g.d("M", [2, 25], "C", [8, 16], [13, 16], [17, 25], "C", [21, 34], [27, 34], [32, 25]),
  (g) => g.poly([[17, 3], [31, 24], [3, 24]], true) + g.ring(17, 31, 1.6),
  (g) => g.d("M", [17, 18], "C", [17, 13], [23, 13], [23, 18], "C", [23, 26], [11, 26], [11, 16], "C", [11, 4], [30, 5], [30, 18], "C", [30, 29], [20, 33], [11, 31]),
  (g) => g.poly([[17, 2], [17, 32]]) + g.poly([[5, 11], [29, 11]]) + g.ring(17, 23, 5),
  (g) => g.poly([[17, 3], [31, 17], [17, 31], [3, 17]], true) + g.poly([[10, 17], [24, 17]]),
  (g) => g.d("M", [4, 8], "C", [16, 2], [30, 8], [22, 18], "C", [18, 23], [17, 22], [17, 26]) + g.ring(17, 32, 1.4),
].map((f, i) => { const g = flat(BUB.x + 34 + i * 50, BUB.y + 186, 1); return g.el(f(g)); });

const { x, y, w, h } = BUB, X = x + w, Y = y + h, r = 18;
const bubble = q.el(q.d("M", [x + r, y], "L", [X - r, y], "C", [X - 6, y], [X, y + 6], [X, y + r], "L", [X, Y - 66], "L", [735, 585], "L", [X - 74, Y], "L", [x + r, Y], "C", [x + 6, Y], [x, Y - 6], [x, Y - r], "L", [x, y + r], "C", [x, y + 6], [x + 6, y], [x + r, y], "Z"), { k: "surf" });

writePlate("hatch", "Three serving hatches and somebody who asks", {});
appendKeyed("hatch", {
  in1: { w: 1.9, items: a.inside }, in2: { w: 1.9, items: b.inside }, in3: { w: 1.9, items: c.inside },
  one1: { w: 1.9, items: a.one }, one2: { w: 1.9, items: b.one }, one3: { w: 1.9, items: c.one },
  front1: { w: 2.2, items: a.front }, front2: { w: 2.2, items: b.front }, front3: { w: 2.2, items: c.front },
  code: { w: 2, items: group(code(flat(FILE.x, FILE.y, 1)), 1.3) },
  empty: { w: 2.6, items: [p.el(p.d("M", [42, 53], "L", [40, 62], "C", [34, 70], [6, 70], [2, 112], "L", [98, 112], "C", [94, 70], [66, 70], [60, 62], "L", [58, 53]), { k: "gone" }), p.el(p.ring(50, 29, 20.5, 25), { k: "gone" })] },
  who1: { w: 2.6, items: group(one) },
  who2: { w: 2.6, items: group(two) },
  was: { w: 2, items: desk(flat(PROG.x, PROG.y, PROG.s)).main.map((s) => s.replace('class="surf"', 'class="gone"')) },
  prog: { w: 2.4, items: group(desk(flat(PROG.x, PROG.y, PROG.s))) },
  bubble: { w: 2.4, items: [bubble, q.el(q.poly([[x + 30, y + 162], [X - 30, y + 162]]), { w: 1.1 })] },
  signs: { w: 2.6, items: sign },
});
