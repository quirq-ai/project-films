// line: one wire from the asking to the doing. A command hangs from it on a paper slip, as bills
// once did in a shop. In the middle stands a gantry: its bell is the event, rung just before a
// command runs; under the bell is an empty bay; the mod is the small machine that is put there,
// with an eye, its works, and one arm. Nothing here is in the five layers but construction, the
// rest is keyed so that the scenes can build it up on their words.
//
//   node assets/plates/src/line.mjs

import { P, r1, line, path_, rect, circle, hatch, hatchCircle, mono, centreLine, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { filled, solid, post, foot, wheel, gear, bell, block, padlock, PAPER, SHEET } from "./parts.mjs";
import { CX, WIRE, G, ENDS, LEGS, LINTEL, DECK, BAY, BOX, AXLE, ARM, LATCH, L, R, BW, BH, DX, DY, LANE } from "./line-geo.mjs";

const K = {};
const add = (key, w, items) => { K[key] = { w, items }; };

// ---------------------------------------------------------------- the ground
add("ground", 2.2, [line(-52, G, 1652, G)]);
let t = "";
for (let x = -44; x < 1640; x += 13) t += `M${P(x + 8, G + 2)}L${P(x, G + 10)}`;
add("groundd", 1, [path_(t)]);

// ---------------------------------------------------------------- the wire and its two ends
const ends = ENDS.map((x) => ({ p: post(x, WIRE + 24, G - 20, 18, 30), f: foot(x, G, 48, 16), w: wheel(x, WIRE, 26) }));
add("ends", 2.2, ends.flatMap((e) => [...e.p.back, ...e.p.main, ...e.f.main]));
add("endsd", 1.1, ends.flatMap((e) => [...e.p.det, ...e.f.det]));
add("wire", 2.6, [line(ENDS[0], WIRE, ENDS[1], WIRE)]);
add("wheels", 2.3, ends.flatMap((e) => e.w.main));
add("wheelsd", 1.2, ends.flatMap((e) => [...e.w.det, ...e.w.hub]));

// ---------------------------------------------------------------- the gantry: legs, deck, lintel, bell
const legs = LEGS.map((x) => ({ p: post(x, LINTEL[1], G - 24, 24, 32), f: foot(x, G, 66, 20) }));
add("legs", 2.3, legs.flatMap((e) => [...e.p.back, ...e.p.main, ...e.f.main]));
add("legsd", 1.1, legs.flatMap((e) => [...e.p.det, ...e.f.det]));
const [bx, by, bw, bh] = BAY;
add("deck", 2.3, [
  filled(rect(LEGS[0] - 26, DECK[0], LEGS[1] - LEGS[0] + 52, DECK[1] - DECK[0], 2), SHEET),
  filled(rect(LEGS[0] - 22, LINTEL[0], LEGS[1] - LEGS[0] + 44, LINTEL[1] - LINTEL[0], 2), SHEET),
]);
add("deckd", 1.1, [
  hatch(LEGS[0] - 24, DECK[0] + 8, LEGS[1] - LEGS[0] + 48, DECK[1] - DECK[0] - 9, 8),
  hatch(LEGS[0] - 20, LINTEL[0] + 8, LEGS[1] - LEGS[0] + 40, LINTEL[1] - LINTEL[0] - 9, 8),
  path_(`M${P(LEGS[0] + 12, DECK[1])}L${P(LEGS[0] + 12, DECK[1] + 16)}Q${P(LEGS[0] + 14, DECK[1] + 2)} ${P(LEGS[0] + 30, DECK[1])}`),
  path_(`M${P(LEGS[1] - 12, DECK[1])}L${P(LEGS[1] - 12, DECK[1] + 16)}Q${P(LEGS[1] - 14, DECK[1] + 2)} ${P(LEGS[1] - 30, DECK[1])}`),
]);
// the cote: two uprights and a small roof; the bell hangs inside
const top = LINTEL[0];
add("cote", 2.2, [
  path_(`M${P(CX - 34, top)}V${top - 42}M${P(CX + 34, top)}V${top - 42}`),
  filled(path_(`M${P(CX - 48, top - 42)}L${P(CX, top - 64)}L${P(CX + 48, top - 42)}Z`), SHEET),
]);
add("coted", 1.1, [hatch(CX - 4, top - 55, 34, 12, 5), path_(`M${P(CX - 34, top - 40)}H${CX + 34}`)]);
const b = bell(CX, top - 40, 27);
add("bell", 2, [...b.main, ...b.clapper]);
add("belld", 1, b.det);
// sound: three short arcs on each side
let ring = "";
for (const s of [-1, 1]) for (const r of [44, 58, 72]) ring += `M${P(CX + s * r * Math.cos(0.42), top - 26 - r * Math.sin(0.42))}A${r},${r} 0 0 ${s > 0 ? 1 : 0} ${P(CX + s * r * Math.cos(-0.36), top - 26 + r * Math.sin(0.36))}`;
add("ring", 2.2, [path_(ring)]);

// ---------------------------------------------------------------- the bay, empty
let dash = "";
const run = (x0, y0, x1, y1) => { const n = Math.round(Math.hypot(x1 - x0, y1 - y0) / 13); for (let i = 0; i < n; i++) dash += `M${P(x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * i) / n)}L${P(x0 + ((x1 - x0) * (i + 0.55)) / n, y0 + ((y1 - y0) * (i + 0.55)) / n)}`; };
const [mx, my, mw, mh] = BOX;
run(mx, my, mx + mw, my); run(mx + mw, my, mx + mw, my + mh); run(mx + mw, my + mh, mx, my + mh); run(mx, my + mh, mx, my);
add("bay", 1.8, [path_(dash)]);

// ---------------------------------------------------------------- the mod: a small machine
const eye = [mx + 46, my + 52], works = [mx + mw - 46, my + 52];
add("box", 2.4, [filled(rect(mx, my, mw, mh, 5), SHEET)]);
add("boxd", 1.1, [
  rect(mx + 6, my + 6, mw - 12, mh - 12, 3),
  hatch(mx + mw - 5.5, my + 8, 5, mh - 16, 4), hatch(mx + 8, my + mh - 5.5, mw - 16, 5, 5),
  ...[[12, 12], [mw - 12, 12], [12, mh - 12], [mw - 12, mh - 12]].map(([a, c]) => circle(mx + a, my + c, 2.2)),
]);
add("eye", 2.2, [filled(circle(eye[0], eye[1], 27), PAPER), circle(eye[0], eye[1], 19)]);
add("eyed", 1.1, [path_(`M${P(eye[0] - 11, eye[1] - 7)}A13,13 0 0 1 ${P(eye[0] + 1, eye[1] - 13)}`), circle(eye[0], eye[1], 23)]);
add("pupil", 1, [solid(circle(eye[0], eye[1], 8))]);
add("works", 2, [filled(circle(works[0], works[1], 27), PAPER)]);
add("gear", 1.5, [...gear(works[0], works[1], 20, 11, 0.36)]);
// ---------------------------------------------------------------- the arm. Closed it hangs; it turns about the axle.
const [ax, ay] = AXLE;
const tipY = ay + ARM;
add("arm", 2.5, [
  filled(path_(`M${P(ax - 9, ay - 30)}L${P(ax - 12, tipY - 20)}Q${P(ax - 12, tipY)} ${P(ax, tipY)}Q${P(ax + 12, tipY)} ${P(ax + 12, tipY - 20)}L${P(ax + 9, ay - 30)}Z`), SHEET),
]);
let bars = "";
for (let y = ay + 34; y < tipY - 22; y += 34) bars += `M${P(ax - 10.5, y + 12)}L${P(ax + 10.5, y)}V${r1(y + 15)}L${P(ax - 10.5, y + 27)}Z`;
add("bars", 0, [path_(bars).replace("/>", ' fill="currentColor" stroke="none"/>')]);
add("axle", 2.3, [filled(circle(ax, ay, 15), SHEET), solid(circle(ax, ay, 4.5))]);
add("latch", 2.2, [
  filled(rect(CX - 11, LATCH + 8, 22, G - LATCH - 30, 1)), filled(path_(`M${P(CX - 26, LATCH - 12)}V${LATCH + 2}Q${P(CX - 26, LATCH + 12)} ${P(CX - 14, LATCH + 12)}H${CX + 14}Q${P(CX + 26, LATCH + 12)} ${P(CX + 26, LATCH + 2)}V${LATCH - 12}`), SHEET),
  ...foot(CX, G, 54, 18).main,
]);
add("latchd", 1, [hatch(CX + 2, LATCH + 14, 8, G - LATCH - 44, 6), ...foot(CX, G, 54, 18).det]);
// broken: a crack across the mod's face
add("crack", 2.4, [path_(`M${P(mx + 92, my)}L${P(mx + 106, my + 24)}L${P(mx + 90, my + 46)}L${P(mx + 112, my + 70)}L${P(mx + 98, my + 92)}L${P(mx + 110, my + mh)}`)]);

// ---------------------------------------------------------------- eight lanes (frames 10 and 11)
const lane = (i) => LANE.y0 + i * LANE.step;
add("rod", 2.2, [filled(rect(CX - 5, AXLE[1], 10, lane(7) + 34 - AXLE[1], 4), SHEET)]);
for (let i = 0; i < 8; i++) {
  add(`flag${i + 1}`, 2.2, [filled(rect(CX - 15, lane(i) - 21, 14, 42, 3), SHEET), path_([0, 1, 2].map((j) => `M${P(CX - 14, lane(i) - 8 + j * 12)}L${P(CX - 2, lane(i) - 15 + j * 12)}`).join(""))]);
}

// ---------------------------------------------------------------- a padlock and its chain, for the team's copy
// The lock stands at the stack's left and its chain runs along the seam between two blocks, so
// that every word on the blocks can still be read.
const px = R - 52, py = G - 62;
let chain = "";
const way = [[px + 12, py - 34], [R - 4, G - BH - 6], [R + 10, G - BH], [R + BW, G - BH], [R + BW + DX, G - BH - DY]];
const lens = way.slice(1).map(([x, y], i) => Math.hypot(x - way[i][0], y - way[i][1])), total = lens.reduce((a, c) => a + c, 0);
const on = (u) => { let d = u * total, i = 0; while (i < lens.length - 1 && d > lens[i]) d -= lens[i++]; const f = d / lens[i], [x0, y0] = way[i], [x1, y1] = way[i + 1]; return [x0 + (x1 - x0) * f, y0 + (y1 - y0) * f, (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI]; };
const n = Math.round(total / 17);
for (let i = 0; i < n; i++) {
  const [x, y, deg] = on((i + 0.5) / n), a = (deg * Math.PI) / 180, w = i % 2 ? 5.5 : 11, h = i % 2 ? 2.2 : 5.4, dx = Math.cos(a) * w, dy = Math.sin(a) * w;
  chain += `M${P(x - dx, y - dy)}A${w},${h} ${r1(deg)} 1 0 ${P(x + dx, y + dy)}A${w},${h} ${r1(deg)} 1 0 ${P(x - dx, y - dy)}`;
}
add("chain", 2, [path_(chain)]);
const pl = padlock(px, py, 76);
add("lock", 2.6, [...pl.shackle, ...pl.body]);
add("lockd", 1.1, [...pl.det, ...pl.key]);

writePlate("line", "One wire from the asking to the doing, and a gantry in the middle", {
  con: [centreLine(CX, 118, CX, G + 8), centreLine(ENDS[0] + 40, WIRE - 12, LEGS[0] - 40, WIRE - 12, [10, 8]), centreLine(LEGS[1] + 40, WIRE - 12, ENDS[1] - 40, WIRE - 12, [10, 8])],
});
appendKeyed("line", K);
console.log(Object.keys(K).join(" "));
