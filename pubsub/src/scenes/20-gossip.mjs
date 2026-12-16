// 20 · Night. First the middle, close, the only light there is, with its pile. Then it goes dark, and
// as the camera backs away there is a village where it stood: 22 computers and no middle. One house
// has the news of the kettle; it tells its neighbours, they tell theirs, and the windows light up
// from house to house.

import { base } from "./_mount.mjs";
import { HOPS, HOUSES, MID } from "../../assets/plates/src/village-geo.mjs";
import { kettleArt } from "../../assets/plates/src/kettle-art.mjs";

const glows = HOUSES.map(([x, y, q], i) => `<circle class="gl" data-h="${HOPS[i]}" cx="${x}" cy="${(y - 30 * q).toFixed(1)}" r="${(150 * q).toFixed(0)}" fill="url(#s20-g)"/>`).join("");

export default {
  id: "20",
  css: `${base("#s20")}
#s20 .soft { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; -webkit-mask-image: linear-gradient(to bottom, transparent 188px, #000 208px, #000 810px, transparent 886px); mask-image: linear-gradient(to bottom, transparent 188px, #000 208px, #000 810px, transparent 886px); }
#s20 .plate-svg .lf { fill: var(--link); stroke: var(--link); }
#s20 .K-wires { opacity: .3; }
#s20 .K-spokes { opacity: .62; }
#s20 .lights { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
#s20 .tag { position: absolute; left: ${MID.x - 79}px; width: 158px; top: ${MID.y - MID.h + 20}px; text-align: center; font: 600 15px/1 "JetBrains Mono", monospace; letter-spacing: 3px; text-indent: 3px; color: var(--ink); white-space: nowrap; }
#s20 .mid { position: absolute; left: 560px; width: 800px; text-align: center; white-space: nowrap; }
#s20 .none { top: 432px; font: var(--display-w) 132px/1 var(--display); color: var(--ink); }
#s20 .gos { top: 432px; font: var(--display-w) 150px/1 var(--display); color: var(--link); }
#s20 .few { top: 604px; font: italic var(--serif-w) 27px/1.35 var(--serif); color: var(--ink2); }
#s20 .bub .sf { fill: var(--surface); }
`,
  html(ctx) {
    return `<svg class="lights" viewBox="0 0 1920 1080"><circle id="s20-big" cx="960" cy="548" r="700" fill="url(#s20-g)"/></svg>
<div class="win"><div class="soft"><div class="cam" id="s20-cam">
<svg class="lights" viewBox="0 0 1920 1080"><defs><radialGradient id="s20-g"><stop offset="0" style="stop-color:var(--link);stop-opacity:.46"/><stop offset=".4" style="stop-color:var(--link);stop-opacity:.16"/><stop offset="1" style="stop-color:var(--link);stop-opacity:0"/></radialGradient></defs>${glows}</svg>
<div class="pw">${ctx.plate("village")}</div><div class="tag" id="s20-tag">MIDDLE</div>
<svg class="over bub" id="s20-bub" viewBox="0 0 1920 1080"><path class="sf" d="M254 424H346Q352 424 352 430V496Q352 502 346 502H309L300 524L291 502H254Q248 502 248 496V430Q248 424 254 424Z"/>${kettleArt(296, 496, 0.42, { w: 2.2, dw: 1 })}</svg>
</div></div></div>
<div class="mid none" id="s20-none">no middle</div>
<div class="mid gos" id="s20-gos">gossip</div>
<div class="mid few" id="s20-few">about 6 neighbours each in gossipsub;<br>Ethereum&rsquo;s network runs on it, with 8</div>
${ctx.fig(16, "EXAMPLE, A NETWORK OF 22 COMPUTERS")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const K = (n) => $$(`.K-${n} path, .K-${n} rect, .K-${n} circle`);
    k.counter(S, "HELD IN THE MIDDLE", 0, 0.1);
    k.fade($(".fig"), S, 0.4);
    // close on the middle, the only light
    const cam = $("#s20-cam"), out = w("Some") - 0.05;
    tl.fromTo(cam, { scale: 2.0, y: 34, transformOrigin: "960px 512px" }, { scale: 1.9, y: 30, duration: out - S, ease: "none" }, S);
    tl.fromTo(cam, { scale: 1.9, y: 30 }, { scale: 1, y: 0, duration: 1.7, ease: "power2.inOut", immediateRender: false }, out);
    k.draw(K("mid"), S + 0.02, 0.6, 0.3);
    k.fade($("#s20-tag"), S + 0.35, 0.3);
    const pile = $$(".K-mid path.a");
    pile.forEach((p, i) => tl.fromTo(p, { opacity: 0 }, { opacity: 1, duration: 0.06, ease: "none" }, S + 0.75 + i * 0.12));
    k.counter(S + 0.75, "HELD IN THE MIDDLE", 1048501, 1.75);
    tl.fromTo($("#s20-big"), { opacity: 0 }, { opacity: 1, duration: 1.9, ease: "power1.inOut" }, S + 0.3);
    k.draw($$(".K-spokes path"), S + 0.7, 0.8, 0.6);
    // and it goes dark
    const d = w("no") - 0.24, off = [$(".K-mid"), $("#s20-tag"), $("#s20-big")];
    [[1, 0.3, 0.05], [0.3, 0.85, 0.07], [0.85, 0.12, 0.06], [0.12, 0.5, 0.06], [0.5, 0, 0.1]].reduce((t, [a, b, u]) => {
      tl.fromTo(off, { opacity: a }, { opacity: b, duration: u, ease: "none", immediateRender: false }, t);
      return t + u + 0.02;
    }, d);
    tl.fromTo($$(".K-spokes path"), { strokeDashoffset: 0 }, { strokeDashoffset: 101, duration: 0.4, ease: "power2.in", immediateRender: false }, d - 0.12);
    k.counter(d + 0.1, "HELD IN THE MIDDLE", 0, 0.3);
    // a village was there all along
    k.fade($(".K-sky"), out + 0.2, 0.8);
    tl.fromTo($$(".L-con path"), { strokeDashoffset: 100 }, { strokeDashoffset: 0, duration: 0.9, ease: "power1.inOut" }, out + 0.3);
    const hs = $$(".hs");
    hs.forEach((h, i) => tl.fromTo(h, { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "none" }, out + 0.35 + (i % 6) * 0.08 + i * 0.018));
    k.draw($$(".wr"), w("middle", 1) + 0.1, 0.7, 0.5);
    k.rise($("#s20-none"), w("no") - 0.02, { y: 18, dur: 0.4 });
    tl.fromTo($("#s20-none"), { opacity: 1 }, { opacity: 0, duration: 0.35, ease: "none", immediateRender: false }, w("computer") + 0.7);
    // one of them has the news
    const at = [w("computer"), w("neighbours"), w("theirs"), w("gossip"), w("gossip") + 0.24, w("gossip") + 0.48], run = 0.42;
    const known = [1, 5, 11, 13, 18, 22];
    k.pop($("#s20-bub"), at[0] - 0.02, { from: 0.4, dur: 0.45 });
    at.forEach((t, h) => {
      const from = h ? t - (h < 3 ? run : 0.24) : t;
      if (h) tl.fromTo($$(`.nw[data-h="${h - 1}"]`), { strokeDashoffset: 100 }, { strokeDashoffset: 0, duration: t - from + 0.04, ease: "power1.in" }, from);
      $$(`.hs[data-h="${h}"] .lit`).forEach((q, i) => tl.fromTo(q, { opacity: 0 }, { opacity: 1, duration: 0.14, ease: "power2.out" }, t + i * 0.03));
      $$(`.gl[data-h="${h}"]`).forEach((q, i) => tl.fromTo(q, { opacity: 0, scale: 0.6, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.5, ease: "power2.out" }, t + i * 0.03));
      k.counter(t, "COMPUTERS THAT KNOW", known[h], 0.2);
    });
    k.rise($("#s20-few"), w("computer") + 0.12, { y: 10, dur: 0.4 });
    k.rise($("#s20-gos"), w("like") - 0.06, { y: 22, dur: 0.5 });
    k.pulseMeter(at[0], 1.0);
  },
  sfx(ctx) {
    const w = ctx.word;
    return [
      { name: "lock", at: w("no") - 0.1, vol: 0.3 }, { name: "tick", at: w("computer"), vol: 0.24 }, { name: "tick", at: w("neighbours"), vol: 0.22 }, { name: "tick", at: w("theirs"), vol: 0.22 },
      { name: "bell", at: w("gossip"), vol: 0.22 },
    ];
  },
};
