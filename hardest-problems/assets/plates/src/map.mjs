// The map: an engraved chart. Lands are parts of mathematics, five problems stand between two of
// them, and the open sea is where the dots will land. Marks and dots are drawn by the scenes
// (src/scenes/_map.mjs), because their state changes; everything here stays still.
import { P, hatchCircle, path_, rand, writePlate } from "./lib.mjs";
import { BAY, BOX, BRIDGES, LAND, MARKS, NAMES, contours, sea, smooth } from "./map-geo.mjs";
import { bridge, rose, whirl } from "./figures.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [];
const f = (x, y) => sea(x, y);
// the coast, then water lines that fade as they leave it; none inside the round bay
for (const c of contours(f, 0, BOX)) main.push(path_(smooth(c.pts, c.closed)));
const open = (c) => {
  const runs = [[]];
  for (const p of c.pts) if (Math.hypot(p[0] - BAY.x, p[1] - BAY.y) < BAY.r + 2) runs.push([]); else runs[runs.length - 1].push(p);
  if (runs.length === 1) return [c];
  if (c.closed) runs[0] = [...runs.pop(), ...runs[0]];
  return runs.filter((r) => r.length > 8).map((pts) => ({ pts, closed: false }));
};
for (const [level, to, every] of [[8, det, 2], [19, con, 2], [34, con, 3]]) for (const c of contours(f, level, BOX).flatMap(open)) to.push(path_(smooth(c.pts, c.closed, every)));

// lines of bearing from the rose, on open water only
const R0 = { x: 1640, y: 796 };
let ray = "";
for (let k = 0; k < 32; k++) {
  const a = (k * Math.PI) / 16;
  let open = null;
  for (let t = 70; t < 1900; t += 6) {
    const x = R0.x + t * Math.cos(a), y = R0.y + t * Math.sin(a);
    const ok = x > BOX.x0 && x < BOX.x1 && y > BOX.y0 && y < BOX.y1 && sea(x, y) > 40;
    if (ok && !open) open = [x, y];
    if ((!ok || t + 6 >= 1900) && open) { if (Math.hypot(x - open[0], y - open[1]) > 40) ray += `M${P(...open)}L${P(x, y)}`; open = null; }
    if (x < BOX.x0 || x > BOX.x1 || y < BOX.y0 || y > BOX.y1) break;
  }
}
con.push(path_(ray));
const r = rose(R0.x, R0.y, 54);
main.push(...r.main.slice(0, 2)); det.push(...r.main.slice(2), ...r.det);

// shade the coast on the side away from the light: short strokes just inside it, in short runs
// (one long path of strokes would not draw on: the runtime rounds its dash offset)
const shade = [];
for (const c of contours(f, -1, BOX)) {
  for (let i = 0; i < c.pts.length; i += 1) {
    const [x, y] = c.pts[i], e = 3, gx = sea(x + e, y) - sea(x - e, y), gy = sea(x, y + e) - sea(x, y - e), g = Math.hypot(gx, gy) || 1;
    const lit = (gx + gy) / g; // light from the upper left
    if (lit < 0.35) continue;
    const L = 5 + 9 * (lit - 0.35) * (0.7 + 0.3 * rand(i, 4));
    shade.push(`M${P(x, y)}L${P(x - (gx / g) * L, y - (gy / g) * L)}`);
  }
}
for (let i = 0; i < shade.length; i += 18) det.push(path_(shade.slice(i, i + 18).join("")));

// the bridges, and the two figures of physics
for (const [x1, x2, y] of Object.values(BRIDGES)) {
  const b = bridge(x1, x2, y, { n: Math.round((x2 - x1) / 30), h: 24, rise: 9, rail: 6, tick: 8 });
  det.push(`<rect x="${x1 - 2}" y="${y - 16}" width="${x2 - x1 + 4}" height="41" fill="var(--bg)" stroke="none"/>`, ...b.main, ...b.det);
}
det.push(...whirl(MARKS.ns.x, MARKS.ns.y, 72, { arms: 12, r0: 9 }));
const { x: yx, y: yy } = MARKS.ym;
for (const [tilt, rx] of [[-0.42, 104], [0.42, 104]]) {
  let d = "";
  for (let i = 0; i <= 72; i++) { const a = (i / 72) * Math.PI * 2, u = rx * Math.cos(a), v = 34 * Math.sin(a); d += `${i ? "L" : "M"}${P(yx + u * Math.cos(tilt) - v * Math.sin(tilt), yy + u * Math.sin(tilt) + v * Math.cos(tilt))}`; }
  con.push(path_(d + "Z"));
}
for (const n of [0, 1]) for (let i = 0; i < 11; i++) {
  const a = (i / 11) * Math.PI * 2 + n * 0.285, R = n ? 47 : 60, x = yx + R * Math.cos(a), y = yy + R * 0.95 * Math.sin(a), r = 12.5;
  det.push(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="var(--bg)"/>`);
  if (i % 2) det.push(hatchCircle(x, y, r * 0.9, 4.4));
}
const { x: sx, y: sy } = MARKS.pnp;
let gap = "";
for (let y = sy - 170; y < sy + 176; y += 16) gap += `M${P(sx, y)}L${P(sx, y + 8)}`;
con.push(path_(gap));

writePlate("map", "A chart of mathematics with ten open problems", { con, main, det });
appendKeyed("map", { names: { w: 0, items: NAMES.map(([s, x, y]) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="21" letter-spacing="5" class="display" font-family="Instrument Serif, serif" fill="currentColor" stroke="none">${s}</text>`) } });
