import { P, display, hatch, line, mono, path_, r1, rect, writePlate } from "./lib.mjs";
import { COL, GRAPH, R, SLAB, primes } from "./prop-geo.mjs";
import { appendKeyed } from "./keyed.mjs";

const g = {};
const { x, y, w, h } = SLAB, dp = 30; // depth of the slab
g.slab = { w: 2.8, items: [rect(x, y, w, h), path_(`M${P(x, y)}L${P(x + dp, y - dp)}L${P(x + w + dp, y - dp)}L${P(x + w, y)}`), path_(`M${P(x + w + dp, y - dp)}L${P(x + w + dp, y + h - dp)}L${P(x + w, y + h)}`)] };
// the dark side, and a ruled border like a cut inscription
const side = [];
for (let i = 1; i < 20; i++) { const yy = y + (h * i) / 20; side.push(`M${P(x + w, yy)}L${P(x + w + dp, yy - dp)}`); }
g.slabd = { w: 1.2, items: [rect(x + 12, y + 12, w - 24, h - 24), path_(side.join("")), ...[0, 1].map((k) => { let d = ""; for (let i = 0; i < 22; i++) { const xx = x + 22 + k * 400 + i * 18; d += `M${P(xx, y - 5)}l20 -20`; } return path_(d); })] };
const column = (c, solid) => {
  const { x: cx, w: cw } = c, t = COL.top, f = COL.foot, out = [], det = [];
  out.push(path_(`M${P(cx - 20, t)}L${P(cx + cw + 20, t)}L${P(cx + cw + 6, t + 26)}L${P(cx - 6, t + 26)}Z`));
  out.push(path_(`M${P(cx, t + 26)}L${P(cx - 4, f - 30)}`), path_(`M${P(cx + cw, t + 26)}L${P(cx + cw + 4, f - 30)}`));
  out.push(rect(cx - 12, f - 30, cw + 24, 14), rect(cx - 24, f - 16, cw + 48, 16));
  if (solid) {
    for (let i = 1; i < 8; i++) { const u = i / 8, xx = cx + cw * (0.5 - 0.5 * Math.cos(Math.PI * u)); det.push(line(xx, t + 34, xx + (u - 0.5) * 8, f - 34)); }
    let d = "";
    for (let i = 0; i < 46; i++) { const yy = t + 36 + i * 6.9; d += `M${P(cx + cw * 0.72, yy + 8)}L${P(cx + cw + 1, yy)}`; if (i % 16 === 15 || i === 45) { det.push(path_(d)); d = ""; } }
  }
  return { out, det };
};
const L = column(COL.left, true), Rr = column(COL.right, false);
g.left = { w: 2.6, items: L.out };
g.leftd = { w: 1.2, items: L.det };
// the other column is only an outline in dashes
const dash = (x1, y1, x2, y2) => { const n = Math.max(2, Math.round(Math.hypot(x2 - x1, y2 - y1) / 19)); let d = ""; for (let i = 0; i < n; i++) { const a = i / n, b = (i + 0.55) / n; d += `M${P(x1 + (x2 - x1) * a, y1 + (y2 - y1) * a)}L${P(x1 + (x2 - x1) * b, y1 + (y2 - y1) * b)}`; } return path_(d); };
const c = COL.right, t = COL.top, f = COL.foot;
g.right = { w: 2.8, items: [dash(c.x - 20, t + 1, c.x - 6, t + 26), dash(c.x + c.w + 20, t + 1, c.x + c.w + 6, t + 26), dash(c.x - 6, t + 26, c.x + c.w + 6, t + 26), dash(c.x, t + 26, c.x - 4, f - 30), dash(c.x + c.w, t + 26, c.x + c.w + 4, f - 30), dash(c.x - 12, f - 30, c.x + c.w + 12, f - 30), dash(c.x - 24, f - 16, c.x + c.w + 24, f - 16), dash(c.x - 24, f, c.x + c.w + 24, f)] };
// solid ground under one column, none under the other
const gx = [-40, c.x - 70];
g.ground = { w: 2.6, items: [line(gx[0], f, gx[1], f), path_(`M${P(gx[1], f)}L${P(gx[1] + 12, f + 26)}L${P(gx[1] + 4, f + 58)}`), path_(`M${P(c.x + c.w + 82, f + 58)}L${P(c.x + c.w + 70, f + 22)}L${P(c.x + c.w + 78, f)}L${P(940, f)}`)] };
const soil = [];
for (let i = 0; i < 5; i++) soil.push(hatch(gx[0] + i * ((gx[1] - gx[0]) / 5), f + 3, (gx[1] - gx[0]) / 5, 46 - (i % 2) * 8, 13, -48));
soil.push(hatch(c.x + c.w + 84, f + 3, 940 - (c.x + c.w + 84), 42, 13, -48));
g.groundd = { w: 1.1, items: soil };
// the count of primes up to 100, one step for each
const { x0, y0, ux, uy, n } = GRAPH, X = (v) => x0 + v * ux, Y = (v) => y0 - v * uy;
g.axes = { w: 1.6, items: [line(x0, y0, X(n) + 16, y0), line(x0, y0, x0, Y(26.5)), ...[0, 20, 40, 60, 80, 100].map((v) => line(X(v), y0, X(v), y0 + 10))] };
const stairs = [];
let d = `M${P(X(0), Y(0))}L${P(X(2), Y(0))}`;
primes.forEach((p, i) => { d += `L${P(X(p), Y(i + 1))}L${P(X(primes[i + 1] ?? n), Y(i + 1))}`; });
g.stairs = { w: 2.6, items: [path_(d)] };
let shade = "";
const sh = [];
primes.forEach((p, i) => { shade += `M${P(X(p), Y(i + 1) + 6)}L${P(X(p), y0)}`; if (i % 9 === 8 || i === primes.length - 1) { sh.push(path_(shade)); shade = ""; } });
g.stairsd = { w: 1, items: sh };
let e = "";
for (let v = 2; v <= 100; v += 1) e += `${e ? "L" : "M"}${P(X(v), Y(R(v)))}`;
g.curve = { w: 3.6, items: [path_(e)] };
g.who = { w: 1, items: [mono(x + w / 2, y + 52, "CHRISTOPHER HOOLEY · 1967", { anchor: "middle", size: 21, ls: 4 })] };
g.ins = { w: 1, items: [display(x + w / 2, y + 126, "Primes like seven never run out", { anchor: "middle", size: 62 })] };
g.num = { w: 1, items: [0, 20, 40, 60, 80, 100].map((v) => mono(X(v), y0 + 34, String(v), { anchor: "middle", size: 19, ls: 0 })) };
writePlate("prop", "A result that rests on one solid column and one that is only an if", {});
appendKeyed("prop", g);
console.log("R(100) =", r1(R(100) * 100) / 100, "primes", primes.length);
