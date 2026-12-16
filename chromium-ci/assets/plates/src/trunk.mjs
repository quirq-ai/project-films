// trunk: one travelling trunk, standing open like a book. "Trunk" is what Chromium called main for
// years, and a trunk is what you pack when things must travel together. The left half holds the
// code, the right half the rules. The sheets, the list, the tickets, the cards and every word are
// put in by src/scenes/_trunk.mjs, because they change; the plates are the furniture.
//
//   node assets/plates/src/trunk.mjs

import { P, circle, line, path_, rand, rect } from "./lib.mjs";
import { BACK, ROOMS, SHELF, TR, VL, VR } from "./trunk-geo.mjs";
import { M, cls, dots, many, write } from "./write.mjs";

/** One half: the shell, its binding and rivets, the walls going back, the lining. */
function half(X, out) {
  const { main, det } = out;
  const w = TR.half, y = TR.top, h = TR.bot - TR.top, x1 = X + w, y1 = TR.bot;
  // feet, behind the shell
  for (const fx of [X + 44, x1 - 44]) main.push(cls("pf", path_(`M${P(fx - 24, y1 - 4)}L${P(fx - 19, y1 + 12)}L${P(fx + 19, y1 + 12)}L${P(fx + 24, y1 - 4)}`)));
  main.push(cls("pf", rect(X, y, w, h, 15)));
  main.push(cls("bf", rect(X + 18, y + 18, w - 36, h - 36, 3)));
  const bx = X + BACK.x, bw = BACK.w, by = BACK.y0, bh = BACK.y1 - BACK.y0;
  main.push(cls("bk", rect(bx, by, bw, bh, 1)));
  // the corners of the room
  const ix = X + 18, iy = y + 18, ix1 = x1 - 18, iy1 = y1 - 18;
  det.push(many([[[ix, iy], [bx, by]], [[ix1, iy], [bx + bw, by]], [[ix, iy1], [bx, by + bh]], [[ix1, iy1], [bx + bw, by + bh]]]));
  // its walls, shaded: dark at the left and above, light at the right and below
  const wall = (n, a, b) => many(Array.from({ length: n - 1 }, (_, i) => { const t = (i + 1) / n; return [a(t), b(t)]; }));
  const L = (a, b, t) => a + (b - a) * t;
  det.push(wall(72, (t) => [ix + 1, L(iy, iy1, t)], (t) => [bx - 1, L(by, by + bh, t)]));
  det.push(wall(62, (t) => [L(ix, ix1, t), iy + 1], (t) => [L(bx, bx + bw, t), by - 1]));
  det.push(wall(24, (t) => [ix1 - 1, L(iy, iy1, t)], (t) => [bx + bw + 1, L(by, by + bh, t)]));
  det.push(wall(20, (t) => [L(ix, ix1, t), iy1 - 1], (t) => [L(bx, bx + bw, t), by + bh + 1]));
  // the binding and its rivets
  det.push(rect(X + 4.5, y + 4.5, w - 9, h - 9, 11.5));
  const riv = [], c = 11.2;
  for (let i = 1; i < 14; i++) riv.push([X + (w * i) / 14, y + c], [X + (w * i) / 14, y1 - c]);
  for (let i = 1; i < 16; i++) riv.push([X + c, y + (h * i) / 16], [x1 - c, y + (h * i) / 16]);
  const free = riv.filter(([a, b]) => !((a < X + 46 || a > x1 - 46) && (b < y + 46 || b > y1 - 46)));
  det.push(dots(free, 1.9));
  // brass corners
  for (const [sx, sy, cx, cy] of [[1, 1, X, y], [-1, 1, x1, y], [1, -1, X, y1], [-1, -1, x1, y1]]) {
    const q = (a, b) => P(cx + sx * a, cy + sy * b);
    main.push(cls("pf", path_(`M${q(-3, 42)}L${q(-3, 13)}Q${q(-3, -3)} ${q(13, -3)}L${q(42, -3)}Q${q(43, 9)} ${q(30, 14)}Q${q(17, 17)} ${q(14, 30)}Q${q(9, 43)} ${q(-3, 42)}Z`)));
    det.push(dots([[cx + sx * 8, cy + sy * 8], [cx + sx * 32, cy + sy * 5.5], [cx + sx * 5.5, cy + sy * 32]], 2.3));
    det.push(path_(`M${q(1, 36)}L${q(1, 14)}Q${q(1, 1)} ${q(14, 1)}L${q(36, 1)}`));
  }
  return { bx, bw, by, bh };
}

