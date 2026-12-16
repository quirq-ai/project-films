// hall: THE MACHINE. One great hall, seen from its gallery, with the roof off: every process
// running on the machine has a place on the floor. 233 of them, as the lab counted (lab/out.txt,
// section 2); the 184 that are Linux's own threads are drawn plain, the rest shaded. None is
// named. Yours is the keyed figure K-me. The clock on the wall is the machine's: it is the one
// thing a container's uptime still shows. The booths K-cab-a, -b and -c are for frame 18 and on.
//
//   node assets/plates/src/hall.mjs

import { line, circle, path_, writePlate, P, r1, mono } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { crowdFig, cabin } from "./figures.mjs";
import { VX, BACK, NEAR, at, ROWS, COLS, COUNT, KERNEL, rowScale, cell, cellW, ME, cabAt, CAB_W, CAB_H } from "./hall-geo.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const { x0, x1, top, base } = BACK;
const L = (...pts) => path_(`M${pts.map((p) => P(...p)).join("L")}`);
const Z = (...pts) => path_(`M${pts.map((p) => P(...p)).join("L")}Z`);

// ---------------------------------------------------------------- the floor, ruled into cells
const bound = (i) => Math.min(rowScale(i - 0.5), NEAR);
for (let c = 0; c <= COLS; c++) {
  const x = VX + ((c - COLS / 2) * 2 * 374) / COLS;
  con.push(L(at(x, base, bound(0)), at(x, base, bound(ROWS))));
}
for (let r = 0; r <= ROWS; r++) con.push(L(at(VX - 374, base, bound(r)), at(VX + 374, base, bound(r))));

// ---------------------------------------------------------------- the walls
const T = 15; // the walls' thickness, cut open at the top
main.push(Z([x0, top], [x1, top], [x1, base], [x0, base]));
main.push(L(at(x0, base, 1), at(x0, base, NEAR)), L(at(x1, base, 1), at(x1, base, NEAR)));
main.push(L(at(x0, top, 1), at(x0, top, NEAR)), L(at(x1, top, 1), at(x1, top, NEAR)));
main.push(L(at(x0, top, NEAR), at(x0, base, NEAR)), L(at(x1, top, NEAR), at(x1, base, NEAR)));
main.push(L(at(x0 - T, top, NEAR), at(x0 - T, top, 0.985), at(x1 + T, top, 0.985), at(x1 + T, top, NEAR)));
main.push(L(at(x0, top, NEAR), at(x0 - T, top, NEAR), at(x0 - T, base, NEAR), at(x0, base, NEAR)));
main.push(L(at(x1, top, NEAR), at(x1 + T, top, NEAR), at(x1 + T, base, NEAR), at(x1, base, NEAR)));
main.push(L(at(x0, base, NEAR), at(x1, base, NEAR)));
// the cut, hatched
for (const side of [-1, 1]) {
  const e = side < 0 ? x0 : x1;
  for (let part = 0; part < 4; part++) {
    let d = "";
    for (let i = 0; i < 17; i++) {
      const s = 1 + ((NEAR - 1) * (part + i / 17)) / 4;
      d += `M${P(...at(e, top, s))}L${P(...at(e + side * T, top, s + 0.02))}`;
    }
    det.push(path_(d));
  }
  let f = "";
  for (let i = 1; i < 34; i++) { const y = top + ((base - top) * i) / 34; f += `M${P(...at(e, y, NEAR))}L${P(...at(e + side * T, y - 5, NEAR))}`; }
  det.push(path_(f));
}
let cutTop = "";
for (let x = x0 - 6; x < x1 + 6; x += 9) cutTop += `M${P(x, top)}L${P(x + 5, top - 4.5)}`;
det.push(path_(cutTop));

// cornice and skirting, round the room
for (const [y, w] of [[top + 13, 0], [top + 20, 1], [base - 11, 0]]) {
  (w ? det : main).push(L(at(x0, y, NEAR), at(x0, y, 1), at(x1, y, 1), at(x1, y, NEAR)));
}

