// horn: ONE MESSAGE, MANY LISTENERS. A speaking horn on its box, and a crowd. Keyed groups: box
// (with its slot), horn, crowd (one <g class="p pN"> each: an outline and a filled copy), slow (the
// one who has not heard), pile (what waits for it).
//
//   node assets/plates/src/horn.mjs

import { Sheet, line, poly, rect, rrect, circ, arc, hatch, path_, rand, r1 } from "./ink.mjs";
import { CROWD, MOUTH, SLOW } from "./horn-geo.mjs";

const s = new Sheet("horn", "A horn speaks to a crowd; one of them is slow");
Object.assign(s.w, { crowd: 2, slow: 3, pile: 2.2 });
const [mx, my] = MOUTH;
s.add("con", line(110, 866, 700, 866));

// ---------------------------------------------------------------- the box
const bx = 126, bw = 268, by = 628, bh = 238;
s.solid("main", rect(bx, by, bw, bh));
const side = poly([[bx + bw, by], [bx + bw + 26, by - 16], [bx + bw + 26, by + bh - 4], [bx + bw, by + bh]], true);
s.solid("main", side); s.add("det", hatch(side, 7, -60));
s.add("main", poly([[bx, by], [bx + 26, by - 16], [bx + bw + 26, by - 16]]));
s.add("main", rect(bx - 10, by + bh - 22, bw + 20, 22)); s.add("det", line(bx - 4, by + bh - 12, bx + bw + 4, by + bh - 12));
s.add("main", rect(bx + 22, by + 26, bw - 44, bh - 74), { w: 1.8 });
const grille = circ(bx + bw / 2, by + 102, 58);
s.add("main", grille, { w: 2 }); s.add("det", hatch(grille, 9, 90)); s.add("det", hatch(grille, 9, 0));
// the crank
s.add("main", [line(bx - 2, by + 92, bx - 14, by + 92)], { w: 4 });
// the slot for the message, on the top
s.add("main", poly([[bx + 164, by - 5], [bx + 173, by - 11], [bx + 265, by - 11], [bx + 256, by - 5]], true), { w: 2 });

// ---------------------------------------------------------------- the horn: a flare seen from its side
const x0 = 258, R = 198, r0 = 17, rx = 62;
const flare = (x) => r0 + (R - r0) * Math.pow(Math.max(0, (x - x0) / (mx - x0)), 2.15);
const N = 40, xs = Array.from({ length: N + 1 }, (_, i) => x0 + ((mx - x0) * i) / N);
const topL = xs.map((x) => [x, my - flare(x)]), botL = xs.map((x) => [x, my + flare(x)]);
// its neck, down into the box
const neck = path_(`M${x0} ${my - r0}C${x0 - 62} ${my - r0} ${x0 - 62} ${my + 60} ${x0 - 48} ${by - 10}L${x0 - 8} ${by - 10}C${x0 - 20} ${my + 80} ${x0 - 22} ${my + r0} ${x0} ${my + r0}Z`)[0];
s.solid("main", neck);
s.add("det", path_(`M${x0} ${my - r0 + 8}C${x0 - 50} ${my - r0 + 8} ${x0 - 52} ${my + 66} ${x0 - 38} ${by - 12}`));
s.solid("main", rrect(x0 - 62, by - 24, 66, 14, 4), { w: 2 });
const bell = poly([...topL, ...arc(mx, my, rx, R, -Math.PI / 2, Math.PI / 2).pts, ...botL.slice().reverse()], true);
s.cover(bell);
s.add("main", poly(topL)); s.add("main", poly(botL));
// ribs along it
for (const v of [-0.82, -0.6, -0.36, -0.12, 0.12, 0.36, 0.6, 0.82]) {
  const e = mx - rx * Math.sqrt(1 - v * v);
  s.add(Math.abs(v) > 0.5 ? "det" : "main", poly(xs.filter((x) => x <= e).map((x) => [x, my + flare(x) * v]).concat([[e, my + flare(e) * v]])), { w: 1.5 });
}
// tone under it
for (let i = 0; i < 46; i++) {
  const x = x0 + 60 + i * 5.6, f = flare(x), e = mx - rx * Math.sqrt(1 - 0.7 * 0.7);
  if (x < e) s.add("det", line(x, my + f * 0.64, x - 5, my + f * 0.96));
}
for (const x of [x0 + 12, x0 + 92]) s.add("main", [arc(x, my, flare(x) * 0.22, flare(x) + 3, Math.PI / 2, Math.PI * 1.5), arc(x + 10, my, flare(x) * 0.22, flare(x + 10) + 3, Math.PI / 2, Math.PI * 1.5)], { w: 2 });
// the mouth
const rim = circ(mx, my, rx, R);
s.solid("main", rim, { w: 3 }); s.add("main", circ(mx, my, rx - 9, R - 11), { w: 1.6 });
for (let i = 1; i < 8; i++) { const q = 1 - i * 0.12; s.add("det", circ(mx - i * 7.5, my, (rx - 9) * q * 0.92, (R - 11) * q)); }
const throat = circ(mx - 56, my, 6, 22); s.add("det", hatch(throat, 3, 45));

