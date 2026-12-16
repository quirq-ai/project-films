// 09 · A list of what it may see. dockerd writes the list that everything after it follows: the
// container's own config.json from the lab, cut, with each part named as the voice names it. Then
// the page folds into the carrier and goes on to containerd.

import { keyedCss, tagCss } from "./_mount.mjs";
import { relayCss, relay, car } from "./_relay.mjs";
import { sheetCss, pageCss, page } from "./_page.mjs";

export default {
  id: "09",
  css: `${keyedCss("#s09")}${tagCss("#s09")}${relayCss("#s09")}${sheetCss("#s09")}${pageCss("#s09")}
#s09 #s09o-top { position: relative; } #s09 #s09o-top .two { position: absolute; left: 0; top: 0; white-space: nowrap; }
#s09 .list .top b { font-weight: 600; color: var(--ink); }
#s09 .row { position: relative; display: flex; align-items: center; border-bottom: 1.5px solid var(--line); height: 100px; }
#s09 .row.big { height: 164px; border-bottom: 0; }
#s09 .row .k { width: 340px; padding-left: 34px; box-sizing: border-box; font: var(--display-w) 46px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s09 .row .v { font: 400 23px/34px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink2); white-space: pre; }
#s09 .row .v b { font-weight: 600; color: var(--link); }
#s09 .not { position: absolute; left: 1010px; top: 452px; width: 720px; }
#s09 .not b { display: block; font: var(--display-w) 62px/1.04 var(--display); color: var(--ink); }
#s09 .not i { display: block; margin-top: 20px; font: italic var(--serif-w) 31px/1.3 var(--serif); color: var(--ink2); }`,
  html(ctx) {
    return `${relay(ctx, "s09", { labels: { 2: ["dockerd", "writes the list"], 3: ["containerd", "gets the list"] }, next: ["s3"], cars: car("s09-c1", { tag: "start" }) + car("s09-c2", { tag: "the list" }) })}
${ctx.fig(6, "THE LIST")}
<div class="hd" id="s09-hd">A list of what it may see</div>
${page("s09o", `<span id="s09o-a" data-layout-allow-overlap>POST /v1.48/containers/create</span><span class="two" id="s09o-b" data-layout-allow-overlap data-layout-allow-overflow>POST /v1.48/containers/0beb89ee8392.../start</span>`, "201 Created")}
<div class="pg list" id="s09-pg"><div class="top"><b>config.json</b><span>4,083 bytes</span></div>
<div class="row" id="s09-w1"><div class="k">The program</div><div class="v">"args": [<b>"sh"</b>]</div></div>
<div class="row" id="s09-w2"><div class="k">Its files</div><div class="v">"root": {"path": <b>".../0beb89ee8392..."</b>}</div></div>
<div class="row big" id="s09-w3"><div class="k">What it may see</div><div class="v">"namespaces": [{"type": <b>"mount"</b>}, {"type": <b>"network"</b>},
  {"type": <b>"uts"</b>}, {"type": <b>"pid"</b>},
  {"type": <b>"ipc"</b>}, {"type": <b>"cgroup"</b>}]</div></div></div>
<div class="src" id="s09-src">LOCAL RUN · the list this shell was started from, cut with "..."</div>
<div class="not" id="s09-not"><b>The third program</b><i>Since Engine 29.8, dockerd carries containerd inside itself if none is installed.</i></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const st = $("#s09-rel").dataset.st.split(",").map(Number), X0 = 400 - st[1];
    tl.fromTo($("#s09-rel"), { x: X0 }, { x: X0, duration: 0.01 }, S);
    for (const key of ["lever", "s4", "s5", "piece", "rays"]) k.fade($(".K-" + key), S, 0.01, 0, 0);
    tl.fromTo($(".K-s1"), { opacity: 0.3 }, { opacity: 0.3, duration: 0.01 }, S);
    k.fade($(".K-s3"), S, 0.01, 0, 0);
    tl.fromTo($("#s09-l3"), { opacity: 0 }, { opacity: 0, duration: 0.01 }, S);
    k.rise($("#s09-hd"), S + 0.1, { y: 18, dur: 0.6 });
    const c = $("#s09-c1"), d = $("#s09-c2");
    tl.fromTo(c, { x: st[0] - 260 }, { x: st[1], duration: 1.4, ease: "power2.inOut" }, S + 0.25);
    k.counter(w("start") - 0.1, "MS SINCE ENTER", 37, 0.5);
    // the list is written
    const p = $("#s09-pg");
    const o = $("#s09o-pg"), t = w("writes") - 0.35;
    k.fade($("#s09o-b"), S, 0.01, 0, 0);
    tl.fromTo([$("#s09o-a"), $("#s09o-ok")], { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, w("request") - 0.1);
    tl.fromTo($("#s09o-b"), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none", immediateRender: false }, w("request") + 0.1);
    tl.fromTo(o, { opacity: 1, y: 0, rotate: 0 }, { opacity: 0, y: -26, rotate: 0.5, duration: 0.4, ease: "power2.in", immediateRender: false }, t);
    tl.fromTo(p, { opacity: 0, y: 40, rotate: -0.6 }, { opacity: 1, y: 0, rotate: 0, duration: 0.7, ease: "expo.out" }, t + 0.2);
    k.rise($$("#s09-w1 > div"), w("program") - 0.1, { y: 12, dur: 0.45 });
    k.rise($$("#s09-w2 > div"), w("files") - 0.1, { y: 12, dur: 0.45 });
    k.rise($$("#s09-w3 > div"), w("much") - 0.1, { y: 12, dur: 0.45 });
    k.rise($("#s09-src"), w("program") + 0.1, { y: 8, dur: 0.5 });
    // and goes on
    const at = w("list", 1) - 0.25;
    tl.fromTo($("#s09-src"), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, at);
    tl.fromTo(p, { x: 0, y: 0, scale: 1 }, { x: 400 - 1227, y: 360 - 544, scale: 0.05, duration: 0.75, ease: "power3.inOut", immediateRender: false }, at);
    tl.fromTo(p, { opacity: 1 }, { opacity: 0, duration: 0.15, ease: "none", immediateRender: false }, at + 0.62);
    tl.fromTo(c, { opacity: 1 }, { opacity: 0, duration: 0.12, ease: "none", immediateRender: false }, at + 0.5);
    tl.fromTo(d, { x: st[1], opacity: 0 }, { x: st[1], opacity: 1, duration: 0.12, ease: "none" }, at + 0.5);
    tl.fromTo(d, { x: st[1] }, { x: st[2], duration: 1.1, ease: "power2.inOut", immediateRender: false }, at + 0.75);
    k.fade($("#s09-gh"), at + 0.1, 0.35, 0, 0.16);
    const s3 = $$(".K-s3 path, .K-s3 rect, .K-s3 circle");
    k.fade($(".K-s3"), at + 0.35, 0.4);
    k.draw(s3, at + 0.35, 0.6, 0.7);
    k.rise($("#s09-l3"), w("containerd") - 0.1, { y: 14, dur: 0.5 });
    k.counter(w("containerd") - 0.1, "MS SINCE ENTER", 43, 0.6);
    tl.fromTo($(".K-s2"), { opacity: 1 }, { opacity: 0.45, duration: 0.6, ease: "none", immediateRender: false }, w("containerd") - 0.1);
    k.rise($("#s09-not"), w("goes") + 0.1, { y: 14, dur: 0.6 });
  },
  sfx(ctx) {
    return [{ name: "keys", at: ctx.word("program") - 0.1, vol: 0.2 }, { name: "keys", at: ctx.word("files") - 0.1, vol: 0.2 }, { name: "keys", at: ctx.word("much") - 0.1, vol: 0.22 }, { name: "page", at: ctx.word("list", 1) - 0.2, vol: 0.22 }, { name: "seal", at: ctx.word("containerd") + 0.1, vol: 0.22 }];
  },
};
