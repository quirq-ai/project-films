// Frame 20: the hard part. Who signs, who pays, who joins: a page waiting for names, a pile of
// coins, and an empty chair, each over its own column.
import { circle, display, line, mono, path_, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { pen, range, sheet, signature } from "./parts.mjs";

const p = pen();
const solid = (items) => items.map((x) => x.replace("<path ", '<path class="solid" '));
writePlate("hard", "Who signs, who pays, who joins", { con: [], main: [], det: [], acc: [], lbl: [] });
const G = {};

// ------------------------------------------------------------------ who signs: a page for names
{
  const x = -131, y = 118, w = 250, h = 216, s = sheet(x, y, w, h, { fold: 22, head: 40 });
  G.pd = { w: 1.25, items: [...solid(s.main), ...s.det] };
  G.p = { w: 2.6, items: [...s.main, line(x + 24, y + 96, x + w - 24, y + 96), line(x + 24, y + 144, x + w - 24, y + 144), line(x + 24, y + 192, x + w - 24, y + 192)] };
  G.p1 = { w: 3, items: [signature("grower", x + 50, y + 92, 0.64)] };
  G.p2 = { w: 3, items: [signature("roaster", x + 50, y + 140, 0.64)] };
}
// ------------------------------------------------------------------ who pays: coins, stacked
{
  const pile = (x, n, base) => {
    const m = [], d = [], rx = 47, ry = 13, h = 17;
    for (let i = 0; i < n; i++) {
      const y = base - i * h, dx = [0, 4, -3, 2, -4, 1, 3][i % 7], a = x + dx;
      m.push(p.path(`M${a - rx} ${y - h}V${y}C${a - rx} ${y + ry * 1.33} ${a + rx} ${y + ry * 1.33} ${a + rx} ${y}V${y - h}`));
      d.push(path_(range(-36, 36, 12).map((u) => { const yy = ry * Math.sqrt(1 - (u / rx) ** 2); return `M${a + u} ${(y + yy - 2).toFixed(1)}V${(y + yy - h + 4).toFixed(1)}`; }).join("")));
      if (i === n - 1) { m.push(p.oval(a, y - h, rx, ry)); d.push(p.oval(a, y - h, rx - 12, ry - 4)); }
    }
    return { m, d, s: p.path(`M${x - rx - 4} ${base - n * h}H${x + rx + 4}V${base + ry}H${x - rx - 4}Z`) };
  };
  const a = pile(496, 4, 318), b = pile(610, 8, 318), c = pile(724, 6, 318);
  G.cd = { w: 1.2, items: [...a.d, ...b.d, ...c.d] };
  G.c = { w: 2.5, items: [...a.m, ...b.m, ...c.m] };
}
// ------------------------------------------------------------------ who joins: an empty chair
{
  const q = pen(1214, 334);
  G.hd = { w: 1.25, items: [...solid([q.path("M-66 -216C-40 -226 40 -226 66 -216L62 -112H-62Z"), q.path("M-74 -104H74L86 -72H-86Z")]), path_(range(-48, 48, 16).map((x) => q.d(`M${x} -212V-120`)).join("")), q.path("M-80 -88H80"), q.path("M-60 -30H60M-60 -22H60")] };
  G.h = { w: 2.6, items: [q.path("M-66 -216C-40 -226 40 -226 66 -216L62 -112H-62Z"), q.path("M-74 -104H74L86 -72H-86Z"), q.path("M-82 -72L-74 0M82 -72L74 0M-46 -72L-42 -8M46 -72L42 -8"), q.path("M-58 -112V-104M58 -112V-104")] };
}
appendKeyed("hard", G);
