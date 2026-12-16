import { kit } from "./_motion.mjs";
import { CHANGE, HOUSE, IDS, REACHED, mark, mem, pencil, sheet, sheetCss, stageCss, tag, town } from "./_stage.mjs";
const p = "s09";
// where each mark comes from: its house in the town
const FROM = IDS.map((id) => { const m = mark(id), h = HOUSE[id]; return [id, Math.round(h.x - m.x), Math.round(h.y - m.y)].join(":"); }).join(" ");
export default {
  id: "09",
  css: stageCss("#s09") + sheetCss("#s09"),
  html(ctx) {
    return `${ctx.fig(6, "TWO LAYERS: THE GROUND, AND A MAP OF IT")}<div class="ttl">Which part uses which</div>
${town(ctx, p, { reach: REACHED, copies: true, blue: CHANGE, flag: 20 })}${tag(p, 120)}${mem(p, 0)}
${sheet(ctx, p, { head: "The map", sub: "who draws it?", over: pencil(p, "pn") })}<i id="s09-from" data-from="${FROM}"></i>`;
  },
  motion: kit(function (tl, S, T, k, seg, el) {
    // what a change reaches: true on the ground, whether a tool knows it or not
    const c = w("change") - 0.05;
    X.flag(c); X.reach("tax", c + 0.15);
    X.climb("tax-price", c + 0.15, 0.42); X.reach("price", c + 0.5);
    ["product", "cart", "receipt"].forEach((id, i) => { X.climb("price-" + id, c + 0.55 + i * 0.05, 0.4); X.reach(id, c + 0.92 + i * 0.05); X.climb(id + "-shop", c + 0.97 + i * 0.05, 0.4); });
    X.reach("shop", c + 1.4);
    // the sheet comes down, and the twelve marks go over to it
    tl.fromTo(X.id("roll"), { y: -60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" }, S + 0.15);
    tl.fromTo(X.id("batten"), { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "none" }, S + 0.25);
    X.unroll(w("needs") - 0.25, 0.85);
    const m = w("which") - 0.15;
    $("#s09-from").dataset.from.split(" ").forEach((r, i) => {
      const [id, x, y] = r.split(":"), g = X.id("mk-" + id);
      tl.fromTo(g, { x: +x, y: +y, scale: 1.25, transformOrigin: "50% 100%" }, { x: 0, y: 0, scale: 1, transformOrigin: "50% 100%", duration: 0.95, ease: "power3.inOut" }, m + i * 0.05);
      tl.fromTo(g, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, m + i * 0.05);
    });
    k.fade(X.id("hd"), w("map") - 0.05, 0.4);
    // who draws it? A pencil, and no hand
    const q = w("who") - 0.1, pn = X.id("pn");
    k.rise(X.id("hs"), q, { y: 10, dur: 0.5 });
    X.run((t) => {
      const u = Math.min(1, Math.max(0, (t - q) / 0.7)), e = 1 - Math.pow(1 - u, 3), d = t - q;
      pn.setAttribute("opacity", Math.min(1, u * 2).toFixed(3));
      pn.setAttribute("transform", "translate(" + (1392 + 90 * (1 - e) + 15 * Math.sin(d * 2.1)).toFixed(1) + " " + (722 - 130 * (1 - e) + 8 * Math.sin(d * 3.7 + 1)).toFixed(1) + ") rotate(" + (3.5 * Math.sin(d * 2.1 + 0.6)).toFixed(2) + ")");
    });
  }),
  sfx(ctx) {
    return [{ name: "page", at: ctx.word("needs") - 0.2, vol: 0.6 }];
  },
};
