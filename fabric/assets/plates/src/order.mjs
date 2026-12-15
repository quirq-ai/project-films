// Frame 08: the ordering service as a numbering machine. Signed bills go in at the left, the
// machine gives them an order and nothing else, and one numbered block comes out three times.
import { arrow, curveArrow, display, line, mono, note, path_, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { book, emblem, gear, pen, range, sheet, signature } from "./parts.mjs";

const p = pen();
const solid = (items) => items.map((x) => x.replace("<path ", '<path class="solid" '));
writePlate("order", "The ordering service: bills in, one numbered block out, three times", { con: [], main: [], det: [], acc: [], lbl: [] });
const G = {};

// ------------------------------------------------------------------ the bills, signed already
for (const [k, to, x, y] of [["a", "roaster", -90, 238], ["b", "importer", -60, 420]]) {
  const w = 268, h = 150, s = sheet(x, y, w, h, { fold: 20, head: 0.1 });
  G[`p${k}d`] = { w: 1.2, items: [...solid(s.main), s.det[0]] };
  G[`p${k}`] = { w: 2.6, items: s.main };
  G[`c${k}`] = { w: 2.4, items: [mono(x + 18, y + 40, "container 7", { size: 23, ls: 0 }), mono(x + 18, y + 72, `-> ${to}`, { size: 23, ls: 0, weight: 500 }), signature("grower", x + 16, y + 128, 0.62), signature(to, x + 142, y + 128, 0.6)] };
}
G.in = { w: 3, items: [arrow(196, 313, 292, 356, 13), arrow(226, 495, 292, 462, 13)] };

// ------------------------------------------------------------------ the machine
{
  const q = pen(520, 408), m = [], d = [];
  m.push(q.path("M-206 132V-92Q-206 -120 -178 -120H178Q206 -120 206 -92V132Z"), q.path("M-224 132H224V156H-224Z"));
  // the mouth, the lid, the feet
  m.push(q.path("M-206 -70H-232V80H-206M206 -44H230V58H206"));
  d.push(q.path("M-232 -58H-220V68H-232"), q.path("M-196 156V174H-156V156M156 156V174H196V156"), q.path("M-186 -100H186V112H-186Z"));
  d.push(path_([[-196, -110], [196, -110], [-196, 122], [196, 122]].map(([x, y]) => q.d(`M${x - 4} ${y}H${x + 4}M${x} ${y - 4}V${y + 4}`)).join("")));
  // four number wheels
  for (let i = 0; i < 4; i++) {
    const x = -122 + i * 62;
    m.push(q.rect(x, -60, 56, 92));
    d.push(path_([-52, -46, 18, 24].map((y) => q.d(`M${x + 4} ${y}H${x + 52}`)).join("")));
  }
  d.push(q.path("M-136 -74H140V46H-136Z"));
  // the press above, and its drive at the side
  m.push(q.path("M-56 -120V-150H56V-120M-26 -150V-186H26V-150M-44 -186H44V-200H-44Z"));
  d.push(path_(range(-176, -156, 7).map((y) => q.d(`M-26 ${y}H26`)).join("")));
  G.machd = { w: 1.25, items: [...solid([q.path("M-206 132V-92Q-206 -120 -178 -120H178Q206 -120 206 -92V132H224V156H-224V132ZM-56 -120V-150H56V-120ZM-232 -70H-206V80H-232Z")]), ...d] };
  G.mach = { w: 2.6, items: m };
  G.num0 = { w: 0, items: [0, 1, 2].map((i) => display(...q.at(-122 + i * 62 + 28, 10), "0", { anchor: "middle", size: 76 })) };
  G.n7 = { w: 0, items: [display(...q.at(-122 + 3 * 62 + 28, 10), "7", { anchor: "middle", size: 76 })] };
  G.n8 = { w: 0, items: [display(...q.at(-122 + 3 * 62 + 28, 10), "8", { anchor: "middle", size: 76 })] };
  G.plate = { w: 1.4, items: [q.rect(-136, 62, 276, 36), mono(...q.at(2, 87), "ORDERING SERVICE", { anchor: "middle", size: 21, ls: 3, weight: 500 })] };
  G.out = { w: 3, items: [arrow(766, 415, 846, 415, 13)] };
}

// ------------------------------------------------------------------ block 8, bound
{
  const x = 862, y = 282, w = 300, h = 264, t = 22;
  const face = p.path(`M${x} ${y}H${x + w}V${y + h}H${x}Z`);
  G.blockd = { w: 1.25, items: [...solid([p.path(`M${x} ${y}L${x + t} ${y - t}H${x + w + t}V${y + h - t}L${x + w} ${y + h}H${x}Z`)]), path_([6, 11, 16].map((o) => `M${x + o} ${y - o}H${x + w + o}V${y + h - o}`).join("")), p.path(`M${x + 14} ${y + 66}H${x + w - 14}M${x + 14} ${y + 71}H${x + w - 14}`)] };
  G.block = { w: 2.6, items: [face, p.path(`M${x} ${y}L${x + t} ${y - t}H${x + w + t}L${x + w} ${y}`), p.path(`M${x + w + t} ${y - t}V${y + h - t}L${x + w} ${y + h}`)] };
  G.bname = { w: 0, items: [display(x + 20, y + 52, "block 8", { size: 52 })] };
  G.line1 = { w: 0, items: [display(x + 22, y + 138, "1", { size: 66 }), mono(x + 62, y + 130, "-> roaster", { size: 25, ls: 0, weight: 500 })] };
  G.line2 = { w: 0, items: [display(x + 20, y + 224, "2", { size: 66 }), mono(x + 62, y + 216, "-> importer", { size: 25, ls: 0, weight: 500 })] };
}

// ------------------------------------------------------------------ three ledgers, the same block in each
for (const [k, who, y] of [["g", "grower", 196], ["r", "roaster", 415], ["i", "importer", 634]]) {
  const x = 1476, b = book(x, y, 214, 130, { at: [-36, 40], stack: 2 });
  G[`b${k}d`] = { w: 1.15, items: [...solid(b.main.slice(0, 2)), ...b.det] };
  G[`b${k}`] = { w: 2.4, items: b.main };
  G[`e${k}`] = { w: 2, items: [p.circle(x + 152, y, 25), ...emblem(p, who, x + 152, y, 18)] };
  G[`k${k}`] = { w: 0, items: [display(x, y + 22, "block 8", { anchor: "middle", size: 48 })] };
}
G.send = { w: 3, items: [curveArrow(1206, 372, 1290, 214, 1350, 206, 13), arrow(1206, 415, 1350, 415, 13), curveArrow(1206, 458, 1290, 616, 1350, 626, 13)] };
appendKeyed("order", G);