// ================================================================ the left half
{
  const out = { con: [], main: [], det: [] };
  // the handle, behind the shell
  out.main.push(cls("pf", path_("M147 22C148 -6 236 -6 237 22L226 22C225 5 159 5 158 22Z")));
  out.det.push(path_("M152 20C153 -1 231 -1 232 20"));
  const b = half(0, out);
  for (const x of [152, 232]) { out.main.push(cls("pf", rect(x - 13, 19, 26, 13, 3))); out.det.push(dots([[x - 6, 25.5], [x + 6, 25.5]], 1.7)); }
  // the lining: ticking stripes
  const stripes = [];
  for (let x = b.bx + 13.5; x < b.bx + b.bw - 4; x += 27) stripes.push([[x, b.by + 3], [x, b.by + b.bh - 2]], [[x + 4, b.by + 3], [x + 4, b.by + b.bh - 2]]);
  out.det.push(cls("lin", many(stripes)));
  // the lock at the outer side
  out.main.push(cls("pf", rect(-8, 214, 17, 52, 4)), circle(0.5, 233, 3.6), line(0.5, 236, 0.5, 247));
  // the hinge
  for (const y of [84, 222, 360]) { out.main.push(cls("pf", rect(381, y, 18, 46, 4))); out.det.push(many([[[382, y + 12], [398, y + 12]], [[382, y + 23], [398, y + 23]], [[382, y + 34], [398, y + 34]]])); }
  out.main.push(line(390, 40, 390, 84), line(390, 130, 390, 222), line(390, 268, 390, 360), line(390, 406, 390, 450));
  // the ground
  out.con.push(line(-48, 473, 396, 473), many([[[-20, 479], [118, 479]], [[150, 479], [380, 479]], [[30, 485], [290, 485]]]));
  write("trunk-l", "The left half of a travelling trunk, for the code", VL, out);
}

// ================================================================ the right half
{
  const out = { con: [], main: [], det: [] };
  const X = TR.rx, b = half(X, out);
  const fx0 = X + 18, fx1 = X + TR.half - 18;
  for (const { s } of Object.values(ROOMS)) {
    // the shelf: its top, going back, and its front
    out.main.push(cls("pf", path_(`M${P(fx0, s)}L${P(b.bx, s - 9)}L${P(b.bx + b.bw, s - 9)}L${P(fx1, s)}Z`)));
    out.main.push(cls("pf", rect(fx0, s, fx1 - fx0, SHELF)));
    out.det.push(many([[[fx0 + 6, s - 4], [fx1 - 8, s - 4]]]));
    // grain at both ends of the front, clear of the label
    const g = [];
    for (let i = 0; i < 4; i++) for (const [a, e] of [[fx0 + 5, fx0 + 46 - 9 * rand(i, s)], [fx1 - 46 + 9 * rand(i, s + 1), fx1 - 5]]) g.push([[a, s + 5 + i * 5.4], [e, s + 5 + i * 5.4]]);
    out.det.push(many(g));
    // its shadow on the wall below
    if (s + SHELF < BACK.y1 - 4) {
      const sh = [];
      for (let x = b.bx + 4; x < b.bx + b.bw - 2; x += 5) sh.push([[x, s + SHELF + 1.5], [x, s + SHELF + 6 + 3 * rand(x, 7)]]);
      out.det.push(cls("lin", many(sh)));
    }
  }
  // the hasp at the outer side
  out.main.push(cls("pf", rect(TR.w - 9, 210, 17, 60, 4)), circle(TR.w - 0.5, 226, 4), rect(TR.w - 4.5, 240, 8, 18, 2));
  out.con.push(line(396, 473, 828, 473), many([[[420, 479], [640, 479]], [[668, 479], [800, 479]], [[470, 485], [740, 485]]]));
  write("trunk-r", "The right half of the trunk, with three shelves for the rules", VR, out);
}
