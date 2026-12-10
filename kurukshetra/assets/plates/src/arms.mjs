// arms: TOWERS AND ASTRAS, to one scale (4.6 px a metre). The three defenses
// (scripts/towers.gd:10 to :17; `rate` is the seconds between shots, :243 to :258): the Archer
// Machan, 60 gold, 22 m, 22 a shot every 0.45 s; the Shataghni, 120 gold, 7 to 34 m, a 60 log
// every 2.2 s that splashes 4.5 m, thrown at whichever of a few enemies in range has the most
// neighbours (:262 to :275); the Naga Stambha, 90 gold, 12 m, 5 every 1.4 s and a slow to 0.4
// for 2 s. Each is a navmesh obstacle (towers.gd:1 to :4). The four astras
// (scripts/spells.gd:20 to :29): Agneyastra Q, 9 m, 150, every 10 s, the blast 0.45 s after the
// pillar (:87); Varunastra E, 13 m, 25 and a slow to 0.3 for 5 s, every 14 s; Maya R, a 5 m
// barrier for 10 s that is itself a navmesh obstacle (:99), every 22 s; Sudarshana Chakra F,
// 5.5 m, 70 a second for 7 s, moving 7 m/s toward the thickest crowd within 16 m (:200 to
// :201), every 18 s.
//
// Keyed: pick (a few soldiers in the Shataghni's range; its log goes to the one with the most
// neighbours, positions schematic), astras (the four astra discs), seek (the discus heading for
// the thickest knot inside its 16 m reach, schematic).
//
//   node assets/plates/src/arms.mjs