// ---------------------------------------------------------------- the back wall: five bays
const BAY = (x1 - x0) / 5, sill = 312, spring = 216, R = 50;
for (let b = 0; b < 5; b++) {
  const cx = x0 + BAY * (b + 0.5);
  if (b) for (const o of [-6, 6]) det.push(line(x0 + BAY * b + o, top + 20, x0 + BAY * b + o, base - 11));
  if (b === 2) continue;
  main.push(path_(`M${P(cx - R, sill)}L${P(cx - R, spring)}A${R},${R} 0 0 1 ${P(cx + R, spring)}L${P(cx + R, sill)}Z`));
  det.push(path_(`M${P(cx - R + 7, sill)}L${P(cx - R + 7, spring)}A${R - 7},${R - 7} 0 0 1 ${P(cx + R - 7, spring)}L${P(cx + R - 7, sill)}`));
  let g = `M${P(cx - R + 7, spring)}L${P(cx + R - 7, spring)}M${P(cx - R + 7, (sill + spring) / 2)}L${P(cx + R - 7, (sill + spring) / 2)}`;
  for (const dx of [-15, 15]) g += `M${P(cx + dx, spring)}L${P(cx + dx, sill)}`;
  for (const a of [0.25, 0.5, 0.75]) g += `M${P(cx + Math.cos(a * Math.PI) * 14, spring - Math.sin(a * Math.PI) * 14)}L${P(cx + Math.cos(a * Math.PI) * (R - 7), spring - Math.sin(a * Math.PI) * (R - 7))}`;
  g += `M${P(cx - 14, spring)}A14,14 0 0 1 ${P(cx + 14, spring)}`;
  det.push(path_(g), L([cx - R - 8, sill + 5], [cx + R + 8, sill + 5]));
}
// the machine's clock, in the middle bay: 22:35, as uptime printed
const cx = VX, cy = 221, cr = 62;
main.push(circle(cx, cy, cr), circle(cx, cy, cr - 9));
let tick = "";
for (let i = 0; i < 60; i++) {
  const a = (i / 60) * Math.PI * 2, n = i % 5 ? cr - 14 : cr - 20;
  tick += `M${P(cx + Math.sin(a) * (cr - 10), cy - Math.cos(a) * (cr - 10))}L${P(cx + Math.sin(a) * n, cy - Math.cos(a) * n)}`;
}
det.push(path_(tick));
const hand = (turn, len, w) => { const a = turn * Math.PI * 2; return path_(`M${P(cx - Math.cos(a) * w, cy - Math.sin(a) * w)}L${P(cx + Math.sin(a) * len, cy - Math.cos(a) * len)}L${P(cx + Math.cos(a) * w, cy + Math.sin(a) * w)}Z`); };
main.push(hand((10 + 35 / 60) / 12, 28, 3), hand(35 / 60, 42, 2.2), circle(cx, cy, 4));
det.push(path_(`M${P(cx - 74, 296)}L${P(cx + 74, 296)}L${P(cx + 74, 326)}L${P(cx - 74, 326)}Z`));
lbl.push(mono(cx, 318, "UP 4 DAYS 17 H", { anchor: "middle", size: 14.6, ls: 0.2, weight: 600 }));

