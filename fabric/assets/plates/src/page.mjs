// The ledger's first page, frames 16 and 17: the rule on the left, the member list on the right.
// Frame 17 lays three requests on the left page and lets the list answer.
import { display, line, mono, note, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { book, emblem, pen, signature } from "./parts.mjs";

const p = pen();
// large type has a tall line box: the letters are clear of each other, the boxes are not
const near = (items) => items.map((x) => x.replace("<text ", "<text data-layout-allow-overlap "));
const solid = (items) => items.map((x) => x.replace("<path ", '<path class="solid" '));
writePlate("page", "The first page of the ledger: the rule, and who is a member", { con: [], main: [], det: [], acc: [], lbl: [] });
const G = {};
const X = 800, Y = 396, W = 1440, H = 560;
const b = book(X, Y, W, H, { at: [], stack: 5 });
G.bd = { w: 1.3, items: [...solid(b.main.slice(0, 2)), ...b.det] };
G.b = { w: 2.8, items: b.main };
G.edge = { w: 3.6, items: b.main.slice(0, 2) };

// ------------------------------------------------------------------ left: the rule
const L = X - 650, R = X + 70;
G.ruleh = { w: 1.4, items: near([mono(L, 196, "THE RULE", { size: 23, ls: 6, weight: 500 }), line(L, 216, L + 570, 216)]) };
G.rule = { w: 0, items: near([display(L - 4, 432, "2 of 3", { size: 252 }), display(L, 530, "must sign", { size: 92 })]) };

// ------------------------------------------------------------------ right: the members
G.listh = { w: 1.4, items: [mono(R, 196, "THE MEMBERS", { size: 23, ls: 6, weight: 500 }), line(R, 216, R + 570, 216)] };
const row = (i) => 296 + i * 98;
for (const [i, [k, who]] of [["g", "grower"], ["r", "roaster"], ["i", "importer"]].entries())
  G[`m${k}`] = { w: 2, items: [p.circle(R + 32, row(i) - 18, 31), ...emblem(p, who, R + 32, row(i) - 18, 22), display(R + 88, row(i), who, { size: 66 }), line(R, row(i) + 26, R + 570, row(i) + 26)] };
G.four = { w: 2, items: [p.circle(R + 32, row(3) - 18, 31), mono(R + 32, row(3) - 9, "?", { anchor: "middle", size: 28, ls: 0 }), display(R + 88, row(3), "a fourth", { size: 66 })] };
G.try = { w: 2, items: [line(R + 80, row(2) - 18, R + 318, row(2) - 18)] };
G.cut = { w: 5, items: [line(R + 80, row(2) - 18, R + 318, row(2) - 18)] };

// ------------------------------------------------------------------ what changing either one takes
G.take = { w: 2, items: [line(L + 560, 832, L + 880, 832), line(L + 930, 832, L + 1250, 832)] };
G.s1 = { w: 3.6, items: [signature("grower", L + 596, 825, 1.35)] };
G.s2 = { w: 3.6, items: [signature("roaster", L + 972, 825, 1.35)] };

// ------------------------------------------------------------------ frame 17: three requests on the left page
const SLIP = [["a", ["importer"]], ["b", ["importer"]], ["c", ["grower", "roaster"]]];
for (const [i, [k, who]] of SLIP.entries()) {
  const y = 178 + i * 160, x = L - 14, w = 606, h = 142;
  const q = pen(x, y);
  G[`q${k}d`] = { w: 1.2, items: [...solid([q.path(`M0 0H${w}V${h}H0Z`)])] };
  G[`q${k}`] = { w: 2.2, items: [q.path(`M0 0H${w}V${h}H0Z`), line(x + 20, y + 112, x + 188, y + 112), line(x + 212, y + 112, x + 380, y + 112)] };
  G[`j${k}`] = { w: 3, items: who.map((n, j) => signature(n, x + 36 + j * 192, y + 107, 0.74)) };
}
appendKeyed("page", G);
