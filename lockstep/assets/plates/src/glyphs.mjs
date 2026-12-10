// Glyphs shared by the Lockstep plates: byte cells, a player's machine, the server rack, the
// arena in plan, a fingerprint whorl and a snapshot. Geometry of the arena comes from
// scripts/sim/arena.gd in the served build (FACTS.md): a 32 m square floor (HALF 16), corner
// pockets 4.2 m, four pillars of radius 1.1 at 7.5 m, four baffles 3.6 m long at 12 m on the
// diagonals, and the centre ring (scripts/view/view.gd, radius 3.3 to 3.45).

import { line, circle, rect, path_, hatch, P, r1 } from "./lib.mjs";

/** A row of n byte cells (w x h each) from (x, y). Returns { items, x2, cellX(i) }. */
export function cells(x, y, n, w = 34, h = 60, { gapEvery = 0, gap = 0 } = {}) {
  const items = [];
  const xs = [];
  let cx = x;
  for (let i = 0; i < n; i++) {
    if (gapEvery && i > 0 && i % gapEvery === 0) cx += gap;
    xs.push(cx);
    items.push(rect(cx, y, w, h, 3));
    cx += w;
  }
  return { items, x2: cx, cellX: (i) => xs[i], w, h };
}

/** A player's machine: a small monitor on a stand, centre (x, y), width w. */
export function monitor(x, y, w = 120) {
  const h = w * 0.66;
  return {
    main: [rect(x - w / 2, y - h / 2, w, h, 8), path_(`M${P(x - 14, y + h / 2)}L${P(x - 20, y + h / 2 + 18)}M${P(x + 14, y + h / 2)}L${P(x + 20, y + h / 2 + 18)}`), line(x - 36, y + h / 2 + 18, x + 36, y + h / 2 + 18)],
    det: [rect(x - w / 2 + 9, y - h / 2 + 9, w - 18, h - 18, 4)],
    bottom: y + h / 2 + 18,
  };
}

/** The server: a rack of drawers, top-left (x, y), w x h. */
export function rack(x, y, w, h, drawers = 6) {
  const main = [rect(x, y, w, h, 10)];
  const det = [];
  const dh = (h - 24) / drawers;
  for (let i = 0; i < drawers; i++) {
    const yy = y + 12 + i * dh;
    det.push(rect(x + 12, yy + 4, w - 24, dh - 8, 4));
    det.push(circle(x + 28, yy + dh / 2, 4));
    det.push(path_(`M${P(x + w - 70, yy + dh / 2 - 6)}L${P(x + w - 30, yy + dh / 2 - 6)}M${P(x + w - 70, yy + dh / 2 + 6)}L${P(x + w - 30, yy + dh / 2 + 6)}`));
  }
  return { main, det };
}

/**
 * The arena in plan, centred at (cx, cy), `size` px across the floor (32 m).
 * active: which corner pockets are open (slots 0 to 3, arena.gd CORNER order).
 * bodies: [{ kind: "roller" | "core" | "drone", x, z }] in metres from the centre.
 */
