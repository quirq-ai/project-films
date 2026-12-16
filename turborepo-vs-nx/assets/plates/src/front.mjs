// Plate "front": the price's workshop, close up. A door for the list, a window for the code.
// The two leaves of the shutter are keyed groups, so that they can open ("it also opens the code").
import { P, path_, rand, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { DESK, DOOR, FRONT, LIST, WIN } from "./front-geo.mjs";

const L = (d, w, cls = "") => `<path${cls ? ` class="${cls}"` : ""} stroke-width="${w}" d="${d}"/>`;
const box = (x, y, w, h) => `M${P(x, y)}h${w}v${h}h${-w}Z`;
const { x0, x1, eave, ridge, floor } = FRONT;
const fills = [], main = [], det = [], con = [];

// ---------------------------------------------------------------- chimney and roof
fills.push(L(box(636, 226, 56, 70), 2.4, "stone"), L(box(628, 216, 72, 12), 2.4, "stone"));
let brick = "";
for (let r = 0; r < 5; r++) { const y = 240 + r * 12; brick += `M${P(636, y)}h56`; for (let i = 0; i < 3; i++) brick += `M${P(646 + i * 18 + (r % 2) * 8, y)}v12`; }
det.push(L(brick, 1));
const roof = { a: [x0 - 34, eave], b: [x1 + 34, eave], c: [x1 - 14, ridge], d: [x0 + 14, ridge] };
fills.push(L(`M${P(...roof.d)}L${P(...roof.c)}L${P(...roof.b)}L${P(...roof.a)}Z`, 2.8, "roof"));
const rows = 7, rh = (eave - ridge) / rows;
for (let r = 1; r <= rows; r++) {
  const q = r / rows, y = ridge + r * rh, a = roof.d[0] + (roof.a[0] - roof.d[0]) * q, b = roof.c[0] + (roof.b[0] - roof.c[0]) * q, n = 30, s = (b - a) / n;
  let d = "", ribs = "";
  for (let i = 0; i < n; i++) {
    const x = a + s * (i + (r % 2) * 0.5) - (r % 2) * 0.5 * s;
    if (r < rows) d += `${i ? "" : `M${P(a, y)}`}q${P(s / 2, 12)} ${P(s, 0)}`;
    if (rand(i, r) > 0.35) ribs += `M${P(x + s * 0.5, y - rh + 10)}v${(6 + rand(i, r + 3) * 8).toFixed(1)}`;
    if (x > b - 230 && rand(i, r + 5) > 0.2) for (let j = 0; j < 4; j++) ribs += `M${P(x + 4 + j * 6, y - 3)}l3,${(-9 - rand(i + j, r) * 7).toFixed(1)}`;
  }
  if (d) det.push(L(d, 1.1));
  det.push(L(ribs, 0.9));
}
main.push(L(`M${P(x0 - 36, eave)}H${x1 + 36}v12H${x0 - 36}Z`, 2.4, "wall"));
// the name board
const board = [L(box(214, 326, 244, 84), 2.4, "board"), L(box(221, 333, 230, 70), 1), `<circle stroke-width="1.2" cx="229" cy="341" r="2.4"/><circle stroke-width="1.2" cx="443" cy="341" r="2.4"/><circle stroke-width="1.2" cx="229" cy="395" r="2.4"/><circle stroke-width="1.2" cx="443" cy="395" r="2.4"/>`];

// ---------------------------------------------------------------- the wall, in timber and plaster
const top = eave + 12;
fills.splice(0, 0, L(box(x0, top, x1 - x0, floor - top), 2.8, "wall"));
let under = "";
for (let x = x0 + 4; x < x1; x += 6.5) under += `M${P(x, top + 1)}v${(7 + rand(Math.round(x), 2) * 9).toFixed(1)}`;
det.push(L(under, 1));
const beams = [box(x0, top, 20, floor - top), box(x1 - 20, top, 20, floor - top), box(542, top, 20, floor - top)];
fills.push(...beams.map((d) => L(d, 1.8, "stone")));
let wood = "";
for (const bx of [x0, 542, x1 - 20]) for (let i = 0; i < 26; i++) wood += `M${P(bx + 4 + rand(i, bx) * 12, top + 8 + rand(i, bx + 1) * (floor - top - 50))}v${(10 + rand(i, bx + 2) * 30).toFixed(1)}`;
det.push(L(wood, 0.9));
// plaster
let specks = "";
for (let i = 0; i < 90; i++) {
  const x = x0 + 26 + rand(i, 11) * (x1 - x0 - 60), y = top + 20 + rand(i, 12) * (floor - top - 70);
  if ((x > DOOR.x - 24 && x < DOOR.x + DOOR.w + 20) || (x > WIN.x - 34 && x < WIN.x + WIN.w + 26 && y < WIN.y + WIN.h + 40) || (x > 536 && x < 566)) continue;
  specks += `M${P(x, y)}q${P(3 + rand(i, 13) * 4, -2)} ${P(7 + rand(i, 14) * 6, 0.5)}`;
}
det.push(L(specks, 0.9));
// the stones at the foot of the wall
let stones = "";
for (let r = 0; r < 2; r++) for (let x = 566 + (r ? 0 : 14), i = 0; x < x1 - 24; i++) { const w = 34 + rand(i, 30 + r) * 30, ww = Math.min(w, x1 - 22 - x), y = floor - 44 + r * 22; stones += `M${P(x + 5, y)}h${(ww - 8).toFixed(1)}q4,0 4,5v11q0,4 -4,4h${(-ww + 8).toFixed(1)}q-4,0 -4,-5v-11q0,-4 4,-4`; x += w + 2; }
det.push(L(stones, 1.2));
main.push(path_(`M108,${floor}H1120`));
let foot = "";
for (let i = 0; i < 60; i++) foot += `M${P(112 + i * 16.6 + rand(i, 40) * 6, floor + 5 + rand(i, 41) * 6)}h${(6 + rand(i, 42) * 12).toFixed(1)}`;
det.push(L(foot, 1));

// ---------------------------------------------------------------- the door
fills.push(L(box(DOOR.x - 14, DOOR.y - 14, DOOR.w + 28, DOOR.h + 14), 2.4, "stone"), L(box(DOOR.x, DOOR.y, DOOR.w, DOOR.h), 2.4, "door"));
let planks = "", grain = "";
for (let i = 1; i < 7; i++) planks += `M${P(DOOR.x + (DOOR.w * i) / 7, DOOR.y)}V${floor}`;
for (let i = 0; i < 60; i++) { const x = DOOR.x + 6 + rand(i, 50) * (DOOR.w - 12), y = DOOR.y + 8 + rand(i, 51) * (DOOR.h - 50); grain += `M${P(x, y)}q${P(1.6, 12)} 0,${(16 + rand(i, 52) * 24).toFixed(1)}`; }
det.push(L(planks, 1.2), L(grain, 0.8));
for (const y of [DOOR.y + 20, floor - 46]) fills.push(L(`M${P(DOOR.x - 4, y)}h${DOOR.w * 0.72}q16,0 22,8q-6,8 -22,8h${-DOOR.w * 0.72}Z`, 1.6, "iron"));
fills.push(`<circle class="wall" stroke-width="2" cx="${DOOR.x + DOOR.w - 14}" cy="${DOOR.y + 262}" r="8"/>`);
// the list, nailed to it
const list = [L(`M${P(LIST.x, LIST.y)}h${LIST.w}v${LIST.h - 18}q-5,14 -18,18h${-LIST.w + 18}Z`, 2, "pap"), L(`M${P(LIST.x + LIST.w, LIST.y + LIST.h - 18)}q-13,0 -18,18`, 1.4), `<circle class="iron" stroke-width="1.2" cx="${LIST.x + LIST.w / 2}" cy="${LIST.y + 9}" r="3.6"/>`];

// ---------------------------------------------------------------- the window, with the bench inside
fills.push(L(box(WIN.x - 14, WIN.y - 14, WIN.w + 28, WIN.h + 28), 2.4, "stone"), L(box(WIN.x, WIN.y, WIN.w, WIN.h), 2, "room"));
fills.push(L(box(WIN.x - 26, WIN.y + WIN.h + 14, WIN.w + 52, 13), 2.2, "wall"));
let room = "";
for (let i = 0; i < 40; i++) { const x = WIN.x + 3 + (i * (WIN.w - 6)) / 40; room += `M${P(x, WIN.y + 2)}v${(4 + rand(i, 60) * 10).toFixed(1)}`; }
det.push(L(room, 0.9));
const bench = WIN.y + WIN.h - 62;
fills.push(L(box(WIN.x, bench, WIN.w, 14), 1.8, "stone"));
det.push(L(`M${P(WIN.x + 30, bench + 14)}V${WIN.y + WIN.h}M${P(WIN.x + 46, bench + 14)}V${WIN.y + WIN.h}M${P(WIN.x + WIN.w - 46, bench + 14)}V${WIN.y + WIN.h}M${P(WIN.x + WIN.w - 30, bench + 14)}V${WIN.y + WIN.h}M${P(WIN.x + 8, bench + 5)}h60M${P(WIN.x + 100, bench + 8)}h120M${P(WIN.x + 260, bench + 5)}h90`, 1));
// tools under the bench
fills.push(L(`M${P(WIN.x + 96, WIN.y + WIN.h - 10)}h54M${P(WIN.x + 112, WIN.y + WIN.h - 10)}v-14h22v14M${P(WIN.x + 104, WIN.y + WIN.h - 24)}h38v-8h-38Z`, 1.5), L(`M${P(WIN.x + 200, WIN.y + WIN.h - 4)}l58,-26M${P(WIN.x + 252, WIN.y + WIN.h - 36)}l14,6l-6,14l-14,-6Z`, 1.5), L(`M${P(WIN.x + 320, WIN.y + WIN.h - 12)}a15,15 0 1 1 0.1,0M${P(WIN.x + 320, WIN.y + WIN.h - 20)}a7,7 0 1 1 0.1,0`, 1.5));
// the code on the bench
fills.push(L(`M${P(DESK.x, DESK.y)}h${DESK.w - 20}l20,20v${DESK.h - 20}h${-DESK.w}Z`, 1.8, "pap"), L(`M${P(DESK.x + DESK.w - 20, DESK.y)}v20h20`, 1.4));

writePlate("front", "The price's workshop, close up: a list on the door, the code inside", { con, main: [...fills, ...main], det });
const leaf = (s) => {
  const w = WIN.w / 2, a = s < 0 ? WIN.x : WIN.x + w;
  let g = "", pl = "";
  for (let i = 1; i < 5; i++) pl += `M${P(a + (w * i) / 5, WIN.y)}v${WIN.h}`;
  for (let i = 0; i < 34; i++) g += `M${P(a + 6 + rand(i, 70 + s) * (w - 12), WIN.y + 8 + rand(i, 71 + s) * (WIN.h - 44))}q1.4,10 0,${(12 + rand(i, 72 + s) * 22).toFixed(1)}`;
  const [h0, h1] = s < 0 ? [a + 8, a + w - 14] : [a + w - 8, a + 14];
  const cx = a + w / 2, cy = WIN.y + WIN.h * 0.5;
  return [L(box(a, WIN.y, w, WIN.h), 2.4, "door"), L(pl, 1.2), L(g, 0.8), ...[26, WIN.h - 40].map((y) => L(box(a + 10, WIN.y + y, w - 20, 16), 1.5, "stone")), L(`M${P(h0, WIN.y + WIN.h - 40)}L${P(h1, WIN.y + 42)}`, 1.5), L(`M${P(cx, cy + 15)}q-18,-13 -12,-23q7,-8 12,2q5,-10 12,-2q6,10 -12,23Z`, 1.7, "hole")];
};
appendKeyed("front", { board: { w: 2, items: board }, list: { w: 1.8, items: list }, left: { w: 1.6, items: leaf(-1) }, right: { w: 1.6, items: leaf(1) } });
