// 07 · docker only asks. The clock goes back to the key, and the process number goes with it:
// there is no process yet. Five stations on one wire; the first is the program you typed, and
// all it does is send a request along to the second.

import { keyedCss, tagCss } from "./_mount.mjs";
import { relayCss, relay, car, FULL } from "./_relay.mjs";

export default {
  id: "07",
  css: `${keyedCss("#s07")}${tagCss("#s07")}${relayCss("#s07")}
#s07 .typed { position: absolute; left: 120px; top: 198px; display: flex; align-items: center; gap: 26px; font: 400 34px/56px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); white-space: pre; }
#s07 .typed em { font-style: normal; color: var(--link); }
#s07 .key { display: inline-flex; align-items: center; justify-content: center; width: 132px; height: 54px; border: 2px solid var(--ink); border-bottom-width: 6px; border-radius: 11px; background: var(--surface); font: 500 22px/1 "JetBrains Mono", monospace; }`,
  html(ctx) {
    return `${relay(ctx, "s07", { labels: { 1: ["docker", "only asks"], 2: ["dockerd", "answers"], 3: ["", ""], 4: ["", ""], 5: ["", ""] }, cars: car("s07-car", { tag: "a request" }) })}
${ctx.fig(4, "DOCKER RUN, FROM THE KEY ON")}
<div class="typed" id="s07-typed"><span><em>$ </em>docker run -it alpine sh</span><span class="key" id="s07-key">Enter</span></div>
<div class="hd" id="s07-hd">docker only asks</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n), g = (id) => document.getElementById(id);
    const st = $("#s07-rel").dataset.st.split(",").map(Number);
    const strokes = (key) => $$(".K-" + key + " path, .K-" + key + " line, .K-" + key + " rect, .K-" + key + " circle").filter((e) => !e.classList.contains("solid"));
    tl.fromTo($("#s07-rel"), { x: 208 }, { x: 208, duration: 0.01 }, S);
    // back to the key: the clock runs to 0, and there is no process
    k.counter(S + 0.7, "MS SINCE ENTER", 0, 1.5);
    k.counter(w("asks") - 0.1, "MS SINCE ENTER", 8, 0.6);
    if (g("reg-num")) {
      tl.fromTo([g("reg-num"), g("reg-sh")], { opacity: 1 }, { opacity: 0, duration: 0.4, ease: "none", immediateRender: false }, S + 0.8);
      tl.fromTo(g("reg-none"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none", immediateRender: false }, S + 1.2);
    }
    k.drawPlate($(".plate-svg"), S, 4, { mainSpread: 0.2, detSpread: 0.25 });
    k.rise($("#s07-typed"), S + 0.15, { y: 16, dur: 0.5 });
    tl.fromTo($("#s07-key"), { y: 0, color: "var(--ink)" }, { y: 5, duration: 0.09, ease: "power2.out", immediateRender: false }, w("enter") - 0.02);
    tl.fromTo($("#s07-key"), { y: 5 }, { y: 0, duration: 0.25, ease: "power2.out", immediateRender: false }, w("enter") + 0.16);
    // the first of five
    const ink = (key, at, d, sp) => { k.fade($(".K-" + key), at, 0.25); k.draw(strokes(key), at, d, sp); };
    ink("s1", S + 0.2, 0.7, 1.0);
    k.rise($("#s07-l1 b"), w("docker") - 0.1, { y: 14, dur: 0.5 });
    k.pop($("#s07-n1"), w("first") - 0.05, { from: 0.4 });
    for (const [i, key] of [[2, "s2"], [3, "s3"], [4, "s4"], [5, "s5"]]) {
      const at = w("five") + (i - 2) * 0.24, t0 = S + 0.5 + (i - 2) * 0.22;
      k.fade($(".K-" + key), t0, 0.4, 0, 0.1);
      k.draw(strokes(key), t0, 1.0, 0.8);
      tl.fromTo($(".K-" + key), { opacity: 0.1 }, { opacity: 0.34, duration: 0.3, ease: "none", immediateRender: false }, at);
      k.pop($("#s07-n" + i), at + 0.1, { from: 0.4 });
    }
    k.fade($(".K-lever"), w("five") + 0.3, 0.3, 0, 0.3); k.fade($(".K-piece"), w("five") + 0.8, 0.3, 0, 0.3); k.fade($(".K-rays"), S, 0.01, 0, 0);
    // it only asks
    tl.fromTo($("#s07-typed"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, w("only") - 0.35);
    k.rise($("#s07-hd"), w("only") - 0.1, { y: 18, dur: 0.6 });
    k.rise($("#s07-r1"), w("asks") - 0.1, { y: 8, dur: 0.5 });
    const c = $("#s07-car");
    k.fade(c, w("it") - 0.05, 0.35);
    tl.fromTo(c, { x: st[0] }, { x: st[0], duration: 0.01 }, S);
    tl.fromTo(c, { x: st[0] }, { x: st[1], duration: 1.7, ease: "power2.inOut", immediateRender: false }, w("asks") + 0.15);
    // and the second answers
    tl.fromTo($(".K-s2"), { opacity: 0.34 }, { opacity: 1, duration: 0.5, ease: "none", immediateRender: false }, w("answers") - 0.1);
    tl.fromTo($(".K-s1"), { opacity: 1 }, { opacity: 0.45, duration: 0.6, ease: "none", immediateRender: false }, w("answers") - 0.1);
    k.rise($("#s07-b2"), w("dockerd") - 0.15, { y: 14, dur: 0.5 });
    k.rise($("#s07-r2"), w("dockerd") + 0.15, { y: 8, dur: 0.5 });
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("enter") - 0.02, vol: 0.42 }, { name: "tick", at: ctx.word("first") - 0.05, vol: 0.24 }, { name: "whoosh", at: ctx.word("asks") + 0.2, vol: 0.1 }, { name: "seal", at: ctx.word("dockerd") - 0.1, vol: 0.24 }];
  },
};
