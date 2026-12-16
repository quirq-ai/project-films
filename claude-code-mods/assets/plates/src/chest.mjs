// chest: the team's work as an iron-bound chest. Its hasp goes over a staple where a padlock
// should hang; in the film a paper tag hangs there instead. The lid is drawn in ten positions,
// each turned about its hinge at the back, so the scene can lift it without a trick.
//
//   node assets/plates/src/chest.mjs

import { P, r1, line, path_, rect, circle, ellipse, hatch, centreLine, dimLine, writePlate, rand } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { filled, solid, PAPER, SHEET } from "./parts.mjs";
import { X, W, YB, FOOT, G, DX, DY, DR, H, RIM, CX, STAPLE, STEPS, OPEN } from "./chest-geo.mjs";

const K = {};
const add = (key, w, items) => { K[key] = { w, items }; };
const poly = (pts) => path_("M" + pts.map(([a, b]) => P(a, b)).join("L") + "Z");
const pline = (pts) => path_("M" + pts.map(([a, b]) => P(a, b)).join("L"));

// ---------------------------------------------------------------- the ground and the body
add("ground", 2.2, [line(X - 96, G, X + W + DX + 72, G)]);
let t = "";
for (let x = X - 88; x < X + W + DX + 60; x += 13) t += `M${P(x + 8, G + 2)}L${P(x, G + 10)}`;
add("groundd", 1, [path_(t)]);

const straps = [X + 96, X + W - 96 - 52], SW = 52; // two iron straps, over the lid and down the front
const body = [
  filled(poly([[X + W, YB], [X + W + DX, YB - DY], [X + W + DX, FOOT - DY], [X + W, FOOT]]), PAPER), // the side
  filled(rect(X, YB, W, FOOT - YB), SHEET),
  ...[[X + 10, 76], [X + W - 86, 76]].map(([x, w]) => filled(rect(x, FOOT, w, G - FOOT, 2), SHEET)),
];
const boards = [YB + 66, YB + 130, YB + 194];
let grain = "";
for (let b = 0; b < 4; b++) for (let i = 0; i < 26; i++) {
  const x = X + 18 + rand(i, b) * (W - 130), y = (b ? boards[b - 1] : YB + 18) + 10 + rand(i + 40, b) * 44, l = 24 + rand(i + 80, b) * 64;
  if (y < FOOT - 20) grain += `M${P(x, y)}q${P(l / 2, rand(i, b + 9) > 0.5 ? 3 : -3)} ${P(l, 0)}`;
}
const side = [];
for (const y of boards) side.push(line(X + W, y, X + W + DX, y - DY));
let sh = "";
for (let i = 1; i < 12; i++) { const x = X + W + (i / 12) * DX, y = -(i / 12) * DY; sh += `M${P(x, YB + 6 + y)}V${r1(FOOT - 6 + y)}`; }
add("body", 2.6, body);
add("bodyw", 1.6, [...boards.map((y) => line(X, y, X + W, y)), ...side]);
add("bodyd", 1, [path_(grain), path_(sh), hatch(X + 2, FOOT - 22, W - 4, 20, 7)]);

// iron: straps, corners, a band along the top edge, the lock plate with its staple
const iron = [], rivets = [], ironh = [];
const plate = (x, y, w, h) => { iron.push(filled(rect(x, y, w, h, 3), PAPER)); ironh.push(hatch(x + w - 12, y + 3, 10, h - 6, 5)); };
iron.push(filled(rect(X - 3, YB, W + 6, 18, 2), PAPER)); ironh.push(hatch(X, YB + 10, W, 7, 6));
for (const x of straps) { plate(x, YB + 18, SW, FOOT - YB - 18); for (const y of [YB + 40, YB + 98, YB + 162, YB + 226]) rivets.push(circle(x + SW / 2, y, 6)); }
for (const s of [0, 1]) {
  const x = s ? X + W + 3 : X - 3, d = s ? -1 : 1;
  iron.push(filled(poly([[x, FOOT - 84], [x + 26 * d, FOOT - 84], [x + 26 * d, FOOT - 26], [x + 78 * d, FOOT - 26], [x + 78 * d, FOOT + 2], [x, FOOT + 2]]), PAPER));
  rivets.push(circle(x + 13 * d, FOOT - 66, 5), circle(x + 13 * d, FOOT - 12, 5), circle(x + 62 * d, FOOT - 12, 5));
}
add("iron", 2.2, iron);
add("irond", 1, [...ironh, ...rivets]);
add("lockplate", 2.2, [
  filled(path_(`M${P(CX - 56, YB + 4)}H${CX + 56}V${YB + 78}Q${P(CX + 56, YB + 104)} ${P(CX, YB + 112)}Q${P(CX - 56, YB + 104)} ${P(CX - 56, YB + 78)}Z`), PAPER),
]);
add("lockplated", 1, [path_(`M${P(CX - 48, YB + 12)}H${CX + 48}V${YB + 74}Q${P(CX + 48, YB + 96)} ${P(CX, YB + 103)}Q${P(CX - 48, YB + 96)} ${P(CX - 48, YB + 74)}Z`), ...[[-40, 22], [40, 22], [-36, 78], [36, 78]].map(([a, b]) => circle(CX + a, YB + b, 4))]);
add("staple", 2.6, [filled(path_(`M${P(CX - 15, STAPLE + 8)}V${STAPLE - 4}A15,15 0 0 1 ${P(CX + 15, STAPLE - 4)}V${STAPLE + 8}H${CX + 7}V${STAPLE - 4}A7,7 0 0 0 ${P(CX - 7, STAPLE - 4)}V${STAPLE + 8}Z`), SHEET)]);

