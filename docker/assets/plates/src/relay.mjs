// relay: DOCKER RUN IS FIVE PROGRAMS. Five stations on one floor, joined by a wire that carries
// a cup, as shops once sent an order to the cashier and got the change back:
//   1 docker        a typewriter on a desk: you type here, and it only asks
//   2 dockerd       a counter with an open register, and pigeonholes behind: it writes things down
//   3 containerd    a lever frame, one lever for each container it looks after
//   4 the helper    one small figure with a lantern, waiting
//   5 runc          a lathe: it turns out the process, and goes
// No station stands higher than F - 394: the cup has to pass over all of them.
// Each station is a keyed group, s1 to s5, so a scene can light one at a time; the wire and the
// floor are the plate. Illustrative: the programs are real, the furniture is ours.
//
//   node assets/plates/src/relay.mjs

import { line, circle, rect, path_, hatch, writing, writePlate, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { pawn, lantern, smooth, widthAt, cabin } from "./figures.mjs";
import { FLOOR, WIRE, ST } from "./relay-geo.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const F = FLOOR;
const poly = (pts, close = true) => path_(`M${pts.map((p) => P(...p)).join("L")}${close ? "Z" : ""}`);

// ---------------------------------------------------------------- the floor and the wire
// Both run on past the sheet at either end: the camera pans along them.
const A = -620, B = 2980;
main.push(line(A, F, 800, F), line(800, F, B, F));
det.push(line(A, F + 9, B, F + 9));
for (let x0 = A; x0 < B; x0 += 120) {
  let d = "";
  for (let k = 0; k < 13; k++) { const x = x0 + k * 9.2; d += `M${P(x, F + 8)}L${P(x + 7, F + 1)}`; }
  det.push(path_(d));
}
main.push(line(A, WIRE, 800, WIRE), line(800, WIRE, B, WIRE));
det.push(line(A, WIRE - 7, B, WIRE - 7));
// the poles that hold the wire, between the stations
for (const x of [333, 645, 950, 1252]) {
  main.push(line(x - 4, WIRE + 8, x - 4, WIRE - 30), line(x + 4, WIRE + 8, x + 4, WIRE - 30));
  det.push(circle(x, WIRE - 36, 5.5), path_(`M${P(x - 26, WIRE - 7)}L${P(x - 4, WIRE - 26)}M${P(x + 26, WIRE - 7)}L${P(x + 4, WIRE - 26)}`));
}
for (const x of ST) det.push(path_(`M${P(x - 46, WIRE - 7)}L${P(x - 46, WIRE - 18)}L${P(x + 46, WIRE - 18)}L${P(x + 46, WIRE - 7)}`), circle(x - 46, WIRE, 5), circle(x + 46, WIRE, 5));
writePlate("relay", "docker run is five programs", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- 1 docker: a typewriter on a desk
function typewriter(cx) {
  const top = F - 118, o = [], d = [];
  o.push(rect(cx - 118, top - 12, 236, 12, 2)); // desk top
  o.push(poly([[cx - 108, top], [cx - 108, F], [cx - 92, F], [cx - 92, top]], false), poly([[cx + 92, top], [cx + 92, F], [cx + 108, F], [cx + 108, top]], false));
  o.push(poly([[cx - 92, top], [cx - 92, top + 40], [cx + 92, top + 40], [cx + 92, top]], false));
  d.push(rect(cx - 78, top + 8, 72, 24, 2), rect(cx + 6, top + 8, 72, 24, 2), circle(cx - 42, top + 20, 3), circle(cx + 42, top + 20, 3));
  d.push(hatch(cx + 94, top + 2, 12, 114, 6, -35));
  // the machine
  o.push(path_(`M${P(cx - 84, top - 12)}L${P(cx - 78, top - 40)}L${P(cx - 60, top - 78)}L${P(cx + 60, top - 78)}L${P(cx + 78, top - 40)}L${P(cx + 84, top - 12)}Z`));
  o.push(rect(cx - 74, top - 104, 148, 26, 12)); // the platen
  o.push(circle(cx - 84, top - 91, 10), circle(cx + 84, top - 91, 10));
  d.push(line(cx - 74, top - 96, cx + 74, top - 96));
  for (let r = 0; r < 3; r++) for (let k = 0; k < 9; k++) d.push(circle(cx - 56 + k * 14 + r * 3 - 3, top - 58 + r * 14, 4.4));
  d.push(rect(cx - 34, top - 20, 68, 6, 3));
  // the paper
  o.push(path_(`M${P(cx - 52, top - 100)}L${P(cx - 52, top - 214)}Q${P(cx - 50, top - 226)} ${P(cx - 38, top - 226)}L${P(cx + 52, top - 226)}L${P(cx + 52, top - 100)}`));
  d.push(writing(cx - 38, top - 204, 76, 6, 16, 4));
  return { o, d };
}
// ---------------------------------------------------------------- 2 dockerd: a counter, a register, pigeonholes
function counter(cx) {
  const o = [], d = [], cw = 125;
  o.push(rect(cx - 112, F - 382, 224, 176, 3), path_(`M${P(cx - 122, F - 382)}L${P(cx + 122, F - 382)}L${P(cx + 116, F - 394)}L${P(cx - 116, F - 394)}Z`));
  let g = "";
  for (let i = 1; i < 6; i++) g += `M${P(cx - 112 + (224 * i) / 6, F - 382)}L${P(cx - 112 + (224 * i) / 6, F - 206)}`;
  for (let i = 1; i < 5; i++) g += `M${P(cx - 112, F - 382 + (176 * i) / 5)}L${P(cx + 112, F - 382 + (176 * i) / 5)}`;
  d.push(path_(g));
  for (let r = 0; r < 5; r++) {
    let q = "";
    for (let c = 0; c < 6; c++) {
      const x = cx - 112 + (224 / 6) * c, y = F - 382 + (176 / 5) * (r + 1), k = (r * 7 + c * 5) % 6;
      if (k < 3) for (let j = 0; j <= k; j++) q += `M${P(x + 5, y - 4 - j * 5)}L${P(x + 31, y - 4 - j * 5)}`;
      else if (k === 3) q += `M${P(x + 6, y - 8)}a5,5 0 1 0 10,0a5,5 0 1 0 -10,0M${P(x + 18, y - 8)}a5,5 0 1 0 10,0a5,5 0 1 0 -10,0`;
      else if (k === 4) q += `M${P(x + 8, y - 2)}L${P(x + 14, y - 27)}L${P(x + 20, y - 25)}L${P(x + 15, y - 2)}`;
    }
    d.push(path_(q));
  }
  // the counter
  o.push(rect(cx - cw, F - 140, cw * 2, 12, 2), poly([[cx - cw + 8, F - 128], [cx - cw + 8, F], [cx + cw - 8, F], [cx + cw - 8, F - 128]], false));
  for (let i = 0; i < 3; i++) d.push(rect(cx - cw + 22 + i * 72, F - 112, 62, 94, 3), rect(cx - cw + 30 + i * 72, F - 104, 46, 78, 2));
  // the open register on it, with a pen
  const y = F - 140;
  o.push(path_(`M${P(cx, y - 8)}Q${P(cx - 40, y - 30)} ${P(cx - 92, y - 18)}L${P(cx - 102, y - 2)}Q${P(cx - 44, y - 14)} ${P(cx, y)}Q${P(cx + 44, y - 14)} ${P(cx + 102, y - 2)}L${P(cx + 92, y - 18)}Q${P(cx + 40, y - 30)} ${P(cx, y - 8)}L${P(cx, y)}`));
  d.push(path_(`M${P(cx - 80, y - 14)}Q${P(cx - 44, y - 22)} ${P(cx - 12, y - 9)}M${P(cx + 12, y - 9)}Q${P(cx + 44, y - 22)} ${P(cx + 80, y - 14)}`));
  o.push(path_(`M${P(cx + 40, y - 18)}Q${P(cx + 62, y - 56)} ${P(cx + 96, y - 62)}Q${P(cx + 80, y - 36)} ${P(cx + 44, y - 20)}`));
  return { o, d };
}
// ---------------------------------------------------------------- 3 containerd: a lever frame
export const LEVERS = 7;
function levers(cx) {
  const o = [], d = [], one = [];
  o.push(path_(`M${P(cx - 124, F)}L${P(cx - 124, F - 74)}Q${P(cx, F - 104)} ${P(cx + 124, F - 74)}L${P(cx + 124, F)}`));
  d.push(path_(`M${P(cx - 124, F - 62)}Q${P(cx, F - 92)} ${P(cx + 124, F - 62)}`), rect(cx - 108, F - 48, 216, 34, 3), hatch(cx - 104, F - 44, 208, 26, 7, -45));
  // the shelf of dials above
  o.push(rect(cx - 124, F - 330, 248, 10, 2));
  for (let i = 0; i < 4; i++) {
    const x = cx - 90 + i * 60;
    o.push(path_(`M${P(x - 22, F - 330)}L${P(x - 22, F - 372)}A22,22 0 0 1 ${P(x + 22, F - 372)}L${P(x + 22, F - 330)}`));
    const a = -2.2 + i * 0.5;
    d.push(circle(x, F - 368, 14), path_(`M${P(x, F - 368)}L${P(x + Math.cos(a) * 11, F - 368 + Math.sin(a) * 11)}`), circle(x, F - 342, 3.5));
  }
  d.push(path_(`M${P(cx - 112, F - 320)}L${P(cx - 112, F - 80)}M${P(cx + 112, F - 320)}L${P(cx + 112, F - 80)}`));
  for (let i = 0; i < LEVERS; i++) {
    const k = i - 3, x = cx + k * 31, y = F - 90 - (9 - k * k) * 1.6 + 8, pulled = i === 4;
    const tip = [x + (pulled ? -17 : 5), F - (pulled ? 214 : 256)];
    const a = Math.atan2(tip[1] - y, tip[0] - x), nx = -Math.sin(a) * 4, ny = Math.cos(a) * 4;
    const part = [
      path_(`M${P(x + nx, y + ny)}L${P(tip[0] + nx * 0.7, tip[1] + ny * 0.7)}M${P(x - nx, y - ny)}L${P(tip[0] - nx * 0.7, tip[1] - ny * 0.7)}`),
      path_(`M${P(tip[0] - 5.5, tip[1] + 2)}L${P(tip[0] - 5, tip[1] - 30)}A5,6 0 0 1 ${P(tip[0] + 5, tip[1] - 30)}L${P(tip[0] + 5.5, tip[1] + 2)}Z`),
      path_(`M${P(x + (tip[0] - x) * 0.62 + 6, y + (tip[1] - y) * 0.62)}L${P(tip[0] + 13, tip[1] - 4)}L${P(tip[0] + 10, tip[1] - 22)}`),
    ];
    (pulled ? one : o).push(...part);
  }
  return { o, d, one };
}
// ---------------------------------------------------------------- 4 the helper: small, with a lantern
function helper(cx) {
  const f = pawn(cx - 22, F, 176), staff = cx + 48;
  const l = lantern(staff + 30, F - 218, 1.0);
  return {
    o: [...f.main.slice(0, 4), path_(`M${P(staff, F)}L${P(staff, F - 226)}Q${P(staff, F - 240)} ${P(staff + 14, F - 236)}L${P(staff + 30, F - 224)}L${P(staff + 30, F - 218)}`), ...l.main],
    d: [...f.main.slice(4), ...f.shade, path_(`M${P(staff - 12, F)}L${P(staff, F - 14)}L${P(staff + 12, F)}`), path_(`M${P(cx - 22 + 22, F - 108)}Q${P(cx + 24, F - 104)} ${P(staff, F - 122)}`)],
    rays: l.rays,
  };
}
// ---------------------------------------------------------------- 5 runc: a lathe, with a figure between its centres
function lathe(cx) {
  const o = [], d = [], piece = [], y = F - 186; // the axis
  o.push(poly([[cx - 128, F - 110], [cx + 128, F - 110], [cx + 128, F - 92], [cx - 128, F - 92]]));
  for (const s of [-1, 1]) {
    const x = cx + s * 92;
    o.push(path_(`M${P(x - 20, F - 92)}Q${P(x - 10, F - 40)} ${P(x - 30, F)}L${P(x + 30, F)}Q${P(x + 10, F - 40)} ${P(x + 20, F - 92)}`));
    d.push(path_(`M${P(x, F - 84)}L${P(x, F - 8)}M${P(x - 9, F - 80)}Q${P(x - 4, F - 40)} ${P(x - 14, F - 8)}M${P(x + 9, F - 80)}Q${P(x + 4, F - 40)} ${P(x + 14, F - 8)}`));
  }
  o.push(line(cx - 62, F - 24, cx + 62, F - 24));
  // headstock and its stepped wheel
  o.push(path_(`M${P(cx - 118, F - 110)}L${P(cx - 112, y - 34)}L${P(cx - 66, y - 34)}L${P(cx - 60, F - 110)}`));
  o.push(circle(cx - 89, y, 52), circle(cx - 89, y, 36));
  d.push(circle(cx - 89, y, 18), circle(cx - 89, y, 6));
  for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2 + 0.3; d.push(path_(`M${P(cx - 89 + Math.cos(a) * 18, y + Math.sin(a) * 18)}L${P(cx - 89 + Math.cos(a) * 36, y + Math.sin(a) * 36)}`)); }
  o.push(path_(`M${P(cx - 37, y - 9)}L${P(cx - 24, y - 9)}L${P(cx - 24, y + 9)}L${P(cx - 37, y + 9)}`)); // chuck
  // the belt, up to the ceiling shaft
  d.push(path_(`M${P(cx - 125, y)}L${P(cx - 125, F - 378)}M${P(cx - 53, y)}L${P(cx - 53, F - 378)}`));
  o.push(path_(`M${P(cx - 132, F - 378)}L${P(cx - 46, F - 378)}L${P(cx - 46, F - 390)}L${P(cx - 132, F - 390)}Z`), line(cx - 150, F - 384, cx + 118, F - 384));
  d.push(path_(`M${P(cx + 100, F - 394)}L${P(cx + 100, F - 368)}L${P(cx + 118, F - 368)}L${P(cx + 118, F - 394)}Z`));
  // tailstock
  o.push(path_(`M${P(cx + 78, F - 110)}L${P(cx + 84, y - 18)}L${P(cx + 118, y - 18)}L${P(cx + 124, F - 110)}`), path_(`M${P(cx + 84, y - 6)}L${P(cx + 68, y)}L${P(cx + 84, y + 6)}`));
  o.push(circle(cx + 128, y - 4, 12));
  // the tool rest
  d.push(path_(`M${P(cx - 14, y + 34)}L${P(cx + 58, y + 34)}M${P(cx + 22, y + 34)}L${P(cx + 22, F - 110)}M${P(cx + 34, y + 33)}L${P(cx + 74, y + 56)}`));
  // the work: a figure on its side, base to the left
  const h = 88, x0 = cx - 24;
  const up = [], dn = [];
  for (let t = 0; t <= 0.735; t += 0.035) { up.push([x0 + t * h, y - widthAt(t) * h]); dn.push([x0 + t * h, y + widthAt(t) * h]); }
  piece.push(path_(smooth(up)), path_(smooth(dn)), line(x0, y - 0.262 * h, x0, y + 0.262 * h), circle(x0 + 0.86 * h, y, 0.14 * h));
  return { o, d, piece };
}

// ---------------------------------------------------------------- where runc was: your shell, in its booth
const home = cabin(ST[4], F, 226, 290), mine = pawn(ST[4], F - 20, 168);

const s1 = typewriter(ST[0]), s2 = counter(ST[1]), s3 = levers(ST[2]), s4 = helper(ST[3]), s5 = lathe(ST[4]);
const thin = (items) => `<g stroke-width="1.15">${items.join("\n")}</g>`;
appendKeyed("relay", {
  s1: { w: 2.3, items: [...s1.o, thin(s1.d)] },
  s2: { w: 2.3, items: [...s2.o, thin(s2.d)] },
  s3: { w: 2.3, items: [...s3.o, thin(s3.d)] },
  lever: { w: 2.8, items: s3.one },
  s4: { w: 2.2, items: [...s4.o, thin(s4.d)] },
  rays: { w: 2.6, items: s4.rays },
  s5: { w: 2.3, items: [...s5.o, thin(s5.d)] },
  piece: { w: 2.6, items: s5.piece },
  home: { w: 2.3, items: [home.back.replace("<path", '<path class="solid"'), ...home.main, thin(home.det)] },
  mine: { w: 2.4, items: [mine.body.replace("<path", '<path class="solid"'), ...mine.main, thin([...mine.sh, ...mine.shade])] },
});
