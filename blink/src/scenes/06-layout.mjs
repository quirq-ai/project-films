// 06 · Layout. The camera moves one room to the right. The answer has its look and no place, so it
// lies across the cards below. Its height is added up from its letters, and on "grows" the card
// takes it: 64 pixels become 164, and 999 cards move down by 100 (lab/out.txt, part 3). The cards
// are drawn at their true size under the ruler's zero.

import { act } from "./_act.mjs";
import { CONTAINER, emptyIn, gloss, layoutIn, near, note, pageIn, shopCss, styleIn, world } from "./_shop.mjs";

const p = "s06";
export default {
  id: "06",
  css: `${shopCss("#s06")}
#s06 .was { position: absolute; left: 0; top: 6px; font: var(--display-w) 128px/1 var(--display); color: var(--ink); font-variant-numeric: tabular-nums; }
`,
  html(ctx) {
    const rooms = {
      page: pageIn(ctx, p),
      style: gloss(p, "style") + styleIn(ctx, p),
      layout: gloss(p, "layout") + note("s06-sm", CONTAINER) + layoutIn(ctx, p).replace('<b class="blue" id="s06-tn"', '<div class="was" id="s06-was" data-layout-allow-overlap>64</div><b class="blue" id="s06-tn"'),
      paint: emptyIn(p, "paint"),
    };
    return `${ctx.fig(2, "MEASURED IN CHROME 159 · DRAWN AT ITS TRUE SIZE")}
${world(ctx, p, { rooms, views: { from: near("style"), here: near("layout") }, at: "from", names: ["style", "layout"], read: ["layout"], dark: { page: 0.7, layout: 0.7, paint: 0.7 } })}`;
  },
  motion: act(({ S, k, w, $, $$, tw, go, name, veil }) => {
    go("here", S + 0.1, 1.5, "power2.inOut");
    veil("style", 0, 0.7, S + 0.4, 0.8);
    veil("layout", 0.7, 0, S + 0.6, 0.8);
    tw($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0 }, S + 0.9, 0.6);
    k.rise($("#s06-gl-layout"), w("place") - 0.15, { y: 14, dur: 0.6 });
    // how tall is the answer? its letters say
    k.draw([$("#s06-b1")], w("size") - 0.15, 0.45, 0);
    k.draw([$("#s06-b2")], w("size") + 0.15, 0.45, 0);
    k.rise($("#s06-s1"), w("size") - 0.05, { y: 10, dur: 0.45 });
    k.rise($("#s06-s2"), w("letters") - 0.1, { y: 10, dur: 0.45 });
    tw($("#s06-sm"), { opacity: 0 }, { opacity: 1 }, w("places") - 0.2, 0.5, "none");
    name("layout", w("layout") - 0.12);
    k.counter(w("layout") - 0.05, "STEPS RUN", 2, 0.4);
    // the card grows
    const g = w("grows") - 0.25;
    tw($("#s06-c1"), { clipPath: "inset(0 0 100px 0)" }, { clipPath: "inset(0 0 0px 0)" }, g, 0.8, "power2.inOut");
    tw($("#s06-edge"), { y: -100 }, { y: 0 }, g, 0.8, "power2.inOut");
    tw($("#s06-tint"), { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)" }, g, 0.8, "power2.inOut");
    tw($("#s06-was"), { opacity: 1 }, { opacity: 0 }, g, 0.12, "none");
    tw($("#s06-tn"), { opacity: 0 }, { opacity: 1 }, g, 0.12, "none");
    k.countUp($("#s06-tn"), g + 0.05, 0.8, 64, 164);
    // and everything below it moves down
    tw($("#s06-below"), { y: -100 }, { y: 0 }, w("everything") - 0.1, 1.0, "power2.inOut");
    k.draw($$(".plus path"), w("below") - 0.1, 0.5, 0);
    tw(".plus b", { opacity: 0 }, { opacity: 1 }, w("below") + 0.1, 0.3, "none");
    tw("#s06-ly-br span", { opacity: 0 }, { opacity: 1 }, w("everything"), 0.4, "none");
  }),
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("size"), vol: 0.16 },
      { name: "tick", at: ctx.word("letters"), vol: 0.16 },
      { name: "seal", at: ctx.word("layout") - 0.05, vol: 0.22 },
      { name: "page", at: ctx.word("everything") - 0.05, vol: 0.22 },
    ];
  },
};