import { circle, line, path_, mono, note, writePlate, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const astras = { tone: "acc", w: 2.6, items: [], texts: [] };
const pick = { tone: "acc", w: 2.2, items: [], texts: [] };
const seek = { tone: "acc", w: 2.2, items: [], texts: [] };
const m = 4.6;

const dashCircle = (cx, cy, r, n = 48) => {
  const out = [];
  for (let k = 0; k < n; k++) {
    const a0 = (k / n) * Math.PI * 2, a1 = ((k + 0.5) / n) * Math.PI * 2;
    out.push(path_(`M${P(cx + Math.cos(a0) * r, cy + Math.sin(a0) * r)}A${r} ${r} 0 0 1 ${P(cx + Math.cos(a1) * r, cy + Math.sin(a1) * r)}`));
  }
  return out;
};

// the towers
lbl.push(mono(110, 92, "THREE DEFENSES, BUILT IN THE PASSES", { size: 17, ls: 4 }));
const T = [
  { x: 270, name: "ARCHER MACHAN", key: "1", r: 22, lines: ["60 gold · 22 m", "22 a shot, every 0.45 s"] },
  { x: 730, name: "SHATAGHNI", key: "2", r: 34, min: 7, lines: ["120 gold · 7 to 34 m", "a 60 log every 2.2 s,", "splashing 4.5 m"] },
  { x: 1170, name: "NAGA STAMBHA", key: "3", r: 12, lines: ["90 gold · 12 m", "binds and slows to 0.4"] },
];
const ty = 250;
for (const t of T) {
  main.push(circle(t.x, ty, t.r * m));
  if (t.min) det.push(...dashCircle(t.x, ty, t.min * m, 16));
  con.push(line(t.x, ty, t.x + t.r * m, ty));
  lbl.push(mono(t.x + (t.r * m) / 2, ty - 10, `${t.r} m`, { anchor: "middle", size: 15, ls: 1 }));
  // a tower seen from above: the padded obstacle it stamps into the navmesh (1.6 m + 0.5 m)
  main.push(circle(t.x, ty, 2.1 * m));
  det.push(circle(t.x, ty, 1.6 * m * 0.5));
  lbl.push(mono(t.x, ty + t.r * m + 38, `${t.key}  ${t.name}`, { anchor: "middle", size: 18, ls: 3 }));
  t.lines.forEach((s, i) => lbl.push(note(t.x, ty + t.r * m + 70 + i * 28, s, { anchor: "middle", size: 24 })));
}

// the Shataghni picks its target: of a few soldiers in range, the one with the most neighbours
{
  const sx = 730, singles = [[640, 190], [665, 345], [842, 330], [600, 268]];
  const knot = [[812, 168], [826, 160], [818, 182], [834, 176], [806, 156], [840, 162], [824, 194]];
  for (const [x, y] of singles) pick.items.push(circle(x, y, 3.6));
  for (const [x, y] of knot) pick.items.push(circle(x, y, 3.6));
  pick.items.push(circle(822, 174, 4.5 * m));
  pick.items.push(path_(`M${P(sx + 8, ty - 10)}Q${P(770, 120)} ${P(814, 168)}`));
  pick.texts.push(note(862, 136, "the most neighbours", { size: 23 }));
}

// the astras, called down where you point
astras.texts.push(mono(110, 592, "FOUR ASTRAS, CALLED DOWN WHERE YOU POINT", { size: 17, ls: 4 }));
const A = [
  { x: 200, name: "Q  AGNEYASTRA", r: 9, lines: ["9 m · 150", "every 10 s"] },
  { x: 560, name: "E  VARUNASTRA", r: 13, lines: ["13 m · 25, slows to 0.3", "every 14 s"] },
  { x: 920, name: "R  MAYA", r: 5, wall: true, lines: ["a 5 m barrier for 10 s", "every 22 s"] },
  { x: 1290, name: "F  SUDARSHANA", r: 5.5, seek: 16, lines: ["5.5 m · 70 a second, 7 s", "every 18 s"] },
];
const ay = 700;
for (const a of A) {
  astras.items.push(circle(a.x, ay, a.r * m));
  if (a.wall) for (let k = 0; k < 10; k++) { const q = (k / 10) * Math.PI * 2; astras.items.push(line(a.x + Math.cos(q) * a.r * m, ay + Math.sin(q) * a.r * m, a.x + Math.cos(q) * (a.r * m + 8), ay + Math.sin(q) * (a.r * m + 8))); }
  if (a.seek) {
    astras.items.push(...dashCircle(a.x, ay, a.seek * m, 36));
    // the discus heads for the thickest knot within its reach
    const knot = [[a.x + 40, ay - 30], [a.x + 50, ay - 40], [a.x + 46, ay - 22], [a.x + 58, ay - 30], [a.x + 36, ay - 44]];
    for (const [x, y] of knot) seek.items.push(circle(x, y, 3.4));
    for (const [x, y] of [[a.x - 52, ay + 28], [a.x - 30, ay + 52]]) seek.items.push(circle(x, y, 3.4));
    seek.items.push(path_(`M${P(a.x + 18, ay - 14)}L${P(a.x + 34, ay - 26)}`), path_(`M${P(a.x + 26, ay - 28)}L${P(a.x + 35, ay - 27)}L${P(a.x + 32, ay - 18)}`));
  }
  if (!a.wall && !a.seek) for (let k = 0; k < 8; k++) { const q = (k / 8) * Math.PI * 2 + 0.3; astras.items.push(line(a.x + Math.cos(q) * 5, ay + Math.sin(q) * 5, a.x + Math.cos(q) * (a.r * m - 6), ay + Math.sin(q) * (a.r * m - 6))); }
  const top = ay + Math.max(a.r * m, a.seek ? a.seek * m : 0, 62) + 30;
  astras.texts.push(mono(a.x, top, a.name, { anchor: "middle", size: 17, ls: 3 }));
  a.lines.forEach((s, i) => astras.texts.push(note(a.x, top + 31 + i * 27, s, { anchor: "middle", size: 22 })));
}
lbl.push(mono(1550, 92, "TO ONE SCALE: 4.6 px A METRE", { anchor: "end", size: 15, ls: 2 }));

writePlate("arms", "Three defenses and four astras, to one scale", { con, main, det, acc, lbl });
appendKeyed("arms", { pick, astras, seek });
