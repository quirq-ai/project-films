// One model behind ten agents: the ball stands on a shaft, and ten wires drop from the shaft to
// ten windows (the scene draws the windows, so that they can move). Drawn for the wide mount.
import { P, centreLine, circle, hatch, line, mono, path_, rect, writePlate } from "./lib.mjs";
import { arc, ball, on } from "./model-geo.mjs";
import { AGENTS as A } from "./agents-geo.mjs";

const { cx, cy, r, shaft, top, pitch, x0 } = A;
const b = ball(cx, cy, r, 25);
const main = [...b.main], det = [...b.det], con = [], lbl = [];

// construction: the ball's axes, and the circle it was drawn from
con.push(centreLine(cx, cy - r - 34, cx, cy + r * 0.2), centreLine(cx - r - 60, cy, cx + r + 60, cy));
con.push(arc(cx, cy, r + 22, 188, 352));
for (let a = 190; a <= 350; a += 10) { const [p, q] = on(cx, cy, r + 22, a), [u, v] = on(cx, cy, r + (a % 50 === 0 ? 38 : 30), a); con.push(line(p, q, u, v)); }

// the shaft, in two halves that run into the ball, with bearings
const h = 9, w = Math.sqrt(r * r - (shaft - cy) * (shaft - cy));
for (const s of [-1, 1]) {
  const a = cx + s * w, z = s < 0 ? x0 - 26 : x0 + pitch * 9 + 26;
  main.push(line(a, shaft - h, z, shaft - h), line(a, shaft + h, z, shaft + h), path_(`M${P(z, shaft - h)}Q${P(z + s * 10, shaft)} ${P(z, shaft + h)}`));
  main.push(rect(Math.min(a, a + s * 26), shaft - 19, 26, 38, 4));
  for (let x = a + s * 60; s < 0 ? x > z + 20 : x < z - 20; x += s * 13) det.push(line(x, shaft + h - 2, x + 5, shaft + 1));
}
// one wire for each agent, from a clamp on the shaft
for (let i = 0; i < 10; i++) {
  const x = x0 + pitch * i, inside = Math.abs(x - cx) < w - 4;
  main.push(inside ? circle(x, shaft + 8, 7) : rect(x - 9, shaft - 15, 18, 30, 3));
  main.push(line(x, shaft + 15, x, top + 66));
}
writePlate("agents", "One model behind ten agents", { con, main, det, lbl });
