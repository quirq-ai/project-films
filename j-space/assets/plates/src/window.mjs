// window: A LIT WINDOW, ITS BLIND DRAWN. Nothing is inside it on purpose: the film says that nobody
// knows, so the drawing must not answer.
//
//   node assets/plates/src/window.mjs

import { Q, line, rect, path_, hatch, rand, writePlate, join, M, O, solid, box } from "./sc.mjs";
import { WALL, OPEN, BLIND } from "./window-geo.mjs";

const main = [], det = [], W = WALL, P = OPEN, B = BLIND;
// ------------------------------------------------------------------ the wall, in courses
const C = 10, ch = W.h / C;
main.push(solid(box(W.x, W.y, W.w, W.h), "solid sheet"));
const clear = (x, y, yy) => x > P.x - 46 && x < P.x + P.w + 46 && yy > P.y - 74 && y < P.y + P.h + 40;
const joints = [], courses = [];
for (let i = 0; i <= C; i++) {
  const y = W.y + i * ch;
  // each course ends a little short or long, as a wall does that goes on
  const a = W.x + (i % C ? 4 + 22 * rand(i, 3) : 0), b = W.x + W.w - (i % C ? 4 + 22 * rand(i, 5) : 0);
  if (clear(P.x + 20, y - 1, y + 1)) courses.push(M(a, y, P.x - 34, y), M(P.x + P.w + 34, y, b, y));
  else courses.push(M(a, y, b, y));
  if (i === C) continue;
  for (let j = 0; j < 7; j++) {
    const x = W.x + 40 + j * 88 + (i % 2) * 44 + 10 * (rand(i * 9 + j, 11) - 0.5);
    if (x < W.x + W.w - 20 && !(x > P.x - 50 && x < P.x + P.w + 50 && y + ch > P.y - 70 && y < P.y + P.h + 36)) joints.push(M(x, y, x, y + ch));
  }
}
main.push(join(courses), join(joints));
// tool marks, on a few of the stones
for (let i = 0; i < C; i++) for (const s of [0, 1]) {
  const x = s ? (i % 2 ? 1104 : 1127) : (i % 2 ? 650 + 16 * rand(i, 22) : 685), y = W.y + i * ch + 14 + 16 * rand(i, 23 + s);
  if (rand(i, 31 + s) < 0.75) det.push(join(Array.from({ length: 4 }, (_, k) => M(x + k * 7, y + 12 + k * 1.5, x + 9 + k * 7, y + k * 1.5))));
}
// ------------------------------------------------------------------ the opening
// a flat arch of seven stones
const top = P.y - 66, up = (t) => P.x - 40 + t * (P.w + 80), dn = (t) => P.x - 6 + t * (P.w + 12);
main.push(solid(`M${Q(up(0), top)}L${Q(up(1), top)}L${Q(dn(1), P.y)}L${Q(dn(0), P.y)}Z`, "solid sheet"));
main.push(path_(`M${Q(up(0), top)}L${Q(up(1), top)}L${Q(dn(1), P.y)}L${Q(dn(0), P.y)}Z`));
main.push(join(Array.from({ length: 6 }, (_, i) => M(up((i + 1) / 7), top, dn((i + 1) / 7), P.y))));
// jambs and the sill
main.push(rect(P.x - 34, P.y, 28, P.h), rect(P.x + P.w + 6, P.y, 28, P.h));
det.push(hatch(P.x - 34, P.y, 28, P.h, 9, -50), hatch(P.x + P.w + 6, P.y, 28, P.h, 9, 50));
main.push(solid(box(P.x - 56, P.y + P.h, P.w + 112, 26), "solid sheet"), rect(P.x - 56, P.y + P.h, P.w + 112, 26, 1));
det.push(line(P.x - 56, P.y + P.h + 8, P.x + P.w + 56, P.y + P.h + 8), hatch(P.x - 44, P.y + P.h + 26, P.w + 88, 12, 6, -50));
// the light behind the cloth, and the thin line of it that gets out round the edges
main.push(solid(box(B.x + 6, B.y + 9, B.w - 12, B.h - 9), "cloth"));
main.push(solid(`${box(P.x + 12, P.y + 12, 14, P.h - 24)}${box(P.x + P.w - 26, P.y + 12, 14, P.h - 24)}${box(P.x + 26, B.y + B.h + 9, P.w - 52, P.y + P.h - 12 - B.y - B.h - 9)}`, "edge"));
// the frame
main.push(rect(P.x, P.y, P.w, P.h), rect(P.x + 12, P.y + 12, P.w - 24, P.h - 24));
det.push(join([M(P.x, P.y, P.x + 12, P.y + 12), M(P.x + P.w, P.y, P.x + P.w - 12, P.y + 12), M(P.x, P.y + P.h, P.x + 12, P.y + P.h - 12), M(P.x + P.w, P.y + P.h, P.x + P.w - 12, P.y + P.h - 12)]));
// ------------------------------------------------------------------ the blind
main.push(solid(box(B.x, B.y - 4, B.w, 13)), rect(B.x, B.y - 4, B.w, 13, 5)); // its roller
main.push(path_(`M${Q(B.x + 6, B.y + 9)}V${B.y + B.h - 90}M${Q(B.x + B.w - 6, B.y + 9)}V${B.y + B.h - 90}`));
main.push(solid(box(B.x + 3, B.y + B.h, B.w - 6, 9)), rect(B.x + 3, B.y + B.h, B.w - 6, 9, 3)); // the bar in its hem
// the fall of the cloth: long, faint folds
for (const [t, a, b] of [[0.1, 0.04, 0.96], [0.16, 0.3, 0.98], [0.37, 0.08, 0.5], [0.62, 0.5, 0.97], [0.85, 0.06, 0.7], [0.91, 0.2, 0.97]]) {
  const x = B.x + B.w * t, y0 = B.y + 12 + (B.h - 12) * a, y1 = B.y + 12 + (B.h - 12) * b;
  det.push(path_(`M${Q(x, y0)}Q${Q(x + 4, (y0 + y1) / 2)} ${Q(x - 1, y1)}`));
}
det.push(line(B.x + 6, B.y + B.h - 16, B.x + B.w - 6, B.y + B.h - 16));
// the pull: a cord and a ring
det.push(line(910, B.y + B.h + 9, 910, B.y + B.h + 15));
main.push(path_(O(910, B.y + B.h + 20, 5)));
writePlate("window", "A lit window, its blind drawn", { con: [], main, det, acc: [], lbl: [] });
