// scan: THE SCAN, PACKED (FIG. 1). How Rosin's violin scan travels and is drawn, from the
// file's own header and PlayCanvas's decode shader in the served bundle (FACTS.md, "The
// scan"): the file (scene.compressed.ply, SuperSplat 2.11.1: 8,198 chunks, 2,098,624
// splats), one splat as four 32-bit words (position 11 + 10 + 11 bits, rotation 2 + 10 + 10
// + 10, scale 11 + 10 + 11, colour 8 + 8 + 8 + 8) plus 45 bytes of colour by angle, the box
// its 256 neighbours share (min and max), and what the graphics card does every frame
// (gsplatCompressedVS decodes, sorted by distance from the camera, blended).
//
// The frames and titles engrave first; each part is a keyed group the scene draws on its
// word: K-file ("million"), K-bits ("packed"), K-box ("256" and "box"), K-gpu ("graphics"),
// K-draw ("draws").
//
//   node assets/plates/src/scan.mjs

import { W, H, line, circle, ellipse, rect, path_, centreLine, ticks, writing, register, mono, note, display, arrow, file, hatch, rand, P, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];

// ---------------------------------------------------------------- construction
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));
con.push(line(60, 528, 1540, 528));
con.push(ticks(60, 528, 1540, 528, 74, 5, 5, 1));
// panel frames (top row) and the GPU strip (bottom row)
const PANELS = [
  { x: 60, w: 400, title: "THE FILE" },
  { x: 520, w: 500, title: "ONE SPLAT" },
  { x: 1080, w: 460, title: "ITS BOX" },
];
for (const p of PANELS) {
  con.push(path_(`M${P(p.x, 150)}L${P(p.x + 26, 150)}M${P(p.x, 150)}L${P(p.x, 176)}M${P(p.x + p.w, 150)}L${P(p.x + p.w - 26, 150)}M${P(p.x + p.w, 150)}L${P(p.x + p.w, 176)}`));
  con.push(path_(`M${P(p.x, 490)}L${P(p.x + 26, 490)}M${P(p.x, 490)}L${P(p.x, 464)}M${P(p.x + p.w, 490)}L${P(p.x + p.w - 26, 490)}M${P(p.x + p.w, 490)}L${P(p.x + p.w, 464)}`));
  lbl.push(mono(p.x + p.w / 2, 136, p.title, { anchor: "middle", size: 21, ls: 5 }));
}
lbl.push(mono(800, 574, "THE GRAPHICS CARD, EVERY FRAME", { anchor: "middle", size: 21, ls: 5 }));
con.push(path_(`M${P(60, 600)}L${P(86, 600)}M${P(60, 600)}L${P(60, 626)}M${P(1540, 600)}L${P(1514, 600)}M${P(1540, 600)}L${P(1540, 626)}`));
con.push(path_(`M${P(60, 850)}L${P(86, 850)}M${P(60, 850)}L${P(60, 824)}M${P(1540, 850)}L${P(1514, 850)}M${P(1540, 850)}L${P(1540, 824)}`));

