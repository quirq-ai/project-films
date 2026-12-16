// The things this film draws more than once: the browser's window, the scanned letter, the laptop,
// the desk computer, the jar. Each takes a pen (pen.mjs) and returns { main, det } strokes.
//
// Classes the scenes colour (src/scenes/_look.mjs): surf (paper white), paper (the page's own
// ground, so that a thing hides what is behind it), shade (a light tint), solid (filled, no stroke).

import { rand } from "./lib.mjs";
import { flat } from "./pen.mjs";

// ---------------------------------------------------------------- the window, 640 x 490
export const WIN = { w: 640, h: 490, bar: 60 };
/** A plain browser window: no maker's mark. open: the page area is a hole. */
export function win(q, { open = false } = {}) {
  const { w, h, bar } = WIN;
  return {
    main: [
      open
        ? q.el(q.box(0, 0, w, h, 14) + q.box(0, bar, w, h - bar), { k: "surf", x: 'fill-rule="evenodd"' })
        : q.el(q.box(0, 0, w, h, 14), { k: "surf" }),
      q.el(q.poly([[0, bar], [w, bar]])),
    ],
    det: [
      q.el(q.box(5, 5, w - 10, h - 10, 10)),
      ...[26, 48, 70].map((x) => q.el(q.ring(x, 30, 6.5))),
      q.el(q.box(104, 14, 470, 32, 16)),
      q.el(q.poly([[598, 22], [616, 22]]) + q.poly([[598, 30], [616, 30]]) + q.poly([[598, 38], [616, 38]])),
      q.el(q.poly([[0, bar + 5], [w, bar + 5]])),
    ],
  };
}

// ---------------------------------------------------------------- handwriting that cannot be read
/** One line of made-up joined writing, w long, in words. h is the height of a small letter. */
export function script(q, x, y, w, h, seed) {
  let s = "", cx = x, n = 0;
  while (cx < x + w - 8) {
    const letters = 2 + Math.floor(rand(n, seed) * 6);
    let first = true;
    for (let i = 0; i < letters && cx < x + w; i++) {
      const r = rand(n * 13 + i, seed + 3), lw = h * (0.85 + 0.5 * rand(n * 7 + i, seed + 5));
      const up = r > 0.8 ? 2.3 : r < 0.12 ? 1.9 : 1, down = r > 0.12 && r < 0.2 ? 1.1 : 0;
      const top = y - h * up;
      if (first) { s += q.d("M", [cx, y - h * 0.3]); first = false; }
      if (down) s += q.d("C", [cx + lw * 0.5, y - h], [cx + lw * 0.9, y - h], [cx + lw * 0.7, y], "C", [cx + lw * 0.6, y + h * down], [cx - lw * 0.1, y + h * down], [cx + lw, y - h * 0.2]);
      else if (up > 1) s += q.d("C", [cx + lw * 0.7, y - h * 0.6], [cx + lw * 0.9, top], [cx + lw * 0.45, top], "C", [cx + lw * 0.15, top], [cx + lw * 0.1, y + h * 0.1], [cx + lw, y - h * 0.15]);
      else s += q.d("C", [cx + lw * 0.2, top - h * 0.1], [cx + lw * 0.55, top], [cx + lw * 0.55, y - h * 0.2], "C", [cx + lw * 0.55, y + h * 0.06], [cx + lw * 0.8, y], [cx + lw, y - h * 0.4]);
      cx += lw;
    }
    cx += h * 1.3;
    n++;
  }
  return s;
}

