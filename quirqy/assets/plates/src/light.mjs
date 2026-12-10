// light: HOW A COMMIT IS LIT. The route a commit's current takes (molecule-activity.js:17-54:
// root, its folder chain, the file's slot), drawn as a keyed accent (K-route); the brightness
// that touches build (K-glow: opacity 0.27 + 0.68 x level, glow 0.035 + 0.55 x level plus 0.2
// in the commit on screen, molecule-scene.js:381-386); and the one fixed curve, level =
// 1 - e^(-n/4) (molecule-activity.js:11-15), as a keyed accent (K-curve). n counts the loaded
// commits that changed the file up to the cursor (activityAt, :109-128).
// Values: n 1, 2, 4, 8 give 0.22, 0.39, 0.63, 0.86; opacity 0.42, 0.54, 0.70, 0.86.
//
//   node assets/plates/src/light.mjs

import { W, H, line, circle, path_, centreLine, hatchCircle, ticks, register, mono, note, writePlate, P, arrowHead, polyline } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));
const level = (n) => 1 - Math.exp(-n / 4);
const f2 = (v) => v.toFixed(2);

// ---------------------------------------------------------------- the route
const R = { x: 250, y: 214 }, F1 = { x: 196, y: 392 }, F2 = { x: 300, y: 560 }, FILE = { x: 232, y: 716 };
lbl.push(mono(96, 112, "THE ROUTE", { size: 22, ls: 4 }));
// the root: the author's portrait
main.push(circle(R.x, R.y, 34));
det.push(circle(R.x, R.y - 9, 10));
det.push(path_(`M${P(R.x - 19, R.y + 22)}Q${P(R.x, R.y - 2)} ${P(R.x + 19, R.y + 22)}`));
for (const f of [F1, F2]) { main.push(circle(f.x, f.y, 17)); det.push(hatchCircle(f.x, f.y, 14, 5, -45)); }
main.push(circle(FILE.x, FILE.y, 15));
const bond = (a, ra, b, rb) => {
  const L = Math.hypot(b.x - a.x, b.y - a.y), ux = (b.x - a.x) / L, uy = (b.y - a.y) / L;
  return path_(`M${P(a.x + ux * ra, a.y + uy * ra)}L${P(b.x - ux * rb, b.y - uy * rb)}`);
};
main.push(bond(R, 34, F1, 17), bond(F1, 17, F2, 17), bond(F2, 17, FILE, 15));
lbl.push(mono(R.x + 52, R.y - 4, "ROOT", { size: 17, ls: 3 }));
lbl.push(note(R.x + 52, R.y + 24, "the commit's author", { size: 21 }));
lbl.push(mono(F1.x + 34, F1.y + 6, "FOLDER", { size: 17, ls: 3 }));
lbl.push(mono(F2.x + 34, F2.y + 6, "FOLDER", { size: 17, ls: 3 }));
lbl.push(mono(FILE.x + 44, FILE.y + 6, "A FILE IT CHANGED", { size: 17, ls: 3 }));
lbl.push(note(96, 790, "one step every 2 s at 1×; speeds 0.5×, 1×, 2×, 4×", { size: 20 }));
lbl.push(note(96, 816, "a rename lights both paths, each once a commit", { size: 20 }));

// ---------------------------------------------------------------- the curve: axes
const O = { x: 790, y: 470 }, XS = 58, YS = 300; // px per touch, px per level
lbl.push(mono(700, 112, "THE CURVE · THE SAME FOR EVERY REPOSITORY", { size: 22, ls: 4 }));
main.push(path_(`M${P(O.x, O.y)}L${P(O.x + 12.4 * XS, O.y)}` + arrowHead(O.x + 12.4 * XS, O.y, 0, 10)));
main.push(path_(`M${P(O.x, O.y)}L${P(O.x, O.y - 1.08 * YS)}` + arrowHead(O.x, O.y - 1.08 * YS, -Math.PI / 2, 10)));
det.push(ticks(O.x, O.y, O.x + 12 * XS, O.y, 12, 7, 4, 1));
con.push(path_(`M${P(O.x, O.y - YS)}L${P(O.x + 12 * XS, O.y - YS)}`));
con.push(path_(`M${P(O.x - 8, O.y - YS / 2)}L${P(O.x + 12 * XS, O.y - YS / 2)}`));
for (const n of [0, 4, 8, 12]) lbl.push(mono(O.x + n * XS, O.y + 36, String(n), { anchor: "middle", size: 16, ls: 0 }));
lbl.push(mono(O.x - 16, O.y - YS + 6, "1", { anchor: "end", size: 16, ls: 0 }));
lbl.push(mono(O.x - 16, O.y - YS / 2 + 6, "0.5", { anchor: "end", size: 16, ls: 0 }));
lbl.push(mono(O.x - 16, O.y + 6, "0", { anchor: "end", size: 16, ls: 0 }));
lbl.push(note(O.x + 12 * XS, O.y + 64, "n: loaded commits that changed the file, up to the cursor", { anchor: "end", size: 20 }));
lbl.push(mono(O.x - 60, O.y - YS / 2 - 30, "LEVEL", { anchor: "middle", size: 15, ls: 3 }));

