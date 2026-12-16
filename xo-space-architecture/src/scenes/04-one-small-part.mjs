// 04 · The square: nine shops are nine folders, with a round hut in the middle. Nobody rings. A lens on
// the hut's roof turns, first at its true pace, once a second, then one look slowed down. A tenth shop
// is built while the lens looks the other way. The look finds it, and the hut writes it down.
import { ORDER, on, shop } from "../../assets/plates/src/square-geo.mjs";
import { withKit } from "./_motion.mjs";
import { notes, paperCss } from "./_papers.mjs";
import { square, squareCss } from "./_square.mjs";

/** A loop drawn by hand round the name on the tea shop's sign. */
const L = on(shop("tea-shop"));
const LOOP = Array.from({ length: 34 }, (_, i) => { const a = 2.5 + (i / 33) * Math.PI * 2.12, g = 1 + i * 0.0022; const [x, y] = L(74 + 69 * g * Math.cos(a), 95 + 17.5 * g * Math.sin(a)); return `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`; }).join("");

export default {
  id: "04",
  css: `${squareCss("#s04")}${paperCss("#s04")}
#s04 .shops { right: 118px; top: 214px; }
#s04 .app { position: absolute; left: 118px; top: 734px; }
#s04 .app b { display: block; font: var(--display-w) 46px/1 var(--display); color: var(--ink); }
#s04 .app span { display: block; margin-top: 14px; font: 400 18px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--ink2); white-space: nowrap; }
#s04 .wt { left: 0; right: 0; top: 722px; text-align: center; font-size: 44px; text-shadow: 0 0 12px var(--bg), 0 0 5px var(--bg), 0 0 5px var(--bg); }
#s04 .pace { right: 118px; top: 742px; text-align: right; color: var(--ink); font-weight: 500; letter-spacing: 2px; }
#s04 .set { right: 118px; top: 778px; text-align: right; }
#s04 .late { left: 118px; top: 850px; line-height: 1; }
#s04 .ring { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; }
#s04 .ring path { fill: none; stroke: var(--link); stroke-width: 3; stroke-dasharray: 100 110; stroke-linecap: round; }`,
  html(ctx) {
    return `${ctx.fig(2, "LOCAL RUN")}
<div class="ttl" id="s04-ttl">One small part looks around</div>
${square(ctx, "s04-sq", { without: [] })}
<svg class="ring" viewBox="0 0 1920 1080"><path id="s04-name" pathLength="100" d="${LOOP}"/></svg>
<div class="say shops" id="s04-shops">every shop is one of your project folders</div>
<div class="app" id="s04-app"><b>XO Space</b><span>OPEN SOURCE · github.com/quirq-ai/xo-space</span></div>
<div class="say b wt" id="s04-wt">the watcher</div>
<div class="sm pace" id="s04-p1">ONE TURN A SECOND, AS IN LIFE</div>
<div class="sm pace" id="s04-p2">ONE LOOK, SLOWED DOWN</div>
<div class="sm set" id="s04-set">IT CAN BE SET FROM A QUARTER OF A SECOND TO A MINUTE</div>
${notes("s04-nb", { x: 118, y: 704, w: 700, h: 132, head: "WRITTEN DOWN", rows: [`<span id="s04-n0">"name": "tea-shop"</span>`, `<span id="s04-n1">"created_at": "2026-12-16T04:25:45Z"</span>`] })}
<div class="sm late" id="s04-late">HALF A SECOND LATER, ON AVERAGE, IN 20 TRIES</div>`;
  },
  motion: withKit(function (tl, S, T, k, seg, el, H, G, $, $$, w) {
    const sq = $("#s04-sq"), one = w("one") - 0.1, go = w("looks") - 0.05, sec = w("once") - 0.5, slow = w("goes") - 0.25, at = w("tea") - 0.1, wr = w("writes");
    k.rise($("#s04-ttl"), S + 0.1, { y: 14, dur: 0.5 });
    // the square is drawn, nine shops and an empty place
    H.on(["ground"], S + 0.02, 1.3, 0.6);
    G.NINE.forEach((n, i) => H.on([n], S + 0.15 + i * 0.1, 1.0, 0.5));
    H.on(["tree", "away"], S + 0.5, 0.9, 0.4);
    H.on(["plot"], S + 1.1, 0.8, 0);
    k.rise($("#s04-shops"), S + 0.9, { y: 12, dur: 0.5 });
    k.rise($("#s04-app"), S + w("XO") - 0.15, { y: 14, dur: 0.5 });
    // the hut, then its lens
    H.on(["hut"], S + one, 0.9, 0.4);
    k.fade($(".lens"), S + one + 0.5, 0.3);
    const way = (t) => {
      if (t < go) return 60;
      if (t < sec) return 60 + 360 * (t - go) * (t - go) / (2 * (sec - go));
      const a = 60 + 180 * (sec - go);
      if (t < slow) return a + 360 * (t - sec);
      const b = a + 360 * (slow - sec), start = 126 + 360 * Math.ceil((b + 30 - 126) / 360), d = (start - b) / 212;
      if (t < slow + d) { const u = (t - slow) / d; return b + (start - b) * (u * 1.7 - 0.7 * u * u); }
      return start + (308.8 - 126) * H.thru(t, [[slow + d, 0], [at, 1, "line"]]);
    };
    H.run((t) => H.look(sq, way(t), H.s01(t, one + 0.7, go + 0.3)));
    k.rise($("#s04-p1"), S + sec + 0.3, { y: 10, dur: 0.35 });
    k.rise($("#s04-set"), S + w("second") + 0.1, { y: 10, dur: 0.4 });
    k.rise($("#s04-wt"), S + w("watcher") - 0.1, { y: 14, dur: 0.5 });
    H.to($("#s04-p1"), { opacity: 1 }, { opacity: 0 }, S + slow - 0.1, 0.2, "none");
    k.fade($("#s04-p2"), S + slow + 0.1, 0.25);
    H.to([$("#s04-set"), $("#s04-p2")], { opacity: 1 }, { opacity: 0 }, S + at + 0.75, 0.3, "none");
    // the tenth shop goes up while the lens looks the other way
    H.on(["tea-shop"], S + slow + 0.45, 1.1, 0.5);
    H.to($(".K-plot"), { opacity: 1 }, { opacity: 0 }, S + slow + 1.1, 0.3, "none");
    k.draw([$("#s04-name")], S + at + 0.05, 0.6, 0);
    // and is written down
    H.to($("#s04-app"), { opacity: 1 }, { opacity: 0 }, S + wr - 0.95, 0.25, "none");
    k.rise($("#s04-nb"), S + wr - 0.75, { y: 40, dur: 0.5 });
    H.wipe([$("#s04-n0"), $("#s04-n1")], S + wr - 0.1, 0.55, 0.5);
    k.rise($("#s04-late"), S + wr - 0.2, { y: 8, dur: 0.4 });
  }, { NINE: ORDER.filter((n) => n !== "tea-shop") }),
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("tea") - 0.05, vol: 0.2 }, { name: "pencil", at: ctx.word("writes") - 0.1, vol: 0.2 }];
  },
};