export function arenaPlan(cx, cy, size, { active = [0, 1], bodies = [] } = {}) {
  const k = size / 32; // px per metre
  const X = (m) => cx + m * k, Y = (m) => cy + m * k;
  const half = 16, pocket = 4.2;
  const corner = [[-1, 1], [1, -1], [1, 1], [-1, -1]];
  const main = [], det = [], con = [];
  // the floor outline, stepping in round the open corner pockets (clockwise from top left)
  const isOpen = (sx, sz) => corner.findIndex(([a, b]) => a === sx && b === sz);
  const seq = [];
  const pushCorner = (sx, sz, from, to) => {
    const s = isOpen(sx, sz);
    if (s >= 0 && active.includes(s)) {
      seq.push(from, [sx * (half - pocket), sz * (half - pocket)], to);
    } else seq.push([sx * half, sz * half]);
  };
  pushCorner(-1, -1, [-half, -(half - pocket)], [-(half - pocket), -half]);
  pushCorner(1, -1, [half - pocket, -half], [half, -(half - pocket)]);
  pushCorner(1, 1, [half, half - pocket], [half - pocket, half]);
  pushCorner(-1, 1, [-(half - pocket), half], [-half, half - pocket]);
  main.push(path_(seq.map(([a, b], i) => `${i ? "L" : "M"}${P(X(a), Y(b))}`).join("") + "Z"));
  // the wall: a second outline 1 m outside
  const w = half + 1;
  main.push(rect(X(-w), Y(-w), 2 * w * k, 2 * w * k, 2));
  // pockets: hatched squares at the open corners
  for (const s of active) {
    const [sx, sz] = corner[s];
    const x0 = sx > 0 ? half - pocket : -half, z0 = sz > 0 ? half - pocket : -half;
    det.push(hatch(X(x0), Y(z0), pocket * k, pocket * k, Math.max(4, k * 0.9), -45));
  }
  // pillars
  for (const [px, pz] of [[7.5, 0], [-7.5, 0], [0, 7.5], [0, -7.5]]) main.push(circle(X(px), Y(pz), 1.1 * k));
  // baffles: 3.6 m long, across each diagonal at 12 m
  for (const [sx, sz] of corner) {
    const d = [sx / Math.SQRT2, sz / Math.SQRT2], t = [-d[1], d[0]];
    const c = [d[0] * 12, d[1] * 12];
    det.push(path_(`M${P(X(c[0] - t[0] * 1.8), Y(c[1] - t[1] * 1.8))}L${P(X(c[0] + t[0] * 1.8), Y(c[1] + t[1] * 1.8))}`));
  }
  // centre ring and the grid
  con.push(circle(cx, cy, 3.4 * k));
  for (let g = -12; g <= 12; g += 6) {
    con.push(path_(`M${P(X(g), Y(-half))}L${P(X(g), Y(half))}M${P(X(-half), Y(g))}L${P(X(half), Y(g))}`));
  }
  // bodies: rollers ringed with a dot, cores larger and hatched, drones as diamonds
  const bod = [];
  for (const b of bodies) {
    const bx = X(b.x), by = Y(b.z);
    if (b.kind === "drone") {
      const R = Math.max(0.45 * k * 1.6, 5);
      bod.push(path_(`M${P(bx - R, by)}L${P(bx, by - R)}L${P(bx + R, by)}L${P(bx, by + R)}Z`));
    } else if (b.kind === "core") {
      const R = Math.max(0.85 * k, 6);
      bod.push(circle(bx, by, R));
      bod.push(path_(`M${P(bx - R * 0.6, by + R * 0.6)}L${P(bx + R * 0.6, by - R * 0.6)}M${P(bx - R * 0.95, by + R * 0.1)}L${P(bx + R * 0.1, by - R * 0.95)}M${P(bx - R * 0.1, by + R * 0.95)}L${P(bx + R * 0.95, by - R * 0.1)}`));
    } else {
      const R = Math.max(0.6 * k, 5);
      bod.push(circle(bx, by, R));
      bod.push(circle(bx, by, 1.6));
    }
  }
  return { main, det, con, bod, X, Y, k };
}

/** A fingerprint whorl centred at (cx, cy), radius r. `skew` bends it (a print that differs). */
export function whorl(cx, cy, r, { skew = 0, seed = 0 } = {}) {
  let d = "";
  const rings = 5;
  for (let i = 1; i <= rings; i++) {
    const rr = (r * i) / rings;
    const gap = 0.55 + 0.25 * ((i + seed) % 3);
    const a0 = -Math.PI / 2 + gap / 2, a1 = a0 + Math.PI * 2 - gap;
    const steps = 28;
    for (let j = 0; j <= steps; j++) {
      const a = a0 + ((a1 - a0) * j) / steps;
      const bend = 1 + skew * Math.sin(a * 2 + i * 0.7) * (i / rings);
      const x = cx + Math.cos(a) * rr * bend * 0.86, y = cy + Math.sin(a) * rr * bend;
      d += `${j ? "L" : "M"}${P(x, y)}`;
    }
  }
  return path_(d);
}

/** A snapshot: a sealed packet (an envelope with a fold), centre (x, y). */
export function packet(x, y, w = 92, h = 64) {
  return [rect(x - w / 2, y - h / 2, w, h, 6), path_(`M${P(x - w / 2, y - h / 2)}L${P(x, y + 4)}L${P(x + w / 2, y - h / 2)}`)];
}

export { r1 };
