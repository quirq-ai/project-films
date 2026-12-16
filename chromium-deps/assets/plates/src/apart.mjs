// Plates "front" and "apart". front: a plain browser window, facing us, with a scanned letter open
// in it. apart: the same window turned and pulled apart along one axis, the way an assembly drawing
// shows a machine: the frame, then one sheet for each project, then many more behind.
//
//   node assets/plates/src/apart.mjs

import { P, path_, centreLine, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { flat, pen } from "./pen.mjs";
import { LETTER, WIN, letter, win } from "./parts.mjs";
import { FRONT, PARTS, V, turned } from "./apart-geo.mjs";

// ---------------------------------------------------------------- front
const f = flat(FRONT.x, FRONT.y, FRONT.s), fw = win(f), fl = letter(f, { w: 1.7 });
writePlate("front", "A browser window with a scanned letter open in it", {});
appendKeyed("front", { win: { w: 2.8, items: [...fw.main, `<g stroke-width="1.5">${fw.det.join("")}</g>`] }, letter: { w: 2.4, items: [...fl.main, `<g stroke-width="1.6">${fl.det.join("")}</g>`] } });

// ---------------------------------------------------------------- apart
const { w, h, bar } = WIN, T = 9; // T: how thick a sheet is, along the axis
const step = Math.hypot(V.wx, V.wy), dx = (V.wx / step) * T, dy = (V.wy / step) * T;
/** The two edges of a sheet that show: its top and its right side. */
function edges(q, y0) {
  const tl = q.at(0, y0), tr = q.at(w, y0), br = q.at(w, h), off = ([x, y]) => [x + dx, y + dy], pt = (a) => P(...a);
  return `<path class="shade" d="M${pt(tl)}L${pt(off(tl))}L${pt(off(tr))}L${pt(off(br))}L${pt(br)}L${pt(tr)}Z"/><path d="M${pt(tr)}L${pt(off(tr))}"/>`;
}
const CX = 420, CY = 275; // the middle of the part of a sheet that the one before it leaves free
const ART = {
  skia(q) {
    return [q.el(q.ring(378, 236, 92)), q.el(q.box(398, 256, 160, 160)), q.el(q.shadeRing(378, 236, 86, 13, -45, -1, 0.2), { w: 1.1 }), q.el(q.shade(404, 262, 148, 148, 20, 45), { w: 0.9 }),
      q.el(q.d("M", [268, 420], "C", [300, 120], [520, 470], [596, 130]), { w: 2.6 }), q.el(q.poly([[268, 420], [300, 120]]) + q.poly([[596, 130], [520, 470]]), { w: 1.1 }), ...[[268, 420], [300, 120], [596, 130], [520, 470]].map(([x, y]) => q.el(q.box(x - 9, y - 5, 18, 10), { k: "surf", w: 1.6 }))];
  },
  v8(q) {
    const brace = (x, s) => q.d("M", [x + 46 * s, 130], "C", [x + 4 * s, 130], [x + 16 * s, 176], [x + 14 * s, 220], "C", [x + 12 * s, 256], [x + 4 * s, 272], [x - 22 * s, 276], "C", [x + 4 * s, 280], [x + 12 * s, 296], [x + 14 * s, 332], "C", [x + 16 * s, 376], [x + 4 * s, 422], [x + 46 * s, 422]);
    const rows = [[318, 196, 170], [346, 228, 130], [346, 260, 190], [374, 292, 110], [346, 324, 70], [318, 356, 40]];
    return [q.el(brace(268, 1), { w: 3.4 }), q.el(brace(588, -1), { w: 3.4 }), ...rows.map(([x, y, l]) => q.el(q.poly([[x, y], [x + l, y]]), { w: 2 }))];
  },
  ffmpeg(q) {
    const x = 290, y = 92, W = 270, H = 366;
    let holes = "";
    for (let i = 0; i < 12; i++) for (const u of [x + 12, x + W - 40]) holes += q.box(u, y + 12 + i * 30, 28, 16, 3);
    return [q.el(q.box(x, y, W, H)), q.el(q.poly([[x + 52, y], [x + 52, y + H]]) + q.poly([[x + W - 52, y], [x + W - 52, y + H]])), q.el(holes, { w: 1.1 }),
      ...[0, 1, 2].map((i) => q.el(q.box(x + 60, y + 12 + i * 118, W - 120, 106, 4), { w: 1.6 })), q.el(q.poly([[x + 108, y + 156], [x + 178, y + 184], [x + 108, y + 212]], true), { w: 2.6, k: "solid" }),
      q.el(q.shade(x + 64, y + 16, W - 128, 98, 11, -40), { w: 0.9 }), q.el(q.shade(x + 64, y + 252, W - 128, 98, 11, -40), { w: 0.9 })];
  },
  harfbuzz(q) {
    const g = [120, 188, 366, 430];
    return [q.el(g.map((y) => q.poly([[226, y], [612, y]])).join(""), { w: 1.1 }), `<text class="display" transform="matrix(${[V.a, V.b, 0, V.d].join(" ")} ${q.p(286, 366).replace(",", " ")})" font-size="292" fill="currentColor" stroke="none">fgh</text>`,
      q.el(q.poly([[280, 120], [280, 430]]) + q.poly([[378, 120], [378, 430]]) + q.poly([[500, 120], [500, 430]]), { w: 1 })];
  },
  sqlite(q) {
    const x = 270, y = 118, W = 300, H = 316;
    let g = "";
    for (let i = 1; i < 8; i++) g += q.poly([[x, y + (H * i) / 8], [x + W, y + (H * i) / 8]]);
    for (const u of [0.26, 0.62]) g += q.poly([[x + W * u, y], [x + W * u, y + H]]);
    let cells = "";
    for (let r = 1; r < 8; r++) for (const [u, l] of [[0.05, 0.14], [0.31, 0.2 + 0.07 * (r % 3)], [0.67, 0.12 + 0.06 * ((r * 2) % 4)]]) cells += q.poly([[x + W * u, y + (H * (r + 0.55)) / 8], [x + W * (u + l), y + (H * (r + 0.55)) / 8]]);
    return [q.el(q.box(x, y, W, H)), q.el(q.shade(x + 2, y + 2, W - 4, H / 8 - 4, 8, -45), { w: 1 }), q.el(g, { w: 1.2 }), q.el(cells, { w: 2 })];
  },
  angle(q) {
    const c = [[304, 190], [420, 122], [560, 176], [446, 250], [304, 354], [446, 434], [560, 346]];
    const L = (...i) => q.poly(i.map((n) => c[n]));
    return [q.el(q.poly([c[0], c[1], c[2], c[6], c[5], c[4]], true), { w: 2.4 }), q.el(L(0, 3, 2) + L(3, 5), { w: 2.4 }), q.el(L(0, 5) + L(3, 6) + L(0, 2), { w: 1.3 }),
      q.el((() => { let s = ""; for (let i = 1; i < 14; i++) { const t = i / 14; s += q.poly([[c[3][0] + (c[2][0] - c[3][0]) * t, c[3][1] + (c[2][1] - c[3][1]) * t], [c[5][0] + (c[6][0] - c[5][0]) * t, c[5][1] + (c[6][1] - c[5][1]) * t]]); } return s; })(), { w: 0.9 }),
      ...c.map(([x, y]) => q.el(q.ring(x, y, 8, 4.5), { k: "surf", w: 1.6 }))];
  },
  webrtc(q) {
    const one = (x, y) => [q.el(q.box(x, y, 222, 160, 8)), q.el(q.ring(x + 111, y + 62, 32)), q.el(q.d("M", [x + 46, y + 160], "C", [x + 50, y + 112], [x + 84, y + 102], [x + 111, y + 102], "C", [x + 138, y + 102], [x + 172, y + 112], [x + 176, y + 160])), q.el(q.shade(x + 140, y + 4, 78, 152, 12, 70), { w: 0.8 })];
    return [...one(262, 96), ...one(352, 284), q.el(q.d("M", [506, 180], "C", [560, 190], [574, 224], [562, 270]) + q.poly([[548, 256], [562, 272], [578, 258]]), { w: 2 }), q.el(q.d("M", [330, 360], "C", [286, 350], [276, 316], [286, 272]) + q.poly([[272, 286], [286, 270], [300, 284]]), { w: 2 })];
  },
};
const groups = {};
// behind everything: the axis, and the hundreds that have no name here
let tail = [], x = 0, gap = 27;
const last = PARTS[PARTS.length - 1].i;
for (let j = 0; j < 13; j++) {
  x += gap;
  const q = pen(turned(last + x / V.wx)), back = (gap + 2) / V.a, o = Math.max(0.12, 1 - j * 0.07).toFixed(2);
  tail.unshift(`<g opacity="${o}"><path class="surf" d="${q.poly([[w - back, bar], [w, bar], [w, h], [w - back, h]])}"/>${q.el(q.shade(w - back, bar, back, h - bar, 26, 60), { w: 0.7 })}</g>`);
  gap = Math.max(7, gap * 0.86);
}
groups.axis = { w: 1.2, items: [centreLine(...pen(turned(0)).at(320, CY), ...pen(turned(last + 2.3)).at(320, CY))] };
groups.tail = { w: 1.5, items: tail };
for (const p of [...PARTS].reverse()) {
  const q = pen(turned(p.i));
  const art = p.id === "pdfium" ? (() => { const l = letter(q, { w: 0.95 }); return [...l.main, ...l.det].map((s) => s.replace("<path", '<path data-l="1"')); })() : ART[p.id](q);
  groups[p.id] = { w: 1.9, items: [edges(q, bar), q.el(q.box(0, bar, w, h - bar), { k: "surf", w: 2.4 }), q.el(q.box(10, bar + 7, w - 20, h - bar - 14), { w: 0.9 }), `<g class="art">${art.join("")}</g>`] };
}
const q0 = pen(turned(0)), w0 = win(q0, { open: true });
groups.win = { w: 2.4, items: [edges(q0, 0), ...w0.main, `<g stroke-width="1.2">${w0.det.join("")}</g>`, q0.el(q0.box(LETTER.x, LETTER.y, LETTER.w, LETTER.h), { w: 1.2, k: "gone" })] };
writePlate("apart", "The browser pulled apart: a sheet for each project", {});
appendKeyed("apart", groups);
