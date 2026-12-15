// tally: TWO LISTS OF RESULTS. Above, Kafka's paper with its roll. Below, a plain sheet with a
// turned-down corner, which is any file outside Kafka. The scene writes the 27 results in both.
//
//   node assets/plates/src/tally.mjs

import { Sheet, writeSheet, view, hatch, spiral, circ } from "./engrave.mjs";
import { barrel } from "./world.mjs";
import { T, pt } from "./tally-geo.mjs";

const sh = new Sheet(), r = 40;
// Kafka's paper
{
  const p = view(T.ox, T.kafka, 1), q = (X, Y) => pt("kafka", X, Y);
  sh.add("det", hatch([p(-6, -9, 0), p(T.roll, -9, 0), p(T.roll, 0, 0), p(-6, 0, 0)], 9, -50));
  sh.face([q(-10, 0), q(T.roll, 0), q(T.roll, T.D), q(-10, T.D)]);
  sh.stroke("main", [q(T.roll, 0), q(-10, 0), q(-10, T.D), q(T.roll, T.D)]);
  const f = barrel(sh, p, T.roll, r, r, 0, T.D, { tone: 4 });
  sh.stroke("det", spiral(f.front[0], f.front[1], 13, 36, 5, 1, 4));
  sh.stroke("main", circ(f.front[0], f.front[1], 10, 3), false, 1.9);
}
// a plain file: two sheets, the top one with a corner turned down
{
  const p = view(T.ox, T.file, 1), q = (X, Y) => pt("file", X, Y), W = T.sheet, c = 34;
  sh.add("det", hatch([p(0, -14, 0), p(W, -14, 0), p(W, -6, 0), p(0, -6, 0)], 9, -50));
  const top = [q(-10, 0), q(W, 0), q(W, T.D - c), q(W - c, T.D), q(-10, T.D)];
  sh.face(top);
  sh.stroke("main", top, true);
  sh.stroke("main", [q(W, T.D - c), q(W - c, T.D - c), q(W - c, T.D)], false, 1.9);
  sh.add("det", hatch([q(W, T.D - c), q(W - c, T.D - c), q(W - c, T.D)], 5, -64));
  const low = [p(-6, -8, 0), p(W + 5, -8, 0), p(W + 5, T.D - c, 0)];
  sh.stroke("main", low, false, 1.9);
}
writeSheet("tally", "Two lists of results, in Kafka and in a plain file", sh);
