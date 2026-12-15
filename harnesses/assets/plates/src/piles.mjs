// The first letter of each of the ten harnesses, as a pile of pages, to scale (frame 06). One
// page is 3,000 bytes. The letter lies on top of each pile, with its postmark, its folds and its
// one blue line. Keyed parts for pile i: z<i> its
// face, p<i> the pages, from the table up; t<i> the sheet on
// top; s<i> your sentence. Drawn one to one (mount ONE).
import { P, circle, ellipse, line, path_, r1, rand, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { PILES as G, colX } from "./piles-geo.mjs";
import { PAGE, TEN } from "../../../src/scenes/_ten.mjs";

const OX = 160, OY = 40; // the mount ONE
/** One pile of `pages` at centre x, base y (screen pixels). Returns { pages, top, sent, yTop }. */
export function pile(cx, base, pages, { w = G.w, dx = G.dx, dy = G.dy, t = G.t, seed = 1, n = null } = {}) {
  const x0 = cx - (w + dx) / 2 - OX, b = base - OY, yT = b - pages * t;
  // the pile's silhouette, filled by the scene's CSS so that a pile hides what stands behind it
  const face = `<path class="face" d="M${P(x0, b)}L${P(x0 + w, b)}L${P(x0 + w + dx, b - dy)}L${P(x0 + w + dx, yT - dy)}L${P(x0 + dx, yT - dy)}L${P(x0, yT)}Z" stroke="none"/>`;
  const out = [];
  // the table edge, then one line for each page, front and side, a little uneven as paper is
  out.push(path_(`M${P(x0, b)}H${r1(x0 + w)}L${P(x0 + w + dx, b - dy)}`));
  for (let k = 1; k < pages - 0.02; k++) {
    const j = (rand(k, seed) - 0.5) * 3, y = b - k * t;
    out.push(path_(`M${P(x0 + j, y)}H${r1(x0 + w + j)}L${P(x0 + w + dx + j, y - dy)}`));
  }
  out.push(path_(`M${P(x0, b)}V${r1(yT)}M${P(x0 + w, b)}V${r1(yT)}M${P(x0 + w + dx, b - dy)}V${r1(yT - dy)}`));
  // a point on the top sheet: u across, v from its head (the far edge) to its foot
  const at = (u, v) => [x0 + dx + u * w - v * dx, yT - dy + v * dy];
  const seg = (u0, u1, v) => { const [a, c] = at(u0, v), [d, e] = at(u1, v); return line(a, c, d, e); };
  const [ax, ay] = at(0, 0), [bx, by] = at(1, 0), [cx2, cy2] = at(1, 1), [dx2, dy2] = at(0, 1), [mx, my] = at(0.84, 0.17);
  const top = [path_(`M${P(ax, ay)}L${P(bx, by)}L${P(cx2, cy2)}L${P(dx2, dy2)}Z`), seg(0, 1, 1 / 3), seg(0, 1, 2 / 3), ellipse(mx, my, w * 0.065, w * 0.034)];
  const fine = [seg(0.1, 0.8, 0.46), seg(0.1, 0.62, 0.56), seg(0.1, 0.7, 0.78), seg(0.1, 0.56, 0.88)];
  return { face, pages: out, top, fine, sent: [seg(0.1, 0.66, 0.2)], yTop: yT + OY, yBack: yT - dy + OY };
}

if (process.argv[1].endsWith("piles.mjs")) {
  const con = [], lbl = [], K = {};
  // the rule at the left: one tick for a page
  const rx = 226 - OX, b = G.base - OY;
  con.push(line(rx, b, rx, b - 18 * G.t));
  for (let i = 0; i <= 18; i++) con.push(line(rx, b - i * G.t, rx - (i % 5 ? 7 : 15), b - i * G.t));
  con.push(line(rx, b, colX(9) + 80 - OX, b));
  TEN.forEach((h, i) => {
    const q = pile(colX(i), G.base, h.first / PAGE, { seed: i + 1 });
    K[`z${i}`] = { w: 0, items: [q.face] };
    K[`p${i}`] = { w: 1.7, items: q.pages };
    K[`t${i}`] = { w: 2.2, items: q.top };
    K[`f${i}`] = { w: 1.2, items: q.fine };
    K[`s${i}`] = { w: 3.4, items: q.sent };
  });
  writePlate("piles", "The first letter of ten harnesses, as piles of pages", { con, lbl });
  appendKeyed("piles", K);
}
