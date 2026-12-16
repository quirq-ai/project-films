// The server, the poles and the wire, engraved once and used on both trip plates.
import { line, circle, rect, path_, hatch, mono, P, rand, folder } from "./lib.mjs";
import { ground, polesBetween, wirePoints } from "./trip-geo.mjs";

/** A server: a cabinet with a side, two machines above a bay and two below. What happens in the bay is the scene's. */
export function rack({ x, y, w, h }, bay, { units = 2, below = 2 } = {}) {
  const main = [], det = [], D = 46, U = 22; // the side's depth, the top's rise
  main.push(rect(x, y, w, h, 4));
  main.push(path_(`M${P(x, y)}L${P(x + D, y - U)}L${P(x + w + D, y - U)}L${P(x + w, y)}`));
  main.push(path_(`M${P(x + w + D, y - U)}L${P(x + w + D, y + h - U * 1.2)}L${P(x + w, y + h)}`));
  // the side, shaded: upright strokes, closer to the back
  for (let i = 1; i < 8; i++) {
    const t = i / 8, sx = x + w + D * t;
    det.push(line(sx, y - U * t + 8, sx, y + h - U * 1.2 * t - 8));
  }
  for (let i = 0; i < 4; i++) det.push(line(x + 24 + i * ((w - 30) / 4), y - 5, x + 46 + i * ((w - 30) / 4), y - U + 5));
  // feet and plinth
  main.push(path_(`M${P(x + 12, y + h)}L${P(x + 12, y + h + 14)}L${P(x + 44, y + h + 14)}L${P(x + 44, y + h)}M${P(x + w - 44, y + h)}L${P(x + w - 44, y + h + 14)}L${P(x + w - 12, y + h + 14)}L${P(x + w - 12, y + h)}`));
  const unit = (uy, uh, s) => {
    main.push(rect(x + 14, uy, w - 28, uh, 3));
    det.push(circle(x + 26, uy + 10, 2.6), circle(x + w - 26, uy + 10, 2.6), circle(x + 26, uy + uh - 10, 2.6), circle(x + w - 26, uy + uh - 10, 2.6));
    let vents = "";
    for (let i = 0; i < Math.min(12, Math.floor((w - 138) / 8.4)); i++) vents += `M${P(x + 48 + i * 8.4, uy + 10)}L${P(x + 44 + i * 8.4, uy + uh - 10)}`;
    det.push(path_(vents));
    for (let i = 0; i < 3; i++) det.push(circle(x + w - 50 - i * 14, uy + uh / 2, rand(i, s) > 0.4 ? 3.6 : 2.2));
  };
  const top = y + 16, gap = 10, uh = (bay.y - 10 - top - gap * (units - 1)) / units;
  for (let i = 0; i < units; i++) unit(top + i * (uh + gap), uh, i + 1);
  const b0 = bay.y + bay.h + 10, bh = (y + h - 14 - b0 - gap * (below - 1)) / below;
  for (let i = 0; i < below; i++) unit(b0 + i * (bh + gap), bh, i + 5);
  // the bay: an opening, with its depth
  main.push(rect(bay.x, bay.y, bay.w, bay.h, 3));
  det.push(path_(`M${P(bay.x, bay.y)}L${P(bay.x + 10, bay.y + 9)}L${P(bay.x + 10, bay.y + bay.h - 2)}M${P(bay.x + 10, bay.y + 9)}L${P(bay.x + bay.w - 2, bay.y + 9)}`));
  det.push(hatch(bay.x + 1, bay.y + 1, 9, bay.h - 2, 5, 60));
  return { main, det };
}

