// sphere: ON A SPHERE. The cut through the Earth along the great circle that joins Reykjavík
// and Cape Town: the two radii meet at the centre at 103.09°, and the distance the app sums is
// that angle times the mean radius it uses (FACTS.md: index @197731 Ae=6371008.8, @197994
// the haversine function Ne; our measurement 11,463.59 km; the cross-check 1.79933 rad and
// 11,463.596 km). The scene reveals the angle, the radius and the working on their words, so
// those are keyed groups; the arc itself is the accent layer.
//
//   node assets/plates/src/sphere.mjs

import { line, circle, path_, centreLine, dimLine, mono, note, display, register, P, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const CX = 520, CY = 470, R = 330;
const THETA = 103.094; // degrees, from the two catalogue coordinates (FACTS.md cross-check)
const A_R = 128, A_C = A_R - THETA; // where Reykjavík and Cape Town sit on the cut (degrees, y up)
const at = (deg, r = R) => [CX + r * Math.cos((deg * Math.PI) / 180), CY - r * Math.sin((deg * Math.PI) / 180)];
const arcD = (a0, a1, r) => {
  // clockwise in degrees from a0 down to a1 (a0 > a1), as one path
  const [x0, y0] = at(a0, r), [x1, y1] = at(a1, r);
  return `M${P(x0, y0)}A${r} ${r} 0 ${a0 - a1 > 180 ? 1 : 0} 1 ${P(x1, y1)}`;
};
const [rx, ry] = at(A_R), [cx, cy] = at(A_C);

// ---------------------------------------------------------------- construction
con.push(centreLine(CX - R - 40, CY, CX + R + 40, CY));
con.push(centreLine(CX, CY - R - 36, CX, CY + R + 36));
con.push(circle(CX, CY, R + 26));
// a protractor ring: a tick every 5 degrees, longer every 30
{
  let d = "";
  for (let a = 0; a < 360; a += 5) {
    const [x0, y0] = at(a, R + 26), [x1, y1] = at(a, R + 26 + (a % 30 === 0 ? 14 : 7));
    d += `M${P(x0, y0)}L${P(x1, y1)}`;
  }
  con.push(path_(d));
}
for (const [x, y] of [[40, 40], [1560, 40], [40, 960], [1560, 960]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the Earth, cut through
main.push(circle(CX, CY, R));
main.push(line(CX, CY, rx, ry));
main.push(line(CX, CY, cx, cy));
det.push(circle(CX, CY, 5));
det.push(circle(rx, ry, 9));
det.push(circle(cx, cy, 9));

// ---------------------------------------------------------------- accent: the arc along the surface
acc.push(path_(arcD(A_R, A_C, R)));

// ---------------------------------------------------------------- labels
lbl.push(mono(CX + 14, CY + 28, "O", { size: 18, ls: 2 }));
lbl.push(mono(rx - 22, ry - 34, "REYKJAVÍK", { anchor: "end", size: 19, ls: 4, weight: 500 }));
lbl.push(mono(rx - 22, ry - 8, "64.1466° N · 21.9426° W", { anchor: "end", size: 15, ls: 1 }));
lbl.push(mono(896, cy + 30, "CAPE TOWN", { size: 19, ls: 4, weight: 500 }));
lbl.push(mono(896, cy + 56, "33.9249° S · 18.4241° E", { size: 15, ls: 1 }));
const [mx, my] = at((A_R + A_C) / 2, R + 60);
lbl.push(note(mx, my, "along the surface", { anchor: "middle", size: 26 }));

writePlate("sphere", "On a sphere: the arc from Reykjavík to Cape Town is the angle at the centre times the radius", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed groups
// the angle at the centre
const theta = {
  w: 2.2,
  items: [
    `<path pathLength="100" d="${arcD(A_R, A_C, 78)}"/>`,
    mono(536, 330, "θ = 103.09°", { size: 22, ls: 2, weight: 500 }),
  ],
};
// the radius, as a dimension line from the centre out to the left
const radius = {
  w: 1.6,
  items: [
    dimLine(CX - 8, CY, CX - R + 8, CY).replace("<path", '<path pathLength="100"'),
    mono(CX - R / 2, CY - 18, "R = 6,371,008.8 m", { anchor: "middle", size: 19, ls: 1, weight: 500 }),
    mono(CX - R / 2, CY + 36, "MEAN RADIUS", { anchor: "middle", size: 15, ls: 4 }),
  ],
};
// the working, beside the drawing
const WX = 980;
const work = {
  w: 1.4,
  items: [
    mono(WX, 450, "THE APP'S OWN SUM (HAVERSINE)", { size: 18, ls: 4 }),
    `<line pathLength="100" x1="${WX}" y1="466" x2="1560" y2="466" stroke-width="1.2"/>`,
    mono(WX, 514, "a = sin²(Δφ/2) + cos φ₁ cos φ₂ sin²(Δλ/2)", { size: 19, ls: 0 }),
    mono(WX, 560, "θ = 2 asin(√a) = 1.79933 rad", { size: 19, ls: 0 }),
    mono(WX, 606, "d = R × θ = 6,371.0088 km × 1.79933", { size: 19, ls: 0 }),
  ],
};
const result = {
  w: 1.4,
  items: [
    display(WX - 4, 738, "11,463.6", { size: 112 }),
    mono(WX + 300, 738, "KM", { size: 22, ls: 4 }),
    `<line pathLength="100" x1="${WX}" y1="768" x2="1560" y2="768" stroke-width="1.2"/>`,
    mono(WX, 806, "THE APP: 11,463.59 KM · 2 POINTS", { size: 19, ls: 3, weight: 500 }),
  ],
};
appendKeyed("sphere", { theta, radius, work, result });