// ---------------------------------------------------------------- the lid, in ten positions
const prof = (() => { // the lid's outline from the front edge over the top to the back edge: [z, h]
  const a = [[0, 0], [0, RIM]], n = 44;
  for (let i = 1; i < n; i++) { const f = (i / n) * Math.PI; a.push([(DR / 2) * (1 - Math.cos(f)), RIM + H * Math.sin(f)]); }
  return [...a, [DR, RIM], [DR, 0]];
})();
const turned = (deg) => {
  const q = (deg * Math.PI) / 180, c = Math.cos(q), s = Math.sin(q);
  return (z, h) => { const a = z - DR, a2 = a * c + h * s, b2 = -a * s + h * c, u = (DR + a2) / DR; return [u * DX, YB - b2 - u * DY]; };
};
function lid(deg) {
  const f = turned(deg), pts = prof.map(([z, h]) => f(z, h));
  let top = 0;
  pts.forEach((p, i) => { if (p[1] < pts[top][1]) top = i; });
  const at = (x, p) => [x + p[0], p[1]];
  const front = pts.slice(0, top + 1);
  const surf = [...front.map((p) => at(X, p)), ...front.slice().reverse().map((p) => at(X + W, p))];
  const cap = pts.map((p) => at(X + W, p));
  const main = [], mid = [], det = [];
  if (deg > 0) { // the dark inside: between the chest's edge and the lid's
    const d = [[X, YB], [X + W, YB], [X + W + DX, YB - DY], at(X + W, pts[0]), at(X, pts[0])];
    main.push(poly(d).replace("/>", ' class="dark"/>'));
  }
  main.push(filled(poly(cap), PAPER), filled(poly(surf), SHEET));
  // boards of the lid, the rim, the straps that go over it
  for (const i of [10, 17, 24]) if (i < top) mid.push(line(...at(X, pts[i]), ...at(X + W, pts[i])));
  const rimA = at(X, pts[1]), rimB = at(X + W, pts[1]);
  mid.push(line(...rimA, ...rimB), line(...rimB, ...at(X + W, pts[pts.length - 2])));
  for (const x of straps) {
    main.push(filled(poly([...front.map((p) => at(x, p)), ...front.slice().reverse().map((p) => at(x + SW, p))]), PAPER));
    for (const i of [1, 8, 15, 21]) if (i < top) { const p = pts[i], o = pts[Math.min(i + 1, top)]; det.push(ellipse(x + SW / 2 + p[0], (p[1] + o[1]) / 2 + (i === 1 ? 12 : 0), 6, i > 18 ? 2.4 : i > 12 ? 4 : 6)); }
    det.push(pline(front.map((p) => at(x + SW - 8, p))));
  }
  // the shade on the barrel gathers toward the top
  for (let i = 12; i < top; i += 1) { const p = pts[i], n = i > 18 ? 1 : 2; if (i % n === 0) det.push(line(X + p[0] + 4, p[1] + 2, X + p[0] + 90, p[1] + 2), line(X + W + p[0] - 90, p[1] + 2, X + W + p[0] - 4, p[1] + 2)); }
  let ch = "";
  for (let i = 2; i < pts.length - 2; i += 2) { const p = at(X + W, pts[i]), q = at(X + W, pts[pts.length - 1 - i]); if (p[0] < q[0] - 3) ch += `M${P(p[0] + 2, p[1] + 3)}L${P(q[0] - 2, q[1] + 3)}`; }
  det.push(path_(ch));
  // the hasp: a short strap on a pin at the lid's edge, with a slot for the staple
  const y = pts[0][1];
  const hasp = [filled(path_(`M${P(CX - 24, y - 26)}H${CX + 24}V${r1(y + 62)}Q${P(CX + 24, y + 76)} ${P(CX, y + 76)}Q${P(CX - 24, y + 76)} ${P(CX - 24, y + 62)}Z`), SHEET), filled(rect(CX - 9, y + 30, 18, 34, 8), PAPER), filled(rect(CX - 30, y - 12, 60, 12, 5), SHEET)];
  det.push(circle(CX, y - 19, 3.4));
  return { main, mid, det, hasp };
}
for (let i = 0; i < STEPS; i++) {
  const u = i / (STEPS - 1), l = lid(OPEN * (1 - (1 - u) ** 2.2));
  add(`lid${i}a`, 2.6, l.main); add(`lid${i}b`, 1.6, l.mid); add(`lid${i}d`, 1, l.det); add(`lid${i}h`, 2.4, l.hasp);
}

writePlate("chest", "The team's work, an iron-bound chest with no lock on its hasp", {
  con: [centreLine(CX, YB - 214, CX, G + 16), centreLine(X - 70, YB, X + W + DX + 70, YB), dimLine(X, G + 28, X + W, G + 28), line(X, G + 12, X, G + 40), line(X + W, G + 12, X + W, G + 40)],
});
appendKeyed("chest", K);
console.log(Object.keys(K).join(" "));
