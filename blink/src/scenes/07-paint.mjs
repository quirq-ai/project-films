// 07 · Paint. Through the narrow door, where Chrome has a small step of its own (pre-paint). What
// style and layout finished stands in the case as a plan; the brush is lifted, and goes back: no dot
// is painted. The list is written instead, the real one, read back from Chrome line by line.

import { act } from "./_act.mjs";
import { A1, A2, CONTAINER, QUESTION, farIn, gloss, layoutIn, near, note, paintIn, shopCss, styleIn, world } from "./_shop.mjs";

const p = "s07";
const box = (y, h, n) => `<div class="pb" style="top:${y}px;height:${h}px" data-layout-allow-overlap></div><div class="q" style="left:51px;top:${y + 17}px" data-layout-allow-overlap>Question ${n}</div>`;
export default {
  id: "07",
  css: `${shopCss("#s07")}
#s07 .plan { position: absolute; inset: 0; }
#s07 .pb { position: absolute; left: 26px; width: 640px; box-sizing: border-box; border: 1.6px dashed var(--ink2); }
`,
  html(ctx) {
    const plan = `<div class="plan" id="s07-plan"><div class="pb" style="top:14px;height:164px"></div><div class="q" style="left:51px;top:31px" data-layout-allow-overlap>${QUESTION}</div><div class="a" style="left:51px;top:81px" data-layout-allow-overlap>${A1}<br>${A2}</div>${box(194, 64, 2)}${box(274, 64, 3)}${box(354, 64, 4)}</div>`;
    const rooms = {
      style: gloss(p, "style") + styleIn(ctx, p),
      layout: gloss(p, "layout") + note("s07-sm", CONTAINER) + layoutIn(ctx, p),
      paint: gloss(p, "paint") + paintIn(ctx, p, { under: plan }),
      far: farIn(ctx, p, { img: "closed.png", plate: "THE OLD PICTURE" }),
    };
    return `${ctx.fig(3, "THE REAL LIST, READ BACK FROM CHROME")}
${world(ctx, p, { rooms, views: { from: near("layout"), here: near("paint") }, at: "from", names: ["style", "layout", "paint"], read: ["paint"], dark: { style: 0.7, paint: 0.7, far: 0.7 } })}`;
  },
  motion: act(({ S, k, w, $, tw, go, name, veil, turn }) => {
    go("here", S + 0.1, 1.5, "power2.inOut");
    veil("layout", 0, 0.7, S + 0.4, 0.8);
    veil("paint", 0.7, 0, S + 0.6, 0.8);
    tw($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0 }, S + 0.9, 0.6);
    // a look, and a place
    tw("#s07-plan .pb", { opacity: 0 }, { opacity: 1 }, w("place") - 0.15, 0.4, "none", { stagger: 0.06 });
    k.rise($("#s07-gl-paint"), w("painted") - 0.25, { y: 14, dur: 0.6 });
    // the brush goes up, and back
    turn(".K-brush", [0, 0, 0], [-38, 10, -64], 206, 431, w("painted") - 0.1, 0.6, "power3.out");
    name("paint", w("paint") - 0.12);
    k.counter(w("paint") - 0.05, "STEPS RUN", 3, 0.4);
    turn(".K-brush", [-38, 10, -64], [0, 0, 0], 206, 431, w("nothing") - 0.2, 0.45, "power2.in");
    k.rise($("#s07-none"), w("nothing") - 0.05, { y: 12, dur: 0.45 });
    // the list
    const L = w("writes") - 0.1;
    tw($("#s07-plan"), { opacity: 1 }, { opacity: 0 }, L, 0.3, "none");
    tw("#s07-list .li", { opacity: 0, clipPath: "inset(0 100% 0 0)" }, { opacity: 1, clipPath: "inset(0 0% 0 0)" }, L + 0.2, 0.28, "none", { stagger: 0.085 });
    tw("#s07-pt-br span", { opacity: 0 }, { opacity: 1 }, w("list") + 0.15, 0.4, "none");
    tw($("#s07-lo2"), { opacity: 0 }, { opacity: 1 }, w("border") - 0.1, 0.3, "none");
    tw("#s07-lo7, #s07-lo8", { opacity: 0 }, { opacity: 1 }, w("these") - 0.1, 0.25, "none");
  }),
  sfx(ctx) {
    return [
      { name: "seal", at: ctx.word("paint") - 0.05, vol: 0.22 },
      { name: "tick", at: ctx.word("nothing") + 0.2, vol: 0.16 },
      { name: "keys", at: ctx.word("writes"), vol: 0.2 },
      { name: "pencil", at: ctx.word("border") - 0.1, vol: 0.12 },
    ];
  },
};