// ---------------------------------------------------------------- what the level sets: frame
lbl.push(mono(700, 628, "WHAT THE LEVEL SETS", { size: 22, ls: 4 }));

writePlate("light", "How a commit is lit: the route, the glow and the curve", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed: the current along the route (accent)
{
  const off = (a, b, d) => {
    const L = Math.hypot(b.x - a.x, b.y - a.y), nx = -(b.y - a.y) / L, ny = (b.x - a.x) / L;
    return [{ x: a.x + nx * d, y: a.y + ny * d }, { x: b.x + nx * d, y: b.y + ny * d }];
  };
  const pts = [R, F1, F2, FILE];
  const items = [];
  for (let i = 0; i < 3; i++) {
    const [a, b] = off(pts[i], pts[i + 1], -24);
    const L = Math.hypot(b.x - a.x, b.y - a.y), ux = (b.x - a.x) / L, uy = (b.y - a.y) / L;
    const s = { x: a.x + ux * 40, y: a.y + uy * 40 }, e = { x: b.x - ux * 30, y: b.y - uy * 30 };
    items.push(path_(`M${P(s.x, s.y)}L${P(e.x, e.y)}` + arrowHead(e.x, e.y, Math.atan2(uy, ux), 11)));
  }
  items.push(circle(FILE.x, FILE.y, 26));
  const texts = [
    mono(FILE.x + 44, FILE.y + 36, "n + 1", { size: 17, ls: 2 }),
    note(R.x + 52, (R.y + F1.y) / 2 + 20, "gold current: root,", { size: 21 }),
    note(R.x + 52, (R.y + F1.y) / 2 + 46, "folder chain, file", { size: 21 }),
  ];
  appendKeyed("light", { route: { tone: "acc", items, texts } });
}

// ---------------------------------------------------------------- keyed: the glow
{
  const ns = [0, 1, 2, 4, 8], items = [], texts = [];
  ns.forEach((n, i) => {
    const x = 790 + i * 150, y = 718, lv = level(n);
    items.push(circle(x, y, 30));
    const sp = 13 - lv * 9; // denser lines for a brighter atom
    if (n > 0) items.push(hatchCircle(x, y, 27, sp, -45));
    if (n > 0) items.push(circle(x, y, 30 + 4 + lv * 10));
    texts.push(mono(x, y + 64, `n ${n}`, { anchor: "middle", size: 16, ls: 2 }));
    texts.push(mono(x, y + 88, `${f2(0.27 + 0.68 * lv)}`, { anchor: "middle", size: 16, ls: 1 }));
  });
  texts.push(note(700, 664, "opacity = 0.27 + 0.68 × level · glow = 0.035 + 0.55 × level, + 0.2 in the commit on screen", { size: 20 }));
  texts.push(mono(744, 782, "TOUCHES", { anchor: "end", size: 14, ls: 3 }));
  texts.push(mono(744, 806, "OPACITY", { anchor: "end", size: 14, ls: 3 }));
  appendKeyed("light", { glow: { tone: "main", w: 1.6, items, texts } });
}

// ---------------------------------------------------------------- keyed: the curve (accent)
{
  const pts = [];
  for (let n = 0; n <= 12.001; n += 0.25) pts.push([O.x + n * XS, O.y - level(n) * YS]);
  const items = [polyline(pts)];
  const texts = [];
  for (const n of [1, 2, 4, 8]) {
    const x = O.x + n * XS, y = O.y - level(n) * YS;
    items.push(circle(x, y, 6));
    texts.push(mono(x + 12, y + 26, f2(level(n)), { size: 16, ls: 1 }));
  }
  texts.push(mono(O.x + 5.2 * XS, O.y - 0.42 * YS, "level = 1 − e^(−n/4)", { size: 24, ls: 1 }));
  appendKeyed("light", { curve: { tone: "acc", items, texts } });
}
