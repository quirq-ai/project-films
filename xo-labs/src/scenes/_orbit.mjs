// The site's own camera and orbit, replayed at build time so callouts and plates can trace the
// real ring (experiments/xo-orbit/js/scene.js, served unchanged at the live URL). Build time
// only; a scene's motion() is serialised on its own and can import nothing.
//
//   camera   PerspectiveCamera(36, W / H) at HOME_DIR x dist, looking at the origin (:216, :463)
//   home     dist = max(8.6, 12.5 / (W / H)); the origin drawn at (0.6 W, 0.47 H) (:306, :470)
//   tilt     the orbit group sits in a group rotated (0.32 + pitch, 0, -0.14) (:241, :431)
//   ring     radius ORBIT_RADIUS = 2.25 in the tilt group's x-z plane (:8, :247 to :257)
//   globe i  angle i / 5 x 2 pi + 0.35, radius 2.25 x (0.92 + (i mod 2) x 0.12),
//            height (i mod 3 - 1) x 0.28, turned by yaw (:259 to :264, :430)

export const SECTIONS = [
  { id: "work", label: "Work", size: 0.62, icon: "code", color: "#83d63a" },
  { id: "products", label: "Products", size: 0.5, icon: "xo", color: "#38d6c5" },
  { id: "solutions", label: "Solutions", size: 0.46, icon: "spark", color: "#ffb547" },
  { id: "notes", label: "Notes", size: 0.44, icon: "doc", color: "#a78bfa" },
  { id: "videos", label: "Videos", size: 0.52, icon: "play", color: "#ff5c93" },
];

const HD = (() => {
  const l = Math.hypot(0, 0.17, 1);
  return [0, 0.17 / l, 1 / l];
})();

/** A projector for a W x H page at home, with the orbit tilted by pitch. */
export function camera(W, H, { pitch = 0 } = {}) {
  const dist = Math.max(8.6, 12.5 / (W / H));
  const cx = W * 0.6, cy = H * 0.47;
  const cam = HD.map((v) => v * dist);
  const z = HD; // camera looks along -z
  const x = [1, 0, 0]; // normalize(cross(up, z)) with up = +y
  const y = [0, z[2], -z[1]]; // cross(z, x)
  const f = 1 / Math.tan((18 * Math.PI) / 180);
  const a = 0.32 + pitch, c = -0.14;
  const tilt = ([px, py, pz]) => {
    // three.js Euler XYZ: R = Rx(a) Ry(0) Rz(c)
    const x1 = px * Math.cos(c) - py * Math.sin(c), y1 = px * Math.sin(c) + py * Math.cos(c), z1 = pz;
    return [x1, y1 * Math.cos(a) - z1 * Math.sin(a), y1 * Math.sin(a) + z1 * Math.cos(a)];
  };
  const dot = (u, v) => u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
  /** world point to page pixels; also the view depth */
  const project = (p) => {
    const d = [p[0] - cam[0], p[1] - cam[1], p[2] - cam[2]];
    const vx = dot(d, x), vy = dot(d, y), vz = dot(d, z);
    const nx = ((f / (W / H)) * vx) / -vz, ny = (f * vy) / -vz;
    return { x: ((nx + 1) / 2) * W - W / 2 + cx, y: ((1 - ny) / 2) * H - H / 2 + cy, depth: -vz };
  };
  /** pixels per world unit at a view depth */
  const ppu = (depth) => (f * H) / 2 / depth;
  const ring = (n = 160, r = 2.25) =>
    Array.from({ length: n + 1 }, (_, i) => {
      const t = (i / n) * Math.PI * 2;
      return project(tilt([Math.cos(t) * r, 0, Math.sin(t) * r]));
    });
  const globe = (i, yaw = 0) => {
    const ang = (i / 5) * Math.PI * 2 + 0.35;
    const r = 2.25 * (0.92 + (i % 2) * 0.12);
    const lx = Math.cos(ang) * r, ly = ((i % 3) - 1) * 0.28, lz = Math.sin(ang) * r;
    const ox = lx * Math.cos(yaw) + lz * Math.sin(yaw), oz = -lx * Math.sin(yaw) + lz * Math.cos(yaw);
    const w = tilt([ox, ly, oz]);
    const p = project(w);
    return { ...p, r: SECTIONS[i].size * ppu(p.depth), world: w };
  };
  return { project, tilt, ring, globe, ppu, dist, cx, cy };
}

/** SVG path data through points (already mapped to the frame). */
export const pathOf = (pts) => pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join("");
