// Things this film draws more than once, each as one function, so the same thing is the same
// drawing in every plate: a lattice post, a wheel, a bell, a padlock, a block of work, a paper.

import { P, r1, path_, rect, circle, ellipse, line, hatch } from "./lib.mjs";

/** Give a drawn shape a fill that hides what is under it (the scene's CSS may override). */
export const PAPER = "var(--bg, #f7f5f0)";
export const SHEET = "var(--surface, #fffefb)";
export const filled = (svg, fill = PAPER) => svg.replace(/\/>$/, ` fill="${fill}"/>`);
export const solid = (svg) => svg.replace(/\/>$/, ' fill="currentColor"/>');

/** A lattice post, x its middle, from y0 down to y1. */
export function post(x, y0, y1, w = 22, step = 34) {
  const a = x - w / 2, b = x + w / 2;
  let d = "", c = "";
  for (let y = y0, i = 0; y < y1 - 4; y += step, i++) {
    const e = Math.min(y + step, y1);
    d += i % 2 ? `M${P(b, y)}L${P(a, e)}` : `M${P(a, y)}L${P(b, e)}`;
    c += i % 2 ? `M${P(a, y)}L${P(b, e)}` : `M${P(b, y)}L${P(a, e)}`;
  }
  return {
    back: [filled(`<rect x="${r1(a)}" y="${r1(y0)}" width="${w}" height="${r1(y1 - y0)}" stroke="none"/>`)],
    main: [line(a, y0, a, y1), line(b, y0, b, y1)],
    det: [path_(d), path_(c)],
  };
}

/** A stone foot under a post. */
export const foot = (x, y, w = 58, h = 20) => ({
  main: [filled(rect(x - w / 2, y - h, w, h, 2)), filled(rect(x - w / 2 + 8, y - h - 8, w - 16, 8, 1.5))],
  det: [hatch(x + w / 2 - 15, y - h + 1, 14, h - 2, 5)],
});

/** A grooved wheel with spokes, as at the end of a cable line. */
export function wheel(x, y, r = 28, spokes = 6) {
  let d = "";
  for (let i = 0; i < spokes; i++) {
    const a = (i / spokes) * Math.PI * 2 + 0.26;
    d += `M${P(x + Math.cos(a) * r * 0.22, y + Math.sin(a) * r * 0.22)}L${P(x + Math.cos(a) * r * 0.76, y + Math.sin(a) * r * 0.76)}`;
  }
  return { main: [filled(circle(x, y, r), SHEET), circle(x, y, r * 0.78)], det: [path_(d), circle(x, y, r * 0.2)], hub: [solid(circle(x, y, r * 0.08))] };
}

/** A gear: n teeth, outer radius r. */
export function gear(x, y, r, n = 12, hole = 0.3) {
  let d = "";
  const ri = r * 0.82;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2, st = (Math.PI * 2) / n;
    const q = (rr, aa) => P(x + Math.cos(aa) * rr, y + Math.sin(aa) * rr);
    d += (i ? "L" : "M") + q(ri, a) + "L" + q(r, a + st * 0.14) + "L" + q(r, a + st * 0.42) + "L" + q(ri, a + st * 0.56);
  }
  return [path_(d + "Z"), circle(x, y, r * 0.56), circle(x, y, r * hole * 0.6)];
}

/** A bell; (x, y) is the pin it hangs from. h: its height without the clapper. */
export function bell(x, y, h = 34) {
  const u = h / 34, X = (a) => x + a * u, Y = (b) => y + b * u;
  return {
    main: [filled(path_(`M${P(X(-20), Y(36))}C${P(X(-12), Y(29))} ${P(X(-14), Y(16))} ${P(X(-11), Y(9))}C${P(X(-8), Y(3))} ${P(X(-4), Y(2))} ${P(X(0), Y(2))}C${P(X(4), Y(2))} ${P(X(8), Y(3))} ${P(X(11), Y(9))}C${P(X(14), Y(16))} ${P(X(12), Y(29))} ${P(X(20), Y(36))}Z`), SHEET)],
    det: [path_(`M${P(X(-15.5), Y(30))}H${r1(X(15.5))}`), path_(`M${P(X(5), Y(7))}C${P(X(9), Y(13))} ${P(X(8), Y(21))} ${P(X(11), Y(29))}`), path_(`M${P(X(1.5), Y(7))}C${P(X(5), Y(13))} ${P(X(4), Y(21))} ${P(X(6), Y(29))}`)],
    clapper: [solid(circle(X(0), Y(41), 4 * u)), path_(`M${P(X(0), Y(0))}V${r1(Y(-4))}`)],
  };
}

/** A padlock; (x, y) is the middle of its body's top edge, w the body's width. lift opens it. */
export function padlock(x, y, w = 92, lift = 0) {
  const h = w * 0.8, r = w * 0.31, t = w * 0.1;
  const sh = (rr) => `M${P(x - rr, y)}V${r1(y - r * 1.0 - lift)}A${r1(rr)},${r1(rr)} 0 0 1 ${P(x + rr, y - r * 1.0 - lift)}V${r1(y - lift * 0.9)}`;
  return {
    shackle: [path_(sh(r + t / 2)), path_(sh(r - t / 2))],
    body: [filled(rect(x - w / 2, y, w, h, w * 0.08), SHEET)],
    det: [rect(x - w / 2 + 5, y + 5, w - 10, h - 10, w * 0.05), hatch(x + w / 2 - w * 0.2, y + 6, w * 0.2 - 6, h - 12, 5)],
    key: [solid(circle(x, y + h * 0.42, w * 0.085)), path_(`M${P(x, y + h * 0.45)}L${P(x - w * 0.055, y + h * 0.72)}H${r1(x + w * 0.055)}Z`).replace("/>", ' fill="currentColor"/>')],
  };
}

/** A block of work: front-left-bottom corner at (x, y). Front, top and side, with the side shaded. */
export function block(x, y, w, h, dx = 12, dy = 9) {
  return {
    main: [
      filled(path_(`M${P(x, y - h)}L${P(x + dx, y - h - dy)}H${r1(x + w + dx)}L${P(x + w, y - h)}Z`), PAPER),
      filled(path_(`M${P(x + w, y - h)}L${P(x + w + dx, y - h - dy)}V${r1(y - dy)}L${P(x + w, y)}Z`), PAPER),
      filled(rect(x, y - h, w, h), SHEET),
    ],
    det: [path_(Array.from({ length: Math.floor(h / 6) }, (_, i) => `M${P(x + w + 1.5, y - h + 5 + i * 6)}L${P(x + w + dx - 1.5, y - h + 5 + i * 6 - dy + 2)}`).join(""))],
  };
}

/** A sheet of paper with a folded corner at the top right. */
export const sheet = (x, y, w, h, f = 18) => [
  filled(path_(`M${P(x, y)}H${r1(x + w - f)}L${P(x + w, y + f)}V${r1(y + h)}H${r1(x)}Z`), SHEET),
  path_(`M${P(x + w - f, y)}V${r1(y + f)}H${r1(x + w)}`),
];
