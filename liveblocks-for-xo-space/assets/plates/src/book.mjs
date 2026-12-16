// book: the one small file, from close by. In the middle the book with the list, on its left the three
// agents that go by it, on its right the one app that holds the pen, and the two screens it is on.
import { ME, at, mono, p, rbox, writeSheet } from "./kit.mjs";
import { book, chain, cone, desk, lamp, laptop, pen, phone, rays, work } from "./parts.mjs";
import { wide } from "./close.mjs";
import { BENCH2, BIG, SIGN } from "./book-geo.mjs";

const parts = {};
for (const [n, y] of Object.entries(BENCH2.y)) {
  const f = at(BENCH2.x, y, BENCH2.s), w = work[n](f);
  Object.assign(parts, { ["cone-" + n]: [cone(f)], ["rays-" + n]: [rays(f)], ["desk-" + n]: desk(f, "", 0), ["sheet-" + n]: w.sheet, ["art-" + n]: w.art, ["lamp-" + n]: lamp(f) });
}
parts.book = book(wide(BIG.x, BIG.y, BIG.s, BIG.sx), { fine: true });
const P = at(1108, 706, 2.9, -36), e = P(117, 0);
parts.chain = chain(`M${e[0] + 10} ${e[1] - 4}C${e[0] + 60} ${e[1] + 150} ${SIGN.x - 110} ${SIGN.y + 190} ${SIGN.x - 6} ${SIGN.y + 8}`, 37, 8, 1.7);
parts.pen = pen(P, { fine: true });
parts.sign = [rbox(ME, SIGN.x, SIGN.y - 25, SIGN.w, 50, 4, 2.4, "pa"), mono(ME, SIGN.x + SIGN.w / 2, SIGN.y + 8, "XO SPACE", 23, { anchor: "middle", weight: 600, ls: 3 })];
parts.joins = [p(ME, `M${SIGN.x + 24} ${SIGN.y + 25}L${SIGN.x + 24} ${SIGN.phone[1]}L${SIGN.phone[0] - 38} ${SIGN.phone[1]}M${SIGN.x + SIGN.w / 2 + 18} ${SIGN.y + 25}L${SIGN.x + SIGN.w / 2 + 18} ${SIGN.laptop[1] - 47}`, 1.8)];
parts.laptop = laptop(at(...SIGN.laptop, 0.9), "pppddd");
parts.phone = phone(at(...SIGN.phone, 1), "dppddd");
writeSheet("book", "One small file: three agents go by it, and one app holds the pen", parts);
