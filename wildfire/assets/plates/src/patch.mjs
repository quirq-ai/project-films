// The arrival minutes the live app showed around the ignition (FACTS.md, read off the hover
// readout on 10 Dec 2026, minutes after 14:00): cells x 92 to 100, y 105 to 111. The
// ignition is x 96, y 108. Shared by the sweep and edge plates.

export const PATCH = [
  [145, 95, 41, 13, 8, 7, 11, 14, 13],
  [175, 104, 38, 10, 5, 3, 5, 8, 9],
  [213, 134, 71, 13, 2, 1, 2, 4, 6],
  [288, 211, 142, 76, 0, 2, 3, 5, 7],
  [356, 291, 221, 137, 72, 13, 10, 12, 13],
  [447, 379, 288, 189, 128, 30, 23, 23, 19],
  [518, 451, 337, 254, 190, 75, 36, 32, 29],
];
export const IG = { c: 4, r: 3 };

/** Marching squares over the patch (values at cell centres): polylines where value = level. */
export function contour(level, X, Y) {
  const R = PATCH.length, C = PATCH[0].length;
  const segs = [];
  const lerp = (a, b, va, vb) => a + ((level - va) / (vb - va)) * (b - a);
  for (let r = 0; r < R - 1; r++) {
    for (let c = 0; c < C - 1; c++) {
      const v = [PATCH[r][c], PATCH[r][c + 1], PATCH[r + 1][c + 1], PATCH[r + 1][c]];
      const p = [[c, r], [c + 1, r], [c + 1, r + 1], [c, r + 1]];
      const pts = [];
      for (let e = 0; e < 4; e++) {
        const a = e, b = (e + 1) % 4;
        if ((v[a] < level) !== (v[b] < level)) {
          pts.push([lerp(p[a][0], p[b][0], v[a], v[b]), lerp(p[a][1], p[b][1], v[a], v[b])]);
        }
      }
      if (pts.length === 2) segs.push(pts);
      else if (pts.length === 4) { segs.push([pts[0], pts[1]]); segs.push([pts[2], pts[3]]); }
    }
  }
  // join segments into polylines by shared end points
  const key = (q) => `${q[0].toFixed(4)},${q[1].toFixed(4)}`;
  const lines = [];
  const used = new Array(segs.length).fill(false);
  for (let i = 0; i < segs.length; i++) {
    if (used[i]) continue;
    used[i] = true;
    let line = [segs[i][0], segs[i][1]];
    let grew = true;
    while (grew) {
      grew = false;
      for (let j = 0; j < segs.length; j++) {
        if (used[j]) continue;
        const [a, b] = segs[j];
        const h = key(line[0]), t = key(line[line.length - 1]);
        if (key(a) === t) { line.push(b); used[j] = true; grew = true; }
        else if (key(b) === t) { line.push(a); used[j] = true; grew = true; }
        else if (key(a) === h) { line.unshift(b); used[j] = true; grew = true; }
        else if (key(b) === h) { line.unshift(a); used[j] = true; grew = true; }
      }
    }
    lines.push(line.map(([c, r]) => [X(c), Y(r)]));
  }
  return lines;
}
