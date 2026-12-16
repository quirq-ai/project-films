// 15 · The copy becomes your shell. Nothing moves: the same figure on the same base, with the same
// number. Only what it is running changes, and that is the whole frame: the tag turns over, and
// the hatching of runc gives way to the rings of sh. Then everything it has ever seen.

import { tagCss } from "./_mount.mjs";
import { termCss } from "./_term.mjs";
import { boothCss, booth } from "./_booth.mjs";

export default {
  id: "15",
  css: `${boothCss("#s15")}${tagCss("#s15")}${termCss("#s15", { font: 19, lh: 30, pad: 16, padX: 18 })}
#s15 .wl b s { text-decoration: none; position: relative; display: inline-block; }
#s15 .wl b s u { position: absolute; left: -6px; right: -6px; top: 26px; height: 4px; background: var(--link); transform-origin: 0 50%; }
#s15 .same { position: absolute; left: 1458px; display: flex; align-items: center; gap: 18px; font: var(--display-w) 46px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s15 .same svg { width: 30px; height: 30px; overflow: visible; } #s15 .same svg path { fill: none; stroke: var(--link); stroke-width: 3.4; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 100 110; }
#s15 .same.dif { color: var(--link); }
#s15 .exec { position: absolute; left: 1506px; top: 624px; font: 400 19px/1.3 "JetBrains Mono", monospace; color: var(--link); }
#s15 .term { left: 108px; top: 476px; width: 354px; box-shadow: none; border-width: 1.6px; }
#s15 .all { position: absolute; left: 108px; top: 404px; width: 354px; font: var(--display-w) 46px/1 var(--display); color: var(--ink); white-space: nowrap; text-align: right; }`,
  html(ctx) {
    const ok = (id) => `<svg viewBox="0 0 30 30"><path id="${id}" pathLength="100" d="M4,16L12,24L27,5"/></svg>`;
    return `${booth(ctx, "s15", { tags: [["t2", "runc:[2:INIT]"], ["t3", "sh", true]] })}
${ctx.fig(11, "SAME PROCESS, SAME NUMBER")}
<div class="hd" id="s15-hd">The copy becomes your shell</div>
<div class="wl l" id="s15-no" style="top:404px"><b><s>start the shell<u id="s15-nu"></u></s></b><i>no second process is made</i></div>
<div class="same" id="s15-a" style="top:410px">${ok("s15-ac")}same process</div>
<div class="same" id="s15-b" style="top:490px">${ok("s15-bc")}same number</div>
<div class="same dif" id="s15-c" style="top:570px"><svg viewBox="0 0 30 30"><path id="s15-cc" pathLength="100" d="M3,15H26M17,6L26,15L17,24"/></svg>another program</div>
<div class="exec" id="s15-x">exec: execve(2)</div>
<div class="all" id="s15-all">All it can list</div>
<div class="term" id="s15-t"><div class="body"><div class="ln"><span class="ps">/ # </span>ps</div><div class="ln">PID   USER     TIME  COMMAND</div><div class="ln" style="color:var(--link)">    1 root      0:00 sh</div><div class="ln">    8 root      0:00 ps</div></div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n), K = (key) => $(".K-" + key), g = (id) => document.getElementById(id);
    for (const key of ["old", "key-go", "view-pid", "view-net", "view-uts", "view-mnt", "view-ipc", "view-cgroup"]) k.fade(K(key), S, 0.01, 0, 0);
    const shut = $$("[class*='K-sh-']");
    tl.fromTo(shut, { opacity: 0.3 }, { opacity: 0.22, duration: 0.5, ease: "none" }, S);
    tl.fromTo([K("new"), K("rack"), K("key-keep")], { opacity: 0.4 }, { opacity: 0.22, duration: 0.8, ease: "none" }, S);
    tl.fromTo([K("cable"), K("plug")], { opacity: 1 }, { opacity: 0.35, duration: 0.8, ease: "none" }, S);
    for (const [key, s] of [["gate-l", -1], ["gate-r", 1]]) {
      const o = (s < 0 ? 242 : 1358) + " 648";
      tl.fromTo(K(key), { rotation: s * 84, svgOrigin: o, opacity: 1 }, { rotation: s * 84, svgOrigin: o, opacity: 0, duration: 0.7, ease: "none" }, S + 0.1);
    }
    k.rise($("#s15-hd"), w("odd") - 0.1, { y: 18, dur: 0.6 });
    // it does not start the shell
    k.rise($("#s15-no"), w("start") - 0.15, { y: 12, dur: 0.45 });
    k.strike([$("#s15-nu")], w("shell") - 0.1, 0.4, 0);
    // it turns into it: the tag turns over, the texture changes, nothing else does
    const at = w("into") - 0.1, t2 = $("#s15-t2"), t3 = $("#s15-t3");
    tl.fromTo(t2, { scaleY: 1 }, { scaleY: 0, duration: 0.22, ease: "power2.in", transformOrigin: "50% 50%" }, at);
    tl.fromTo(t3, { scaleY: 0 }, { scaleY: 1, duration: 0.4, ease: "back.out(2)", transformOrigin: "50% 50%" }, at + 0.22);
    tl.fromTo(K("runc"), { opacity: 1 }, { opacity: 0, duration: 0.5, ease: "none" }, at);
    k.fade(K("sh"), at + 0.15, 0.2);
    k.draw($$(".K-sh path"), at + 0.15, 0.45, 0.5, "power2.out");
    const body = K("body");
    tl.fromTo(body, { color: "var(--ink)" }, { color: "var(--link)", duration: 0.01 }, at + 0.35);
    if (g("reg-runc")) {
      tl.fromTo(g("reg-runc"), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, at);
      tl.fromTo(g("reg-sh"), { opacity: 0, scale: 0.6, transformOrigin: "100% 50%" }, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(2)", immediateRender: false }, at + 0.22);
    }
    k.counter(at, "MS SINCE ENTER", 98, 0.4);
    const row = (id, t) => { k.rise($("#s15-" + id), t - 0.15, { y: 10, dur: 0.4 }); tl.fromTo($("#s15-" + id + "c"), { strokeDashoffset: 101 }, { strokeDashoffset: 0, duration: 0.3, ease: "power2.out" }, t + 0.05); };
    row("a", w("process")); row("b", w("number")); row("c", w("different"));
    k.fade($("#s15-x"), w("program") + 0.1, 0.4);
    // everything it has ever seen
    const e = w("your", 1) - 0.1;
    tl.fromTo($("#s15-no"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, e);
    tl.fromTo(shut, { opacity: 0.22 }, { opacity: 1, duration: 0.7, ease: "none", immediateRender: false }, w("never") - 0.1);
    tl.fromTo([K("new"), K("rack"), K("key-keep")], { opacity: 0.22 }, { opacity: 0.8, duration: 0.7, ease: "none", immediateRender: false }, w("never") - 0.1);
    tl.fromTo([K("cable"), K("plug")], { opacity: 0.35 }, { opacity: 0, duration: 0.4, ease: "none", immediateRender: false }, e);
    k.rise($("#s15-all"), w("never") - 0.15, { y: 12, dur: 0.45 });
    k.rise($("#s15-t"), w("seen") - 0.1, { y: 14, dur: 0.5 });
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("shell") - 0.1, vol: 0.18 }, { name: "seal", at: ctx.word("into"), vol: 0.42 }, { name: "tick", at: ctx.word("process"), vol: 0.22 }, { name: "tick", at: ctx.word("number"), vol: 0.22 }, { name: "tick", at: ctx.word("different"), vol: 0.22 }];
  },
};
