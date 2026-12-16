import { P, circle, hatchCircle, line, path_, writePlate } from "./lib.mjs";
import { TEETH, WHEELS, digits, gear } from "./wheels-geo.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], lbl = [], groups = {};
for (const [k, c] of Object.entries(WHEELS)) {
  con.push(circle(c.x, c.y, c.r)); // the pitch circles touch: that is where the wheels mesh
  const rim = c.r - 27 - 13, hub = c.n === 6 ? c.r * 0.34 : c.r * 0.6;
  const spokes = [];
  const m = c.n === 6 ? 6 : c.n * 2;
  let d = "";
  for (let i = 0; i < m; i++) { const a = c.phase + (i * 2 * Math.PI) / m + (c.n === 6 ? Math.PI / 6 : 0); d += `M${P(c.x + hub * Math.cos(a), c.y + hub * Math.sin(a))}L${P(c.x + rim * Math.cos(a), c.y + rim * Math.sin(a))}`; if (i % 8 === 7 || i === m - 1) { spokes.push(path_(d)); d = ""; } }
  // a shaded band inside the rim, on the side away from the light
  const band = [];
  for (let i = 0; i < 60; i++) { const a = (-20 + i * 2.4) * (Math.PI / 180), r2 = rim - 3, r1_ = r2 - (c.n === 6 ? 8 : 15) * Math.sin((i / 59) * Math.PI); band.push(`M${P(c.x + r1_ * Math.cos(a), c.y + r1_ * Math.sin(a))}L${P(c.x + r2 * Math.cos(a), c.y + r2 * Math.sin(a))}`); }
  groups[k] = { w: 2.6, items: [path_(gear(c)), circle(c.x, c.y, rim), circle(c.x, c.y, hub), `<g class="thin" stroke-width="1.2">${spokes.join("")}</g>`] };
  groups[`${k}d`] = { w: 1, items: digits(c, TEETH[k]) };
  groups[`${k}s`] = { w: 1.2, items: [0, 1, 2].map((q) => path_(band.slice(q * 20, q * 20 + 20).join(""))) };
}
groups.hub = { w: 2.2, items: [circle(WHEELS.w6.x, WHEELS.w6.y, 9)] };
writePlate("wheels", "Three wheels in mesh carrying the digits of 1/7, 1/17 and 1/19", { con, lbl });
appendKeyed("wheels", groups);
