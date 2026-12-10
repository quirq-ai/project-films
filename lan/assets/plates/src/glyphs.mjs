// Small engraved glyphs the lan plates share: a laptop, a terminal, a server, a padlock, a
// socket (a port) and a gate. Each returns { main, det } arrays of SVG strings so a plate can
// put outlines and detail on their own layers (or into a keyed group).

import { line, circle, rect, path_, hatch, writing, P } from "./lib.mjs";

/** A laptop: screen (w wide, 0.62 w tall) with an inner bezel, a hinge and a keyboard deck. */
export function laptop(x, y, w) {
  const h = w * 0.62, b = 9;
  const main = [
    rect(x, y, w, h, 9),
    path_(`M${P(x - w * 0.09, y + h + 16)}L${P(x + w * 1.09, y + h + 16)}L${P(x + w, y + h)}L${P(x, y + h)}Z`),
  ];
  const det = [
    rect(x + b, y + b, w - 2 * b, h - 2 * b, 4),
    line(x + w * 0.42, y + h + 8, x + w * 0.58, y + h + 8),
  ];
  return { main, det, h: h + 16 };
}

/** A terminal window: title bar, three dots, a prompt and a line of output. */
export function terminal(x, y, w, h) {
  const main = [rect(x, y, w, h, 9), line(x, y + 22, x + w, y + 22)];
  const det = [
    ...[12, 24, 36].map((dx) => circle(x + dx, y + 11, 3.4)),
    path_(`M${P(x + 16, y + 40)}L${P(x + 27, y + 49)}L${P(x + 16, y + 58)}`),
    line(x + 34, y + 58, x + w * 0.62, y + 58),
    writing(x + 16, y + 76, w - 40, Math.max(1, Math.floor((h - 80) / 16)), 16, 3),
  ];
  return { main, det };
}

/** A server: a rack of `u` units, each with a slot and two lights. */
export function server(x, y, w, h, u = 3) {
  const main = [rect(x, y, w, h, 8)];
  const det = [];
  const uh = h / u;
  for (let i = 0; i < u; i++) {
    const yy = y + i * uh;
    if (i > 0) det.push(line(x, yy, x + w, yy));
    det.push(line(x + 14, yy + uh / 2, x + w * 0.55, yy + uh / 2));
    det.push(circle(x + w - 30, yy + uh / 2, 4));
    det.push(circle(x + w - 16, yy + uh / 2, 4));
  }
  return { main, det };
}

/** A padlock centred on (cx, cy), s is the body width. */
export function padlock(cx, cy, s = 30) {
  const bw = s, bh = s * 0.8, sw = s * 0.62;
  const top = cy - bh / 2;
  return {
    main: [
      rect(cx - bw / 2, top, bw, bh, 4),
      path_(`M${P(cx - sw / 2, top)}L${P(cx - sw / 2, top - s * 0.3)}A${P(sw / 2, sw / 2)} 0 0 1 ${P(cx + sw / 2, top - s * 0.3)}L${P(cx + sw / 2, top)}`),
    ],
    det: [circle(cx, cy - 1, s * 0.1), line(cx, cy + 2, cx, cy + bh * 0.28)],
  };
}

/** A socket: a ring with a slot, the drawn sign for a listening port. */
export function socket(cx, cy, r = 20) {
  return {
    main: [circle(cx, cy, r)],
    det: [circle(cx, cy, r * 0.55), line(cx - r * 0.2, cy, cx + r * 0.2, cy)],
  };
}

/** A gate: two posts, a lintel and a closed door with a keyhole; posts hatched. */
export function gate(cx, base, w = 190, h = 330, { bare = false } = {}) {
  const pw = 30, x0 = cx - w / 2, x1 = cx + w / 2 - pw, top = base - h;
  const main = [
    rect(x0, top, pw, h, 3),
    rect(x1, top, pw, h, 3),
    rect(x0 - 16, top - 28, w + 32, 28, 3),
    rect(x0 + pw + 6, top + 18, w - 2 * pw - 12, h - 18, 2),
  ];
  const det = [hatch(x0 + 3, top + 3, pw - 6, h - 6, 8, -55), hatch(x1 + 3, top + 3, pw - 6, h - 6, 8, -55)];
  if (!bare) det.push(line(cx, top + 30, cx, base - 6), circle(cx + 22, top + h * 0.55, 6), path_(`M${P(cx + 22, top + h * 0.55 + 6)}L${P(cx + 22, top + h * 0.55 + 18)}`));
  return { main, det, top };
}

/** A box with a doubled outline (a process or a container). */
export function box2(x, y, w, h, r = 14, gap = 8) {
  return { main: [rect(x, y, w, h, r)], det: [rect(x + gap, y + gap, w - 2 * gap, h - 2 * gap, Math.max(2, r - gap))] };
}
