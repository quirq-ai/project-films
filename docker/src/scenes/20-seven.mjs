// 20 · Exit seven goes back up the line. The same sheet. The shell ends and its booth empties; the
// helper, which was waiting for exactly this, sends the 7 along the wire the way the request
// came, station by station, to the prompt it all started from.

import { keyedCss, tagCss } from "./_mount.mjs";
import { relayCss, relay, car, FULL, sx } from "./_relay.mjs";

export default {
  id: "20",
  css: `${keyedCss("#s20")}${tagCss("#s20")}${relayCss("#s20")}
#s20 .plate-relay .K-home, #s20 .plate-relay .K-mine { display: inline; } #s20 .plate-relay .K-mine { color: var(--link); }
#s20 .typed { position: absolute; left: 120px; top: 198px; font: 400 38px/56px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); white-space: pre; }
#s20 .typed em { font-style: normal; color: var(--link); }
#s20 .back { position: absolute; left: 120px; top: 198px; display: flex; align-items: center; gap: 40px; font: 400 38px/56px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); white-space: pre; }
#s20 .back em { font-style: normal; color: var(--link); } #s20 .back b { font: var(--display-w) 84px/56px var(--display); color: var(--link); }
#s20 .hd { left: auto; right: 112px; top: 198px; font-size: 54px; }`,
  html(ctx) {
    return `${relay(ctx, "s20", { labels: { 1: ["docker", "gives it to your prompt"], 2: ["dockerd", "passes it on"], 3: ["containerd", "passes it on"], 4: ["the helper", "gets the 7"] }, cars: car("s20-car", { inside: "7", tag: '{"StatusCode":7}' }) })}
${ctx.fig(15, "THE WAY BACK")}
<div class="typed" id="s20-typed"><em>/ # </em><span id="s20-c" data-text="exit 7">exit 7</span></div>
<div class="back" id="s20-back"><span><em>$ </em><span id="s20-e" data-text="echo $?">echo $?</span></span><b id="s20-7">7</b></div>
<div class="hd" id="s20-hd">No computer shuts down</div>
<div class="lb" id="s20-me" style="left:${FULL + sx(5)}px;top:800px"><b style="color:var(--link)">your shell</b><i id="s20-i0" data-layout-allow-overlap>92942, sh</i></div>
<div class="lb" id="s20-me2" style="left:${FULL + sx(5)}px;top:800px"><b>ended</b><i>after 23 ms</i></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n), K = (key) => $(".K-" + key), g = (id) => document.getElementById(id);
    const st = $("#s20-rel").dataset.st.split(",").map(Number);
    tl.fromTo($("#s20-rel"), { x: 208 }, { x: 208, duration: 0.01 }, S);
    for (const key of ["s5", "piece"]) k.fade(K(key), S, 0.01, 0, 0);
    const dim = [[K("s1"), $("#s20-l1")], [K("s2"), $("#s20-l2")], [K("s3"), K("lever"), $("#s20-l3")]];
    dim.forEach((a) => tl.fromTo(a, { opacity: 0.35 }, { opacity: 0.35, duration: 0.01 }, S));
    for (const i of [1, 2, 3, 4]) k.fade($("#s20-r" + i), S, 0.01, 0, 0);
    tl.fromTo(K("rays"), { opacity: 1 }, { opacity: 0.35, duration: 0.8, ease: "none" }, S);
    // exit 7
    k.fade($("#s20-typed"), S + 0.1, 0.3);
    k.typeOn($("#s20-c"), w("exit") - 0.1, 0.55);
    k.counter(S + 0.5, "MS SINCE EXIT", 0, 0.2);
    k.rise($("#s20-hd"), w("computer") - 0.25, { y: 16, dur: 0.6 });
    k.pulseMeter(w("no") - 0.1, 2.2);
    // one process ends
    const e = w("ends") - 0.1;
    k.counter(e, "MS SINCE EXIT", 23, 0.5);
    tl.fromTo(K("mine"), { opacity: 1, y: 0 }, { opacity: 0, y: 30, duration: 0.55, ease: "power2.in" }, e);
    tl.fromTo(K("home"), { opacity: 1 }, { opacity: 0.3, duration: 0.6, ease: "none" }, e + 0.35);
    tl.fromTo($("#s20-me"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none" }, e);
    k.fade($("#s20-me2"), e + 0.3, 0.35);
    if (g("reg-sh")) {
      tl.fromTo(g("reg-sh"), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, e);
      tl.fromTo(g("reg-end"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", immediateRender: false }, e + 0.2);
    }
    // the 7 goes back the way the request came
    const c = $("#s20-car"), t0 = w("helper") - 0.05;
    tl.fromTo(c, { x: st[4], opacity: 0 }, { x: st[4], opacity: 1, duration: 0.15, ease: "none" }, t0 - 0.35);
    tl.fromTo($("#s20-car-tag"), { opacity: 0 }, { opacity: 0, duration: 0.01 }, S);
    const hop = (i, t, d) => tl.fromTo(c, { x: st[i + 1] }, { x: st[i], duration: d, ease: "power1.inOut", immediateRender: false }, t);
    const t1 = w("passes") + 0.15, d = (w("prompt") - t1 - 0.1) / 3;
    hop(3, t0 - 0.15, 0.55); hop(2, t1, d); hop(1, t1 + d, d); hop(0, t1 + 2 * d, d);
    tl.fromTo(K("rays"), { opacity: 0.35 }, { opacity: 1, duration: 0.3, ease: "none", immediateRender: false }, t0 + 0.3);
    k.fade($("#s20-r4"), t0 + 0.3, 0.3);
    [2, 1, 0].forEach((i, n) => {
      const t = t1 + d * (n + 1) - 0.25;
      tl.fromTo(dim[i], { opacity: 0.35 }, { opacity: 1, duration: 0.35, ease: "none", immediateRender: false }, t);
      tl.fromTo($("#s20-r" + (i + 1)), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", immediateRender: false }, t);
    });
    tl.fromTo($("#s20-car-tag"), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none", immediateRender: false }, t1 + 2 * d - 0.05);
    k.counter(t1 + 2 * d, "MS SINCE EXIT", 82, d);
    // to your own prompt
    const p = w("own") - 0.15;
    tl.fromTo($("#s20-typed"), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, p - 0.1);
    k.fade($("#s20-back"), p + 0.1, 0.15);
    k.typeOn($("#s20-e"), p + 0.15, 0.3);
    k.pop($("#s20-7"), w("prompt") + 0.2, { from: 0.5 });
  },
  sfx(ctx) {
    return [{ name: "keys", at: ctx.word("exit") - 0.1, vol: 0.3 }, { name: "lock", at: ctx.word("ends") - 0.05, vol: 0.3 }, { name: "tick", at: ctx.word("seven", 1), vol: 0.26 }, { name: "tick", at: ctx.word("up"), vol: 0.26 }, { name: "tick", at: ctx.word("line"), vol: 0.26 }, { name: "seal", at: ctx.word("prompt") + 0.2, vol: 0.34 }];
  },
};
