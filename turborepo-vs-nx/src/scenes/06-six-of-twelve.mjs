import { kit } from "./_motion.mjs";
import { CHANGE, OTHERS, REACHED, mem, stageCss, tag, town } from "./_stage.mjs";
const p = "s06";
const row = (ids, cls) => ids.map((id, i) => `<span class="${cls}" id="${p}-${cls}${i}" style="left:${(i % 3) * 172}px;top:${Math.floor(i / 3) * 50}px">${id}</span>`).join("");
export default {
  id: "06",
  css: `${stageCss("#s06")}
#s06 .grp { position: absolute; left: 1010px; width: 800px; height: 200px; }
#s06 .six { position: absolute; left: 0; top: -14px; width: 130px; font: var(--display-w) 210px/1 var(--display); text-align: center; font-variant-numeric: tabular-nums; }
#s06 .head { position: absolute; left: 176px; top: 6px; font: var(--display-w) 50px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s06 .names { position: absolute; left: 176px; top: 82px; width: 620px; }
#s06 .names span { position: absolute; height: 38px; padding: 0 13px; font: 600 21px/34px "JetBrains Mono", monospace; border: 2px solid var(--ink); border-radius: 4px; white-space: nowrap; }
#s06 .rr { background: var(--link); color: var(--surface); } #s06 .oo { background: var(--surface); color: var(--ink); }
#s06 .blue { color: var(--link); } #s06 .ink { color: var(--ink); }
#s06 .rule { position: absolute; left: 1010px; top: 649px; width: 800px; height: 2px; background: var(--line); transform-origin: 0 50%; }`,
  html(ctx) {
    return `${ctx.fig(4, "LOCAL RUN")}<div class="ttl">Six of twelve</div>
${town(ctx, p, { reach: REACHED, copies: true, blue: CHANGE, flag: 20 })}${tag(p, 120)}${mem(p, 0)}
<div class="grp" style="top:438px"><div class="six blue" id="s06-n1">0</div><div class="head">reached by the tax</div><div class="names">${row(REACHED, "rr")}</div></div><div class="rule" id="s06-rule"></div>
<div class="grp" style="top:676px"><div class="six ink" id="s06-n2">0</div><div class="head">never needed it</div><div class="names">${row(OTHERS, "oo")}</div></div>`;
  },
  motion: kit(function (tl, S, T, k, seg, el) {
    k.rise($$(".grp"), S + 0.1, { y: 22, dur: 0.7, stagger: 0.12 });
    k.strike($("#s06-rule"), S + 0.3, 0.8);
    X.flag(w("changed") - 0.05);
    // the six, in the order in which the change gets to them
    const at = { tax: w("changed") + 0.25, price: w("price") - 0.08, cart: w("cart") - 0.05, receipt: w("receipt") - 0.05, product: w("receipt") + 0.22, shop: w("six") - 0.02 };
    X.climb("tax-price", at.price - 0.75, 0.7);
    X.climb("price-cart", at.cart - 0.6, 0.55);
    X.climb("price-receipt", at.receipt - 0.6, 0.55);
    X.climb("price-product", at.product - 0.5, 0.45);
    for (const id of ["product", "cart", "receipt"]) X.climb(id + "-shop", at.product + 0.05, at.shop - at.product - 0.05 + 0.1);
    const order = ["tax", "price", "cart", "receipt", "product", "shop"], slot = ["tax", "price", "product", "cart", "receipt", "shop"], n1 = X.id("n1"), n2 = X.id("n2");
    for (const id of order) { X.reach(id, at[id]); k.pop(X.id("rr" + slot.indexOf(id)), at[id] - 0.04, { from: 0.6 }); }
    // the old copies of these six are no use any more
    tl.fromTo(slot.map((id) => X.id("cp-" + id)), { opacity: 1 }, { opacity: 0, duration: 0.5, ease: "none", immediateRender: false }, w("parts"));
    // the other six
    const o = w("other") + 0.1;
    for (let i = 0; i < 6; i++) k.pop(X.id("oo" + i), o + i * 0.09, { from: 0.6 });
    X.run((t) => {
      n1.textContent = String(order.filter((id) => t >= at[id]).length);
      n2.textContent = String([0, 1, 2, 3, 4, 5].filter((i) => t >= o + i * 0.09).length);
    });
    X.hop(["money", "colors", "dates", "button", "calendar", "delivery"], w("copies") - 0.05, 0.45);
  }),
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("changed"), vol: 0.6 }, { name: "pencil", at: ctx.word("reaches") - 0.1, vol: 0.45 }];
  },
};
