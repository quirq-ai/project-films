import { kit } from "./_motion.mjs";
import { front, frontCss, mem, pencil, sheet, sheetCss, stageCss, tag, town, under } from "./_stage.mjs";
const p = "s10";
export const LISTED = [["l1", '"dependencies": {'], ["l2", '  "@shop/tax": "*",'], ["l3", '  "@shop/money": "*"'], ["l4", "}"]];
export const CODE = [["c1", 'import { TAX } from "@shop/tax";'], ["c2", 'import { money } from "@shop/money";'], ["c3", "export function price(cents) {"]];
export default {
  id: "10",
  css: `${stageCss("#s10")}${sheetCss("#s10")}${frontCss("#s10")}`,
  html(ctx) {
    return `${ctx.fig(7, "PRICE, AND ITS LIST")}<div class="ttl">Turborepo reads the lists</div>
${town(ctx, p, { copies: true, lists: true, flag: 20 })}${tag(p, 120)}${mem(p, 0)}
${front(ctx, p, { list: LISTED, code: CODE, over: under(p, "u2", "list", 1, 2, 18, "ui") + under(p, "u3", "list", 2, 2, 19, "ui") })}<div class="slip" id="s10-slip">written by people</div>
${sheet(ctx, p, { ink: true, head: "The map", sub: "who draws it?", over: pencil(p, "pn") })}
<div class="sheet"><div class="hd" id="s10-hd2">Turborepo’s map</div><div class="hs" id="s10-hs2">drawn from the lists</div></div>`;
  },
  motion: kit(function (tl, S, T, k, seg, el) {
    const ALL = ["tax", "money", "colors", "dates", "price", "button", "calendar", "product", "cart", "receipt", "delivery", "shop"];
    // a list on every door
    tl.fromTo(ALL.map((id) => X.id("dl-" + id)), { opacity: 0, scale: 0.2, y: -14, transformOrigin: "50% 0%" }, { opacity: 1, scale: 1.25, y: 0, duration: 0.42, ease: "back.out(2.4)", stagger: { amount: 0.75 } }, w("each") - 0.25);
    // closer, to read one
    const c = w("list") + 0.05;
    X.closer(c);
    tl.fromTo([X.id("tagw")], { opacity: 1 }, { opacity: 0, duration: 0.35, ease: "none" }, c + 0.1);
    k.rise(X.id("slip"), w("written") - 0.05, { y: -16, dur: 0.5 });
    // Turborepo draws its map from the lists: first the two lines of this one, then all the others
    const d = w("draws") - 0.25;
    X.swap("hd", "hd2", w("Turborepo") + 0.05); X.swap("hs", "hs2", w("Turborepo") + 0.15);
    k.draw([X.id("u2")], d - 0.1, 0.4, 0); k.draw([X.id("u3")], d + 0.45, 0.4, 0);
    X.write("ik", ["tax-price", "money-price"], d, 0.45, 0.1, "pn");
    const rest = $$(".ik").map((e) => e.id.replace("s10-ik-", "")).filter((q) => q !== "tax-price" && q !== "money-price");
    X.ink(rest, d + 1.0, 0.55, 0.65);
  }),
  sfx(ctx) {
    return [{ name: "page", at: ctx.word("each") - 0.1, vol: 0.4 }];
  },
};
