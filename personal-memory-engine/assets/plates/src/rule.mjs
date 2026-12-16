// rule: THIRTY DAYS, THEN SEVEN. Two shelves with a card on each, and under them one wooden
// rule with a tick for every day. The upper shelf is as long as the rule the program keeps:
// thirty days of board, seven of lath, then nothing. The lower one just goes on.
//
//   node assets/plates/src/rule.mjs

import { circle, rect, path_, P, mono } from "./lib.mjs";
import { writeSheet, L, Z, many, solid, thin, shade } from "./sheet.mjs";
import { RULE, SHELF, dayX } from "./rule-geo.mjs";

const G = {};
const board = (y, x0, x1) => {
  const a = [solid(Z([x0, y], [x1, y], [x1, y + 12], [x0, y + 12]))], g = [];
  for (let x = x0 + 8; x < x1 - 34; x += 66) g.push([x, y + 4.4, x + 40, y + 4.4], [x + 24, y + 8.4, x + 58, y + 8.4]);
  return [a, [many(g)]];
};
const bracket = (x, y) => [Z([x - 3, y + 12], [x + 3, y + 12], [x + 3, y + 44], [x - 3, y + 44]), path_(`M${P(x + 3, y + 38)}q18,-4 22,-26`)];
const [c0] = SHELF.card, end = dayX(40);
{
  const y = SHELF.rows[0], [a, b] = board(y, c0 - 8, dayX(30));
  a.push(...bracket(c0 + 60, y), ...bracket(dayX(6), y), ...bracket(dayX(25), y));
  G.up = { w: 2.3, items: [a.join(""), thin(1.05, ...b)] };
  // seven days of lath, a dash for each
  const d = [];
  for (let i = 30; i < 37; i++) d.push([dayX(i) + 2, y, dayX(i + 1) - 4, y], [dayX(i) + 2, y + 12, dayX(i + 1) - 4, y + 12]);
  G.lath = { w: 1.8, items: [many(d)] };
}
{
  const y = SHELF.rows[1], [a, b] = board(y, c0 - 8, end);
  a.push(...bracket(c0 + 60, y), ...bracket(dayX(6), y), ...bracket(dayX(25), y));
  G.low = { w: 2.3, items: [a.join(""), thin(1.05, ...b)] };
}
// the rule
{
  const { y } = RULE, a = [solid(rect(dayX(0) - 14, y, end - dayX(0) + 22, 40, 3))], t = [];
  for (let d = 0; d <= 40; d++) t.push([dayX(d), y, dayX(d), y + (d % 10 === 0 ? 17 : d % 5 === 0 ? 12 : 7)]);
  G.rule = { w: 2.2, items: [a.join(""), thin(1.15, many(t))] };
}
writeSheet("rule", "Thirty days, then seven", {}, G);
