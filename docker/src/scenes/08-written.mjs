// 08 · Written down, not running. The camera moves on to dockerd. The request arrives on the wire,
// and a page of its register is filled in, word by word; the last line of the page is empty,
// because creating a container starts nothing.

import { keyedCss, tagCss } from "./_mount.mjs";
import { relayCss, relay, car } from "./_relay.mjs";
import { sheetCss, pageCss, page } from "./_page.mjs";

export default {
  id: "08",
  css: `${keyedCss("#s08")}${tagCss("#s08")}${relayCss("#s08")}${sheetCss("#s08")}${pageCss("#s08")}`,
  html(ctx) {
    return `${relay(ctx, "s08", { labels: { 1: ["docker", ""], 2: ["dockerd", "writes it down"] }, cars: car("s08-car", { tag: "create" }) })}
${ctx.fig(5, "CREATED IS NOT RUNNING")}
<div class="hd" id="s08-hd">Written down, not running</div>
${page("s08", "POST /v1.48/containers/create", "201 Created")}
<div class="src" id="s08-src">LOCAL RUN · docker create, asked alone: status created, pid 0</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const st = $("#s08-rel").dataset.st.split(",").map(Number), X0 = 400 - st[1];
    tl.fromTo($("#s08-rel"), { x: 208 }, { x: X0, duration: 1.1, ease: "power3.inOut" }, S);
    for (const key of ["s3", "lever", "s4", "s5", "piece"]) tl.fromTo($(".K-" + key), { opacity: 0.3 }, { opacity: 0, duration: 0.6, ease: "none" }, S);
    k.fade($(".K-rays"), S, 0.01, 0, 0);
    tl.fromTo($(".K-s1"), { opacity: 0.45 }, { opacity: 0.3, duration: 0.6, ease: "none" }, S);
    tl.fromTo($("#s08-l1"), { opacity: 1 }, { opacity: 0, duration: 0.5, ease: "none" }, S + 0.1);
    k.rise($("#s08-hd"), S + 0.15, { y: 18, dur: 0.6 });
    const c = $("#s08-car");
    tl.fromTo(c, { x: st[0] - 260 }, { x: st[1], duration: 1.7, ease: "power2.inOut" }, S + 0.4);
    // the page
    tl.fromTo($("#s08-pg"), { opacity: 0, y: 40, rotate: 0.6 }, { opacity: 1, y: 0, rotate: 0, duration: 0.8, ease: "expo.out" }, S + 0.3);
    k.fade($("#s08-top"), w("create") - 0.1, 0.25);
    k.rise($("#s08-v0"), w("id") - 0.1, { y: 12, dur: 0.45 });
    k.rise($("#s08-v1"), w("folder") - 0.1, { y: 12, dur: 0.45 });
    k.rise($("#s08-v2"), w("writes") - 0.05, { y: 12, dur: 0.45 });
    k.fade($("#s08-ok"), w("down") - 0.05, 0.3);
    k.counter(w("down") - 0.2, "MS SINCE ENTER", 34, 0.7);
    k.rise($("#s08-v3"), w("nothing") - 0.1, { y: 12, dur: 0.45 });
    k.rise($("#s08-src"), w("writes") + 0.1, { y: 8, dur: 0.5 });
    const g = document.getElementById("reg-none");
    if (g) { tl.fromTo(g, { scale: 1, transformOrigin: "100% 50%" }, { scale: 1.16, duration: 0.35, ease: "power2.out", immediateRender: false }, w("nothing")); tl.fromTo(g, { scale: 1.16 }, { scale: 1, duration: 0.6, ease: "power2.inOut", immediateRender: false }, w("running") + 0.3); }
  },
  sfx(ctx) {
    return [{ name: "keys", at: ctx.word("id") - 0.1, vol: 0.2 }, { name: "keys", at: ctx.word("folder") - 0.1, vol: 0.2 }, { name: "seal", at: ctx.word("down") - 0.05, vol: 0.28 }, { name: "tick", at: ctx.word("nothing") - 0.05, vol: 0.22 }];
  },
};
