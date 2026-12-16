// machine: the body of the server in the middle, shared by the tubes and the tank plates.
import { line, poly, rect, rrect, circ, hatch, mono, r1, rand } from "./ink.mjs";
import { plaque, pipe } from "./parts.mjs";
import { T } from "./tubes-geo.mjs";

export const LISTENERS = ["RECEIPT", "BOX", "REPORT"];

export function machine(s) {
  const { x, w, top, floor } = T, x1 = x + w;
  s.add("con", line(110, floor, 1390, floor));
  // the pipe from the shop comes in along the ceiling
  pipe(s, [[110, T.up.y], [T.up.x1, T.up.y], [T.up.x1, top - 6]], T.up.w, { m: "up", d: "up", bend: 34, collars: [[150, T.up.y], [T.up.x1 - 74, T.up.y]] });
  // the three pipes to the desks leave at the bottom right
  T.out.forEach((y, i) => {
    const K = `o${i + 1}`, c = 1092; // the report's pipe has a joint at c, where it can come off
    const run = (k, a, b) => { s.each(k, [line(a, y - 8, b, y - 8), line(a, y + 8, b, y + 8)]); s.add(k, line(a, y - 4, b, y - 4), { w: 1.1 }); };
    if (i < 2) { run(K, x1 + 26, 1216); s.add(K, [rect(1060 + i * 34, y - 11, 11, 22)], { w: 1.8 }); return; }
    run(K, x1 + 26, c); s.add(K, poly([[c, y - 8], [c + 6, y - 3], [c - 3, y + 2], [c + 4, y + 8]]), { w: 1.8 });
    s.put(`<rect class="bf" x="${c - 6}" y="${y - 13}" width="22" height="26" rx="2" stroke-width="2"/>`, "joint"); // the collar that covers the joint until it comes off
    run("o3b", c + 9, 1216); s.add("o3b", poly([[c + 9, y - 8], [c + 15, y - 3], [c + 6, y + 2], [c + 13, y + 8]]), { w: 1.8 }); s.add("o3b", [rect(1134, y - 11, 11, 22)], { w: 1.8 });
  });
  // carcass, side wall, cornice
  s.solid("main", rect(x, top, w, floor - top));
  const side = poly([[x1, top], [x1 + 28, top - 13], [x1 + 28, floor], [x1, floor]], true);
  s.solid("main", side); s.add("det", hatch(side, 7, -62));
  s.add("main", poly([[x, top], [x + 28, top - 13], [x1 + 28, top - 13]]));
  s.solid("main", rect(x - 10, top, w + 20, 14)); s.add("det", line(x - 5, top + 7, x1 + 5, top + 7));
  plaque(s, x + w / 2, top + 57, 420, 62);
  // either side of the nameplate: a gauge and a row of lamps, so it reads as a working machine
  const gx = x + 92, gy = top + 57;
  s.add("main", circ(gx, gy, 27)); s.add("det", circ(gx, gy, 21));
  for (let i = 0; i <= 8; i++) { const a = Math.PI * (0.8 + (1.4 * i) / 8); s.add("det", line(gx + 16 * Math.cos(a), gy + 16 * Math.sin(a), gx + 21 * Math.cos(a), gy + 21 * Math.sin(a))); }
  s.add("det", line(gx, gy, gx + 12, gy - 11)); s.add("det", circ(gx, gy, 2.5));
  for (let i = 0; i < 3; i++) { const lx = x1 - 124 + i * 38; s.add("main", circ(lx, gy, 11), { w: 2 }); s.add("det", circ(lx, gy, 6)); }
  // the dark panel behind the glass
  const pane = rect(x + 36, top + 104, w - 72, 398);
  s.add("main", pane); s.add("det", hatch(pane, 8, 90));
  // columns
  for (const cx of [x + 13, x1 - 25]) { s.add("det", [line(cx, top + 22, cx, floor - 88), line(cx + 6, top + 22, cx + 6, floor - 88), line(cx + 12, top + 22, cx + 12, floor - 88)]); }
  // base: a tag under each tube, rivets, a foot
  s.add("main", line(x, floor - 82, x1, floor - 82));
  T.cx.forEach((cx, i) => {
    s.add("main", rrect(cx - 62, floor - 68, 124, 34, 5), { w: 2 });
    s.put(mono(cx, floor - 45, LISTENERS[i], { a: "middle", size: 18, ls: 2, weight: 600 }));
  });
  for (let i = 0; i < 2; i++) for (let j = 0; j < 4; j++) s.add("det", line((T.cx[i] + T.cx[i + 1]) / 2 - 40, floor - 66 + j * 10, (T.cx[i] + T.cx[i + 1]) / 2 + 40, floor - 66 + j * 10));
  for (const cx of [x + 18, x1 - 18]) s.add("det", [circ(cx, floor - 62, 4), circ(cx, floor - 34, 4)]);
  s.solid("main", rect(x - 12, floor - 16, w + 24, 16));
}

/** The pile: flat cards lying on each other, oldest at the bottom. Each is one element. */
export function slabs(cx, width, n, { kettle = T.kettle, y1 = T.t1 - 4, h = T.slab, seed = 1 } = {}) {
  return Array.from({ length: n }, (_, i) => {
    const dx = (rand(i, seed) - 0.5) * 9, dw = rand(i, seed + 7) * 7, y = y1 - (i + 1) * h;
    const x = cx - width / 2 + dx + dw / 2, w = width - dw;
    return `<rect class="sl ${i === kettle ? "kt" : "sf"}" x="${r1(x)}" y="${r1(y + 0.8)}" width="${r1(w)}" height="${h - 1.6}" rx="1.6"/>`;
  });
}
