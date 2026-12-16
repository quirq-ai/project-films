// wall: TWO METERS ON ONE WALL. A pipe runs along a wall past two places for a meter. The left
// one has its meter, and it runs: what AI uses. The right one is a bare mount: the bracket, two
// open unions and the clean patch of board where nobody has ever hung anything. Frame 15 hangs
// the second meter there (keyed "m2").
//
//   node assets/plates/src/wall.mjs
//
// The moving parts (the words in the pipe, the figures, the hands, the disc) belong to the scenes:
// src/scenes/_wall.mjs.

import { P, circle, line, rect, path_, mono, rand, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { M1, M2, R, FACE, PIPE, NECK, BOARD, JOINTS, REG, CENT, DIAL, DISC } from "./wall-geo.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const rad = (a) => (a * Math.PI) / 180;
const on = (cx, cy, r, a) => [cx + r * Math.cos(rad(a)), cy + r * Math.sin(rad(a))];
const arc = (cx, cy, r, a0, a1) => {
  const [x0, y0] = on(cx, cy, r, a0), [x1, y1] = on(cx, cy, r, a1);
  return path_(`M${P(x0, y0)}A${r},${r} 0 ${Math.abs(a1 - a0) > 180 ? 1 : 0} ${a1 > a0 ? 1 : 0} ${P(x1, y1)}`);
};
/** Short strokes across a ring, from angle a0 to a1; `swell` makes them longest in the middle. */
const radial = (cx, cy, r0, r1, a0, a1, step, swell = false) => {
  let d = "";
  for (let a = a0; a <= a1 + 1e-6; a += step) {
    const k = swell ? Math.sin(((a - a0) / (a1 - a0)) * Math.PI) : 1;
    const [x0, y0] = on(cx, cy, r0, a), [x1, y1] = on(cx, cy, r0 + (r1 - r0) * Math.max(0.12, k), a);
    d += `M${P(x0, y0)}L${P(x1, y1)}`;
  }
  return path_(d);
};
const screw = (x, y, r = 7.5, a = 35) => { const [x0, y0] = on(x, y, r - 1.5, a), [x1, y1] = on(x, y, r - 1.5, a + 180); return circle(x, y, r) + line(x0, y0, x1, y1); };
const solid = (s) => s.replace(/<(circle|rect|path)/g, '<$1 class="solid"');

// ---------------------------------------------------------------- the two boards
const board = (m, seed) => {
  const x = m.x - BOARD.w / 2, { y, w, h } = BOARD;
  main.push(rect(x, y, w, h, 14));
  det.push(rect(x + 9, y + 9, w - 18, h - 18, 8));
  for (const [a, b, t] of [[28, 28, 20], [w - 28, 28, 70], [28, h - 78, 115], [w - 28, h - 78, 45]]) det.push(screw(x + a, y + b, 7.5, t));
  // the grain, left out where a meter hangs and where the pipe runs
  let d = "";
  const keep = (px, py) => Math.hypot(px - m.x, py - m.y) > R + 13 && (py < PIPE.a - 9 || py > PIPE.b + 9) &&
    [[28, 28], [w - 28, 28], [28, h - 78], [w - 28, h - 78]].every(([a, b]) => Math.hypot(px - x - a, py - y - b) > 15) &&
    !(Math.abs(Math.abs(px - m.x) - NECK) < 32 && py > m.y + 60);
  for (let i = 0; i < 25; i++) {
    const gx = x + 20 + i * ((w - 40) / 24), ph = rand(i, seed) * 6.3, am = 1.6 + 2.6 * rand(i, seed + 5);
    let pen = false;
    for (let gy = y + 17; gy <= y + h - 17; gy += 7) {
      const px = gx + am * Math.sin(gy / 46 + ph) + am * 0.5 * Math.sin(gy / 17 + ph * 2);
      if (!keep(px, gy) || px < x + 14 || px > x + w - 14) { pen = false; continue; }
      d += `${pen ? "L" : "M"}${P(px, gy)}`;
      pen = true;
    }
  }
  return path_(d.replace(/M[^ML]+(?=M|$)/g, ""));
};
const grain1 = board(M1, 3), grain2 = board(M2, 8);

// ---------------------------------------------------------------- the pipe
main.push(line(PIPE.x0, PIPE.a, PIPE.x1, PIPE.a), line(PIPE.x0, PIPE.b, PIPE.x1, PIPE.b));
const joints = [];
for (const [x, w] of JOINTS) {
  const tee = w > 20, t = tee ? PIPE.a - 10 : PIPE.a - 6, b = PIPE.b + 6;
  joints.push(solid(rect(x - w, t, 2 * w, b - t, 5)));
  joints.push(line(x - w + 7, t + 2, x - w + 7, b - 2), line(x + w - 7, t + 2, x + w - 7, b - 2));
  det.push(line(x - w + 11, b - 6, x + w - 11, b - 6), line(x - w + 11, b - 10, x + w - 13, b - 10));
}

// ---------------------------------------------------------------- a union: the nut and neck that join a meter to the pipe
const union = (x, top) => [solid(rect(x - 12, top, 24, PIPE.a - 10 - top)), solid(rect(x - 20, PIPE.a - 33, 40, 19, 4)), line(x - 7, PIPE.a - 32, x - 7, PIPE.a - 15), line(x + 7, PIPE.a - 32, x + 7, PIPE.a - 15)];

// ---------------------------------------------------------------- a meter: its case, glass and face
const meter = (m) => {
  const { x, y } = m, M = [], D = [];
  const dip = Math.sqrt(R * R - NECK * NECK);
  M.push(...union(x - NECK, y + dip - 8), ...union(x + NECK, y + dip - 8));
  M.push(solid(circle(x, y, R)), circle(x, y, FACE).replace("<circle", '<circle class="dial"'));
  D.push(circle(x, y, R - 7), circle(x, y, FACE + 6));
  for (let i = 0; i < 12; i++) { const [a, b] = on(x, y, (R - 7 + FACE + 6) / 2, 15 + i * 30); D.push(circle(a, b, 3.4)); }
  D.push(radial(x, y, R - 6, R, 8, 118, 2.2)); // the rim turns away from the light
  D.push(radial(x, y, R + 3, R + 15, 14, 112, 2.6, true)); // and throws a shadow on the board
  D.push(arc(x, y, FACE - 9, 168, 199), arc(x, y, FACE - 17, 172, 188)); // the glass
  D.push(arc(x, y, FACE - 9, 24, 44));
  return { M, D };
};
const face1 = () => {
  const { x, y } = M1, M = [], D = [];
  const { x: rx, y: ry, w, h } = REG;
  M.push(rect(x + rx - 7, y + ry - 7, 6 * w + 14, h + 14, 7));
  D.push(rect(x + rx - 2, y + ry - 2, 6 * w + 4, h + 4, 3));
  for (let i = 1; i < 6; i++) D.push(line(x + rx + i * w, y + ry, x + rx + i * w, y + ry + h));
  M.push(rect(x + CENT.x, y + CENT.y, CENT.w, CENT.h, 6));
  for (const s of [-1, 1]) {
    const cx = x + s * DIAL.x, cy = y + DIAL.y, r = DIAL.r;
    M.push(circle(cx, cy, r));
    let d = "";
    for (let i = 0; i < 10; i++) { const [a, b] = on(cx, cy, r, i * 36 - 90), [c, e] = on(cx, cy, r - (i % 5 ? 7 : 11), i * 36 - 90); d += `M${P(a, b)}L${P(c, e)}`; }
    D.push(path_(d));
  }
  const { x: dx, y: dy, w: dw, h: dh } = DISC;
  M.push(rect(x + dx, y + dy, dw, dh, dh / 2));
  return { M, D };
};

const m1 = meter(M1), f1 = face1(), m2 = meter(M2);

// ---------------------------------------------------------------- the empty place: the accent
const ring = [];
for (let i = 0; i < 46; i++) ring.push(arc(M2.x, M2.y, R, i * (360 / 46) - 90, i * (360 / 46) - 90 + 4.6));
const stub = (x) => {
  const top = PIPE.a - 46, o = [solid(rect(x - 12, top, 24, PIPE.a - 10 - top)), `<ellipse class="solid" cx="${x}" cy="${top}" rx="12" ry="4.6"/>`];
  let d = "";
  for (let i = 0; i < 4; i++) d += `M${P(x - 14, top + 9 + i * 5.4)}Q${P(x, top + 14 + i * 5.4)} ${P(x + 14, top + 9 + i * 5.4)}`;
  return [...o, path_(d)];
};
// the bracket that waits for a case: a bar with two slots and a hook
const bracket = () => {
  const { x, y } = M2;
  return [rect(x - 74, y - 13, 148, 26, 6), rect(x - 58, y - 4, 26, 8, 4), rect(x + 32, y - 4, 26, 8, 4), circle(x, y, 6.5), path_(`M${P(x - 9, y - 13)}V${y - 30}H${x + 9}V${y - 13}`), screw(x - 45, y - 58, 6, 20), screw(x + 45, y - 58, 6, 80), screw(x - 45, y + 58, 6, 130), screw(x + 45, y + 58, 6, 60)];
};

writePlate("wall", "Two meters on one wall: one runs, and one place is empty", { con, main, det, acc, lbl });
appendKeyed("wall", {
  grain: { w: 0.9, items: [grain1, grain2] },
  joints: { w: 2.2, items: joints },
  m1: { w: 2.6, items: m1.M },
  m1d: { w: 1.3, items: [...m1.D, ...f1.D] },
  f1: { w: 2, items: f1.M },
  stubs: { w: 2.2, items: [...stub(M2.x - NECK), ...stub(M2.x + NECK)] },
  bracket: { w: 1.6, items: bracket() },
  ring: { w: 3.4, items: ring },
  m2: { w: 3, items: m2.M },
  m2d: { w: 1.4, items: m2.D },
});
