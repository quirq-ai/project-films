// shore: THE BOARD ON THE QUAY. Three rows and nothing else: it can only say how the lighthouse
// is now. The lighthouse itself is small on the horizon. The tin plates that hang in the rows are
// the scene's (frames 12 and 13).
//
//   node assets/plates/src/shore.mjs

import { Sheet, writeSheet, hatch, arc, ell, bez, circ } from "./engrave.mjs";
import { rand } from "./lib.mjs";
import { tower, rocks, BOARD } from "./tower-geo.mjs";

const sh = new Sheet(), { x, y, w, h, quay } = BOARD, HZ = 648, X0 = 452, X1 = 1744;

// the sea, from the horizon to the quay: strokes that open out as they come nearer
sh.add("con", [[[X0, HZ], [X1, HZ]]], 1.5);
const sea = [];
for (let j = 0; j < 9; j++) {
  const Y = HZ + 9 + j * 5 + j * j * 1.25, len = 16 + j * 13, gap = 30 + j * 15;
  for (let X = X0 + 70 * rand(j, 2); X < X1 - len; X += len + gap * (0.6 + 1.1 * rand(Math.round(X), j + 3))) {
    const L = len * (0.5 + 0.8 * rand(Math.round(X) + 7, j)), b = 1.2 + j * 0.42;
    sea.push(bez([X, Y], [X + L * 0.3, Y - b], [X + L * 0.6, Y + b], [Math.min(X1, X + L), Y], 6));
  }
}
sh.add("det", sea);

// the lighthouse, far out
tower(sh, { x: 1566, y: HZ - 10, s: 0.27, cut: false, fine: false });
rocks(sh, 1486, 1650, HZ + 4, 26, 5);
// two gulls
for (const [a, b, q] of [[1388, 264, 1], [1446, 222, 0.7]]) sh.add("det", [[...bez([a - 26 * q, b - 7 * q], [a - 17 * q, b - 15 * q], [a - 7 * q, b - 11 * q], [a, b], 8)], [...bez([a, b], [a + 7 * q, b - 12 * q], [a + 18 * q, b - 15 * q], [a + 27 * q, b - 5 * q], 8)]], 1.9);

// the quay: a coping stone, then courses
const top = [[X0, quay], [X1, quay], [X1, quay + 16], [X0, quay + 16]];
sh.face([[X0, quay], [X1, quay], [X1, 856], [X0, 856]]);
sh.add("main", [[[X0, quay], [X1, quay]], [[X0, quay + 16], [X1, quay + 16]]], 2.2);
const course = [];
for (let i = 0; X0 + 30 + i * 112 < X1; i++) course.push([[X0 + 30 + i * 112, quay + 1], [X0 + 30 + i * 112, quay + 15]]);
for (let j = 0; j < 2; j++) {
  const Y = quay + 16 + j * 27;
  course.push([[X0, Y + 27], [X1 - j * 90, Y + 27]]);
  for (let X = X0 + (j ? 36 : 88); X < X1 - j * 90; X += 104) course.push([[X, Y], [X, Y + 27]]);
}
sh.add("det", course);
sh.add("det", hatch([[X0, quay + 16], [X1, quay + 16], [X1, quay + 22], [X0, quay + 22]], 6, -60));

// a bollard with its rope
const bx = 1430, by = quay, rope = (k) => ell(bx, by - 25 - k * 6, 25, 5.4, 0.08, Math.PI - 0.08, 3);
const bol = [[bx - 20, by], [bx - 17, by - 46], [bx - 27, by - 52], ...arc(bx, by - 54, 27, Math.PI, Math.PI * 2, 4), [bx + 27, by - 52], [bx + 17, by - 46], [bx + 20, by]];
sh.face(bol); sh.stroke("main", bol, true);
sh.add("det", [0, 1, 2].map(rope));
sh.add("det", hatch([[bx + 5, by], [bx + 5, by - 46], [bx + 17, by - 46], [bx + 20, by]], 4, -60));
sh.add("main", [bez([bx + 25, by - 25], [bx + 92, by - 2], [bx + 170, by - 9], [bx + 262, by - 3], 16)], 1.9);

// the board: two posts, the body, the little roof that keeps the rain off it
for (const px of [x + 58, x + w - 84]) {
  const q = [[px, 150], [px + 26, 150], [px + 26, quay], [px, quay]];
  sh.face(q); sh.stroke("main", q, true);
  sh.add("det", [6, 12.5, 20].map((k, i) => [[px + k, y + h + 6 + i * 5], [px + k + (i - 1) * 1.6, quay - 4 - i * 9]]));
  const foot = [[px - 14, quay - 20], [px + 40, quay - 20], [px + 40, quay], [px - 14, quay]];
  sh.face(foot); sh.stroke("main", foot, true, 1.9);
}
const body = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
sh.face(body); sh.stroke("main", body, true, 3);
const inn = [[x + 15, y + 15], [x + w - 15, y + 15], [x + w - 15, y + h - 15], [x + 15, y + h - 15]];
sh.stroke("det", inn, true);
for (const [a, b] of [[0, 1], [1, 2], [2, 3], [3, 0]]) sh.add("det", [[body[a], inn[a]]]);
sh.add("det", hatch([[x, y + h - 15], [x + w, y + h - 15], [x + w, y + h], [x, y + h]], 6, -60));
for (const [a, b] of [[x + 8, y + 8], [x + w - 8, y + 8], [x + 8, y + h - 8], [x + w - 8, y + h - 8]]) sh.stroke("det", circ(a, b, 3, 2));
const roof = [[x - 34, y - 4], [x + w / 2, 112], [x + w + 34, y - 4], [x + w + 34, y + 10], [x - 34, y + 10]];
sh.face(roof); sh.stroke("main", roof, true);
sh.add("main", [[[x - 34, y - 4], [x + w + 34, y - 4]]], 1.9);
sh.add("det", hatch([[x - 12, y - 8], [x + w / 2, 119], [x + w + 12, y - 8]], 8.5, 90));
// the hooks a plate hangs from, two to a row, and a line between the rows
for (const Y of BOARD.rows) for (const X of [BOARD.slot.x + 46, BOARD.slot.x + BOARD.slot.w - 46]) sh.add("main", [[[X, Y - 47], [X, Y - 36], ...arc(X + 4, Y - 36, 4, Math.PI, Math.PI * 0.15, 1.5)]], 1.9);
sh.add("det", [0, 1].map((i) => (BOARD.rows[i] + BOARD.rows[i + 1]) / 2 + 2).map((Y) => [[x + 34, Y], [x + w - 34, Y]]));

writeSheet("shore", "A notice board on a quay, the lighthouse on the horizon", sh);
