// Traces coastlines from the app's own globe texture, so the world plates draw the same Earth
// the app falls back to: XO Earth serves the NASA Blue Marble image as /media/earth.jpg
// (2048x1024, equirectangular; credited in the app as "NASA GSFC · Reto Stöckli & Robert
// Simmon"). A copy of the served file sits in .src/served/media/earth.jpg (FACTS.md).
//
//   node assets/plates/src/trace-coast.mjs     writes assets/plates/src/data/coast.json
//
// Water is the image's navy and cyan sea (blue well above red, red low); everything else is
// land or ice. Tiny islands and lakes are dropped, the outline is traced with marching
// squares and kept as [lng, lat] polylines, plus a second outline 2 px out to sea (the
// engraver's water line). Deterministic, no dependencies beyond ffmpeg.

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const src = path.resolve(here, "../../../.src/served/media/earth.jpg");
const W = 1024, H = 512;
const raw = execFileSync("ffmpeg", ["-loglevel", "error", "-i", src, "-vf", `scale=${W}:${H}:flags=area`, "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], { maxBuffer: 1 << 26 });

// 1 = land, 0 = water
let land = new Uint8Array(W * H);
for (let i = 0; i < W * H; i++) {
  const r = raw[i * 3], b = raw[i * 3 + 2];
  land[i] = b > r + 30 && r < 60 ? 0 : 1;
}

function components(m, value) {
  const lab = new Int32Array(W * H).fill(-1), sizes = [];
  const st = [];
  for (let i = 0; i < W * H; i++) {
    if (m[i] !== value || lab[i] >= 0) continue;
    const id = sizes.length;
    let n = 0;
    st.push(i);
    lab[i] = id;
    while (st.length) {
      const p = st.pop();
      n++;
      const x = p % W, y = (p / W) | 0;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = (x + dx + W) % W, ny = y + dy; // wrap round the antimeridian
        if (ny < 0 || ny >= H) continue;
        const q = ny * W + nx;
        if (m[q] === value && lab[q] < 0) {
          lab[q] = id;
          st.push(q);
        }
      }
    }
    sizes.push(n);
  }
  return { lab, sizes };
}

// drop islands under 5 px (about 0.35 degrees square) and lakes under 14 px
{
  const { lab, sizes } = components(land, 1);
  for (let i = 0; i < W * H; i++) if (land[i] === 1 && sizes[lab[i]] < 5) land[i] = 0;
  const w = components(land, 0);
  for (let i = 0; i < W * H; i++) if (land[i] === 0 && w.sizes[w.lab[i]] < 14) land[i] = 1;
}

function dilate(m, r) {
  const out = new Uint8Array(W * H);
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      let v = 0;
      for (let dy = -r; dy <= r && !v; dy++)
        for (let dx = -r; dx <= r && !v; dx++) {
          if (dx * dx + dy * dy > r * r + r) continue;
          const ny = y + dy;
          if (ny < 0 || ny >= H) continue;
          if (m[ny * W + ((x + dx + W) % W)]) v = 1;
        }
      out[y * W + x] = v;
    }
  return out;
}

// marching squares on pixel centres; edge midpoints; segments chained into polylines
function trace(m) {
  const at = (x, y) => (x < 0 || x >= W || y < 0 || y >= H ? 0 : m[y * W + x]);
  const segs = [];
  for (let y = -1; y < H; y++)
    for (let x = -1; x < W; x++) {
      const a = at(x, y), b = at(x + 1, y), c = at(x + 1, y + 1), d = at(x, y + 1);
      const k = a * 8 + b * 4 + c * 2 + d;
      if (k === 0 || k === 15) continue;
      const T = [x + 0.5, y], R = [x + 1, y + 0.5], B = [x + 0.5, y + 1], L = [x, y + 0.5];
      const table = { 1: [[L, B]], 2: [[B, R]], 3: [[L, R]], 4: [[T, R]], 5: [[L, T], [B, R]], 6: [[T, B]], 7: [[L, T]], 8: [[L, T]], 9: [[T, B]], 10: [[T, R], [L, B]], 11: [[T, R]], 12: [[L, R]], 13: [[B, R]], 14: [[L, B]] };
      for (const s of table[k]) segs.push(s);
    }
  const key = (p) => `${p[0]},${p[1]}`;
  const ends = new Map();
  segs.forEach((s, i) => {
    for (const p of s) {
      const kk = key(p);
      if (!ends.has(kk)) ends.set(kk, []);
      ends.get(kk).push(i);
    }
  });
  const used = new Uint8Array(segs.length);
  const lines = [];
  for (let i = 0; i < segs.length; i++) {
    if (used[i]) continue;
    used[i] = 1;
    const line = [segs[i][0], segs[i][1]];
    for (const dir of [1, 0]) {
      for (;;) {
        const tip = dir ? line[line.length - 1] : line[0];
        const next = (ends.get(key(tip)) || []).find((j) => !used[j]);
        if (next === undefined) break;
        used[next] = 1;
        const s = segs[next];
        const p = key(s[0]) === key(tip) ? s[1] : s[0];
        if (dir) line.push(p);
        else line.unshift(p);
      }
    }
    lines.push(line);
  }
  // to [lng, lat]
  return lines.map((l) => l.map(([x, y]) => [+((x + 0.5) / W * 360 - 180).toFixed(3), +(90 - (y + 0.5) / H * 180).toFixed(3)]));
}

function simplify(pts, tol) {
  if (pts.length < 3) return pts;
  const keep = new Uint8Array(pts.length);
  keep[0] = keep[pts.length - 1] = 1;
  const st = [[0, pts.length - 1]];
  while (st.length) {
    const [a, b] = st.pop();
    const [x1, y1] = pts[a], [x2, y2] = pts[b];
    const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy);
    let best = -1, bi = -1;
    for (let i = a + 1; i < b; i++) {
      // a closed ring starts and ends on one point: measure from that point instead
      const d = L < 1e-9 ? Math.hypot(pts[i][0] - x1, pts[i][1] - y1) : Math.abs(dy * pts[i][0] - dx * pts[i][1] + x2 * y1 - y2 * x1) / L;
      if (d > best) { best = d; bi = i; }
    }
    if (best > tol) {
      keep[bi] = 1;
      st.push([a, bi], [bi, b]);
    }
  }
  return pts.filter((_, i) => keep[i]);
}

const coast = trace(land).map((l) => simplify(l, 0.22)).filter((l) => l.length > 2);
const water = trace(dilate(land, 2)).map((l) => simplify(l, 0.3)).filter((l) => l.length > 2);
fs.mkdirSync(path.join(here, "data"), { recursive: true });
fs.writeFileSync(path.join(here, "data/coast.json"), JSON.stringify({ source: "XO Earth /media/earth.jpg (NASA Blue Marble), traced at 1024x512", coast, water }));
console.log(`coast: ${coast.length} lines, ${coast.reduce((n, l) => n + l.length, 0)} points; water: ${water.length} lines`);
