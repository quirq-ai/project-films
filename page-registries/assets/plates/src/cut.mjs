// Small geometry for the plates: cutting lines where something stands in front of them, hatching
// inside an outline, rings along a coast. No fills are needed: a hidden line is never drawn.
export const r1 = (n) => Math.round(n * 10) / 10;
export const d = (pts, close) => "M" + pts.map(([x, y]) => `${r1(x)},${r1(y)}`).join("L") + (close ? "Z" : "");
export const inside = ([x, y], poly) => {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
};
const box = (poly) => poly.reduce((b, [x, y]) => [Math.min(b[0], x), Math.min(b[1], y), Math.max(b[2], x), Math.max(b[3], y)], [1e9, 1e9, -1e9, -1e9]);
const boxes = new WeakMap();
const boxOf = (p) => { let b = boxes.get(p); if (!b) boxes.set(p, (b = box(p))); return b; };
/** The parts of a polyline that lie outside every polygon (or, with keep "in", inside one). */
export function cut(pts, polys, keep = "out") {
  const out = [];
  let cur = null;
  for (let i = 0; i + 1 < pts.length; i++) {
    const [ax, ay] = pts[i], [bx, by] = pts[i + 1];
    const near = polys.filter((p) => { const b = boxOf(p); return Math.max(ax, bx) >= b[0] && Math.min(ax, bx) <= b[2] && Math.max(ay, by) >= b[1] && Math.min(ay, by) <= b[3]; });
    const ts = [0, 1];
    for (const p of near)
      for (let k = 0, j = p.length - 1; k < p.length; j = k++) {
        const [cx, cy] = p[j], [ex, ey] = p[k];
        const den = (bx - ax) * (ey - cy) - (by - ay) * (ex - cx);
        if (Math.abs(den) < 1e-12) continue;
        const t = ((cx - ax) * (ey - cy) - (cy - ay) * (ex - cx)) / den, u = ((cx - ax) * (by - ay) - (cy - ay) * (bx - ax)) / den;
        if (t > 0 && t < 1 && u >= 0 && u <= 1) ts.push(t);
      }
    ts.sort((a, b) => a - b);
    for (let k = 0; k + 1 < ts.length; k++) {
      if (ts[k + 1] - ts[k] < 1e-7) continue;
      const m = (ts[k] + ts[k + 1]) / 2, at = (t) => [ax + (bx - ax) * t, ay + (by - ay) * t];
      const hit = near.some((p) => inside(at(m), p));
      if (hit === (keep === "in")) {
        const P = at(ts[k]), Q = at(ts[k + 1]);
        if (cur && Math.hypot(cur[cur.length - 1][0] - P[0], cur[cur.length - 1][1] - P[1]) < 1e-6) cur.push(Q);
        else { cur = [P, Q]; out.push(cur); }
      } else cur = null;
    }
  }
  return out;
}
export const length = (pts) => pts.slice(1).reduce((a, p, i) => a + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0);
/** Parallel strokes inside a polygon. */
export function hatchIn(poly, gap = 5, deg = -45, holes = []) {
  const a = (deg * Math.PI) / 180, dx = Math.cos(a), dy = Math.sin(a), nx = -dy, ny = dx;
  const [x0, y0, x1, y1] = box(poly), R = Math.hypot(x1 - x0, y1 - y0) / 2 + 2, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  const out = [];
  // the strokes sit on one grid for the whole plate, so that neighbours line up
  const c = cx * nx + cy * ny;
  for (let o = Math.ceil((c - R) / gap) * gap; o <= c + R; o += gap) {
    const px = cx + nx * (o - c), py = cy + ny * (o - c);
    for (const s of cut([[px - dx * R, py - dy * R], [px + dx * R, py + dy * R]], [poly], "in")) out.push(...(holes.length ? cut(s, holes) : [s]));
  }
  return out;
}
/** Simplify a polyline (Douglas and Peucker). */
export function thin(pts, eps = 0.4) {
  if (pts.length < 3) return pts;
  const [ax, ay] = pts[0], [bx, by] = pts[pts.length - 1], L = Math.hypot(bx - ax, by - ay) || 1e-9;
  let far = 0, at = 0;
  for (let i = 1; i < pts.length - 1; i++) {
    const [x, y] = pts[i], h = L < 1e-6 ? Math.hypot(x - ax, y - ay) : Math.abs((bx - ax) * (ay - y) - (ax - x) * (by - ay)) / L;
    if (h > far) { far = h; at = i; }
  }
  return far <= eps ? [pts[0], pts[pts.length - 1]] : [...thin(pts.slice(0, at + 1), eps).slice(0, -1), ...thin(pts.slice(at), eps)];
}
/** Lines of equal distance from a set of polylines, on one side: `ok(x, y)` says which. Returns one
 *  list of polylines for each distance asked for. */
