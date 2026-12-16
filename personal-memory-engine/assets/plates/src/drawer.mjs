// drawer: ONE DRAWER, PULLED OUT. The card stands inside it, behind the front, and the front
// carries what anyone may read: a label, a knob and a keyhole. The bow of the key is a keyed
// group, so the scene can turn it. The card itself is the scene's.
//
//   node assets/plates/src/drawer.mjs

import { circle, ellipse, rect, path_, P } from "./lib.mjs";
import { writeSheet, L, Z, many, solid, thin, shade } from "./sheet.mjs";
import { DR } from "./drawer-geo.mjs";

const { x0, x1, top, bot, back, inset, label, hole } = DR;
const G = {};
// the drawer behind its front: two sides going back, the back board, the bottom in shadow
{
  const a = [], b = [];
  a.push(solid(Z([x0 + 14, top], [x0 + inset, back], [x1 - inset, back], [x1 - 14, top])));
  a.push(L([x0 + 30, top], [x0 + inset + 13, back + 9], [x1 - inset - 13, back + 9], [x1 - 30, top]));
  b.push(L([x0 + inset, back], [x0 + inset + 13, back + 9]), L([x1 - inset, back], [x1 - inset - 13, back + 9]));
  // the grain of the two sides
  const g = [];
  for (let i = 1; i < 4; i++) { const t = i / 4; g.push([x0 + 14 + 16 * t, top - 2, x0 + inset + 13 * t, back + 9 * t + 2], [x1 - 14 - 16 * t, top - 2, x1 - inset - 13 * t, back + 9 * t + 2]); }
  b.push(many(g), shade([[x0 + 44, top], [x0 + inset + 22, back + 20], [x0 + inset + 70, back + 20], [x0 + 108, top]], 7, 62), shade([[x1 - 44, top], [x1 - inset - 22, back + 20], [x1 - inset - 70, back + 20], [x1 - 108, top]], 7, 118));
  // dividers: the cards that stand behind it, their top edges only
  G.inside = { w: 2.2, items: [a.join(""), thin(1.1, ...b)] };
}
// the front: a panel with a bevel, a label holder held by two screws, a knob, a keyhole
{
  const a = [], b = [], [lx, ly, lw, lh] = label;
  a.push(solid(rect(x0, top, x1 - x0, bot - top, 3)));
  b.push(rect(x0 + 13, top + 13, x1 - x0 - 26, bot - top - 26, 2), L([x0, top], [x0 + 13, top + 13]), L([x1, top], [x1 - 13, top + 13]), L([x0, bot], [x0 + 13, bot - 13]), L([x1, bot], [x1 - 13, bot - 13]));
  a.push(solid(path_(`M${P(lx - 12, ly - 10)}h${lw + 24}v${lh + 20}h-${lw + 24}Z`)), rect(lx, ly, lw, lh));
  for (const sx of [lx - 27, lx + lw + 27]) { a.push(path_(`M${P(sx + (sx < lx ? 15 : -15), ly + 12)}q${sx < lx ? -26 : 26},${lh / 2 - 12} 0,${lh - 24}`)); b.push(circle(sx + (sx < lx ? 5 : -5), ly + lh / 2, 4), L([sx + (sx < lx ? 2 : -8), ly + lh / 2 - 2], [sx + (sx < lx ? 8 : -2), ly + lh / 2 + 2])); }
  // the plate round the keyhole
  const [hx, hy] = hole;
  a.push(solid(path_(`M${P(hx, hy - 42)}Q${P(hx + 30, hy - 38)} ${P(hx + 26, hy)}Q${P(hx + 30, hy + 38)} ${P(hx, hy + 46)}Q${P(hx - 30, hy + 38)} ${P(hx - 26, hy)}Q${P(hx - 30, hy - 38)} ${P(hx, hy - 42)}Z`)));
  b.push(path_(`M${P(hx, hy - 34)}Q${P(hx + 22, hy - 31)} ${P(hx + 19, hy)}Q${P(hx + 22, hy + 31)} ${P(hx, hy + 37)}Q${P(hx - 22, hy + 31)} ${P(hx - 19, hy)}Q${P(hx - 22, hy - 31)} ${P(hx, hy - 34)}Z`), circle(hx, hy - 37.5, 2), circle(hx, hy + 41, 2));
  a.push(`<path class="ink" d="M${P(hx - 4.5, hy + 18)}L${P(hx - 3, hy + 3)}A7.5,7.5 0 1 1 ${P(hx + 3, hy + 3)}L${P(hx + 4.5, hy + 18)}Z"/>`);
  // the knob
  const kx = DR.knob[0], ky = DR.knob[1];
  a.push(solid(circle(kx, ky, 19)), circle(kx, ky, 10));
  b.push(path_(`M${P(kx - 13, ky - 4)}a14,14 0 0 1 9,-9`), shade([[kx - 14, ky + 19], [kx + 26, ky + 10], [kx + 30, ky + 18], [kx - 2, ky + 27]], 5, 160));
  G.front = { w: 2.6, items: [a.join(""), thin(1.1, ...b)] };
  // the bow of the key, standing in the hole: the scene turns it about the hole's middle
  G.keybow = { w: 2.8, items: [solid(ellipse(hx, hy + 3, 12, 35)), ellipse(hx, hy - 14, 5, 11), ellipse(hx, hy + 20, 5, 11), solid(circle(hx, hy + 3, 7.5))] };
}
writeSheet("drawer", "One drawer, pulled out", {}, G);
