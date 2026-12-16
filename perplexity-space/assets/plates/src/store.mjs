// store: WHAT A SLEEPING SANDBOX LEAVES. The same ground at night: the agent's board, the place of the
// small computer, and a table for the two files. Frames 12, 13 and 16.
//
//   node assets/plates/src/store.mjs

import { line, path_, rect, mono, P, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { box, dashed, ground, hatchIn, layers, nameplate, thin } from "./parts.mjs";
import { B, STORE as S } from "./box-geo.mjs";

const [tx, ty, tw] = S.table, bd = S.board, G = S.g;
const table = {
  main: [rect(tx, ty, tw, 13, 3), path_(`M${P(tx + 26, ty + 13)}L${P(tx + 26, G)}M${P(tx + 42, ty + 13)}L${P(tx + 42, G)}`), path_(`M${P(tx + tw - 42, ty + 13)}L${P(tx + tw - 42, G)}M${P(tx + tw - 26, ty + 13)}L${P(tx + tw - 26, G)}`)],
  det: [rect(tx + 42, ty + 13, tw - 84, 34), ...hatchIn((x, y) => x > tx + 42 && x < tx + tw - 42 && y > ty + 13 && y < ty + 47 && Math.abs(x - tx - tw / 2) > 88, [tx, ty + 13, tx + tw, ty + 47], { spacing: 8, bands: 4 })],
  lbl: [mono(tx + tw / 2 + 2, ty + 36, "SNAPSHOT", { anchor: "middle", size: 17, ls: 4, weight: 600 })],
};
const legs = { main: [line(bd.x + 46, 566, bd.x + 30, G), line(bd.x + bd.w - 46, 566, bd.x + bd.w - 30, G), line(bd.x + 40, 606, bd.x + bd.w - 40, 606)] };
writePlate("store", "What a sleeping sandbox leaves", layers(ground(6, 1594, G, 2), legs, table));

const b = box(S.box), n = nameplate(S.box), { s } = S.box;
const fileAt = ([x, y, w, h]) => { const f = 34; return [path_(`M${P(x, y)}L${P(x + w - f, y)}L${P(x + w, y + f)}L${P(x + w, y + h)}L${P(x, y + h)}Z`), path_(`M${P(x + w - f, y)}L${P(x + w - f, y + f)}L${P(x + w, y + f)}`)]; };
appendKeyed("store", {
  box: { w: 2.6, items: [...b.wall.main, ...b.main, ...thin(b.wall.det), ...thin(b.det), ...b.lbl, ...n.main, ...n.lbl] },
  place: { w: 2, items: [dashed([S.box.x, S.box.y, B.W * s, B.H * s])] },
  hole1: { w: 1.8, items: [dashed(S.mem, 9, 8)] },
  hole2: { w: 1.8, items: [dashed(S.dsk, 9, 8)] },
  mem: { w: 2.6, items: fileAt(S.mem) },
  dsk: { w: 2.6, items: fileAt(S.dsk) },
});