// ---------------------------------------------------------------- the side walls: four bays each
const z = (k) => NEAR - (NEAR - 1) * k, sAt = (k) => NEAR / z(k); // k: 0 at the back, 1 at the front
for (const e of [x0, x1]) {
  for (let b = 0; b < 4; b++) {
    const k0 = b / 4, kw = 1 / 4, K = (u) => sAt(k0 + kw * u);
    if (b) det.push(L(at(e, top + 20, K(0)), at(e, base - 11, K(0))), L(at(e, top + 20, K(0.07)), at(e, base - 11, K(0.07))));
    const win = (m) => {
      const pts = [[0.2 + m, sill], [0.2 + m, spring]];
      for (let i = 1; i < 14; i++) { const a = Math.PI * (1 - i / 14); pts.push([0.535 + (0.335 - m) * Math.cos(a), spring - (R - m * 120) * Math.sin(a)]); }
      pts.push([0.87 - m, spring], [0.87 - m, sill]);
      return pts.map(([u, y]) => at(e, y, K(u)));
    };
    main.push(Z(...win(0)));
    det.push(L(...win(0.05)));
    let g = "";
    const seg = (a, b2) => (g += `M${P(...at(e, a[1], K(a[0])))}L${P(...at(e, b2[1], K(b2[0])))}`);
    seg([0.25, spring], [0.82, spring]); seg([0.25, 264], [0.82, 264]);
    for (const u of [0.43, 0.64]) seg([u, spring], [u, sill]);
    seg([0.535, spring], [0.535, spring - 44]); seg([0.535, spring], [0.37, spring - 32]); seg([0.535, spring], [0.7, spring - 32]);
    det.push(path_(g));
  }
}

writePlate("hall", "The machine: one hall, and everything running in it", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- everything running there
const groups = {};
let n = 0, plain = 0;
const join = (a, k) => Array.from({ length: Math.ceil(a.length / k) }, (_, i) => a.slice(i * k, i * k + k).join(""));
for (let r = 0; r < ROWS; r++) {
  const body = [], head = [], hatch = [];
  for (let c = 0; c < COLS && n < COUNT; c++, n++) {
    if (r === ME[0] && c === ME[1]) continue;
    const [x, y, , h] = cell(r, c), own = plain < KERNEL;
    if (own) plain++;
    const f = crowdFig(x, y, h, !own);
    body.push(f.body); head.push(f.head); hatch.push(f.hatch);
  }
  // two halves a row, so that a row fills from the left
  groups["row" + r] = { w: r1(1.1 + r * 0.06), items: [...join(body, 13), ...join(head, 13)].map((d) => `<path class="solid" d="${d}"/>`).concat(join(hatch, 13).map((d) => path_(d))) };
}
if (n !== COUNT || plain !== KERNEL) throw new Error(`counted ${n} places, ${plain} plain`);
{
  const [x, y, , h] = cell(...ME), w = cellW(ME[0]) / 2, f = crowdFig(x, y, h, true);
  const a = at(0, base, bound(ME[0]))[1], b = at(0, base, bound(ME[0] + 1))[1];
  const k = bound(ME[0]) / rowScale(ME[0]), k2 = bound(ME[0] + 1) / rowScale(ME[0]);
  const X = (q, s) => VX + (x + q - VX) * s;
  groups.tile = { w: 2.4, items: [path_(`M${P(X(-w, k), a)}L${P(X(w, k), a)}L${P(X(w, k2), b)}L${P(X(-w, k2), b)}Z`)] };
  groups.me = { w: 2.4, items: [`<path class="solid" d="${f.body}"/>`, `<path class="solid" d="${f.head}"/>`, path_(f.hatch)] };
}
for (const k of ["a", "b", "c"]) {
  const c = cabin(...cabAt(k), CAB_W, CAB_H);
  groups["cab-" + k] = { w: 2.2, items: [c.back.replace("<path", '<path class="back"'), ...c.main, `<g stroke-width="1.1">${c.det.join("")}</g>`] };
  if (k !== "a") {
    const [x, y] = cabAt(k), f = crowdFig(x, y - 12, 62, true);
    groups["cab-" + k].items.push(`<path class="solid" d="${f.body}"/>`, `<path class="solid" d="${f.head}"/>`, path_(f.hatch));
  }
}
const order = ["row0", "row1", "row2", "row3", "row4", "row5", "row6", "tile", "cab-b", "cab-a", "cab-c", "me", "row7", "row8"];
appendKeyed("hall", Object.fromEntries(order.map((k) => [k, groups[k]])));
console.log(`${n} figures, ${plain} of them plain, one of them yours`);