export function rings(lines, dists, [x0, y0, x1, y1], ok, step = 2) {
  const nx = Math.ceil((x1 - x0) / step) + 1, ny = Math.ceil((y1 - y0) / step) + 1, big = Math.max(...dists) + 3 * step;
  const segs = lines.flatMap((l) => l.slice(1).map((b, i) => [l[i], b]));
  const D = new Float64Array(nx * ny).fill(big);
  for (const [[ax, ay], [bx, by]] of segs) {
    const L2 = (bx - ax) ** 2 + (by - ay) ** 2 || 1e-9;
    const i0 = Math.max(0, Math.floor((Math.min(ax, bx) - big - x0) / step)), i1 = Math.min(nx - 1, Math.ceil((Math.max(ax, bx) + big - x0) / step));
    const j0 = Math.max(0, Math.floor((Math.min(ay, by) - big - y0) / step)), j1 = Math.min(ny - 1, Math.ceil((Math.max(ay, by) + big - y0) / step));
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      const x = x0 + i * step, y = y0 + j * step, t = Math.max(0, Math.min(1, ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / L2));
      const h = Math.hypot(x - ax - t * (bx - ax), y - ay - t * (by - ay));
      if (h < D[j * nx + i]) D[j * nx + i] = h;
    }
  }
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) if (!ok(x0 + i * step, y0 + j * step)) D[j * nx + i] *= -1;
  return dists.map((v) => {
    const next = new Map(), key = (p) => `${p[0].toFixed(3)},${p[1].toFixed(3)}`, pieces = [];
    for (let j = 0; j + 1 < ny; j++) for (let i = 0; i + 1 < nx; i++) {
      const q = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]], h = q.map(([a, b]) => D[b * nx + a] - v), e = [];
      for (let k = 0; k < 4; k++) {
        const a = h[k], b = h[(k + 1) % 4];
        if (a > 0 !== b > 0) { const t = a / (a - b), [A, B] = [q[k], q[(k + 1) % 4]]; e.push([x0 + (A[0] + (B[0] - A[0]) * t) * step, y0 + (A[1] + (B[1] - A[1]) * t) * step]); }
      }
      for (let k = 0; k + 1 < e.length; k += 2) pieces.push([e[k], e[k + 1]]);
    }
    pieces.forEach((s, n) => s.forEach((p) => { const k = key(p); (next.get(k) ?? next.set(k, []).get(k)).push(n); }));
    const used = new Set(), out = [];
    pieces.forEach((s, n) => {
      if (used.has(n)) return;
      used.add(n);
      const line = [...s];
      for (const end of [1, 0]) for (;;) {
        const p = end ? line[line.length - 1] : line[0], m = (next.get(key(p)) ?? []).find((x) => !used.has(x));
        if (m === undefined) break;
        used.add(m);
        const [a, b] = pieces[m], o = key(a) === key(p) ? b : a;
        if (end) line.push(o); else line.unshift(o);
      }
      if (length(line) > 14) out.push(thin(line, 0.35));
    });
    return out;
  });
}
/** Pack many polylines into at most n paths, neighbours together, so that they draw on in groups. */
export function pack(lines, n, sort = (l) => l[0][0] + l[0][1]) {
  const s = [...lines].sort((a, b) => sort(a) - sort(b)), per = Math.ceil(s.length / n);
  return Array.from({ length: n }, (_, i) => s.slice(i * per, (i + 1) * per)).filter((g) => g.length).map((g) => `<path d="${g.map((l) => d(l)).join("")}"/>`);
}