// ---------------------------------------------------------------- the scanned letter
export const LETTER = { x: 176, y: 74, w: 288, h: 402 };
/** The letter on its page, in the window's own units. Nothing on it can be read. */
export function letter(q, { w: sw = 1.3 } = {}) {
  const { x, y, w, h } = LETTER, o = { w: sw };
  const body = [];
  for (let i = 0; i < 10; i++) body.push(q.el(script(q, x + 34, y + 168 + i * 18, i === 4 ? 128 : i === 9 ? 150 : 206 + 12 * rand(i, 9), 4.6, i + 2), o));
  return {
    main: [q.el(q.box(x, y, w, h), { k: "surf" })],
    det: [
      // the sender's corner, the date, the greeting
      q.el(q.ring(x + 48, y + 44, 17), o), q.el(q.ring(x + 48, y + 44, 12), o), q.el(q.poly([[x + 48, y + 35], [x + 48, y + 53]]) + q.poly([[x + 39, y + 44], [x + 57, y + 44]]), o),
      q.el(q.poly([[x + 178, y + 32], [x + 254, y + 32]]) + q.poly([[x + 190, y + 43], [x + 254, y + 43]]) + q.poly([[x + 170, y + 54], [x + 254, y + 54]]), o),
      q.el(script(q, x + 34, y + 106, 74, 4.6, 31), o),
      q.el(script(q, x + 34, y + 140, 96, 5.4, 47), { w: sw * 1.2 }),
      ...body,
      // the name at the end, and an inked stamp
      q.el(q.d("M", [x + 40, y + 374], "C", [x + 46, y + 350], [x + 58, y + 344], [x + 56, y + 362], "C", [x + 54, y + 386], [x + 44, y + 384], [x + 60, y + 368], "C", [x + 74, y + 352], [x + 72, y + 384], [x + 86, y + 370], "C", [x + 98, y + 352], [x + 98, y + 386], [x + 112, y + 368], "C", [x + 120, y + 356], [x + 126, y + 382], [x + 154, y + 364]), { w: sw * 1.5 }),
      q.el(q.ring(x + 226, y + 364, 23), o), q.el(q.shadeRing(x + 226, y + 364, 18, 4.5, 20), { w: sw * 0.7 }),
      // what a scanner leaves: a dark edge, two punched holes, specks
      q.el(q.shade(x, y, 10, h, 5, -40), { w: sw * 0.8 }),
      q.el(q.ring(x + 20, y + 128, 4.2), o), q.el(q.ring(x + 20, y + 274, 4.2), o),
      q.el([[212, 92], [120, 70], [268, 210], [250, 318], [70, 392], [150, 340]].map(([u, v]) => q.poly([[x + u, y + v], [x + u + 1.6, y + v + 0.8]])).join(""), o),
    ],
  };
}

// ---------------------------------------------------------------- two machines
/** A laptop facing us, 300 x 204; its screen is (34, 12) to (266, 150). */
export function laptop(q) {
  let keys = "";
  for (let r = 0; r < 4; r++) {
    const y = 171 + r * 6, in_ = 24 - r * 5;
    for (let i = 0; i < 15; i++) { const u = in_ + 6 + ((300 - 2 * in_ - 12) / 15) * i; keys += q.poly([[u + 1.5, y], [u + (300 - 2 * in_ - 12) / 15 - 2, y]]); }
  }
  return {
    main: [
      q.el(q.box(22, 0, 256, 162, 10), { k: "surf" }),
      q.el(q.poly([[22, 162], [278, 162], [300, 196], [0, 196]], true), { k: "surf" }),
      q.el(q.d("M", [0, 196], "L", [4, 204], "L", [296, 204], "L", [300, 196]), { k: "surf" }),
    ],
    det: [
      q.el(q.box(34, 12, 232, 138, 2)),
      q.el(q.ring(150, 6.2, 1.8)),
      q.el(keys, { w: 2.2 }),
      q.el(q.poly([[126, 196], [130, 200], [170, 200], [174, 196]])),
    ],
  };
}

/** A desk computer facing us, 320 x 226: a screen (12, 12) to (212, 136) on a foot, and its tower. */
export function desk(q) {
  let vents = "";
  for (let i = 0; i < 9; i++) vents += q.poly([[252, 128 + i * 8], [304, 128 + i * 8]]);
  return {
    main: [
      q.el(q.box(0, 0, 224, 148, 8), { k: "surf" }),
      q.el(q.poly([[94, 148], [130, 148], [134, 192], [90, 192]], true), { k: "surf" }),
      q.el(q.box(58, 192, 108, 12, 4), { k: "surf" }),
      q.el(q.box(242, 6, 72, 198, 5), { k: "surf" }),
    ],
    det: [
      q.el(q.box(12, 12, 200, 124, 2)),
      q.el(q.shade(94, 150, 36, 40, 6, 0)),
      q.el(q.box(250, 18, 56, 15, 2)), q.el(q.box(250, 39, 56, 15, 2)), q.el(q.poly([[256, 46], [286, 46]])),
      q.el(q.ring(278, 84, 11)), q.el(q.ring(278, 84, 6.5)), q.el(q.poly([[278, 73], [278, 84]])),
      q.el(vents),
      q.el(q.poly([[246, 204], [246, 210]]) + q.poly([[310, 204], [310, 210]]), { w: 3 }),
    ],
  };
}

