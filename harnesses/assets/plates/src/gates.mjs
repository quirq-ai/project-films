// Ten gates: the opening in the ring, once for each harness (frame 11). Drawn one to one (mount
// ONE). Keyed parts for cell i: f<i> your file, l<i> the line in it, w<i> the ring, b<i> the bar,
// g<i> the slip.
import { P, circle, line, path_, r1, rect, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { GATE as G, GRID, cell } from "./gates-geo.mjs";

const OX = 160, OY = 40;
const con = [], K = {};
for (let i = 0; i < 10; i++) {
  const [cx, cy] = cell(i), x = cx - OX, y = cy - OY;
  con.push(line(x, y + G.bot + 8, x + GRID.w, y + G.bot + 8));
  const [fx, fy, fw, fh] = G.file, c = 20;
  K[`f${i}`] = { w: 2, items: [
    path_(`M${P(x + fx, y + fy)}H${r1(x + fx + fw - c)}L${P(x + fx + fw, y + fy + c)}V${r1(y + fy + fh)}H${r1(x + fx)}Z`),
    path_(`M${P(x + fx + fw - c, y + fy)}V${r1(y + fy + c)}H${r1(x + fx + fw)}`),
    ...[[18, 30], [35, 46], [80, 42], [93, 28]].map(([dy, len]) => line(x + fx + 14, y + fy + dy, x + fx + 14 + len, y + fy + dy)) ] };
  const [lx, ly, lw, lh] = G.line;
  K[`l${i}`] = { w: 2, items: [rect(x + lx, y + ly, lw, lh)] };
  const a = x + G.wall - G.wallW / 2, b = a + G.wallW, items = [], fine = [];
  for (const [y0, y1] of [[G.top, G.open[0]], [G.open[1], G.bot]]) {
    items.push(rect(a, y + y0, G.wallW, y1 - y0), line(a - 8, y + (y0 === G.top ? y1 : y0), b + 8, y + (y0 === G.top ? y1 : y0)));
    for (let j = 1; j <= 3; j++) fine.push(line(b - j * 5, y + y0 + 4 + j * 2, b - j * 5, y + y1 - 4 - j * 2));
    if (y0 === G.top) fine.push(circle(a + 11, y + (y0 + y1) / 2, 4.5));
  }
  K[`w${i}`] = { w: 2.2, items };
  K[`v${i}`] = { w: 1.2, items: fine };
  const [px, py] = G.pivot;
  K[`b${i}`] = { w: 6, items: [line(x + px, y + py, x + px, y + py - G.bar)] };
  K[`o${i}`] = { w: 2.4, items: [circle(x + px, y + py, 8)] };
  const [sx, sy, sw, sh] = G.slip, q = 9, X = x + sx, Y = y + sy;
  K[`g${i}`] = { w: 2.2, items: [path_(`M${P(X + q, Y)}H${r1(X + sw - q)}A${q},${q} 0 0 0 ${P(X + sw, Y + q)}V${r1(Y + sh - q)}A${q},${q} 0 0 0 ${P(X + sw - q, Y + sh)}H${r1(X + q)}A${q},${q} 0 0 0 ${P(X, Y + sh - q)}V${r1(Y + q)}A${q},${q} 0 0 0 ${P(X + q, Y)}Z`)] };
}
writePlate("gates", "Ten gates: the opening in the ring, once for each harness", { con });
appendKeyed("gates", K);