/** The ground, the poles and the wires. */
export function road({ poles, posts, wire, g }, x0, x1) {
  const con = [], main = [], det = [];
  let d = "";
  for (let i = 0; i <= 40; i++) { const x = x0 + ((x1 - x0) * i) / 40; d += (i ? "L" : "M") + P(x, ground(x, g)); }
  main.push(path_(d));
  // the earth under it: strokes that follow the curve and thin out
  for (let r = 1; r <= 5; r++) {
    let s = "";
    for (let x = x0 + 6 + r * 9; x < x1 - 20 - r * 9; ) {
      const len = 24 + 46 * rand(Math.round(x), r), gap = 12 + 26 * rand(Math.round(x), r + 9) + r * 5;
      const e = Math.min(x + len, x1 - 8 - r * 9);
      s += `M${P(x, ground(x, g) + r * 9)}L${P(e, ground(e, g) + r * 9)}`;
      x += len + gap;
    }
    det.push(path_(s));
  }
  // two clouds over the middle
  const cloud = (x, y, s) => path_(`M${P(x - 40 * s, y)}Q${P(x - 56 * s, y - 2 * s)} ${P(x - 46 * s, y - 14 * s)}Q${P(x - 40 * s, y - 30 * s)} ${P(x - 20 * s, y - 24 * s)}Q${P(x - 6 * s, y - 44 * s)} ${P(x + 14 * s, y - 28 * s)}Q${P(x + 36 * s, y - 34 * s)} ${P(x + 38 * s, y - 14 * s)}Q${P(x + 54 * s, y - 8 * s)} ${P(x + 44 * s, y)}Z`);
  con.push(cloud(g.cx - (x1 - x0) * 0.12, g.top - 232, 1.15), cloud(g.cx + (x1 - x0) * 0.17, g.top - 282, 0.8));
  for (const [x, y, h, a] of poles) {
    // a point beside the pole, `u` to the right and `v` up from its foot
    const at = (u, v) => P(x + Math.cos(a) * u + Math.sin(a) * v, y + Math.sin(a) * u - Math.cos(a) * v);
    main.push(path_(`M${at(-2.4, 0)}L${at(-1.7, h)}L${at(1.7, h)}L${at(2.4, 0)}`));
    main.push(path_(`M${at(-17, h - 10)}L${at(17, h - 10)}`), path_(`M${at(-12, h - 22)}L${at(12, h - 22)}`));
    for (const u of [-17, 17]) { const [px, py] = at(u, h - 6).split(",").map(Number); det.push(circle(px, py, 2.6)); }
    det.push(path_([-8, -4, 5, 9].map((o, i) => `M${at(o, 0)}L${at(o + (i - 1.5) * 1.6, 6 + 4 * rand(i, Math.round(x)))}`).join("")));
  }
  const way = (dy, w = wire) => path_(w.map(([x, y], i) => (i ? "L" : "M") + P(x, y + dy)).join(""));
  det.push(way(0), way(7));
  return { con, main, det, wire: way(0), back: way(0, [...wire].reverse()) };
}

/** Two shelves of folders in the bay: what a server would have to search. One of them holds the page. */
export function shelves(bay, hit = 4) {
  const out = [], w = 46, h = 40, rows = 2, cols = 3, gx = (bay.w - 24 - cols * w) / cols, all = [];
  for (let r = 0; r < rows; r++) {
    const y = bay.y + 44 + r * 84;
    out.push(line(bay.x + 12, y + h + 4, bay.x + bay.w - 6, y + h + 4));
    for (let c = 0; c < cols; c++) all.push([bay.x + 18 + gx / 2 + c * (w + gx), y]);
  }
  const f = all.map(([x, y]) => folder(x, y, w, h, 0.4));
  return { rest: [...out, ...f.filter((_, i) => i !== hit)], hit: f[hit], at: all[hit].map((v, i) => v + (i ? h : w) / 2), all: all.map(([x, y]) => [x + w / 2, y + h / 2]) };
}

/** The trip as a bar on a time scale: the same road, as long as it takes. */
export function tripBar(x, y, w, h) {
  const g = { cx: x + w / 2, top: y + h - 28, R: 1800 };
  const poles = polesBetween(x + 24, x + w - 24, 5, 58, g);
  const posts = [[x + 2, y + 24], ...poles.map(([px, py, ph, a]) => [px + Math.sin(a) * (ph - 10), py - Math.cos(a) * (ph - 10)]), [x + w - 2, y + 24]];
  const r = road({ poles, posts, wire: wirePoints(posts, 7, 5), g }, x + 3, x + w - 3);
  return [rect(x, y, w, h, 8), ...r.main, '<g stroke-width="1.3">' + r.det[r.det.length - 2] + "</g>"];
}

/** The milliseconds after the click: 0 to 150, with the click itself as an upright line from `top` down. */
export function msScale({ CLICK, AXIS, MS }, top) {
  const main = [line(CLICK, AXIS, CLICK + 150 * MS, AXIS), line(CLICK, top, CLICK, AXIS + 46)], lbl = [];
  let small = "", big = "";
  for (let t = 0; t <= 150; t += 10) {
    const x = CLICK + t * MS;
    if (t % 50) small += `M${P(x, AXIS)}L${P(x, AXIS + 8)}`;
    else {
      big += `M${P(x, AXIS - 5)}L${P(x, AXIS + 12)}`;
      if (t) lbl.push(mono(x, AXIS + 32, t === 150 ? "150 ms" : String(t), { anchor: "middle", size: 19, ls: 0.5 }));
    }
  }
  return { main, det: [path_(small), path_(big)], lbl };
}
