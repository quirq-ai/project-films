// 05 · Style. The camera goes from the whole building into its first room. The page's rules stand in
// the case, copied from lab/page.html; the one that the click brought into force is underlined on
// "rule", and the answer takes its look: this font, this size. It has no place yet, so it is one
// long line that runs out of the case. The name lands on the wall on its word.

import { act } from "./_act.mjs";
import { emptyIn, farIn, gloss, near, pageIn, shopCss, strip, styleIn, world } from "./_shop.mjs";

const p = "s05";
export default {
  id: "05",
  css: shopCss("#s05"),
  html(ctx) {
    const rooms = {
      page: pageIn(ctx, p),
      style: gloss(p, "style") + styleIn(ctx, p, { hid: true }),
      layout: emptyIn(p, "layout"), paint: emptyIn(p, "paint"), far: farIn(ctx, p, { img: "closed.png", plate: "THE OLD PICTURE" }),
    };
    return `${ctx.fig(1, "THE PAGE'S OWN RULES · COUNTED IN CHROME 159")}
${world(ctx, p, { rooms, views: { all: strip(330), here: near("style") }, at: "all", names: ["style"], read: ["style"], dark: { page: 0.7, layout: 0.7, paint: 0.7, far: 0.7 }, roof: true })}`;
  },
  motion: act(({ S, k, w, $, tw, go, name }) => {
    go("here", S + 0.12, 1.5);
    tw($("#s05-roof"), { opacity: 1 }, { opacity: 0 }, S + 0.35, 0.6, "none");
    tw($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0 }, S + 1.3, 0.6);
    k.rise($("#s05-gl-style"), w("should") - 0.1, { y: 14, dur: 0.6 });
    // the rule that the click brought into force
    k.strike($("#s05-r4u"), w("rule") - 0.15, 0.5);
    k.rise($("#s05-why"), w("open") - 0.15, { y: 12, dur: 0.5 });
    // so the answer gets a look
    tw($("#s05-hid"), { opacity: 1 }, { opacity: 0 }, w("gets") - 0.15, 0.3, "none");
    tw($("#s05-a"), { opacity: 0, clipPath: "inset(0 100% 0 0)" }, { opacity: 1, clipPath: "inset(0 0% 0 0)" }, w("gets"), 0.8);
    tw($("#s05-st-br span"), { opacity: 0 }, { opacity: 1 }, w("look", 1) + 0.1, 0.4, "none");
    k.pop($("#s05-pull"), w("font") - 0.15, { from: 0.7 });
    k.pop($("#s05-tf"), w("font") - 0.08, { from: 0.85 });
    k.pop($("#s05-ts"), w("size") - 0.12, { from: 0.85 });
    name("style", w("style") - 0.12);
    k.counter(w("style") - 0.05, "STEPS RUN", 1, 0.4);
  }),
  sfx(ctx) {
    return [
      { name: "whoosh", at: ctx.seg.start + 0.3, vol: 0.12 },
      { name: "pencil", at: ctx.word("rule") - 0.15, vol: 0.14 },
      { name: "tick", at: ctx.word("font") - 0.05, vol: 0.18 },
      { name: "tick", at: ctx.word("size") - 0.05, vol: 0.18 },
      { name: "seal", at: ctx.word("style") - 0.05, vol: 0.22 },
    ];
  },
};