// ---------------------------------------------------------------- a jar, w x h, standing on (0, h)
/** A preserving jar. label: its card is drawn; full: 0 to 1, how high its contents stand. */
export function jar(q, w, h, { label = true, full = 1, seed = 1, big = false } = {}) {
  const lid = h * 0.13, nx = w * 0.13, sh = h * 0.2, r = w * 0.16, g = w * 0.07;
  const body = q.d("M", [nx, lid], "L", [nx, lid + h * 0.03], "C", [nx, lid + h * 0.08], [0, lid + h * 0.06], [0, lid + sh], "L", [0, h - r], "C", [0, h - r * 0.4], [r * 0.4, h], [r, h], "L", [w - r, h], "C", [w - r * 0.4, h], [w, h - r * 0.4], [w, h - r], "L", [w, lid + sh], "C", [w, lid + h * 0.06], [w - nx, lid + h * 0.08], [w - nx, lid + h * 0.03], "L", [w - nx, lid]);
  let ridges = "";
  const n = big ? 26 : 9;
  for (let i = 1; i < n; i++) ridges += q.poly([[nx - g * 0.5 + ((w - 2 * nx + g) * i) / n, lid * 0.28], [nx - g * 0.5 + ((w - 2 * nx + g) * i) / n, lid * 0.94]]);
  // what is inside: short strokes in rows, no two jars alike
  const top = lid + sh + (h - lid - sh) * (1 - full) * 0.94 + h * 0.03;
  let fill = "";
  if (full > 0) {
    const gap = big ? 12 : 6.5;
    for (let y = h - gap * 0.8, j = 0; y > top; y -= gap, j++)
      for (let x = g * 1.3 + (j % 2) * gap * 0.7; x < w - g * 1.8; x += gap * 1.45) {
        const l = gap * (0.35 + 0.6 * rand(Math.round(x) + j * 31, seed));
        fill += q.poly([[x, y], [Math.min(x + l, w - g), y]]);
      }
  }
  const lw = w * 0.74, lh = h * 0.34, lx = (w - lw) / 2, ly = lid + sh + (h - lid - sh) * 0.22;
  return {
    main: [q.el(body, { k: "surf" }), q.el(q.box(nx - g * 0.5, 0, w - 2 * nx + g, lid, 3), { k: "surf" })],
    det: [
      q.el(ridges), q.el(q.poly([[nx - g * 0.5, lid * 0.22], [w - nx + g * 0.5, lid * 0.22]])),
      ...(fill ? [q.el(fill, { w: big ? 1.6 : 1.3, k: "stuff" })] : []),
      q.el(q.d("M", [g, h * 0.42], "L", [g, h - r * 1.2])),
      ...(label ? [q.el(q.box(lx, ly, lw, lh, 2), { k: "surf tag" }), ...(big ? [] : [q.el([0.26, 0.5, 0.74].map((u, i) => q.poly([[lx + lw * 0.14, ly + lh * u], [lx + lw * (0.14 + (i === 2 ? 0.4 : 0.6 + 0.12 * rand(seed, i))), ly + lh * u]])).join(""))])] : []),
    ],
    place: { lx, ly, lw, lh, lid, top, sh },
  };
}

// ---------------------------------------------------------------- a person, 100 x 112, no face
export function person(q) {
  return {
    main: [
      q.el(q.d("M", [41, 48], "L", [40, 63], "C", [34, 71], [6, 71], [2, 112], "L", [98, 112], "C", [94, 71], [66, 71], [60, 63], "L", [59, 48], "Z"), { k: "surf" }),
      q.el(q.ring(50, 30, 20.5, 25), { k: "surf" }),
    ],
    det: [
      // the head's shaded side: arcs that keep inside it
      q.el([0.3, 0.48, 0.64, 0.78, 0.9].map((u) => q.poly(Array.from({ length: 11 }, (_, i) => { const t = ((i - 5) / 5) * (1.32 - u * 0.42); return [50 + 20.5 * u * Math.cos(t), 30 + 25 * Math.sin(t)]; }))).join("")),
      q.el(q.d("M", [38, 67], "C", [43, 73], [57, 73], [62, 67])),
      q.el([0, 1, 2, 3, 4, 5].map((i) => q.poly([[95 - i * 4.4, 110], [93.6 - i * 4.6, 93 - i * 3.4]])).join("")),
    ],
  };
}

