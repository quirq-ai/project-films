// Frame 14: a pinch of salt. Above, the price and its hash on the record; below, the importer's
// guess, and they match. A cellar tips thirty-two digits over the price, the record's hash becomes
// another one, and the right guess no longer matches it.
import { arrow, display, line, mono, path_, rand, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { fingerprint, pen, range } from "./parts.mjs";

const p = pen();
const solid = (items) => items.map((x) => x.replace("<path ", '<path class="solid" '));
writePlate("salt", "The price with salt, and the importer's guess without it", { con: [], main: [], det: [], acc: [], lbl: [] });
const G = {};
const slip = (x, y, w, h) => p.path(`M${x} ${y}H${x + w}V${y + h}H${x}Z`);
const hash = (y, a, b) => [mono(920, y - 14, a, { size: 37, ls: 0, weight: 500 }), mono(920, y + 34, b, { size: 37, ls: 0, weight: 500 })];
const OLD = ["73e0281098c40fdd", "acc71b4113d126a7..."], NEW = ["bac86514bb7329e1", "65fd02d456b35602..."];
const A = 432, B = 668;

// ------------------------------------------------------------------ above: the record
G.ad = { w: 1.2, items: solid([slip(-60, A - 80, 620, 160)]) };
G.a = { w: 2.6, items: [slip(-60, A - 80, 620, 160)] };
G.at = { w: 0, items: [display(-36, A - 8, "$128,640.00", { size: 72 })] };
G.st = { w: 0, items: [..."5f1d7a90c3e84b26a1f07d3c9be2648d"].map((c, i) => mono(-34 + i * 18, A + 53, c, { size: 30, ls: 0, weight: 500 })) };
G.aa = { w: 3, items: [arrow(580, A, 692, A, 13)] };
G.fo = { w: 2.4, items: fingerprint(796, A, 90, 0) };
G.ho = { w: 0, items: hash(A, ...OLD) };
G.fa = { w: 2.4, items: fingerprint(796, A, 90, 0.9) };
G.ha = { w: 0, items: hash(A, ...NEW) };

// ------------------------------------------------------------------ below: the importer's guess
G.bd = { w: 1.2, items: solid([slip(-60, B - 58, 620, 116)]) };
G.b = { w: 2.6, items: [slip(-60, B - 58, 620, 116)] };
G.bt = { w: 0, items: [display(-36, B + 25, "$128,640.00", { size: 72 })] };
G.ba = { w: 3, items: [arrow(580, B, 692, B, 13)] };
G.fb = { w: 2.4, items: fingerprint(796, B, 90, 0) };
G.hb = { w: 0, items: hash(B, ...OLD) };

// ------------------------------------------------------------------ the same, or not
G.eq = { w: 5.4, items: [line(930, 538, 1010, 538), line(930, 560, 1010, 560)] };
G.ne = { w: 5.4, items: [line(944, 582, 996, 516)] };

// ------------------------------------------------------------------ the cellar, tipped: its mouth is at (295, 272)
{
  const q = pen(216, 212, 1.22, 128);
  G.celld = { w: 1.25, items: [...solid([q.path("M-44 74L-34 -44C-34 -86 34 -86 34 -44L44 74Z")]), path_(range(-30, 30, 10).map((x) => q.d(`M${x * 0.86} -34L${x * 1.18} 62`)).join("")), q.path("M-39 10H39M-36 -20H36")] };
  G.cell = { w: 2.8, items: [q.path("M-44 74L-34 -44H34L44 74Z"), q.path("M-34 -44C-34 -86 34 -86 34 -44"), q.path("M-50 74H50V88H-50Z"), ...[[-14, -60], [0, -66], [14, -60], [-7, -54], [7, -54]].map(([x, y]) => q.circle(x, y, 2.4))] };
  G.cellt = { w: 0, items: [mono(372, 214, "SALT", { size: 25, ls: 9, weight: 500 })] };
  const d = [];
  for (let i = 0; i < 22; i++) {
    const t = i / 22, x = 298 + (rand(i, 4) - 0.5) * (24 + 74 * t) + 8 * t, y = 284 + 58 * t + rand(i, 9) * 5;
    d.push(`M${x.toFixed(1)} ${y.toFixed(1)}L${(x + 3.4).toFixed(1)} ${(y + 4.6).toFixed(1)}`);
  }
  G.grain = { w: 3.6, items: d.map((s) => path_(s)) };
}
appendKeyed("salt", G);
