// house: THE HOUSE WITH ONE DOOR, in two plates. "rooms" is the house cut open: five rooms, one
// over another. In each of the first four a translator sits by the wall and its agent stands at the
// other end. The fifth is empty until frame 13. "front" is the wall in front of them, with the one
// door and a plate for each card. Both are in screen pixels, so the door never moves.
//
//   node assets/plates/src/house.mjs
//
// Keys in "rooms": shell, shelld, t0 to t4 (translators), a0 to a3 (agents), a4 and a4c (the calculator
// and its crank), fill4 (what they hide, for an empty fifth room), each with a "d" for its fine lines. Keys in "front": front, frontd, case, cased, way, p0 to p4. The leaf of the door is drawn
// by the scenes (src/scenes/_house.mjs), because it turns.

import { Sheet, writeSheet, hatch, circ } from "./engrave.mjs";
import { agent, translator, calculator, crank, rr } from "./figures.mjs";
import { rand } from "./lib.mjs";
import { FRONT, DOOR, PLATES, YS, ROOM, BOOTH, AGENT, BC, GROUND, room } from "./geo.mjs";

const rc = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];

// ---------------------------------------------------------------- the rooms
{
  const S = new Sheet();
  const { x0, x1, end } = ROOM;
  for (let i = 0; i < 5; i++) {
    const { top, floor } = room(i);
    // a picture rail, a skirting board, and the shade in the corners
    S.add("shelld", [[[x0, floor - 9], [x1, floor - 9]], [[x0, top + 5], [x1, top + 5]]], 0.9);
    S.add("shelld", hatch([[x1, top + 5], [x1, floor - 9], [x1 - 9, floor - 9], [x1 - 9, top + 5]], 4.6, 38), 0.8);
    translator(S, `t${i}`, BOOTH, floor, 1, { detail: `t${i}d` });
    if (i < 4) agent(S, `a${i}`, AGENT.x, floor - 314 * AGENT.s, AGENT.s, { kind: i, detail: `a${i}d` });
    else { calculator(S, "a4", BC.x, BC.y, BC.s, { detail: "a4d" }); crank(S, "a4c", BC.x, BC.y, BC.s); }
  }
  // the skirting board behind the fifth pair, for the frames in which that room is still empty
  { const y = room(4).floor - 9; S.add("fill4", [[[822, y], [938, y]], [[1682, y], [1787, y]]], 0.9); }
  for (let i = 0; i <= 5; i++) {
    const y = YS[i], a = i === 0 ? FRONT.x - 8 : x0, up = i === 0 ? 8 : 4, dn = i === 5 ? 0 : 5;
    S.stroke("shell", rc(a, y - up, end + (i === 0 ? 8 : 0) - a, up + dn), true, 2.2);
    S.add("shelld", hatch(rc(a + 1, y - up + 1, end - a - 2, up + dn - 2), 7, -45), 0.9);
  }
  S.stroke("shell", [[x1, YS[0] + 5], [x1, GROUND]], false, 2.2);
  S.stroke("shell", [[end, YS[0] + 5], [end, GROUND]], false, 2.2);
  for (let i = 0; i < 5; i++) S.add("shelld", hatch(rc(x1 + 1, YS[i] + 6, end - x1 - 2, 132), 7, -45), 0.9);
  // the street
  S.stroke("shell", [[FRONT.x, GROUND], [1830, GROUND]], false, 2.4);
  S.add("shelld", Array.from({ length: 78 }, (_, i) => [[812 + i * 13, GROUND + 3], [804 + i * 13, GROUND + 11 - (i % 3) * 1.6]]), 1);
  writeSheet("rooms", "The house cut open: a translator and an agent in each room", S, {});
}

