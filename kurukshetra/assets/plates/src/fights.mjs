// fights: THE ARMY FIGHTS BACK. A hero from above, to scale (10 px a metre), with the rules
// of scripts/skirmish.gd: every 0.25 s (:105) soldiers near each standing hero join the
// fight, nearest first (:120 to :163): up to 12 with spears or lances (MELEE_PER_HERO, :18)
// from 12 m on foot or 18 m on horse (:15, :16), and up to 7 archers within 30 m (:19, :20);
// they let go past 24 m and 36 m (:17, :21). Elephants and commanders fight their own way
// (:141 to :142). Archers halt at range and face him (:274 to :281), draw for 0.7 s (:31) and
// loose at where he stands, with a spread of 0.35 m plus 2% of the range (:326 to :333), at
// 30 m/s (:30). The blows (STRIKE, :23 to :26): a spear's wind-up 0.42 s, thrust 0.12 s,
// recovery 0.32 s; a lance 0.3, 0.1, 0.3. The time between blows is left off: the README's
// "every 1.3 to 2.1 s" for the spear does not match the code (:219), so neither is shown.
// Keyed: surround, spear (both blows), halt, bow. Placement of the soldiers is schematic.
//
//   node assets/plates/src/fights.mjs

import { circle, line, path_, arrow, mono, note, writePlate, P, rand, centreLine } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const surround = { tone: "acc", w: 2.6, items: [], texts: [] };
const halt = { tone: "acc", w: 2.2, items: [], texts: [] };
const spear = { tone: "main", w: 2.2, items: [], texts: [] };
const bow = { tone: "main", w: 2.2, items: [], texts: [] };

const m = 10, H0 = { x: 450, y: 520 };
const at = (r, a) => [H0.x + Math.cos(a) * r * m, H0.y - Math.sin(a) * r * m];

// the rings
for (const [r, t] of [[12, "12 m"], [18, "18 m"], [30, "30 m"]]) {
  con.push(circle(H0.x, H0.y, r * m));
  const [x, y] = at(r, -0.62);
  lbl.push(mono(x + 10, y + 8, t, { size: 17, ls: 2 }));
}
con.push(centreLine(H0.x - 330, H0.y, H0.x + 330, H0.y), centreLine(H0.x, H0.y - 330, H0.x, H0.y + 330));

// the hero
main.push(circle(H0.x, H0.y, 9), circle(H0.x, H0.y, 3));
lbl.push(mono(H0.x + 30, H0.y + 60, "A HERO", { size: 17, ls: 4 }));

// the march goes on past him: soldiers beyond the per-hero caps keep to the flow
for (let i = 0; i < 46; i++) {
  const t = i / 46;
  const x = 760 + Math.sin(i * 1.7) * 16 + (rand(i, 4) - 0.5) * 22;
  const y = 120 + t * 790;
  if (Math.hypot(x - H0.x, y - H0.y) < 30.5 * m) continue;
  det.push(circle(x, y, 3.2));
}
lbl.push(mono(745, 884, "THE REST MARCH ON", { anchor: "end", size: 15, ls: 3 }));

// twelve close in and surround him (spears from 12 m; lances from 18 m)
for (let i = 0; i < 12; i++) {
  const a = (i / 12) * Math.PI * 2 + 0.2;
  const [x, y] = at(2.6, a);
  surround.items.push(circle(x, y, 4.2));
  const [sx, sy] = at(1.0, a);
  surround.items.push(line(x, y, sx + (x - sx) * 0.15, sy + (y - sy) * 0.15));
}
for (const a of [2.5, 3.55, 4.4]) {
  const [x, y] = at(11, a), [x2, y2] = at(3.2, a);
  surround.items.push(circle(x, y, 4.2), arrow(x + (x2 - x) * 0.12, y + (y2 - y) * 0.12, x2, y2, 9));
}
surround.texts.push(note(H0.x - 300, H0.y + 230, "up to 12 close in,", { size: 26 }));
surround.texts.push(note(H0.x - 300, H0.y + 262, "nearest first", { size: 26 }));

// seven archers halt at 30 m and loose at where he stands
for (let i = 0; i < 7; i++) {
  const a = 0.95 + i * 0.2;
  const [x, y] = at(29.4, a);
  halt.items.push(circle(x, y, 4.2));
  halt.items.push(path_(`M${P(x - Math.sin(a) * 9 - Math.cos(a) * 3, y - Math.cos(a) * 9 + Math.sin(a) * 3)}Q${P(x - Math.cos(a) * 10, y + Math.sin(a) * 10)} ${P(x + Math.sin(a) * 9 - Math.cos(a) * 3, y + Math.cos(a) * 9 + Math.sin(a) * 3)}`));
  if (i % 2 === 0) {
    const [tx, ty] = at(1.6, a + (rand(i, 9) - 0.5) * 0.9);
    const mx = (x + tx) / 2 - Math.sin(a) * 30, my = (y + ty) / 2 - 40;
    halt.items.push(path_(`M${P(x, y)}Q${P(mx, my)} ${P(tx, ty)}`));
  }
}
halt.texts.push(note(H0.x - 150, 132, "7 archers halt at 30 m", { size: 26 }));

// the blows, on a time line (420 px a second)
const tx0 = 1000, s = 420;
const bar = (blows, y, parts, label, sub) => {
  blows.texts.push(mono(tx0, y - 30, label, { size: 17, ls: 4 }));
  let x = tx0;
  parts.forEach(([d, name, dy = 0], k) => {
    const w = d * s;
    blows.items.push(path_(`M${P(x, y)}L${P(x + w, y)}`));
    blows.items.push(line(x + w, y - 10, x + w, y + 10));
    if (k === 0) blows.items.push(line(x, y - 10, x, y + 10));
    if (name) blows.texts.push(mono(x + w / 2, y + 34 + dy, name, { anchor: "middle", size: 15, ls: 1 }));
    x += w;
  });
  if (sub) blows.texts.push(note(tx0, y + 92, sub, { size: 25 }));
};
bar(spear, 230, [[0.42, "WIND-UP 0.42"], [0.12, "0.12", 26], [0.32, "RECOVER 0.32"]], "SPEAR");
bar(spear, 400, [[0.3, "WIND-UP 0.3"], [0.1, "0.1", 26], [0.3, "0.3"]], "LANCE, ON HORSEBACK");
bar(bow, 570, [[0.7, "DRAW 0.7"]], "BOW, AT 30 m", "loosed at where he stands, 30 m/s");
det.push(line(tx0, 750, tx0 + 0.8 * s, 750));
for (let k = 0; k <= 4; k++) {
  det.push(line(tx0 + k * 0.2 * s, 743, tx0 + k * 0.2 * s, 757));
  lbl.push(mono(tx0 + k * 0.2 * s, 784, k ? `${(k * 0.2).toFixed(1)}` : "0", { anchor: "middle", size: 14, ls: 1 }));
}
lbl.push(mono(tx0 + 0.8 * s + 22, 756, "SECONDS", { size: 14, ls: 3 }));

lbl.push(mono(1000, 858, "RINGS TO SCALE, 10 px A METRE;", { size: 15, ls: 2 }));
lbl.push(mono(1000, 884, "SOLDIERS PLACED SCHEMATICALLY", { size: 15, ls: 2 }));

writePlate("fights", "Soldiers surround a hero and archers halt to shoot", { con, main, det, acc, lbl });
appendKeyed("fights", { surround, spear, halt, bow });