// ---------------------------------------------------------------- the crowd: back rows first, so the front covers them
const man = (x, y, q, cls) => {
  const p = (a) => r1(a);
  const body = `M${p(x - 30 * q)} ${p(y + 44 * q)}C${p(x - 31 * q)} ${p(y + 14 * q)} ${p(x - 16 * q)} ${p(y + 9 * q)} ${p(x - 7 * q)} ${p(y + 7 * q)}L${p(x + 7 * q)} ${p(y + 7 * q)}C${p(x + 16 * q)} ${p(y + 9 * q)} ${p(x + 31 * q)} ${p(y + 14 * q)} ${p(x + 30 * q)} ${p(y + 44 * q)}Z`;
  const head = `M${p(x)} ${p(y - 33 * q)}C${p(x + 12 * q)} ${p(y - 33 * q)} ${p(x + 17 * q)} ${p(y - 24 * q)} ${p(x + 16 * q)} ${p(y - 13 * q)}C${p(x + 15 * q)} ${p(y - 1 * q)} ${p(x + 8 * q)} ${p(y + 8 * q)} ${p(x)} ${p(y + 8 * q)}C${p(x - 8 * q)} ${p(y + 8 * q)} ${p(x - 15 * q)} ${p(y - 1 * q)} ${p(x - 16 * q)} ${p(y - 13 * q)}C${p(x - 17 * q)} ${p(y - 24 * q)} ${p(x - 12 * q)} ${p(y - 33 * q)} ${p(x)} ${p(y - 33 * q)}Z`;
  // some of them wear a hat, some a bun, some long hair: a crowd, not an icon
  const v = rand(Math.round(x * 3 + y), 2), at_ = (d) => path_(d, { x, y, s: q }).map((h) => `<path class="${cls}" d="${"M" + h.pts.map((t) => t.map(p).join(" ")).join("L") + (h.closed ? "Z" : "")}"/>`).join("");
  const hat = v < 0.2 ? at_("M-27 -20C-14 -26 14 -26 27 -20C24 -15 -24 -15 -27 -20Z") + at_("M-17 -23C-18 -44 18 -44 17 -23C8 -26 -8 -26 -17 -23Z") : "";
  const bun = v > 0.2 && v < 0.36 ? at_("M-8 -32C-12 -48 12 -48 8 -32Z") : "";
  const hair = v > 0.82 ? at_("M-21 8C-27 -20 -20 -37 0 -37C20 -37 27 -20 21 8Z") : "";
  return `<path class="${cls}" d="${body}"/>${hair}${bun}<path class="${cls}" d="${head}"/>${hat}`;
};
CROWD.forEach((c, i) => {
  if (i === SLOW) s.put(`<g class="p slow">${man(c.x, c.y, c.s, "sl bf")}</g>`, "crowd");
  else s.put(`<g class="p"><g class="o">${man(c.x, c.y, c.s, "bf")}</g><g class="f">${man(c.x, c.y, c.s, "inkf")}</g></g>`, "crowd");
});
s.save();
