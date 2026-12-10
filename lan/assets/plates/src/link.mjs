// link: the title sheet. Two machines, alice's and bob's, with the private link between them
// drawn as a graduated arch over the name (their addresses are the LOCAL RUN's). The scene
// sets the wordmark under the arch. The arch is the accent.
//
//   node assets/plates/src/link.mjs

import { W, H, line, circle, rect, path_, centreLine, ticks, register, mono, note, writePlate, P } from "./lib.mjs";
import { laptop } from "./glyphs.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];

// a cubic from alice's machine to bob's
const P0 = [245, 452], C1 = [420, 40], C2 = [1180, 40], P3 = [1355, 452];
const at = (t) => {
  const u = 1 - t;
  return [0, 1].map((k) => u * u * u * P0[k] + 3 * u * u * t * C1[k] + 3 * u * t * t * C2[k] + t * t * t * P3[k]);
};
const tan = (t) => {
  const u = 1 - t;
  return [0, 1].map((k) => 3 * u * u * (C1[k] - P0[k]) + 6 * u * t * (C2[k] - C1[k]) + 3 * t * t * (P3[k] - C2[k]));
};
const curve = (off) => {
  let d = "";
  for (let i = 0; i <= 80; i++) {
    const t = i / 80, [x, y] = at(t), [tx, ty] = tan(t), L = Math.hypot(tx, ty);
    const nx = ty / L, ny = -tx / L; // outward (up) normal
    d += `${i ? "L" : "M"}${P(x + nx * off, y + ny * off)}`;
  }
  return path_(d);
};

// ---------------------------------------------------------------- construction
con.push(line(80, 640, 1520, 640));
con.push(ticks(80, 640, 1520, 640, 72, 6, 6, 1));
// (no centre line: the name is set over the middle)
con.push(curve(-26));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the two machines
const A = laptop(140, 470, 210), B = laptop(1250, 470, 210);
main.push(...A.main, ...B.main);
det.push(...A.det, ...B.det);
lbl.push(mono(245, 680, "alice", { anchor: "middle", size: 22, ls: 2 }));
lbl.push(mono(245, 708, "100.64.0.1", { anchor: "middle", size: 18, ls: 1 }));
lbl.push(mono(1355, 680, "bob", { anchor: "middle", size: 22, ls: 2 }));
lbl.push(mono(1355, 708, "100.64.0.2", { anchor: "middle", size: 18, ls: 1 }));

// ---------------------------------------------------------------- the arch and its graduations
acc.push(curve(0));
let d = "";
for (let i = 2; i <= 62; i++) {
  const t = i / 64, [x, y] = at(t), [tx, ty] = tan(t), L = Math.hypot(tx, ty);
  const nx = ty / L, ny = -tx / L, len = i % 8 === 0 ? 22 : 11;
  d += `M${P(x + nx * 6, y + ny * 6)}L${P(x + nx * (6 + len), y + ny * (6 + len))}`;
}
det.push(path_(d));
for (const t of [0.0, 1.0]) {
  const [x, y] = at(t);
  det.push(circle(x, y, 7));
}
lbl.push(mono(800, 96, "WIREGUARD · DIRECT", { anchor: "middle", size: 18, ls: 4 }));

writePlate("link", "Two machines and the private link between them", { con, main, det, acc, lbl });
