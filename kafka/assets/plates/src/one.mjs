// one: THE FIRST OF THE THREE MACHINES, by itself, at the place it has in the three-machine plate.
// Frames 13 and 14 stand it three times, 510 apart, so that one machine can go while two stay.
//
//   node assets/plates/src/one.mjs

import { Sheet, writeSheet } from "./engrave.mjs";
import { THREE, chest, desk, paper, lamp, light, floor } from "./world.mjs";
import { LAMPS } from "./three-geo.mjs";

const sh = new Sheet(), m = THREE[0], L = LAMPS[0];
const x0 = m.ox - (m.chest + 14) * m.s;
floor(sh, m.oy, x0 - 8, m.ox + m.s * (m.W + 40), [[x0 + 8, m.ox - 4], [m.ox + 18, m.ox + m.s * m.W + 6]]);
chest(sh, m, { fine: false, name: false });
desk(sh, m, { fine: false, name: false });
paper(sh, m, { turns: 4 });
lamp(sh, L.x, L.y, L.w, 236, 40);
const lit = light(m, L.x, L.y, L.w, { rays: 7, X: m.W * 0.46, rx: m.W * 0.47 });
writeSheet("one", "One of the three machines", sh, { under: { light: { w: 1.2, items: [lit.pool, lit.cone, ...lit.rays] } } });
