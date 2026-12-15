// reader: THE PROGRAM THAT READS IT. Night. At the left the machine with its lit roll, as before.
// At the right a stand with an open book and a post to hang a lantern on: the reader, which is a
// program of its own, with a light of its own. The stand is keyed, so that it comes in later.
// The lantern, the ribbon and the writing are the scenes'.
//
//   node assets/plates/src/reader.mjs

import { Sheet, writeSheet, view, hatch, bez } from "./engrave.mjs";
import { ASKED, viewOf, box, chest, desk, paper, lamp, light, floor } from "./world.mjs";
import { BOARD, BOOK, HOOK, LAMP_ASKED as L, q } from "./reader-geo.mjs";

const sh = new Sheet();
floor(sh, ASKED.oy, 20, 900, [[46, 250], [290, 780]]);
chest(sh, ASKED, { fine: false, name: false });
desk(sh, ASKED, { fine: false, name: false });
paper(sh, ASKED, { turns: 5 });
lamp(sh, L.x, L.y, L.w, 110, 50);
const lit = light(ASKED, L.x, L.y, L.w, { rays: 8 });

// ---------------------------------------------------------------- the reader's stand
const K = "stand", p = view(1190, 828, 1);
const kbox = (...a) => box({ face: (f) => sh.face(f), add: (_, l, w) => sh.add(K, l, w ?? 1.3), stroke: (_, s, c, w) => sh.stroke(K, s, c, w) }, ...a);
// the post for the lantern stands behind, then the foot, the column and the sloped board
sh.add(K, [[[1556, 806], [1556, HOOK.y - 34]]], 2.6);
sh.add(K, [[[1566, 806], [1566, HOOK.y - 30]]], 2.6);
sh.stroke(K, bez([1556, HOOK.y - 34], [1550, HOOK.y - 66], [HOOK.x + 34, HOOK.y - 74], [HOOK.x, HOOK.y - 44]), false, 2.6);
sh.stroke(K, bez([1566, HOOK.y - 30], [1562, HOOK.y - 78], [HOOK.x + 30, HOOK.y - 86], [HOOK.x - 8, HOOK.y - 48]), false, 2.6);
sh.stroke(K, [[HOOK.x - 8, HOOK.y - 48], [HOOK.x, HOOK.y - 44]], false, 2.6);
sh.add(K, [[[1536, 806], [1586, 806]], [[1544, 814], [1578, 814]]], 1.9);
kbox(p, [-40, 160], [0, 150], [0, 20], { side: 8 });
kbox(p, [38, 78], [50, 90], [20, 320], { side: 8 });
const b = [q(0, 0), q(BOARD.w, 0), q(BOARD.w, BOARD.h), q(0, BOARD.h)], T = 22;
sh.face([[b[0][0], b[0][1] + T], [b[1][0], b[1][1] + T], [b[2][0] + 8, b[2][1] + T - 8], b[2], b[3], b[0]]);
sh.stroke(K, b, true);
sh.stroke(K, [b[0], [b[0][0], b[0][1] + T], [b[1][0], b[1][1] + T], b[1]]);
sh.stroke(K, [[b[1][0], b[1][1] + T], [b[2][0] + 8, b[2][1] + T - 8], [b[2][0], b[2][1]]]);
sh.add(K, hatch([b[1], b[2], [b[2][0] + 8, b[2][1] + T - 8], [b[1][0], b[1][1] + T]], 8, -64), 1.3);
// the book: two pages that rise to the spine
const { u0, u1, v0, v1, spine } = BOOK;
const page = (a, c, v) => bez(q(a, v), q(a + (c - a) * 0.35, v + 10), q(a + (c - a) * 0.75, v + 15), q(c, v - 7), 14);
const outline = [...page(u0, spine, v1), ...page(u1, spine, v1).reverse(), ...page(u1, spine, v0), ...page(u0, spine, v0).reverse()];
sh.face(outline);
sh.stroke(K, outline, true);
sh.stroke(K, [q(spine, v1 - 7), q(spine, v0 - 7)], false, 1.9);
for (const k of [5, 10]) sh.stroke(K, [...page(u0 - k * 0.6, spine, v0 - k * 0.8), ...page(u1 + k * 0.6, spine, v0 - k * 0.8).reverse()], false, 1.3);
sh.add(K, hatch([q(spine - 24, v1 - 2), q(spine, v1 - 8), q(spine, v0 - 4), q(spine - 24, v0 + 8)], 7, -30), 1.1);
for (let i = 0; i < 4; i++) {
  const v = 172 - i * 46;
  sh.add(K, [[q(u0 + 20, v), q(spine - 34, v)]], 1.1);
  sh.add(K, [[q(spine + 26, v), q(u1 - 20, v)]], 1.1);
}
writeSheet("reader", "The program that reads it, with a light and a book of its own", sh, {
  under: { light: { w: 1.2, items: [lit.pool, lit.cone, ...lit.rays] } },
});
