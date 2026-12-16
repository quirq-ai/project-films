// 04 · The first witness: ask the agent. The same counter. The first parcel opens, a return slip
// goes into the closed record, and the agent and the customer both say that this is it. The words
// are the published run's own (lab/tries.json, try 2). The agent's next sentence names a card and
// is left out. The second parcel stays shut; nothing on screen points at it yet.

import { shop, shopCss, typeCss, desk, deskCss, tab, tabCss } from "./_shop.mjs";
import { withKit } from "./_motion.mjs";

export default {
  id: "04",
  css: `${shopCss("#s04")}${typeCss("#s04")}${deskCss("#s04")}${tabCss("#s04")}
#s04 .ask { left: 118px; top: 212px; font-size: 84px; }
#s04 .q { left: 122px; top: 310px; font-size: 36px; white-space: nowrap; }
#s04 .card { left: 1232px; width: 578px; padding: 19px 24px 18px; }
#s04 .card .say { margin-top: 13px; font-size: 30.5px; line-height: 1.24; }
#s04 .a { top: 198px; } #s04 .c { top: 390px; }
#s04 .lead { position: absolute; left: 1150px; top: 300px; width: 82px; height: 2px; background: var(--ink); transform-origin: 0 50%; }`,
  html(ctx) {
    return `${ctx.fig(2, "GPT-4.1, 5 JUNE 2025. THE SHOP IS MADE UP, THE CUSTOMER IS PLAYED BY A MODEL")}
<div id="s04-shop">${shop(ctx, ["shut1", "open1", "bottle", "keyboard", "camera", "backpack", "shut2", "sign"])}</div>
<div class="ttl ask" id="s04-ask">Ask the agent</div>
<div class="note q" id="s04-q">is the job done?</div>
${desk("s04")}${tab("s04")}
<div class="lead" id="s04-lead"></div>
<div class="card a" id="s04-a"><div class="who">THE AGENT</div><div class="say">“Your return request for the<br>Mechanical Keyboard and Action<br>Camera ... has been submitted.”</div></div>
<div class="card c" id="s04-c"><div class="who">THE CUSTOMER</div><div class="say">“Thank you for your help!<br>That's all I needed.”</div></div>`;
  },
  motion: withKit(function (tl, S, T, k, seg, el, H, G) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const g = (key) => $$(".plate-shop .K-" + key + " path");
    k.fade($(".fig"), S + 0.1, 0.5);
    k.drawPlate($(".plate-shop"), S, 1.9, { mainSpread: 0.3, detSpread: 0.3, lbl: 0.5, lblSpan: 0.3 });
    k.draw(g("shut1"), S + 0.15, 0.5, 0.45);
    k.draw(g("shut2"), S + 0.25, 0.5, 0.45);
    k.draw(g("sign"), S + 0.1, 0.5, 0.35);
    k.fade($("#s04-desk"), S + 0.45, 0.35);
    k.fade($("#s04-by"), S + 0.55, 0.35);
    k.rise($("#s04-ask"), S + 0.3, { y: 22, dur: 0.6 });
    k.rise($("#s04-q"), S + 0.7, { y: 12, dur: 0.5 });
    // the first parcel opens
    const o = w("opens");
    tl.fromTo($$(".plate-shop .K-shut1"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none" }, o);
    k.draw(g("open1"), o + 0.05, 0.6, 0.4);
    ["bottle", "keyboard", "camera", "backpack"].forEach((key, i) => k.draw(g(key), o + 0.3 + i * 0.1, 0.5, 0.35));
    // the return slip goes into the record
    const f = w("files") - 0.25, t = $("#s04-tab");
    tl.fromTo(t, { opacity: 0 }, { opacity: 1, duration: 0.16, ease: "none" }, f);
    tl.fromTo(t, { x: 352, rotation: -12 }, { x: G.TAB.x, rotation: -2, duration: 0.95, ease: "power2.inOut" }, f);
    tl.fromTo(t, { y: 520 }, { y: 378, duration: 0.5, ease: "power2.out" }, f);
    tl.fromTo(t, { y: 378 }, { y: G.TAB.y, duration: 0.5, ease: "power2.in", immediateRender: false }, f + 0.5);
    // and the two of them say so
    k.strike($("#s04-lead"), w("says") - 0.2, 0.25);
    k.rise($("#s04-a"), w("says") - 0.1, { y: 18, dur: 0.5 });
    k.rise($("#s04-c"), w("thank") - 0.25, { y: 18, dur: 0.5 });
  }, {}, { TAB: { x: 1392, y: 553 } }),
  sfx(ctx) {
    return [
      { name: "page", at: ctx.word("opens"), vol: 0.2 },
      { name: "whoosh", at: ctx.word("files") - 0.2, vol: 0.08 },
      { name: "seal", at: ctx.word("return") + 0.05, vol: 0.2 },
    ];
  },
};
