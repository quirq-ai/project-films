// The desk: where a company decides whether to sign. Each runs the same small program on its own
// ledger and signs what comes out. Two plates share the parts:
//   desk     frame 06: the grower and the roaster, the two programs alike, the two bills signed
//   altered  frame 18: the roaster and the importer, both programs wired to say yes, one bill
//            that gives the container away, and the grower's own ledger taking it in
import { arrow, display, line, mono, note, path_, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { book, emblem, machine, pen, sheet, signature } from "./parts.mjs";

const p = pen();
const solid = (items) => items.map((x) => x.replace("<path ", '<path class="solid" '));
const NAME = { grower: "GROWER", roaster: "ROASTER", importer: "IMPORTER" };
const tag = (who, x, y, r = 17) => [p.circle(x, y, r * 1.42), ...emblem(p, who, x, y, r), mono(x + 36, y + 7, NAME[who], { size: 21, ls: 5, weight: 500 })];
const gearsOf = (G, key, m) => m.gears.forEach((g, i) => { G[`${key}${i}`] = { w: 2, items: g }; });

// ------------------------------------------------------------------ frame 06
{
  const G = {};
  writePlate("desk", "The same small program, run twice on two ledgers", { con: [], main: [], det: [], acc: [], lbl: [] });
  for (const [k, who, bx, mx, dir] of [["g", "grower", 172, 566, 1], ["r", "roaster", 1428, 1034, -1]]) {
    const b = book(bx, 290, 300, 186, { at: [-58, 46, 66], stack: 3 });
    G[`b${k}d`] = { w: 1.25, items: [...solid(b.main.slice(0, 2)), ...b.det] };
    G[`b${k}`] = { w: 2.6, items: b.main };
    G[`t${k}`] = { w: 2, items: tag(who, bx - 78, 148) };
    G[`o${k}`] = { w: 0, items: [display(bx - 72, 290 + 38, "7", { anchor: "middle", size: 112 }), note(bx + 73, 290 + 30, "grower", { anchor: "middle", size: 42 })] };
    const m = machine(mx, 284, 1.12);
    G[`m${k}d`] = { w: 1.25, items: [...solid(m.main), ...m.det] };
    G[`m${k}`] = { w: 2.6, items: m.main };
    gearsOf(G, `g${k}`, m);
    G[`in${k}`] = { w: 3, items: [arrow(bx + dir * 172, 284, mx - dir * 164, 284, 13)] };
    // what comes out: the same bill, and one signature on each
    const x = k === "g" ? 62 : 868, y = 486, w = 670, h = 330, s = sheet(x, y, w, h, { fold: 30, head: 50 });
    G[`out${k}`] = { w: 3, items: [arrow(mx, 384, mx, 474, 13)] };
    G[`p${k}d`] = { w: 1.25, items: [...solid(s.main), ...s.det] };
    G[`p${k}`] = { w: 2.6, items: [...s.main, mono(x + 24, y + 34, "BILL OF SALE", { size: 21, ls: 5, weight: 500 })] };
    G[`c${k}`] = { w: 0, items: [mono(x + 24, y + 98, "container 7", { size: 33, ls: 0 }), mono(x + 24, y + 142, "owner: grower -> roaster", { size: 33, ls: 0, weight: 500 })] };
    G[`s${k}`] = { w: 3.4, items: [signature(who, x + 60, y + 252, 1.62)] };
    G[`h${k}`] = { w: 1.8, items: [line(x + 24, y + 262, x + w - 24, y + 262), mono(x + 24, y + 308, who === "grower" ? "304402202c586757f283a1519bb8024d..." : "3046022100c4061ce8bd908c71f9be19...", { size: 27, ls: 0 })] };
  }
  G.same = { w: 4, items: [line(776, 275, 824, 275), line(776, 293, 824, 293)] };
  appendKeyed("desk", G);
}

// ------------------------------------------------------------------ frame 18
{
  const G = {};
  writePlate("altered", "Two altered programs, and a ledger that accepts what they signed", { con: [], main: [], det: [], acc: [], lbl: [] });
  // the two programs, one above the other, at the left
  for (const [k, who, y] of [["r", "roaster", 262], ["i", "importer", 548]]) {
    const m = machine(150, y, 1.0, { bent: true });
    G[`m${k}d`] = { w: 1.25, items: [...solid(m.main), ...m.det] };
    G[`m${k}`] = { w: 2.6, items: m.main };
    gearsOf(G, `g${k}`, m);
    G[`w${k}`] = { w: 4, items: m.wire };
    G[`t${k}`] = { w: 2, items: tag(who, 72, y - 122) };
  }
  G.in = { w: 3, items: [arrow(298, 259, 392, 330, 13), arrow(298, 545, 392, 474, 13)] };
  // the bill they sign between them
  {
    const x = 408, y = 200, w = 500, h = 420, s = sheet(x, y, w, h, { fold: 30, head: 50 });
    G.pd = { w: 1.25, items: [...solid(s.main), ...s.det] };
    G.p = { w: 2.6, items: [...s.main, mono(x + 24, y + 34, "BILL OF SALE", { size: 21, ls: 5, weight: 500 })] };
    G.c = { w: 0, items: [mono(x + 24, y + 100, "container 7", { size: 27, ls: 0 }), mono(x + 24, y + 142, "owner: grower", { size: 27, ls: 0 })] };
    G.cn = { w: 0, items: [mono(x + 24, y + 180, "    -> importer", { size: 27, ls: 0, weight: 500 })] };
    G.lr = { w: 1.8, items: [line(x + 24, y + 274, x + w - 24, y + 274)] };
    G.li = { w: 1.8, items: [line(x + 24, y + 372, x + w - 24, y + 372)] };
    G.sr = { w: 3.4, items: [signature("roaster", x + 44, y + 266, 1.35), mono(x + w - 24, y + 266, "roaster", { anchor: "end", size: 20, ls: 0 })] };
    G.si = { w: 3.4, items: [signature("importer", x + 44, y + 364, 1.35), mono(x + w - 24, y + 364, "importer", { anchor: "end", size: 20, ls: 0 })] };
  }
  G.to = { w: 3, items: [arrow(924, 410, 1012, 410, 13)] };
  // the grower's own ledger
  {
    const x = 1290, y = 400, b = book(x, y, 500, 320, { at: [-100, 62, 84, 106], stack: 4 });
    G.bgd = { w: 1.25, items: [...solid(b.main.slice(0, 2)), ...b.det] };
    G.bg = { w: 2.6, items: b.main };
    G.tg = { w: 2, items: tag("grower", x - 78, 172) };
    G.o = { w: 0, items: [display(x - 122, y + 48, "7", { anchor: "middle", size: 168 }), note(x + 124, y + 40, "grower", { anchor: "middle", size: 57 })] };
    G.n = { w: 3.4, items: [line(x + 40, y + 20, x + 204, y + 20), note(x + 124, y - 34, "importer", { anchor: "middle", size: 57 })] };
    G.ok = { w: 3.4, items: [`<rect class="solid" x="${x + 32}" y="${y + 64}" width="180" height="52" rx="5"/>`, `<rect x="${x + 32}" y="${y + 64}" width="180" height="52" rx="5"/>`, mono(x + 122, y + 100, "VALID", { anchor: "middle", size: 29, ls: 5, weight: 600 })] };
  }
  appendKeyed("altered", G);
}
