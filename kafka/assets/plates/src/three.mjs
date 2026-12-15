// three: THE SAME MACHINE, THREE TIMES. Three desks with the same paper, each under its own lamp
// and with its own chest. The lights are keyed (light0, light1, light2), so that they can go out.
//
//   node assets/plates/src/three.mjs

import { Sheet, writeSheet } from "./engrave.mjs";
import { THREE, M, viewOf, chest, desk, paper, lamp, light, floor } from "./world.mjs";
import { LAMPS } from "./three-geo.mjs";

const sh = new Sheet(), under = {};
THREE.forEach((m, i) => {
  const x0 = m.ox - (m.chest + 14) * m.s;
  floor(sh, m.oy, x0 - 8, m.ox + m.s * (m.W + 40), [[x0 + 8, m.ox - 4], [m.ox + 18, m.ox + m.s * m.W + 6]]);
  chest(sh, m, { fine: false, name: false });
  desk(sh, m, { fine: false, name: false });
  paper(sh, m, { turns: 4 });
  const L = LAMPS[i];
  lamp(sh, L.x, L.y, L.w, 236, 40);
  const lit = light(m, L.x, L.y, L.w, { rays: 7, X: m.W * 0.46, rx: m.W * 0.47 });
  under["light" + i] = { w: 1.2, items: [lit.pool, lit.cone, ...lit.rays] };
});
writeSheet("three", "The same machine, three times", sh, { under });
