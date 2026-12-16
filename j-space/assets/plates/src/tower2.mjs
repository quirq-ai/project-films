// tower2: ANOTHER AI, ONE THAT ANYONE CAN OPEN UP. Slimmer, with a gable, thirty-four floors, and a
// pair of doors down its whole front that frame 16 swings open.
//
//   node assets/plates/src/tower2.mjs

import { Q, line, rect, path_, hatch, rand, writePlate, join, M, O, solid, box } from "./sc.mjs";
import { appendKeyed } from "./keyed.mjs";
import { T2, y2, LIT2 } from "./tower2-geo.mjs";

const { x0, x1, wall, top, ground, shaft, n, mid } = T2, H = ground - top;
const con = [line(792, ground, 1148, ground)], main = [], det = [hatch(792, ground, 350, 13, 8, -55)];
const floors = Array.from({ length: n }, (_, i) => i + 1);

// walls, cut through, and the gable
main.push(rect(x0, top, wall, H), rect(x1 - wall, top, wall, H));
det.push(hatch(x0, top, wall, H, 5.5, -50), hatch(x1 - wall, top, wall, H, 5.5, -50));
main.push(solid(`M${Q(836, top)}L${Q(mid, 194)}L${Q(1104, top)}Z`), path_(`M${Q(836, top)}L${Q(mid, 194)}L${Q(1104, top)}Z`));
det.push(path_(`M${Q(858, top - 4)}L${Q(mid, 200)}L${Q(1082, top - 4)}`), path_(O(mid, 211, 4.4)));
// the floors
main.push(join(floors.flatMap((f) => [M(x0 + wall, y2(f), shaft[0], y2(f)), M(shaft[1], y2(f), x1 - wall, y2(f))])));
main.push(line(shaft[0], top, shaft[0], ground), line(shaft[1], top, shaft[1], ground));
const xs = [874, 896, 918, 941, 999, 1022, 1044, 1066];
for (const f of floors) {
  const cy = y2(f) - 8.4;
  det.push(join(xs.map((x) => O(x, cy, 5.4))));
  det.push(`<path class="pt" d="${xs.map((x, i) => {
    const a = (-140 + 280 * rand(i + 1, f + 41)) * (Math.PI / 180);
    return M(x, cy, x + 4.6 * Math.sin(a), cy - 4.6 * Math.cos(a));
  }).join("")}"/>`);
}
det.push(hatch(x0 + wall, 837, x1 - x0 - 2 * wall, 13, 6, 45));
writePlate("tower2", "Another AI, its doors open", { con, main, det, acc: [], lbl: [] });

// one door leaf: five panels, rails between them, a knob by the middle
const leaf = (a, b, knob) => {
  const items = [solid(box(a, top, b - a, H)), rect(a, top, b - a, H)], P = 5, ph = (H - 18) / P;
  for (let i = 0; i < P; i++) {
    const y = top + 14 + i * ph, h = ph - 12, x = a + 15, w = b - a - 30;
    items.push(`<path stroke-width="1.5" d="${box(x, y, w, h)}"/>`, `<path stroke-width="1.2" d="${box(x + 8, y + 8, w - 16, h - 16)}"/>`);
    items.push(`<path stroke-width="1.1" d="${M(x, y, x + 8, y + 8)}${M(x + w, y, x + w - 8, y + 8)}${M(x, y + h, x + 8, y + h - 8)}${M(x + w, y + h, x + w - 8, y + h - 8)}"/>`);
  }
  items.push(`<path d="${O(knob, 560, 4)}"/>`);
  return items;
};
appendKeyed("tower2", {
  lit: { w: 0, items: [solid(box(x0 + wall, y2(LIT2[1] + 1) + 1, x1 - x0 - 2 * wall, y2(LIT2[0]) - y2(LIT2[1] + 1) - 2), "light")] },
  leafl: { w: 2, items: leaf(x0, mid, mid - 8) },
  leafr: { w: 2, items: leaf(mid, x1, mid + 8) },
});
