// The battlefield from above, for the map plates (crowd, flow). Everything here is the game's
// own layout (.src/kurukshetra):
//   tools/build_world.gd:21 to :31   walkable valley x -150 to 150, z -178 to 178; gates
//                                    (-95, -150) and (95, -150); keep (0, 150); seven ridges
//                                    [x0, x1, z, half width] whose gaps are the passes
//   world/world_info.json            navmesh bounds x -154 to 154, z -182 to 182
//   scripts/nav_world.gd:13 to :24   tile_size 48 cells of 0.3 m = 14.4 m: 22 by 26 = 572 tiles
// +z points south, toward the keep; the plates draw north up.
//
// flow(): a stand-in for the game's flow goal, worked out here on a 1 m grid (8 neighbours,
// Dijkstra from the keep) over the ground the ridges leave open. The game runs the same search
// over its navmesh polygons (extension/src/detour_crowd.cpp:411 to :465). Contours and paths
// drawn from it are schematic.

export const VALLEY = { x0: -150, x1: 150, z0: -178, z1: 178 };
export const NAV = { x0: -154, x1: 154, z0: -182, z1: 182 };
export const TILE = 14.4;
export const GATES = [[-95, -150], [95, -150]];
export const KEEP = [0, 150];
export const RIDGES = [
  [-175, -62, -85, 4.0], [-22, 62, -85, 4.0], [102, 175, -85, 4.0],
  [-175, -95, 5, 4.5], [-45, 45, 5, 5.0], [95, 175, 5, 4.5],
  [-55, 55, 90, 4.5],
];

export function segDist(x, z, [x0, x1, rz]) {
  const cx = Math.max(x0, Math.min(x1, x));
  return Math.hypot(x - cx, z - rz);
}

/** Open ground: off the ridges (half width plus half the 3.2 m falloff) and inside the valley. */
export function open(x, z, pad = 0.5) {
  if (x < VALLEY.x0 + pad || x > VALLEY.x1 - pad || z < VALLEY.z0 + pad || z > VALLEY.z1 - pad) return false;
  for (const r of RIDGES) if (segDist(x, z, r) < r[3] + 1.6 + pad) return false;
  return true;
}

/** Dijkstra from the keep on a grid of `cell` metres. Returns { dist(x, z), path(from) }. */
export function flow({ cell = 1, blocked = [] } = {}) {
  const nx = Math.round((VALLEY.x1 - VALLEY.x0) / cell) + 1, nz = Math.round((VALLEY.z1 - VALLEY.z0) / cell) + 1;
  const X = (i) => VALLEY.x0 + i * cell, Z = (j) => VALLEY.z0 + j * cell;
  const ok = new Uint8Array(nx * nz);
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
    let o = open(X(i), Z(j));
    for (const [bx, bz, br] of blocked) if (o && Math.hypot(X(i) - bx, Z(j) - bz) < br) o = false;
    ok[j * nx + i] = o ? 1 : 0;
  }
  const D = new Float64Array(nx * nz).fill(Infinity);
  const heap = [];
  const push = (d, k) => { heap.push([d, k]); let c = heap.length - 1; while (c > 0) { const p = (c - 1) >> 1; if (heap[p][0] <= heap[c][0]) break; [heap[p], heap[c]] = [heap[c], heap[p]]; c = p; } };
  const pop = () => { const top = heap[0], last = heap.pop(); if (heap.length) { heap[0] = last; let c = 0; for (;;) { const l = 2 * c + 1, r = l + 1; let m = c; if (l < heap.length && heap[l][0] < heap[m][0]) m = l; if (r < heap.length && heap[r][0] < heap[m][0]) m = r; if (m === c) break; [heap[m], heap[c]] = [heap[c], heap[m]]; c = m; } } return top; };
  const ki = Math.round((KEEP[0] - VALLEY.x0) / cell), kj = Math.round((KEEP[1] - VALLEY.z0) / cell);
  D[kj * nx + ki] = 0; push(0, kj * nx + ki);
  // 16 neighbours (the 8 round it and the knight's moves) keep the distances close to round
  const nb = [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, Math.SQRT2], [1, -1, Math.SQRT2], [-1, 1, Math.SQRT2], [-1, -1, Math.SQRT2]];
  for (const [a, b] of [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]]) nb.push([a, b, Math.hypot(a, b)]);
  while (heap.length) {
    const [d, k] = pop();
    if (d > D[k]) continue;
    const i = k % nx, j = (k - i) / nx;
    for (const [di, dj, w] of nb) {
      const a = i + di, b = j + dj;
      if (a < 0 || b < 0 || a >= nx || b >= nz) continue;
      const q = b * nx + a;
      if (!ok[q]) continue;
      if (di && dj && (!ok[j * nx + a] || !ok[b * nx + i])) continue;
      if ((Math.abs(di) === 2 || Math.abs(dj) === 2) && !ok[(j + Math.round(dj / 2)) * nx + (i + Math.round(di / 2))]) continue;
      const nd = d + w * cell;
      if (nd < D[q]) { D[q] = nd; push(nd, q); }
    }
  }
  const at = (x, z) => {
    const i = Math.round((x - VALLEY.x0) / cell), j = Math.round((z - VALLEY.z0) / cell);
    if (i < 0 || j < 0 || i >= nx || j >= nz) return Infinity;
    return D[j * nx + i];
  };
  /** Steepest descent from a point to the keep, one grid step at a time. */
  const path = (x, z) => {
    let i = Math.round((x - VALLEY.x0) / cell), j = Math.round((z - VALLEY.z0) / cell);
    const pts = [[X(i), Z(j)]];
    for (let n = 0; n < 4000; n++) {
      const k = j * nx + i;
      if (D[k] === 0) break;
      let best = k, bd = D[k];
      for (const [di, dj] of nb.slice(0, 8)) {
        const a = i + di, b = j + dj;
        if (a < 0 || b < 0 || a >= nx || b >= nz) continue;
        if (D[b * nx + a] < bd) { bd = D[b * nx + a]; best = b * nx + a; }
      }
      if (best === k) break;
      i = best % nx; j = (best - i) / nx;
      pts.push([X(i), Z(j)]);
    }
    return pts;
  };
  return { nx, nz, cell, X, Z, D, ok, at, path };
}

