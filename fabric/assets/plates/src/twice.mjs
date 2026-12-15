// Frame 07: the same container, sold twice. Two bills leave container 7, one to the roaster and
// one to the importer, and each carries the two signatures the rule asks for.
import { curveArrow, line, mono, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { container, emblem, pen, sheet, signature } from "./parts.mjs";

const p = pen();
const solid = (items) => items.map((x) => x.replace("<path ", '<path class="solid" '));
writePlate("twice", "Container 7, sold twice, each sale signed by two", { con: [], main: [], det: [], acc: [], lbl: [] });
const G = {};
const c = container(-100, 528, 1.06);
G.boxd = { w: 1.25, items: [...solid(c.solid), ...c.det] };
G.box = { w: 2.6, items: [...c.main, ...c.lbl] };
G.own = { w: 2, items: [p.circle(-76, 316, 24), ...emblem(p, "grower", -76, 316, 17), mono(-40, 323, "GROWER", { size: 21, ls: 5, weight: 500 })] };
const X = 440, WW = 740, HH = 322;
for (const [k, to, y, sig] of [["a", "roaster", 116, "304402202c586757...  3046022100c4061c..."], ["b", "importer", 478, "30430220333207...  3046022100b2d579..."]]) {
  const s = sheet(X, y, WW, HH, { fold: 30, head: 50 });
  G[`p${k}d`] = { w: 1.25, items: [...solid(s.main), ...s.det] };
  G[`p${k}`] = { w: 2.6, items: [...s.main, mono(X + 24, y + 34, "BILL OF SALE", { size: 21, ls: 5, weight: 500 })] };
  G[`c${k}`] = { w: 0, items: [mono(X + 24, y + 102, "container 7", { size: 27, ls: 0 }), mono(X + 24, y + 144, `owner: grower -> ${to}`, { size: 27, ls: 0, weight: 500 })] };
  G[`l${k}`] = { w: 1.8, items: [line(X + 24, y + 264, X + 350, y + 264), line(X + 390, y + 264, X + 716, y + 264), mono(X + 350, y + 298, "grower", { anchor: "end", size: 21, ls: 0 }), mono(X + 716, y + 298, to, { anchor: "end", size: 21, ls: 0 })] };
  G[`g${k}`] = { w: 3.4, items: [signature("grower", X + 44, y + 254, 1.45)] };
  G[`o${k}`] = { w: 3.4, items: [signature(to, X + 412, y + 254, 1.45)] };
}
G.to1 = { w: 3, items: [curveArrow(316, 430, 350, 290, 426, 280, 13)] };
G.to2 = { w: 3, items: [curveArrow(316, 500, 350, 640, 426, 646, 13)] };
appendKeyed("twice", G);
