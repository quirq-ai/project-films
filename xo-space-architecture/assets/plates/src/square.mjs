// square: THE STAGE. Ten shops round a square and the hut with the lens. Painted from the back to the
// front, so every shop is a group of its own: K-<name>. K-away is a house outside the square, K-ground
// and K-hut are the rest. The lens and its light are drawn by the page (src/scenes/_motion.mjs, look),
// because they turn. In screen pixels: mounted at 0, 0 and full size.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { AWAY, DEPTH, HUT, SHOPS, SIDE, at, hutAt, on, onAway, poly, pt, ring } from "./square-geo.mjs";
import { houseArt, shopArt } from "./shops.mjs";

const p = (d, sw, cls = "") => `<path${cls ? ` class="${cls}"` : ""} stroke-width="${sw}" d="${d}"/>`;
const seg = (a, b) => `M${pt(a)}L${pt(b)}`;

// ---------------------------------------------------------------- the ground: kerbs and paving
const KERB = 34, ground = [];
ground.push(p(`M${pt(at(KERB, SIDE + 16))}L${pt(at(KERB, KERB))}L${pt(at(SIDE + 16, KERB))}`, 1.8), p(`M${pt(at(KERB + 6, SIDE + 16))}L${pt(at(KERB + 6, KERB + 6))}L${pt(at(SIDE + 16, KERB + 6))}`, 0.9));
// the paving fades out before the foot of the picture, where the papers lie
const K6 = KERB + 6, far = (a, i) => Math.min(SIDE - 20 + (i % 3) * 12, 1000 + ((i * 7) % 4) * 9 - a);
for (let i = 1; i <= 9; i++) {
  const a = K6 + i * 72;
  ground.push(p(seg(at(a, K6), at(a, far(a, i))), 1, "pv"), p(seg(at(K6, a), at(far(a, i), a)), 1, "pv"));
}
let flag = "";
for (const s of SHOPS) for (let u = 18; u < s.w; u += 24) flag += seg(on(s)(u, 0, 8), on(s)(u, 0, KERB));
ground.push(p(flag, 1, "pv"));
ground.push(p(ring(HUT.R + 46, 0), 1.5, "p"), p(ring(HUT.R + 38, 0), 0.9));
let spokes = "";
for (let d = 0; d < 360; d += 12) spokes += seg(hutAt(d, HUT.R + 8, 0), hutAt(d, HUT.R + 38, 0));
ground.push(p(spokes, 0.8));

// ---------------------------------------------------------------- a tree in the corner, behind the shops
const [tx, ty] = at(-34, -34), leaf = (x, y, r) => Array.from({ length: 15 }, (_, i) => { const a = (i / 15) * Math.PI * 2, e = a - Math.PI / 15; return `${i ? "Q" + pt([x + r * 1.16 * Math.cos(e), y + r * 1.16 * Math.sin(e)]) + " " : "M"}${pt([x + r * Math.cos(a), y + r * Math.sin(a)])}`; }).join("") + "Z";
const tree = [p(`M${pt([tx - 5, ty])}L${pt([tx - 4, ty - 60])}M${pt([tx + 5, ty])}L${pt([tx + 4, ty - 60])}`, 1.6), p(leaf(tx, ty - 92, 38), 1.9, "f"), p([[-16, -84], [-4, -106], [14, -92], [4, -76], [20, -110], [-20, -104]].map(([a, b]) => `M${pt([tx + a - 6, ty + b])}Q${pt([tx + a, ty + b - 6])} ${pt([tx + a + 6, ty + b])}`).join(""), 1)];

