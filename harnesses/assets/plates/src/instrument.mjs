// The instrument: a model held by its harness. The ball is the model. The ring is the harness,
// and it has three ports, which are the film's three chapters: a slot (the letters that go in),
// a gate (what the model asks for, let through or not) and a dial (what it all adds up to).
// Keyed parts: ring, slot, gate, dial. Centre (800, 500).
import { P, arrow, centreLine, circle, line, path_, rect, writePlate } from "./lib.mjs";
import { arc, ball, on, ring } from "./model-geo.mjs";
import { appendKeyed } from "./keyed.mjs";
import { INSTRUMENT as I } from "./instrument-geo.mjs";

const { cx, cy, rb, a, b } = I;
const bl = ball(cx, cy, rb, 22);
const con = [centreLine(cx - b - 96, cy, cx + b + 96, cy), centreLine(cx, cy - b - 16, cx, cy + b + 130)];
writePlate("instrument", "A model inside its harness: a slot, a gate and a dial", { con, main: bl.main, det: bl.det });

// ring, cut at the slot (left, above the middle) and at the gate (left, below it)
const slot = [196, 214], gate = [146, 164];
const rg = ring(cx, cy, a, b, { gaps: [gate, slot], lugs: [45, 135, 225, 315], rBall: rb, bolts: 24 });
// a degree circle outside the ring
for (let d = -68; d <= 130; d += 4) { if (d > 70 && d < 110) continue; const [x0, y0] = on(cx, cy, b + 14, d), [x1, y1] = on(cx, cy, b + (d % 20 === 0 ? 30 : 22), d); rg.det.push(line(x0, y0, x1, y1)); }

// a port's two cheeks, standing out of the ring at angle d
const cheeks = (from, to, r0, r1) => [from, to].map((d) => { const [x0, y0] = on(cx, cy, r0, d), [x1, y1] = on(cx, cy, r1, d); return line(x0, y0, x1, y1); });
const mid = (g) => (g[0] + g[1]) / 2;
// slot: a mouth, and the way in
const sm = mid(slot);
const [tx, ty] = on(cx, cy, a - 34, sm), [fx, fy] = on(cx, cy, b + 40, sm);
const slotItems = [...cheeks(slot[0], slot[1], a - 16, b + 26), arrow(fx, fy, tx, ty, 15)];
// gate: a bar across the opening, on a pivot
const [g0x, g0y] = on(cx, cy, (a + b) / 2, gate[0] - 3), [g1x, g1y] = on(cx, cy, (a + b) / 2, gate[1] + 2);
const gateItems = [...cheeks(gate[0], gate[1], a - 16, b + 26), circle(g0x, g0y, 11), line(g0x, g0y, g1x, g1y)];
// dial: a half circle under the ring, with a hand
const dy = cy + b + 6, R = 92;
const dialItems = [path_(`M${P(cx - R, dy + 22)}A${R},${R} 0 0 0 ${P(cx + R, dy + 22)}Z`), circle(cx, dy + 22, 7), line(cx - 26, dy - 8, cx - 26, dy + 22), line(cx + 26, dy - 8, cx + 26, dy + 22)];
for (let i = 0; i <= 10; i++) { const d = 180 - i * 18, [x0, y0] = on(cx, dy + 22, R - 8, d), [x1, y1] = on(cx, dy + 22, R - (i % 5 === 0 ? 24 : 17), d); dialItems.push(line(x0, y0, x1, y1)); }
const [hx, hy] = on(cx, dy + 22, R - 30, 48);

appendKeyed("instrument", {
  ring: { w: 2.8, items: rg.main },
  ringd: { w: 1.3, items: rg.det },
  slot: { w: 3, items: slotItems },
  gate: { w: 3, items: gateItems },
  dial: { w: 2.4, items: dialItems },
  hand: { w: 3.6, items: [line(cx, dy + 22, hx, hy)] },
});
