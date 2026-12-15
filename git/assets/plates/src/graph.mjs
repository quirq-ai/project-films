// graph: TWO BRANCHES, AND THE COMMIT THEY SHARE. The lab's history (lab/out.txt, step 6):
// arrows point the way Git stores them, from a commit to the one before it. The two commits both
// branches share are the plate; the tips, the walk back, the ring and the merge are keyed.
//
//   node assets/plates/src/graph.mjs

import { line, circle, path_, centreLine, hatchCircle, ticks, mono, note, writePlate, P, arrowHead } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { N } from "./graph-geo.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const R = 46;
const node = ([x, y]) => [circle(x, y, R), circle(x, y, R - 11), hatchCircle(x, y, R - 12, 8)];
const name = ([x, y], id, msg, up = false) => (up ? [mono(x, y - R - 46, id, { anchor: "middle", size: 23, ls: 0.5, weight: 600 }), note(x, y - R - 18, msg, { anchor: "middle", size: 28 })] : [mono(x, y + R + 44, id, { anchor: "middle", size: 23, ls: 0.5, weight: 600 }), note(x, y + R + 75, msg, { anchor: "middle", size: 28 })]);
/** An edge from a commit to its parent: child edge to parent edge, with a head. */
const edge = (c, p, off = 0) => {
  const a = Math.atan2(p[1] - c[1], p[0] - c[0]), nx = -Math.sin(a) * off, ny = Math.cos(a) * off;
  const x1 = c[0] + Math.cos(a) * (R + 6) + nx, y1 = c[1] + Math.sin(a) * (R + 6) + ny;
  const x2 = p[0] - Math.cos(a) * (R + 10) + nx, y2 = p[1] - Math.sin(a) * (R + 10) + ny;
  return path_(`M${P(x1, y1)}L${P(x2, y2)}` + arrowHead(x2, y2, a, 15));
};
const tag = (x, y, s, w) => [path_(`M${P(x - w / 2, y)}L${P(x + w / 2, y)}L${P(x + w / 2, y + 44)}L${P(x - w / 2, y + 44)}Z`), mono(x, y + 30, s, { anchor: "middle", size: 24, ls: 1, weight: 600 })];

// ---------------------------------------------------------------- guides: three lanes and a clock
con.push(centreLine(760, N.m[1], 1560, N.m[1]), centreLine(60, N.c2[1], 1560, N.c2[1]), centreLine(640, N.f[1], 1560, N.f[1]));
for (const [x, t] of [[N.c1[0], "09:00"], [N.c2[0], "09:05"], [N.f[0], "09:10"], [N.m[0], "09:15"], [N.g[0], "09:20"]]) {
  con.push(line(x, 792, x, 812));
  lbl.push(mono(x, 840, t, { anchor: "middle", size: 18, ls: 1 }));
}
con.push(line(60, 802, 1540, 802), ticks(60, 802, 1540, 802, 74, 5, 5, 1));

main.push(...node(N.c1).slice(0, 1), ...node(N.c2).slice(0, 1), edge(N.c2, N.c1));
det.push(...node(N.c1).slice(1), ...node(N.c2).slice(1));
lbl.push(...name(N.c1, "91c3c7a", "First commit"), ...name(N.c2, "7d77d73", "Second commit"));
writePlate("graph", "Two branches and the commit they share", { con, main, det, acc, lbl });

const [mx, my] = N.m, [fx, fy] = N.f, [gx, gy] = N.g, [bx, by] = N.c2;
appendKeyed("graph", {
  m: { w: 2.6, items: [...node(N.m), edge(N.m, N.c2), ...name(N.m, "db005cc", "Say it twice")] },
  f: { w: 2.6, items: [...node(N.f), edge(N.f, N.c2), ...name(N.f, "683b806", "Return 42")] },
  tagm: { w: 3, items: [...tag(mx, my - 130, "main", 110), path_(`M${P(mx, my - 86)}L${P(mx, my - R - 6)}`)] },
  tagf: { w: 3, items: [...tag(fx - 150, fy - 22, "fix", 90), path_(`M${P(fx - 105, fy)}L${P(fx - R - 6, fy)}`)] },
  walkm: { w: 5, items: [edge(N.m, N.c2, -22)] },
  walkf: { w: 5, items: [edge(N.f, N.c2, 22)] },
  ring: { w: 4, items: [circle(bx, by, R + 17)] },
  g: { w: 3.4, items: [...node(N.g), edge(N.g, N.m), edge(N.g, N.f), ...name(N.g, "1ccbd0c", "Merge fix")] },
  tagg: { w: 3, items: [...tag(gx, gy - 130, "main", 110), path_(`M${P(gx, gy - 86)}L${P(gx, gy - R - 6)}`)] },
});