// ---------------------------------------------------------------- somebody at a counter, from behind, 100 x 112
/** Head, ears, neck and shoulders; the back is left free for a name. cap: a cap instead of hair. */
export function helper(q, { cap = false } = {}) {
  const neck = q.d("M", [41, 46], "L", [40, 62], "C", [34, 70], [6, 70], [2, 112], "L", [98, 112], "C", [94, 70], [66, 70], [60, 62], "L", [59, 46], "Z");
  const head = q.ring(50, 29, 20.5, 25);
  const hair = cap
    ? q.d("M", [30, 32], "C", [30.5, 47], [40, 55], [50, 55], "C", [60, 55], [69.5, 47], [70, 32], "Z")
    : q.d("M", [30, 36], "C", [25, 10], [36, 2], [50, 2], "C", [64, 2], [75, 10], [70, 36], "C", [67, 50], [58, 47], [50, 51], "C", [42, 47], [33, 50], [30, 36], "Z");
  const top = q.d("M", [28, 33], "C", [25, 8], [38, 1], [50, 1], "C", [62, 1], [75, 8], [72, 33], "C", [62, 38], [38, 38], [28, 33], "Z");
  const strands = [-0.78, -0.5, -0.22, 0.08, 0.36, 0.64].map((u) => q.d("M", [50 + 5 * u, 5 + 2 * u * u], "C", [50 + 17 * u, 10], [50 + 22 * u, 24], [50 + 18 * u, 43])).join("");
  return {
    main: [
      q.el(neck, { k: "surf" }), q.el(q.ring(29, 33, 4, 6.4), { k: "surf" }), q.el(q.ring(71, 33, 4, 6.4), { k: "surf" }),
      q.el(head, { k: "surf" }), q.el(hair, { k: "dark" }), ...(cap ? [q.el(top, { k: "surf" })] : []),
    ],
    det: [
      q.el(q.d("M", [37, 67], "C", [42, 72], [58, 72], [63, 67])),
      cap ? q.el(q.d("M", [28.4, 27], "C", [38, 32], [62, 32], [71.6, 27]) + q.poly([[50, 2], [50, 31]]) + q.d("M", [48, 2], "C", [38, 7], [37, 18], [37, 29.6]) + q.d("M", [52, 2], "C", [62, 7], [63, 18], [63, 29.6])) : q.el(strands),
      ...(cap ? [q.el(q.ring(50, 1, 2.6, 1.7), { k: "surf" })] : []),
      q.el([0, 1, 2, 3].map((i) => q.poly([[95 - i * 4, 110], [93.6 - i * 4.2, 93 - i * 4.4]])).join("")),
    ],
  };
}

// ---------------------------------------------------------------- a roller, w long, lying on (x, y) as its axis
export function roller(q, x, y, w, r) {
  let hatch = "";
  for (let i = 0; i < Math.floor(w / 9); i++) hatch += q.poly([[x + 6 + i * 9, y + r * 0.28], [x + 2 + i * 9, y + r * 0.9]]);
  return {
    main: [q.el(q.box(x - 16, y - r * 0.42, w + 32, r * 0.84, r * 0.4), { k: "surf" }), q.el(q.box(x, y - r, w, r * 2, r * 0.7), { k: "surf" })],
    det: [q.el(hatch), q.el(q.poly([[x + 8, y - r * 0.5], [x + w - 8, y - r * 0.5]]))],
  };
}

// ---------------------------------------------------------------- the file, between two rollers
/** Its rows are only lines here; the blue one is PDFium's. hot: where that row stands. */
export function list(q, { x, y, w, h }, gap, r) {
  let rows = "", hot = 0;
  const n = Math.floor((h - 2 * r - 8) / gap), mine = Math.round(n * 0.56);
  for (let i = 0; i < n; i++) {
    const v = y + r + 8 + i * gap, l = (0.42 + 0.46 * rand(i, 12)) * w;
    if (i === mine) hot = v; else rows += q.poly([[x + w * 0.1, v], [x + w * 0.1 + l * 0.9, v]]);
  }
  const a = roller(q, x, y, w, r), b = roller(q, x, y + h, w, r);
  return { hot, main: [q.el(q.box(x + 6, y, w - 12, h), { k: "surf" }), ...a.main, ...b.main], det: [...a.det, ...b.det, q.el(rows, { w: 1.7 }), q.el(q.poly([[x + w * 0.1, hot], [x + w * 0.86, hot]]), { w: 3, k: "blue" })] };
}

