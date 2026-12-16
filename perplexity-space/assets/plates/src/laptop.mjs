// laptop: YOUR COMPUTER, CUT OPEN. Everything on it is a room, and no door is locked: what you can reach,
// a program you start can reach too. Frame 02. The same three things stand on the floor in 03.
//
//   node assets/plates/src/laptop.mjs

import { line, path_, rect, circle, mono, P, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { files, mail, keys, sheet, hatchIn, inRR } from "./parts.mjs";
import { LAP as L } from "./box-geo.mjs";

const [x, y, w, h] = L.scr, pad = 24;
const main = [], det = [], lbl = [];
// the lid in section, hatched, and the rooms inside it
main.push(rect(x, y, w, h, 22), rect(x + pad, y + pad, w - 2 * pad, h - 2 * pad, 8));
det.push(...hatchIn((a, b) => inRR(a, b, [x, y, w, h], 22, -2.5) && !inRR(a, b, [x + pad, y + pad, w - 2 * pad, h - 2 * pad], 8, 2.5) && Math.hypot(a - x - w / 2, b - y - pad / 2) > 12, [x, y, x + w, y + h], { spacing: 8, bands: 8 }));
det.push(circle(x + w / 2, y + pad / 2, 4));
// the base, with its keys
const by = y + h + 10;
main.push(path_(`M${P(x + 6, by)}L${P(x + w - 6, by)}L${P(x + w + 30, by + 70)}L${P(x - 30, by + 70)}Z`), path_(`M${P(x - 30, by + 70)}L${P(x - 30, by + 80)}Q${P(x - 30, by + 86)} ${P(x - 22, by + 86)}L${P(x + w + 22, by + 86)}Q${P(x + w + 30, by + 86)} ${P(x + w + 30, by + 80)}L${P(x + w + 30, by + 70)}`));
main.push(line(x + w / 2 - 60, y + h, x + w / 2 - 60, by), line(x + w / 2 + 60, y + h, x + w / 2 + 60, by));
for (let r = 0; r < 3; r++) {
  const yy = by + 10 + r * 17, k = 14 + r * 13, n = 30;
  const x0 = x + 34 - k * 0.6, x1 = x + w - 34 + k * 0.6, cw = (x1 - x0) / n;
  let d = "";
  for (let i = 0; i < n; i++) if (!(r === 2 && i > 8 && i < 21)) d += `M${P(x0 + i * cw + 3, yy)}L${P(x0 + (i + 1) * cw - 3, yy)}L${P(x0 + (i + 1) * cw - 3, yy + 10)}L${P(x0 + i * cw + 3, yy + 10)}Z`;
  else if (i === 9) d += `M${P(x0 + 9 * cw + 3, yy)}L${P(x0 + 21 * cw - 3, yy)}L${P(x0 + 21 * cw - 3, yy + 10)}L${P(x0 + 9 * cw + 3, yy + 10)}Z`;
  det.push(path_(d));
}
// the inner walls: one door in each, wide open
for (const [rx, ry, rw, rh] of L.rooms) {
  const c = ry + rh / 2, d = 36;
  main.push(line(rx, ry, rx, c - d), line(rx, c + d, rx, ry + rh));
  main.push(path_(`M${P(rx, c - d)}L${P(rx + 52, c - d - 18)}`)); // the door's leaf
  det.push(path_(`M${P(rx + 52, c - d - 18)}Q${P(rx + 58, c + 10)} ${P(rx + 2, c + d)}`)); // its swing
  if (ry > L.rooms[0][1]) main.push(line(rx, ry, rx + rw, ry));
}
const things = L.rooms.map(([, ry, , rh], i) => [files, mail, keys][i](L.thing, ry + rh / 2 + [47, 53, 58][i], i === 0 ? 0.92 : 0.98));
const names = ["FILES", "MAIL", "SAVED PASSWORDS"];
L.rooms.forEach(([, ry, , rh], i) => { lbl.push(mono(L.thing + 122, ry + rh / 2 + 7, names[i], { size: 21, ls: 3.4, weight: 600 })); });
const sh = sheet(...L.sheet);
lbl.push(mono(L.sheet[0] + L.sheet[2] / 2 + 2, L.sheet[1] + L.sheet[3] + 38, "THE PROGRAM", { anchor: "middle", size: 19, ls: 3.4, weight: 600 }));
for (const t of things) { main.push(...t.main); det.push(...t.det); }
main.push(...sh.main); det.push(...sh.det);
writePlate("laptop", "Your computer, cut open", { main, det, lbl });
appendKeyed("laptop", Object.fromEntries(things.map((t, i) => [`on${i}`, { w: 3.2, items: t.main }])));