// ---------------------------------------------------------------- the hut: a round wall, a pointed roof, a collar for the lens
const { R, h, eave, top } = HUT, hut = [];
const f0 = -45 - 2, f1 = 135 + 2; // the half of the wall that faces us, in world degrees
const arc = (r, z, a, b, n = 24) => Array.from({ length: n + 1 }, (_, i) => hutAt(a + ((b - a) * i) / n, r, z));
hut.push(p(ring(R + 8, 0), 1.6, "p"), p(poly([...arc(R, 0, f0, f1), ...arc(R, h, f1, f0)]), 2.4, "f"));
let boards = "";
for (let d = -36; d < 135; d += 9) if (d < 8 || d > 82) boards += seg(hutAt(d, R, 3), hutAt(d, R, h - 3));
hut.push(p(boards, 0.8));
// the hatch, its shutter propped open above, and the shelf in front of it with the open notebook
hut.push(p(poly([...arc(R, 36, 12, 78, 10), ...arc(R, 76, 78, 12, 10)]), 2, "k hatch"));
hut.push(p(poly([...arc(R, 36, 6, 84, 10), ...arc(R + 22, 36, 84, 6, 10)]), 1.8, "p"), p(poly([...arc(R + 22, 36, 6, 84, 10), ...arc(R + 22, 30, 84, 6, 10)]), 1.4, "s"));
const book = (a, r) => hutAt(a, R + r, 38);
hut.push(p(poly([book(30, 3), book(45, 3), book(45, 18), book(31, 18)]), 1.3, "p"), p(poly([book(45, 3), book(60, 3), book(59, 18), book(45, 18)]), 1.3, "p"), p([6.5, 10, 13.5].map((r) => seg(book(33, r), book(42.5, r)) + seg(book(47.5, r), book(57, r))).join(""), 0.8));
hut.push(p(poly([...arc(R, 3, 12, 78, 10), ...arc(R, 25, 78, 12, 10)]), 1, ""), p(seg(hutAt(34, R, 3), hutAt(34, R, 25)) + seg(hutAt(56, R, 3), hutAt(56, R, 25)), 0.9));
// the roof
const apex = at(HUT.X, HUT.Y, top), eaveR = hutAt(-45, eave, h - 6);
hut.push(p(`M${pt(apex)}L${pt(eaveR)}` + arc(eave, h - 6, -45, 135).map((a) => "L" + pt(a)).join("") + "Z", 2.4, "r"));
let ribs = "", shing = "";
for (let d = -27; d < 135; d += 18) ribs += seg(apex, hutAt(d, eave, h - 6));
for (const t of [0.3, 0.52, 0.76]) shing += arc(eave * t, top - (top - h + 6) * t, -45, 135, 20).map((a, i) => (i ? "L" : "M") + pt(a)).join("");
hut.push(p(ribs, 1), p(shing, 0.8));
// the collar the lens turns in
hut.push(p(poly([...arc(22, top - 6, -45, 135, 14), ...arc(22, top + 14, 135, -45, 14)]), 2, "f"), p(arc(22, top + 1, -45, 135, 14).map((a, i) => (i ? "L" : "M") + pt(a)).join("") , 0.9), p(ring(22, top + 14, 0, 360, 32), 1.9, "p"));

// ---------------------------------------------------------------- the last plot on the row, while it is still empty
const dashes = (ps, on_ = 9, off = 8) => {
  let d = "", left = 0, pen = true;
  for (let i = 1; i < ps.length; i++) {
    const [a, b] = [ps[i - 1], ps[i]], n = Math.hypot(b[0] - a[0], b[1] - a[1]);
    for (let t = 0; t < n; ) { const run = Math.min((pen ? on_ : off) - left, n - t), q = (x) => [a[0] + ((b[0] - a[0]) * x) / n, a[1] + ((b[1] - a[1]) * x) / n]; if (pen) d += seg(q(t), q(t + run)); left += run; t += run; if (left >= (pen ? on_ : off) - 1e-6) { left = 0; pen = !pen; } }
  }
  return d;
};
const tea = SHOPS.find((s) => s.name === "tea-shop"), L = on(tea), plot = [L(0, 0), L(tea.w, 0), L(tea.w, 0, -DEPTH), L(0, 0, -DEPTH), L(0, 0)];

// ---------------------------------------------------------------- written from the back to the front
const groups = { ground: [1, ground], tree: [1.6, tree], away: [1.4, [houseArt(AWAY, onAway)]], plot: [1.8, [p(dashes(plot), 1.8)]], ...Object.fromEntries(SHOPS.map((s) => [s.name, [1.5, [shopArt(s, on(s))]]])), hut: [2, hut] };
const body = Object.entries(groups).map(([k, [w, items]]) => `<g class="K K-${k}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">\n${items.join("\n")}\n</g>`).join("\n");
const out = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../square.svg");
fs.writeFileSync(out, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" fill="none" stroke="currentColor" data-plate="square" aria-label="A square with ten shops round it, and a round hut with a lens on its roof">\n${body}\n</svg>\n`);
console.log(`square.svg  ${(body.length / 1024).toFixed(1)} KB`);