// ---------------------------------------------------------------- a project's code: three sheets, 84 x 100
export function code(q) {
  const rows = [[0, 30], [8, 34], [8, 22], [16, 26], [8, 30], [0, 16]];
  const sheet = (x, y) => q.el(q.poly([[x, y], [x + 50, y], [x + 64, y + 14], [x + 64, y + 80], [x, y + 80]], true), { k: "surf" });
  return {
    main: [sheet(18, 0), sheet(9, 9), sheet(0, 18)],
    det: [q.el(q.poly([[50, 18], [50, 32], [64, 32]])), ...rows.map(([x, l], i) => q.el(q.poly([[9 + x, 42 + i * 9], [9 + x + l, 42 + i * 9]]))), q.el(q.poly([[68, 14], [68, 23], [77, 23]]))],
  };
}

// ---------------------------------------------------------------- a strip cut from the file, torn at both ends
export function strip(q, x, y, w, h, seed = 1) {
  const side = (u, dir) => Array.from({ length: 7 }, (_, i) => [u + dir * (i % 2 ? 4 + 5 * rand(i, seed) : 0), y + (h * i) / 6]);
  return { main: [q.el(q.poly([...side(x + w, -1), ...side(x, 1).reverse()], true), { k: "surf" })], det: [] };
}

// ---------------------------------------------------------------- a serving hatch with the shelf behind it
/** The opening is (x, y) to (x + w, y + h); a sign board and an awning above, a counter below. The
 *  jars stand as on the long shelf (shelf-geo.mjs). mine: the one jar kept apart, by its number. */
export function hatch(q, { x, y, w, h }, { seed = 1, mine = -1, full = true } = {}) {
  const px = 98, py = 161, cols = Math.floor(w / px), x0 = x + (w - cols * px) / 2 + 12;
  const inside = [q.el(q.box(x, y, w, h), { k: "shade" }), q.el(q.box(x, y + py - 8, w, 12), { k: "surf" })], one = [];
  if (full) for (let n = 0; n < cols * 2; n++) {
    const j = jar(flat(x0 + (n % cols) * px, y + (Math.floor(n / cols) + 1) * py - 124, 1), 74, 116, { full: 0.5 + 0.5 * rand(n, seed + 20), seed: seed * 9 + n });
    inside.push(`<g class="j">${j.main.join("")}<g stroke-width="1.1">${j.det.join("")}</g></g>`);
    if (n === mine) one.push(`<g class="j" stroke-width="1.1">${j.det.slice(-2).join("")}</g>`);   // its label once more, to be tinted
  }
  const n = Math.round((w + 40) / 40), sw = (w + 40) / n, stripes = [];
  for (let i = 0; i < n; i++) {
    const a = x - 20 + i * sw, b = y + 2;
    stripes.push(q.el(q.d("M", [a, y - 52], "L", [a + sw, y - 52], "L", [a + sw, b], "C", [a + sw, b + sw * 0.62], [a, b + sw * 0.62], [a, b], "Z"), { k: i % 2 ? "dark" : "surf" }));
  }
  const grain = Array.from({ length: Math.floor(w / 52) }, (_, i) => q.poly([[x + 6 + i * 52, y + h + 2 + 4 * rand(i, 3)], [x + 30 + i * 52, y + h + 2 + 4 * rand(i, 3)]])).join("");
  const foot = (u, s) => q.el(q.d("M", [u, y + h + 12], "L", [u, y + h + 40], "C", [u + s * 8, y + h + 24], [u + s * 16, y + h + 16], [u + s * 30, y + h + 12], "Z"), { k: "surf" });
  return {
    inside, one,
    front: [
      q.el(q.box(x - 14, y - 10, 14, h + 8), { k: "surf" }), q.el(q.box(x + w, y - 10, 14, h + 8), { k: "surf" }),
      ...stripes, q.el(q.box(x - 8, y - 98, w + 16, 46, 4), { k: "surf" }),
      foot(x - 12, 1), foot(x + w + 12, -1), q.el(q.box(x - 22, y + h - 6, w + 44, 18, 3), { k: "surf" }), q.el(grain, { w: 1.1 }),
    ],
  };
}
