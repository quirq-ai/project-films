// 02 · One job: send back the gaming gear. The counter of a made-up shop draws on, with its two
// parcels, both shut, and the shop's own record, closed. The same counter comes back in frames 04,
// 06 and 12. The two things the customer wants to send back are drawn beside it as they are named.

import { shop, shopCss, typeCss, ink, desk, deskCss } from "./_shop.mjs";
import { mini, miniCss, miniRuns } from "./_wall.mjs";
import { withKit } from "./_motion.mjs";
import { keyboard, mouse } from "../../assets/plates/src/things.mjs";

export default {
  id: "02",
  css: `${shopCss("#s02")}${typeCss("#s02")}${deskCss("#s02")}${miniCss("mini1")}
#s02 .one { left: 118px; top: 206px; font-size: 112px; }
#s02 .sub { left: 122px; top: 338px; white-space: nowrap; }
#s02 .sm { left: 123px; top: 392px; white-space: nowrap; }
#s02 .cu { left: 1240px; top: 214px; }
#s02 .quo { position: absolute; left: 1240px; top: 246px; width: 580px; }
#s02 .gear { color: var(--link); }
#s02 .nm { position: absolute; top: 556px; width: 260px; text-align: center; font: italic var(--serif-w) 30px/1 var(--serif); color: var(--link); }`,
  html(ctx) {
    return `${ctx.fig(1, "TAU2-BENCH, A PUBLIC TEST OF AI AGENTS, BY SIERRA (MIT LICENSE)")}
<div id="s02-shop">${shop(ctx, ["shut1", "shut2", "sign"])}</div>
<div class="ttl one" id="s02-one">One job</div>
<div class="note sub" id="s02-sub">from a public test of AI agents</div>
<div class="sm" id="s02-sm">SHOP JOB 14, FROM ITS LIST OF 114</div>
${desk("s02")}
<div class="tag cu" id="s02-cu">WHAT THE TEST TELLS THE CUSTOMER</div>
<div class="say quo" id="s02-quo">“You just quit gaming and want to cancel or return everything associated with it.”</div>
<svg class="ink gear" viewBox="0 0 1920 1080"><g id="s02-kb">${ink((s) => keyboard(s, "a", 1398, 526, 1.5))}</g><g id="s02-ms">${ink((s) => mouse(s, "a", 1676, 526, 1.02))}</g></svg>
<div class="nm" id="s02-n1" style="left:1268px">a keyboard</div><div class="nm" id="s02-n2" style="left:1546px">a mouse</div>`;
  },
  motion: withKit(function (tl, S, T, k, seg, el, H) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const g = (key) => $$(".plate-shop .K-" + key + " path");
    H.mini(tl, "mini1", S, k.seg["15"].start);
    k.fade($(".fig"), S + 0.75, 0.4); // once the small wall has flown past
    k.drawPlate($(".plate-shop"), S, 3.4, { mainSpread: 0.26, detSpread: 0.3, lbl: 0.7, lblSpan: 0.4 });
    k.draw(g("shut1"), S + 0.35, 0.7, 0.8);
    k.draw(g("shut2"), S + 0.6, 0.7, 0.8);
    k.rise($("#s02-one"), w("one") - 0.1, { y: 24, dur: 0.6 });
    k.rise($("#s02-sub"), w("public") - 0.25, { y: 12, dur: 0.5 });
    k.rise($("#s02-sm"), w("test") + 0.1, { y: 10, dur: 0.5 });
    // the sign comes down on its chains
    k.draw(g("sign"), w("AI") - 0.3, 0.6, 0.35);
    k.fade($("#s02-by"), w("agent") - 0.1, 0.35);
    k.fade($("#s02-desk"), w("help") - 0.15, 0.35);
    // the customer
    k.rise($("#s02-cu"), w("customer") - 0.15, { y: 8, dur: 0.4 });
    k.rise($("#s02-quo"), w("quit") - 0.25, { y: 14, dur: 0.6 });
    k.draw($$("#s02-kb path"), w("keyboard") - 0.35, 0.6, 0.35);
    k.rise($("#s02-n1"), w("keyboard") - 0.05, { y: 8, dur: 0.4 });
    k.draw($$("#s02-ms path"), w("mouse") - 0.35, 0.6, 0.35);
    k.rise($("#s02-n2"), w("mouse") - 0.05, { y: 8, dur: 0.4 });
    k.camera($("#s02-shop"), S, T, { from: { scale: 1, x: 0, y: 10 }, mid: { scale: 1, x: 0, y: 0 }, to: { scale: 1, x: 0, y: 0 }, settle: 0.9 });
  }, { mini: miniRuns }),
  extra(ctx) {
    return mini("mini1", ctx.seg.start, ctx.segs.find((s) => s.id === "15").start, false);
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.seg.start + 0.3, vol: 0.16 },
      { name: "page", at: ctx.word("agent") - 0.3, vol: 0.14 },
      { name: "tick", at: ctx.word("keyboard"), vol: 0.18 },
      { name: "tick", at: ctx.word("mouse"), vol: 0.18 },
    ];
  },
};