writePlate("scan", "The scan, packed: the file, one splat in four 32-bit words, its box, and the graphics card", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed parts
const groups = {};

// K-file: the file and its counts
{
  const items = [];
  items.push(`<g stroke-width="2.6">${file(110, 190, 120, 152)}</g>`);
  items.push(`<g stroke-width="1.3">${writing(128, 236, 76, 5, 17, 3)}</g>`);
  items.push(mono(260, 214, "scene.compressed", { size: 18, ls: 0.5 }));
  items.push(mono(260, 238, ".ply", { size: 18, ls: 0.5 }));
  items.push(mono(260, 280, "SUPERSPLAT", { size: 16, ls: 2 }));
  items.push(mono(260, 302, "2.11.1", { size: 16, ls: 2 }));
  items.push(display(80, 412, "2,098,624", { size: 66 }));
  items.push(mono(82, 446, "SPLATS IN 8,198 BOXES", { size: 18, ls: 2 }));
  items.push(mono(82, 474, "71.7 MB, GZIPPED", { size: 18, ls: 2 }));
  groups.file = { w: 2.2, items };
}

// K-bits: one splat as four 32-bit words, and its 45 bytes of colour by angle
{
  const items = [];
  const X0 = 560, BIT = 13.25, HGT = 30; // 32 bits = 424 wide
  const rows = [
    ["POSITION IN THE BOX", [[11, "X"], [10, "Y"], [11, "Z"]]],
    ["ROTATION", [[2, ""], [10, ""], [10, ""], [10, ""]]],
    ["SIZE", [[11, "X"], [10, "Y"], [11, "Z"]]],
    ["COLOUR", [[8, "R"], [8, "G"], [8, "B"], [8, "A"]]],
  ];
  rows.forEach(([name, fields], r) => {
    const y = 196 + r * 64;
    items.push(mono(X0, y - 9, name, { size: 16, ls: 2 }));
    const strokes = [rect(X0, y, 32 * BIT, HGT, 3)];
    let b = 0;
    for (const [n, tag] of fields) {
      if (b > 0) strokes.push(line(X0 + b * BIT, y, X0 + b * BIT, y + HGT));
      const cx = X0 + (b + n / 2) * BIT;
      items.push(mono(cx, y + 21, tag ? `${tag} ${n}` : String(n), { anchor: "middle", size: 15, ls: 0.5 }));
      b += n;
    }
    // bit ticks along the top edge
    let d = "";
    for (let i = 1; i < 32; i++) d += `M${P(X0 + i * BIT, y)}L${P(X0 + i * BIT, y + 5)}`;
    items.push(`<g stroke-width="${r === 0 ? 3 : 2}">${strokes.join("")}</g><g stroke-width="1">${path_(d)}</g>`);
  });
  items.push(mono(X0 + 32 * BIT + 14, 217, "32", { size: 15, ls: 1 }));
  items.push(mono(X0 + 32 * BIT + 14, 236, "BITS", { size: 13, ls: 1 }));
  items.push(mono(X0, 466, "+ 45 BYTES: COLOUR BY", { size: 16, ls: 2 }));
  items.push(mono(X0, 488, "VIEWING ANGLE", { size: 16, ls: 2 }));
  groups.bits = { w: 2.2, items };
}

// K-box: the box 256 splats share, with its min and max corners
{
  const items = [];
  const x0 = 1150, y0 = 226, s = 210, dx = 96, dy = -62;
  const F = [[x0, y0], [x0 + s, y0], [x0 + s, y0 + s], [x0, y0 + s]];
  const B = F.map(([x, y]) => [x + dx, y + dy]);
  const edges = [];
  for (let i = 0; i < 4; i++) {
    edges.push(path_(`M${P(...F[i])}L${P(...F[(i + 1) % 4])}`));
    edges.push(path_(`M${P(...B[i])}L${P(...B[(i + 1) % 4])}`));
    edges.push(path_(`M${P(...F[i])}L${P(...B[i])}`));
  }
  items.push(`<g stroke-width="2.4">${edges.join("")}</g>`);
  // splats inside: soft tilted ellipses, deterministic
  const sp = [];
  for (let i = 0; i < 46; i++) {
    const u = rand(i, 3), v = rand(i, 7), w = rand(i, 11);
    const x = x0 + 18 + u * (s - 36) + w * dx * 0.8, y = y0 + 18 + v * (s - 36) + w * dy * 0.8;
    const rx = 5 + rand(i, 13) * 9, ry = 2.5 + rand(i, 17) * 4, ang = Math.round(rand(i, 19) * 180);
    sp.push(`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" transform="rotate(${ang} ${x.toFixed(1)} ${y.toFixed(1)})"/>`);
  }
  items.push(`<g stroke-width="1.2">${sp.join("")}</g>`);
  items.push(`<g stroke-width="2">${circle(F[3][0], F[3][1], 6)}${circle(B[1][0], B[1][1], 6)}</g>`);
  items.push(mono(F[3][0] - 16, F[3][1] + 7, "MIN", { anchor: "end", size: 18, ls: 3 }));
  items.push(mono(B[1][0] + 14, B[1][1] + 7, "MAX", { size: 18, ls: 3 }));
  items.push(mono(1310, 486, "256 SPLATS SHARE ONE BOX", { anchor: "middle", size: 18, ls: 2 }));
  groups.box = { w: 2.2, items };
}

// K-gpu: the graphics card decodes each splat
{
  const items = [];
  // a chip: a square with pins
  const cx = 190, cy = 724, r = 70;
  const pins = [];
  for (let i = -2; i <= 2; i++) {
    const o = i * 24;
    pins.push(`M${P(cx + o, cy - r)}L${P(cx + o, cy - r - 16)}M${P(cx + o, cy + r)}L${P(cx + o, cy + r + 16)}M${P(cx - r, cy + o)}L${P(cx - r - 16, cy + o)}M${P(cx + r, cy + o)}L${P(cx + r + 16, cy + o)}`);
  }
  items.push(`<g stroke-width="2.6">${rect(cx - r, cy - r, 2 * r, 2 * r, 8)}${rect(cx - 38, cy - 38, 76, 76, 4)}</g><g stroke-width="1.5">${path_(pins.join(""))}</g>`);
  items.push(mono(cx, cy + 6, "GPU", { anchor: "middle", size: 20, ls: 3 }));
  items.push(`<g stroke-width="2.2">${arrow(292, 724, 372, 724, 12)}</g>`);
  items.push(mono(392, 676, "gsplatCompressedVS", { size: 19, ls: 0.5 }));
  items.push(mono(392, 716, "PLACE = MIN + BITS", { size: 17, ls: 1.5 }));
  items.push(mono(392, 740, "  × (MAX - MIN)", { size: 17, ls: 1.5 }));
  items.push(mono(392, 780, "SIZE AND COLOUR:", { size: 17, ls: 1.5 }));
  items.push(mono(392, 804, "THE SAME WAY", { size: 17, ls: 1.5 }));
  groups.gpu = { w: 2.2, items };
}

// K-draw: sorted by distance from the camera, then blended
{
  const items = [];
  items.push(`<g stroke-width="2.2">${arrow(726, 724, 806, 724, 12)}</g>`);
  // camera glyph
  const cx = 860, cy = 724;
  items.push(`<g stroke-width="2.2">${rect(cx - 22, cy - 15, 34, 30, 4)}${path_(`M${P(cx + 12, cy - 8)}L${P(cx + 28, cy - 16)}L${P(cx + 28, cy + 16)}L${P(cx + 12, cy + 8)}`)}</g>`);
  // distance rings and splats along them
  const rings = [];
  for (const R of [90, 150, 210]) rings.push(path_(`M${P(cx + R * Math.cos(-0.42), cy + R * Math.sin(-0.42))}A${R} ${R} 0 0 1 ${P(cx + R * Math.cos(0.42), cy + R * Math.sin(0.42))}`));
  items.push(`<g stroke-width="1.2" stroke-dasharray="4 7">${rings.join("")}</g>`);
  const order = [[90, -0.25, 1], [150, 0.2, 2], [210, -0.05, 3]];
  for (const [R, a, n] of order) {
    const x = cx + R * Math.cos(a), y = cy + R * Math.sin(a);
    items.push(`<g stroke-width="2">${ellipse(x, y, 22, 11)}</g>`);
    items.push(mono(x, y + 6, String(n), { anchor: "middle", size: 15, ls: 0 }));
  }
  items.push(mono(1000, 836, "SORTED BY DISTANCE", { anchor: "middle", size: 17, ls: 1.5 }));
  items.push(`<g stroke-width="2.2">${arrow(1110, 724, 1196, 724, 12)}</g>`);
  // blended: overlapping soft ellipses, hatched where they overlap
  const bl = [[1300, 704, 70, 34, -18], [1360, 736, 76, 30, 12], [1410, 700, 58, 26, -6]];
  items.push(`<g stroke-width="2">${bl.map(([x, y, rx, ry, a]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${a} ${x} ${y})"/>`).join("")}</g>`);
  items.push(`<g stroke-width="1">${hatch(1318, 712, 64, 22, 7, -45)}</g>`);
  items.push(mono(1370, 800, "BLENDED INTO", { anchor: "middle", size: 17, ls: 1.5 }));
  items.push(mono(1370, 824, "THE PICTURE", { anchor: "middle", size: 17, ls: 1.5 }));
  groups.draw = { w: 2.2, items };
}

appendKeyed("scan", groups);
