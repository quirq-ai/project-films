import { kit } from "./_motion.mjs";
import { CHANGE, REACHED, stageCss, town, vane } from "./_stage.mjs";
const p = "s01";
export default {
  id: "01",
  css: `${stageCss("#s01")}
#s01 #s01-cam { position: absolute; inset: 0; transform: translateX(260px); }
#s01 .name { position: absolute; top: 196px; width: 620px; text-align: center; font: var(--display-w) 150px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s01 .rl { position: absolute; top: 366px; width: 420px; height: 2.4px; background: var(--ink); transform-origin: 50% 50%; }
#s01 .qt { position: absolute; top: 390px; width: 460px; text-align: center; font: italic var(--serif-w) 31px/1.24 var(--serif); color: var(--ink); white-space: nowrap; }
#s01 .qt span { display: block; margin-top: 13px; font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 1.4px; color: var(--muted); }
#s01 .one { left: 180px; top: 776px; font: italic var(--serif-w) 40px/1 var(--serif); color: var(--link); }`,
  html(ctx) {
    return `<div id="s01-cam">${town(ctx, p, { smoke: REACHED, lit: REACHED, reach: REACHED, blue: CHANGE, over: vane(p) })}</div>
<div class="name" id="s01-a" style="left:90px">Turborepo</div><div class="name" id="s01-b" style="left:1210px">Nx</div>
<div class="rl" id="s01-ra" style="left:190px"></div><div class="rl" id="s01-rb" style="left:1310px"></div>
<div class="qt" id="s01-qa" style="left:170px">“Run only the checks<br>affected by each change”<span>TURBOREPO.DEV, 16 DEC 2026</span></div>
<div class="qt" id="s01-qb" style="left:1290px">“Only what the change touches<br>runs and the rest comes<br>from cache”<span>NX.DEV, 16 DEC 2026</span></div>
<div class="abs one" id="s01-one">one file</div>
<svg class="callouts" viewBox="0 0 1920 1080"><path id="s01-onel" pathLength="100" d="M322,800C352,806 372,812 408,824"/></svg>`;
  },
  motion: kit(function (tl, S, T, k, seg, el) {
    // the town comes up out of the paper, the two places for the names wait
    tl.fromTo("#s01-town", { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: "power3.out" }, S);
    tl.fromTo(["#s01-ra", "#s01-rb"], { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: "power3.inOut" }, S + 0.1);
    k.rise($("#s01-a"), w("Turborepo") - 0.12, { y: 40, dur: 0.7 });
    k.rise($("#s01-b"), w("Nx") - 0.12, { y: 40, dur: 0.7 });
    k.rise([$("#s01-qa"), $("#s01-qb")], w("same") - 0.1, { y: 18, dur: 0.7 });
    // one file changes, and the change climbs
    k.rise($("#s01-one"), w("file") - 0.15, { y: 14, dur: 0.5 });
    k.draw([$("#s01-onel")], w("file"), 0.4, 0);
    X.reach("tax", w("file") + 0.15);
    const t = w("touches") - 0.75;
    X.climb("tax-price", t, 0.5);
    X.reach("price", t + 0.45);
    ["product", "cart", "receipt"].forEach((id, i) => { X.climb("price-" + id, t + 0.5 + i * 0.08, 0.45); X.reach(id, t + 0.92 + i * 0.08); X.climb(id + "-shop", t + 1.0 + i * 0.08, 0.45); });
    X.reach("shop", t + 1.5);
    // six at work
    const b = w("built") - 0.1;
    ["tax", "price", "product", "cart", "receipt", "shop"].forEach((id, i) => X.light(id, b + i * 0.07));
    X.smoke(["tax", "price", "product", "cart", "receipt", "shop"].map((id, i) => [id, b + i * 0.07]));
    k.counter(b, "BUILT", 6, 0.9);
    // the vane: left, right, once more left, and then it points at you
    const a = w("Turborepo"), n = w("Nx"), q = w("Which"), ez = (u) => { u = Math.min(1, Math.max(0, u)); return u * u * (3 - 2 * u); };
    X.vane((x) => {
      let d = Math.PI * 0.5; // it starts out pointing at the viewer
      d += Math.PI * 0.5 * ez((x - a + 0.25) / 0.7) + 0.16 * Math.sin((x - a) * 9) * Math.exp(-Math.max(0, x - a - 0.3) * 2.4) * (x > a + 0.3 ? 1 : 0);
      d -= Math.PI * ez((x - n + 0.25) / 0.7);
      d += Math.PI * ez((x - q + 0.1) / 0.75) - Math.PI * 0.5 * ez((x - q - 0.75) / 0.75);
      return d;
    });
  }),
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("file") + 0.1, vol: 0.5 }];
  },
};