// ---------------------------------------------------------------- the front
{
  const S = new Sheet();
  const { x, y, w } = FRONT, b = GROUND, r = x + w;
  // the corner stones, long and short
  const st = 26, n = Math.floor((b - y - 5) / st);
  for (let i = 0; i < n; i++) S.add("frontd", [[[x, y + 5 + (i + 1) * st], [x + (i % 2 ? 15 : 9), y + 5 + (i + 1) * st]], [[x + (i % 2 ? 9 : 15), y + 5 + i * st], [x + (i % 2 ? 9 : 15), y + 5 + (i + 1) * st]]], 1);
  // the cut edge: the wall is as thick as this
  S.stroke("front", [[x, y + 5], [x, b]], false, 2.4);
  S.stroke("front", [[r - 10, y + 5], [r - 10, b]], false, 1.8);
  S.stroke("front", [[r, y + 5], [r, b]], false, 2.4);
  S.add("frontd", hatch(rc(r - 9, y + 6, 8, b - y - 7), 5.5, -45), 1);
  // bricks, only here and there
  const inside = (a, c) => a > x + 18 && a + 20 < r - 12 && !PLATES.some((p) => a + 20 > p.x - 4 && a < p.x + p.w + 4 && c + 9 > p.y - 4 && c < p.y + p.h + 5) && !(a + 20 > DOOR.x - 20 && a < DOOR.x + DOOR.w + 20 && c > DOOR.y - 30);
  for (let row = 0; row < 73; row++) for (let c = 0; c < 8; c++) {
    const a = x + 18 + c * 21 + (row % 2 ? 10 : 0), t = y + 8 + row * 9;
    if (rand(row * 9 + c, 5) < 0.4 && inside(a, t)) S.add("frontd", [[[a, t], [a + 19, t]], [[a + 19, t], [a + 19, t + 8]]], 0.9);
  }
  // a plate for each card
  PLATES.forEach((p, i) => {
    S.face(rr(p.x, p.y, p.w, p.h, 5)); S.stroke(`p${i}`, rr(p.x, p.y, p.w, p.h, 5), true, 2);
    S.add(`p${i}`, [circ(p.x + 8, p.y + p.h / 2, 2, 1), circ(p.x + p.w - 8, p.y + p.h / 2, 2, 1)], 1.1);
    S.add(`p${i}`, [[[p.x + 3, p.y + p.h + 3.5], [p.x + p.w + 3, p.y + p.h + 3.5]], [[p.x + p.w + 3.5, p.y + 3], [p.x + p.w + 3.5, p.y + p.h + 3]]], 1);
  });
  // the door-case: two posts, a lintel, a step
  const d = DOOR;
  for (const px of [d.x - 13, d.x + d.w + 2]) { const q = rc(px, d.y - 2, 11, b - d.y - 12); S.face(q); S.stroke("case", q, true, 2.2); S.add("cased", [[[px + 4, d.y + 6], [px + 4, b - 22]], [[px + 7, d.y + 6], [px + 7, b - 22]]], 0.9); }
  const li = rc(d.x - 20, d.y - 18, d.w + 40, 15); S.face(li); S.stroke("case", li, true, 2.2);
  S.add("cased", [[[d.x - 18, d.y - 13], [d.x + d.w + 18, d.y - 13]]], 1);
  const sp = rc(d.x - 24, b - 14, d.w + 48, 14); S.face(sp); S.stroke("case", sp, true, 2.2);
  S.add("cased", hatch(rc(d.x - 22, b - 5, d.w + 44, 4), 4, 90), 0.9);
  // what shows when the leaf is open: dark, and a stair going up
  const wx = d.x, wy = d.y, ww = d.w, wh = d.h;
  S.add("way", hatch(rc(wx + 1, wy + 1, ww - 2, wh - 2), 4.2, -45), 1);
  S.add("way", hatch(rc(wx + 1, wy + 1, ww - 2, wh * 0.45), 4.2, 45), 1);
  const steps = 7;
  for (let i = steps - 1; i >= 0; i--) {
    const sx = wx + 10 + i * 13, sy = wy + wh - (i + 1) * 17, q = [[sx, wy + wh], [sx, sy], [wx + ww, sy], [wx + ww, wy + wh]];
    S.face(q);
    S.stroke("way", [[sx, i === 0 ? wy + wh : sy + 17], [sx, sy], [wx + ww, sy]], false, 1.5);
  }
  S.add("way", [0, 1, 2, 3, 4, 5, 6].map((i) => [[wx + 13 + i * 13, wy + wh - (i + 1) * 17 + 4], [wx + ww, wy + wh - (i + 1) * 17 + 4]]), 0.8);
  writeSheet("front", "The front of the house, with one door", S, {});
}
