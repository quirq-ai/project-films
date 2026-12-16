// 13 · The same picture, and the lamp comes on again. One look, slowed down: round the shops, to the
// tea shop, to the log at the mark, and on from there. The five lines that came in the dark are tied
// to five notes, each with the time it was written. The bells fade. The log stays.
import { withKit } from "./_motion.mjs";
import { LOOP, NIGHT, nightCss, stage } from "./_night.mjs";

export default {
  id: "13",
  css: `${nightCss("#s13")}
#s13 .bl { position: absolute; left: 684px; width: 170px; top: 692px; text-align: right; }
#s13 .read { position: absolute; left: ${NIGHT.LX}px; width: ${NIGHT.LW}px; top: ${NIGHT.LY + NIGHT.ROW}px; height: ${NIGHT.ROW * 5}px; background: color-mix(in oklab, var(--link) 24%, transparent); transform-origin: 50% 0; }
#s13 .over .keep { stroke: var(--ink); stroke-width: 3.2; stroke-linejoin: round; }`,
  html(ctx) {
    return `${ctx.fig(9, "LOCAL RUN")}
<div class="ttl" id="s13-ttl">The log is still there</div>
${stage(ctx, "s13", { ties: true, more: `<path class="lp" id="s13-lp" pathLength="100" d="${LOOP}" style="stroke-dashoffset:0"/>` })}
<div class="read" id="s13-read"></div>
<div class="say b bl" id="s13-bl">the bookmark</div>
<svg class="over" viewBox="0 0 1920 1080"><path class="keep" id="s13-keep" pathLength="100" d="M894 630H1645V886H894Z"/></svg>
<div class="clock" id="s13-ck"><b>04:37:29</b><span>UTC</span></div>
<div class="sm pace" id="s13-p">ONE LOOK, SLOWED DOWN</div>
<div class="sm fine" id="s13-f1">THAT LOOK TOOK 0.4 SECONDS. IT ALSO<br>NOTED THE AGENT AS STARTED AGAIN</div>
<div class="sm fine" id="s13-f2">CLAUDE CODE KEEPS ITS LOGS FOR 30 DAYS,<br>UNLESS YOU SAY OTHERWISE</div>`;
  },
  motion: withKit(function (tl, S, T, k, seg, el, H, G, $, $$, w) {
    const sq = $("#s13-sq"), read = $("#s13-read"), bmk = $("#s13-bmk"), five = [1, 2, 3, 4, 5], bells = five.map((i) => $("#s13-g" + i));
    const on = w("on") - 0.05, go = on + 0.5, tea = w("opens") - 0.35, log = w("bookmark") - 0.55, rd = w("reads") - 0.05, end = w("five") - 0.15, all = w("five");
    k.rise($("#s13-ttl"), S + 0.1, { y: 14, dur: 0.5 });
    H.to($("#s13-lp"), { opacity: 1 }, { opacity: 0 }, S + w("switch") - 0.1, 0.4, "none");
    // the row of the log that is being read: 0 at the mark, 5 at its end
    const row = (t) => H.thru(t, [[rd, 0.6], [end, 5]]);
    H.run((t) => {
      const here = t >= log, a = row(t), y0 = G.LY + G.ROW, y1 = y0 + G.ROW * a;
      const up = H.s01(t, on, on + 0.25), q = (x, y) => [(x - G.X0) / G.K, (y - G.Y0) / G.K];
      if (here) {
        const lit = H.s01(t, log, log + 0.25) * (1 - H.s01(t, all + 1.6, all + 2.2)), p = q(G.LX, y0), r = q(G.LX + G.LW, y1), m = q(G.LX + G.LW / 2, y0);
        H.look(sq, H.aim(m[0], m[1]), lit, [p[0], p[1], r[0], r[1]]);
        read.style.opacity = lit.toFixed(3);
        read.style.transform = "scaleY(" + (a / 5).toFixed(4) + ")";
        // after it, the lens goes on as in life
        if (t > all + 2.6) H.look(sq, 126 + 360 * (t - all - 2.6), H.s01(t, all + 2.6, all + 3));
      } else {
        read.style.opacity = 0;
        const turn = t < go ? 126 : 126 + (308.8 - 126) * H.l01(t, go, tea), past = 46 * H.s01(t, tea + 0.35, log);
        H.look(sq, turn + past, up * (1 - H.s01(t, tea + 0.25, tea + 0.5)));
      }
      sq.style.setProperty("--on", up);
      const down = H.s01(t, rd + 0.2, end + 0.25) * 5 * G.ROW;
      bmk.style.transform = "translateY(" + down.toFixed(1) + "px)";
      bells.forEach((b) => H.bell(b, t, []));
    });
    k.fade($("#s13-p"), S + go, 0.25);
    H.to($("#s13-p"), { opacity: 1 }, { opacity: 0 }, S + all + 1.6, 0.3, "none");
    k.rise($("#s13-bl"), S + w("bookmark") - 0.15, { y: 8, dur: 0.35 });
    H.to($("#s13-bl"), { opacity: 1 }, { opacity: 0 }, S + all - 0.25, 0.25, "none");
    // five lines, five notes, five times
    five.forEach((i) => {
      const at = S + all - 0.1 + (i - 1) * 0.24, r = $("#s13-nb-r" + i);
      k.draw([$("#s13-t" + i)], at, 0.3, 0);
      H.wipe([r.querySelector("i"), r.querySelector("b"), r.querySelector("span")], at + 0.2, 0.22, 0.06);
      tl.fromTo([$("#s13-log-r" + i + " i u"), r.querySelector("i u")], { scaleX: 0 }, { scaleX: 1, duration: 0.3, ease: "power2.out" }, S + w("own") - 0.1 + i * 0.07);
    });
    tl.set([$("#s13-log-r0 i u"), $("#s13-nb-r0 i u")], { scaleX: 0 }, S);
    k.counter(S + all + 0.1, "CHANGES NOTED", 8, 1.2);
    k.rise($("#s13-f1"), S + all + 0.9, { y: 8, dur: 0.4 });
    H.to($("#s13-f1"), { opacity: 1 }, { opacity: 0 }, S + w("gone") - 0.15, 0.25, "none");
    k.rise($("#s13-f2"), S + w("gone") + 0.15, { y: 8, dur: 0.4 });
    // a bell you miss is gone; a log is still there
    tl.fromTo(bells, { opacity: 0.85 }, { opacity: 0, duration: 0.4, ease: "none", stagger: 0.12 }, S + w("miss") - 0.05);
    k.draw([$("#s13-keep")], S + w("log", 1) - 0.1, 0.8, 0);
  }, NIGHT),
  sfx(ctx) {
    const a = ctx.word("five");
    return [{ name: "lock", at: ctx.word("on") - 0.08, vol: 0.28 }, { name: "tick", at: ctx.word("bookmark") - 0.05, vol: 0.2 }, ...[0, 1, 2, 3, 4].map((i) => ({ name: "tick", at: a + 0.1 + i * 0.24, vol: 0.16 })), { name: "pencil", at: ctx.word("log", 1) - 0.1, vol: 0.18 }];
  },
};
