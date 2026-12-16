import { CODE } from "./10-turborepo-reads-the-lists.mjs";
import { kit } from "./_motion.mjs";
import { LIST, PATHS, ROW, front, frontCss, mem, note, sheet, sheetCss, stageCss, tag, town, under } from "./_stage.mjs";
const p = "s12";
const FIVE = ["price", "product", "cart", "receipt", "shop"];
export default {
  id: "12",
  css: `${stageCss("#s12")}${sheetCss("#s12")}${frontCss("#s12")}
#s12 .gap { stroke: var(--con); stroke-width: 2.2; fill: none; stroke-dasharray: 7 7; }`,
  html(ctx) {
    const y = ROW.list[1];
    return `${ctx.fig(9, "LOCAL RUN")}<div class="ttl">One line is missing</div>
${town(ctx, p, { smoke: FIVE, lit: FIVE, copies: true, lists: true, flag: 20 })}${tag(p, 120)}${mem(p, 0)}
${front(ctx, p, { list: [["l1", '"dependencies": {'], ["l2", ""], ["l3", '  "@shop/money": "*"'], ["l4", "}"]], code: CODE, over: `<rect id="s12-gap" class="gap" x="${LIST.x + 34}" y="${y - 22}" width="218" height="29" rx="3"/>${under(p, "v1", "code", 0, 0, 32)}` })}
${note(p, "n1", "PNPM WOULD STOP HERE")}
${sheet(ctx, p, { ink: PATHS.map((q) => q.key).filter((q) => q !== "tax-price"), head: "The map", sub: "from the lists" })}`;
  },
  motion: kit(function (tl, S, T, k, seg, el) {
    const FIVE = ["price", "product", "cart", "receipt", "shop"];
    X.shutters();
    // someone works on the price: a new line of code uses the tax
    const c1 = X.id("c1"), u = w("uses") - 0.15;
    k.typeOn(c1, u, 0.95);
    tl.fromTo([X.id("c2"), X.id("c3")], { y: -36 }, { y: 0, duration: 0.35, ease: "power2.out" }, u - 0.3);
    tl.fromTo("#s12-front .K-list", { rotation: 0, svgOrigin: "355 541" }, { rotation: 0.001, svgOrigin: "355 541", duration: 0.2 }, S);
    k.draw([X.id("v1")], w("tax") + 0.2, 0.45, 0);
    // and the list does not get one
    const f = w("forgets") - 0.05;
    tl.fromTo([X.id("l3"), X.id("l4")], { y: -36 }, { y: 0, duration: 0.45, ease: "power2.inOut" }, f);
    tl.fromTo(X.id("gap"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, f + 0.35);
    // back to the town: it builds, and it works
    const b = w("list") + 0.35;
    X.back(b);
    tl.fromTo(X.id("tagw"), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none" }, b + 0.45);
    X.note("n1", b + 0.45);
    const g = w("builds") - 0.2;
    FIVE.forEach((id, i) => X.light(id, g + i * 0.08));
    X.smoke(FIVE.map((id, i) => [id, g + i * 0.08]));
    k.counter(g, "BUILT", 5, 0.7);
    X.mem(g + 0.1, 0, 7, 0.7);
    X.hop(["tax", "money", "colors", "dates", "button", "calendar", "delivery"], g, 0.35);
    X.swing(w("works") - 0.05, -2.6);
  }),
  sfx(ctx) {
    return [{ name: "keys", at: ctx.word("uses") - 0.1, vol: 0.45 }];
  },
};
