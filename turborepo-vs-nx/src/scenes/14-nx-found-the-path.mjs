import { kit } from "./_motion.mjs";
import { CHANGE, PATHS, REACHED, last, mem, note, pencil, sheet, sheetCss, stageCss, tag, town } from "./_stage.mjs";
const p = "s14";
export default {
  id: "14",
  css: stageCss("#s14") + sheetCss("#s14"),
  html(ctx) {
    return `${ctx.fig(11, "LOCAL RUN")}<div class="ttl">Nx found the path</div>
${town(ctx, p, { smoke: REACHED, lit: REACHED, reach: REACHED, copies: true, lists: true, blue: CHANGE, flag: 21 })}${tag(p, 120)}${mem(p, 0)}
${last(p, "Nx read the output from the cache\ninstead of running the command for\n6 out of 12 tasks.")}
${note(p, "n1", "ITS JAVASCRIPT PLUGIN IS ON. LOOKING<br>FINDS ONLY WHAT THE CODE NAMES")}
${sheet(ctx, p, { ink: PATHS.map((q) => q.key).filter((q) => q !== "tax-price"), found: ["tax-price"], full: REACHED, head: "Nx’s map", sub: "from the lists, and the code", over: pencil(p, "pb", true) })}`;
  },
  motion: kit(function (tl, S, T, k, seg, el) {
    X.zero(11);
    k.rise([X.id("hd"), X.id("hs")], S + 0.1, { y: 12, dur: 0.5, stagger: 0.1 });
    X.fill("tax", S + 0.35);
    // the line that the lists did not have
    X.write("nk", ["tax-price"], w("found"), 0.75, 0, "pb");
    const f = w("code") - 0.15;
    X.fill("price", f); ["product", "cart", "receipt"].forEach((id, i) => X.fill(id, f + 0.3 + i * 0.12)); X.fill("shop", f + 0.85);
    X.note("n1", w("code") + 0.1);
    // all six
    const b = w("builds") + 0.05;
    ["tax", "price", "product", "cart", "receipt", "shop"].forEach((id, i) => X.light(id, b + i * 0.11));
    X.smoke(["tax", "price", "product", "cart", "receipt", "shop"].map((id, i) => [id, b + i * 0.11]));
    k.counter(b, "BUILT", 6, 0.8);
    X.mem(b + 0.1, 0, 6, 0.8);
    X.hop(["money", "colors", "dates", "button", "calendar", "delivery"], b + 0.1, 0.4);
    k.rise(X.id("last"), w("six") + 0.1, { y: 16, dur: 0.5 });
    X.check("ok", w("six") + 0.45);
    X.price(120, 121, w("hundred") - 0.02);
  }),
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("found"), vol: 0.5 }, { name: "tick", at: ctx.word("hundred"), vol: 0.6 }];
  },
};