/** Marching squares: line segments where the grid value crosses `level`. */
export function contour(F, level) {
  const { nx, nz, X, Z, D } = F;
  const segs = [];
  const v = (i, j) => { const d = D[j * nx + i]; return Number.isFinite(d) ? d : 1e9; };
  for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const a = v(i, j), b = v(i + 1, j), c = v(i + 1, j + 1), d = v(i, j + 1);
    if (Math.max(a, b, c, d) > 1e8) continue;
    const pts = [];
    const edge = (p, q, x1, z1, x2, z2) => {
      if ((p < level) !== (q < level)) { const t = (level - p) / (q - p); pts.push([x1 + (x2 - x1) * t, z1 + (z2 - z1) * t]); }
    };
    edge(a, b, X(i), Z(j), X(i + 1), Z(j));
    edge(b, c, X(i + 1), Z(j), X(i + 1), Z(j + 1));
    edge(c, d, X(i + 1), Z(j + 1), X(i), Z(j + 1));
    edge(d, a, X(i), Z(j + 1), X(i), Z(j));
    if (pts.length === 2) segs.push(pts);
    if (pts.length === 4) segs.push([pts[0], pts[1]], [pts[2], pts[3]]);
  }
  return segs;
}

/** Join touching segments into polylines (endpoints matched to 1e-6). */
export function chain(segs) {
  const key = ([x, z]) => `${x.toFixed(4)},${z.toFixed(4)}`;
  const ends = new Map();
  segs.forEach((s, n) => { for (const e of [0, 1]) { const k = key(s[e]); if (!ends.has(k)) ends.set(k, []); ends.get(k).push([n, e]); } });
  const used = new Uint8Array(segs.length);
  const lines = [];
  for (let n = 0; n < segs.length; n++) {
    if (used[n]) continue;
    used[n] = 1;
    let line = [segs[n][0], segs[n][1]];
    for (const dir of [1, 0]) {
      for (;;) {
        const tip = dir ? line[line.length - 1] : line[0];
        const next = (ends.get(key(tip)) || []).find(([m]) => !used[m]);
        if (!next) break;
        const [m, e] = next;
        used[m] = 1;
        const other = segs[m][1 - e];
        if (dir) line.push(other); else line.unshift(other);
      }
    }
    lines.push(line);
  }
  return lines;
}
