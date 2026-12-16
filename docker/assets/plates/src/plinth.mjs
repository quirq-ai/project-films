// plinth: ONE PROCESS, TWO NUMBERS. The same figure, on one plinth with two faces. Behind it
// runs the wall that Linux keeps between the two sides: on the left the covered windows of the
// inside, where it is number 1; on the right the hall, where it is number 92942.
//
//   node assets/plates/src/plinth.mjs

import { line, path_, hatch, writePlate, P, r1 } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { pawn, crowdFig } from "./figures.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const L = (pts, close) => path_(`M${pts.map((p) => P(...p)).join("L")}${close ? "Z" : ""}`);
const CX = 800, BASE = 626, TOP = 100, HZ = 470; // HZ: where the floors meet the far walls

// ---------------------------------------------------------------- the wall between, seen edge on
main.push(line(CX - 15, TOP, CX - 15, 548), line(CX + 15, TOP, CX + 15, 548), line(CX - 15, TOP, CX + 15, TOP));
for (let k = 0; k < 4; k++) det.push(hatch(CX - 15, TOP + k * 112, 30, 112, 9, -45));

// ---------------------------------------------------------------- inside: a small room, every window covered
const l = 436;
main.push(L([[CX - 15, TOP], [l, TOP], [l, HZ], [CX - 15, HZ]]));
main.push(L([[l, HZ], [l - 118, 690], [CX - 262, 690]]));
det.push(L([[l, TOP], [l - 118, TOP - 0]]), L([[l - 118, TOP], [l - 118, 690]]));
for (let i = 0; i < 2; i++) {
  const x = l + 32 + i * 150, y = 150, w = 118, h = 214;
  main.push(path_(`M${P(x, y)}L${P(x + w, y)}L${P(x + w, y + h)}L${P(x, y + h)}Z`));
  det.push(path_(`M${P(x - 9, y + h + 10)}L${P(x + w + 9, y + h + 10)}`));
  for (let a = 0; a < 2; a++) {
    let s = "";
    for (let j = 0; j < 11; j++) { const yy = y + 12 + (a * 11 + j) * ((h - 20) / 21.4); s += `M${P(x + 7, yy)}L${P(x + w - 7, yy)}`; }
    det.push(path_(s));
  }
}
for (let i = 0; i < 6; i++) { const k = i / 5; con.push(L([[l + (CX - 15 - l) * k, HZ], [l - 118 + (CX - 15 - l + 118) * k * 0.92, 690]])); }
con.push(L([[l - 34, 534], [CX - 60, 534]]), L([[l - 72, 604], [CX - 190, 604]]));

// ---------------------------------------------------------------- outside: the hall goes on, and everyone in it
const r = 1176;
main.push(L([[CX + 15, HZ - 96], [r, HZ - 96]]));
const rows = [];
for (let q = 0; q < 5; q++) {
  const s = 0.62 + q * 0.2, y = HZ - 70 + q * 42 + q * q * 6, body = [], head = [], hat = [], n = 12 - q;
  for (let i = 0; i < n; i++) {
    const x = CX + 62 + (i + (q % 2) * 0.5) * (44 + q * 9);
    if (x > r + q * 22) continue;
    if (q >= 3 && x < CX + 280) continue;
    const f = crowdFig(x, y, 78 * s, (i * 7 + q * 5) % 4 === 0);
    body.push(f.body); head.push(f.head); hat.push(f.hatch);
  }
  rows.push([`<path class="solid" d="${body.join("")}"/>`, `<path class="solid" d="${head.join("")}"/>`, path_(hat.join(""))]);
}
for (let i = 0; i < 3; i++) { const x = CX + 78 + i * 102; det.push(path_(`M${P(x, HZ - 96)}L${P(x, 214)}A34,34 0 0 1 ${P(x + 68, 214)}L${P(x + 68, HZ - 96)}M${P(x + 34, 180)}L${P(x + 34, HZ - 96)}M${P(x, 290)}L${P(x + 68, 290)}`)); }
main.push(L([[CX + 15, 136], [r, 136]]));
det.push(L([[CX + 15, 146], [r, 146]]));

writePlate("plinth", "One process, two numbers", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- the plinth and the figure
const F = [CX, 676], LL = [CX - 250, 626], RR = [CX + 250, 626], BK = [CX, 576], D = 134;
const down = ([x, y]) => [x, y + D];
const pl = [
  `<path class="solid" d="M${P(...LL)}L${P(...BK)}L${P(...RR)}L${P(...down(RR))}L${P(...down(F))}L${P(...down(LL))}Z"/>`,
  L([LL, F, RR]), L([F, down(F)]),
  L([[LL[0] - 12, LL[1] + D], [F[0], F[1] + D + 3], [RR[0] + 12, RR[1] + D], [RR[0] + 12, RR[1] + D + 16], [F[0], F[1] + D + 19], [LL[0] - 12, LL[1] + D + 16]], true),
];
const plD = [];
for (const [A, B] of [[LL, F], [F, RR]]) {
  const in_ = (u, v) => [A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u + D * v];
  plD.push(L([in_(0.06, 0.12), in_(0.94, 0.12), in_(0.94, 0.88), in_(0.06, 0.88)], true));
}
let h = "";
for (let i = 1; i < 30; i++) { const u = i / 30; h += `M${P(F[0] + 250 * u, F[1] - 50 * u + 4)}L${P(F[0] + 250 * u, F[1] - 50 * u + D * 0.12 - 2)}`; }
plD.push(path_(h));
const f = pawn(CX, BASE + 8, 500);
appendKeyed("plinth", {
  ...Object.fromEntries(rows.map((items, i) => ["row" + i, { w: 1.3, items }])),
  plinth: { w: 2.6, items: [...pl, `<g stroke-width="1.2">${plD.join("")}</g>`] },
  fig: { w: 2.8, items: [f.body.replace("<path", '<path class="solid"'), ...f.main, `<g stroke-width="1.2">${f.sh.join("")}${f.shade.join("")}</g>`] },
});
