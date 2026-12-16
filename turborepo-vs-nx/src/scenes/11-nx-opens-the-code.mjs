import { CODE, LISTED } from "./10-turborepo-reads-the-lists.mjs";
import { kit } from "./_motion.mjs";
import { WIN } from "../../assets/plates/src/front-geo.mjs";
import { front, frontCss, mem, note, pencil, sheet, sheetCss, stageCss, under } from "./_stage.mjs";
const p = "s11";
export default {
  id: "11",
  css: `${stageCss("#s11")}${sheetCss("#s11")}${frontCss("#s11")}
#s11 .light { fill: var(--lamp); opacity: .34; stroke: none; }`,
  html(ctx) {
    return `${ctx.fig(8, "PRICE, ITS LIST AND ITS CODE")}<div class="ttl">Nx opens the code</div>${mem(p, 0)}
${front(ctx, p, { list: LISTED, code: CODE, over: under(p, "u2", "list", 1, 2, 18, "ui") + under(p, "u3", "list", 2, 2, 19, "ui") + under(p, "v1", "code", 0, 0, 32) + under(p, "v2", "code", 1, 0, 36) })}
${note(p, "n1", "WITH NX ALONE,<br>IT READS ONLY THE LISTS")}
${sheet(ctx, p, { ink: true, found: true, head: "Nx’s map", over: pencil(p, "pn") + pencil(p, "pb", true) })}
<div class="sheet"><div class="hs" id="s11-hs1">drawn from the lists</div><div class="hs" id="s11-hs2">from the lists, and from the code</div></div>`;
  },
  motion: kit(function (tl, S, T, k, seg, el) {
    // the lists first, as before
    k.rise(X.id("hd"), S + 0.1, { y: 12, dur: 0.5 }); k.rise(X.id("hs1"), S + 0.25, { y: 10, dur: 0.5 });
    const d = w("starts") - 0.3;
    k.draw([X.id("u2"), X.id("u3")], d, 0.4, 0.3);
    X.write("ik", ["tax-price", "money-price"], d + 0.05, 0.36, 0.08, "pn");
    const rest = (c) => $$("." + c).map((e) => e.id.replace("s11-" + c + "-", "")).filter((q) => q !== "tax-price" && q !== "money-price");
    X.ink(rest("ik"), d + 0.75, 0.5, 0.55);
    X.note("n1", w("JavaScript") - 0.15);
    // with its plugin, it opens the code
    X.shutters(w("opens") - 0.1, 0.8);
    X.swap("hs1", "hs2", w("code") - 0.05);
    // and looks for what the part really uses
    const q = w("looks") - 0.05;
    k.draw([X.id("v1")], q, 0.45, 0); k.draw([X.id("v2")], q + 0.55, 0.45, 0);
    X.write("nk", ["tax-price", "money-price"], q + 0.15, 0.45, 0.1, "pb");
    X.found(rest("nk"), q + 1.2, 0.5, 0.5);
  }),
  sfx(ctx) {
    return [{ name: "lock", at: ctx.word("opens"), vol: 0.35 }, { name: "pencil", at: ctx.word("looks"), vol: 0.45 }];
  },
};
