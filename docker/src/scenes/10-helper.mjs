// 10 · A helper that stays. containerd pulls one lever for this container, and one small helper
// steps out with its lantern. The helper calls the fifth program, and the relay has reached the
// one that does the work.

import { keyedCss, tagCss } from "./_mount.mjs";
import { relayCss, relay, car, sx } from "./_relay.mjs";

export default {
  id: "10",
  css: `${keyedCss("#s10")}${tagCss("#s10")}${relayCss("#s10")}
#s10 .side { position: absolute; left: 1218px; width: 590px; }
#s10 .side b { display: block; font: var(--display-w) 58px/1.04 var(--display); color: var(--ink); white-space: nowrap; }
#s10 .side.one { left: 1010px; top: 366px; } #s10 .side.exc { left: 1010px; top: 536px; width: 720px; } #s10 .side.exc i { margin: 0; font-size: 31px; } /* 09 leaves it at this place */
 #s10 .side.one i { color: var(--link); font-size: 34px; }
#s10 .side .real { display: block; margin-top: 12px; font-size: 21px; color: var(--link); }
#s10 .side i { display: block; margin-top: 14px; font: italic var(--serif-w) 30px/1.3 var(--serif); color: var(--ink2); }`,
  html(ctx) {
    return `${relay(ctx, "s10", { labels: { 3: ["containerd", "looks after every container"], 4: ["the helper", "containerd-shim"], 5: ["runc", "the fifth program"] }, next: ["s4", "s5"], cars: car("s10-car", { tag: "the list" }) })}
${ctx.fig(7, "ONE HELPER FOR EACH CONTAINER")}
<div class="hd" id="s10-hd">A helper that stays</div>
<div class="side one" id="s10-0"><b>One lever for each container</b><i>the blue one is yours</i></div>
<div class="side exc" id="s10-x"><i>Since Engine 29.8, dockerd carries containerd inside itself if none is installed.</i></div>
<div class="side" style="top:372px" id="s10-a"><b>One for each container</b><span class="real">containerd-shim-runc-v2</span><i>Here before your shell,<br>and gone just after it.</i></div>
<div class="side" style="top:604px" id="s10-b"><b>Then it calls <span id="s10-bn">runc</span></b><span class="real" id="s10-br">runc create</span><i id="s10-bi">The one that will hide the rest.</i></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const st = $("#s10-rel").dataset.st.split(",").map(Number), X0 = 400 - st[1], X1 = 330 - st[2];
    const strokes = (key) => $$(".K-" + key + " path, .K-" + key + " line, .K-" + key + " rect, .K-" + key + " circle").filter((e) => !e.classList.contains("solid"));
    const XM = 800 - st[2]; // containerd on its own first, then room for the two that follow
    tl.fromTo($("#s10-rel"), { x: X0 }, { x: XM, duration: 1.2, ease: "power3.inOut" }, S);
    tl.fromTo($("#s10-rel"), { x: XM }, { x: X1, duration: 1.3, ease: "power3.inOut", immediateRender: false }, w("so") - 0.2);
    for (const key of ["s1", "s2"]) tl.fromTo($(".K-" + key), { opacity: 0.4 }, { opacity: 0.16, duration: 0.7, ease: "none" }, S);
    k.rise($("#s10-hd"), S + 0.15, { y: 18, dur: 0.6 });
    // one lever, one container
    k.rise($("#s10-0"), S + 0.2, { y: 14, dur: 0.5 });
    k.fade($("#s10-x"), S, 0.01);
    tl.fromTo([$("#s10-0"), $("#s10-x")], { opacity: 1, x: 0 }, { opacity: 0, x: -120, duration: 0.45, ease: "power2.in", immediateRender: false }, w("so") - 0.2);
    tl.fromTo($(".K-lever"), { opacity: 0.4, rotation: 14, svgOrigin: "831 625" }, { opacity: 1, rotation: 0, duration: 0.5, ease: "back.out(1.6)", svgOrigin: "831 625" }, w("yours") - 0.15);
    const c = $("#s10-car");
    tl.fromTo(c, { x: st[2] }, { x: st[2], duration: 0.01 }, S);
    tl.fromTo(c, { x: st[2] }, { x: st[3], duration: 1.1, ease: "power2.inOut", immediateRender: false }, w("yours") + 0.05);
    // the helper, and runc after it: in pencil until each is named
    k.fade($("#s10-gh"), w("so"), 0.6, 0, 0.16);
    k.fade($(".K-s4"), w("yours") + 0.1, 0.3);
    k.draw(strokes("s4"), w("yours") + 0.1, 0.6, 0.7);
    k.counter(w("helper") - 0.1, "MS SINCE ENTER", 45, 0.4);
    k.fade($(".K-rays"), w("helper") - 0.1, 0.2);
    k.draw(strokes("rays"), w("helper") - 0.1, 0.3, 0.3, "power2.out");
    k.rise($("#s10-l4"), w("helper") - 0.15, { y: 14, dur: 0.5 });
    k.rise($("#s10-a"), w("yours") + 0.25, { y: 16, dur: 0.6 });
    tl.fromTo($(".K-s3"), { opacity: 1 }, { opacity: 0.45, duration: 0.6, ease: "none", immediateRender: false }, w("stay") - 0.1);
    tl.fromTo($(".K-rays"), { opacity: 1 }, { opacity: 0.45, duration: 0.5, ease: "sine.inOut", immediateRender: false }, w("until"));
    tl.fromTo($(".K-rays"), { opacity: 0.45 }, { opacity: 1, duration: 0.5, ease: "sine.inOut", immediateRender: false }, w("until") + 0.5);
    // the fifth
    tl.fromTo(c, { x: st[3] }, { x: st[4], duration: 1.2, ease: "power2.inOut", immediateRender: false }, w("calls") - 0.1);
    k.fade($(".K-s5"), w("calls") + 0.1, 0.3);
    k.draw(strokes("s5"), w("calls") + 0.1, 0.7, 0.7);
    k.fade($(".K-piece"), S, 0.01, 0, 0);
    k.rise($("#s10-l5"), w("fifth") - 0.1, { y: 14, dur: 0.5 });
    tl.fromTo($("#s10-b5"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, w("runc") - 0.1);
    k.rise($("#s10-b"), w("calls") - 0.1, { y: 16, dur: 0.6 });
    k.fade($("#s10-bi"), w("fifth") + 0.1, 0.4);
    k.fade([$("#s10-bn"), $("#s10-br")], w("runc") - 0.08, 0.2);
    k.counter(w("runc") - 0.1, "MS SINCE ENTER", 48, 0.4);
  },
  sfx(ctx) {
    return [{ name: "lock", at: ctx.word("yours") - 0.1, vol: 0.28 }, { name: "seal", at: ctx.word("helper") - 0.05, vol: 0.24 }, { name: "tick", at: ctx.word("fifth") - 0.05, vol: 0.24 }, { name: "seal", at: ctx.word("runc") - 0.05, vol: 0.24 }];
  },
};
