// 13 · New files, fewer powers. Two things change inside the shuttered booth: the machine's shelf
// of files turns into the one you asked for, and of the 41 keys on the rack 27 go. Then the copy
// is ready, and two arms close in front of it.

import { on, BOOTH, tagCss } from "./_mount.mjs";
import { boothCss, booth, JAMB } from "./_booth.mjs";
import { GATE } from "../../assets/plates/src/booth-geo.mjs";

const gy = on(BOOTH, [0, GATE])[1];

export default {
  id: "13",
  css: `${boothCss("#s13")}${tagCss("#s13")}
#s13 .callouts path { stroke: var(--link); stroke-width: 2; }
#s13 .wl b.two { display: grid; } #s13 .wl b.two em { grid-area: 1 / 1; font-style: normal; }
#s13 .ls { display: inline-block; text-align: left; margin-top: 18px; font: 400 21px/1.5 "JetBrains Mono", monospace; color: var(--ink2); white-space: pre; }
#s13 .big { font: var(--display-w) 128px/1 var(--display); color: var(--ink); font-variant-numeric: tabular-nums; }
#s13 .caps { margin-top: 16px; font: 400 17px/1.44 "JetBrains Mono", monospace; color: var(--ink2); white-space: pre; }
#s13 .gatel { position: absolute; left: 1458px; top: ${gy - 34}px; white-space: nowrap; }`,
  html(ctx) {
    return `${booth(ctx, "s13", { tags: [["t2", "runc:[2:INIT]"]] })}
${ctx.fig(9, "NEW FILES, FEWER POWERS")}
<div class="hd" id="s13-hd">New files, fewer powers</div>
<svg class="callouts" viewBox="0 0 1920 1080"><path id="s13-p1" pathLength="100" d="M472,420H${JAMB.l + 6}"/><path id="s13-p2" pathLength="100" d="M1448,420H${JAMB.r - 6}"/><path id="s13-p3" pathLength="100" d="M1448,${gy}H${JAMB.r + 16}"/></svg>
<div class="wl l" id="s13-f" style="top:386px"><b class="two"><em id="s13-f0" data-layout-allow-overlap>the machine's files</em><em id="s13-f1" data-layout-allow-overlap>Alpine's files</em></b><span id="s13-fr">pivot_root</span><div class="ls" id="s13-ls">bin   dev   etc   home
lib   media mnt   opt
proc  root  run   sbin
srv   sys   tmp   usr
var</div></div>
<div class="wl r" id="s13-k" style="top:300px"><div class="big" id="s13-n" data-layout-allow-overlap>41</div><b>powers</b><span id="s13-kr">capabilities</span><div class="caps" id="s13-cs">chown         net_bind_service
dac_override  net_raw
fowner        setgid
fsetid        setuid
kill          setpcap
mknod         sys_chroot
setfcap       audit_write</div></div>
<div class="gatel" id="s13-g"><div class="wl r" style="position:static"><b>a gate</b><span>exec.fifo</span></div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n), K = (key) => $(".K-" + key);
    for (const key of ["new", "cable", "plug", "sh", "view-pid", "view-net", "view-uts", "view-mnt", "view-ipc", "view-cgroup"]) k.fade(K(key), S, 0.01, 0, 0);
    tl.fromTo($$("[class*='K-sh-']"), { opacity: 1 }, { opacity: 0.45, duration: 0.8, ease: "none" }, S + 0.1);
    k.rise($("#s13-hd"), S + 0.1, { y: 18, dur: 0.6 });
    // the shelf of files
    k.fade(K("old"), S + 0.05, 0.4);
    k.draw($$(".K-old path, .K-old rect, .K-old line"), S + 0.05, 0.6, 0.4);
    k.draw([$("#s13-p1")], S + 0.3, 0.4, 0);
    k.rise($("#s13-f"), S + 0.3, { y: 12, dur: 0.45 });
    k.fade($("#s13-f1"), S, 0.01, 0, 0); k.fade($("#s13-ls"), S, 0.01, 0, 0); k.fade($("#s13-fr"), S, 0.01, 0, 0);
    const t = w("ones") - 0.15;
    tl.fromTo(K("old"), { opacity: 1, y: 0 }, { opacity: 0, y: 46, duration: 0.4, ease: "power2.in", immediateRender: false }, t);
    tl.fromTo(K("new"), { opacity: 0, y: -46 }, { opacity: 1, y: 0, duration: 0.55, ease: "power3.out", immediateRender: false }, t + 0.2);
    tl.fromTo($("#s13-f0"), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, t);
    tl.fromTo($("#s13-f1"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", immediateRender: false }, t + 0.2);
    tl.fromTo($("#s13-fr"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", immediateRender: false }, t + 0.25);
    tl.fromTo($("#s13-ls"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none", immediateRender: false }, t + 0.4);
    k.counter(w("trades") - 0.1, "MS SINCE ENTER", 76, 0.6);
    // the rack of keys
    const r = w("gives") - 0.2;
    k.fade(K("rack"), r - 0.5, 0.4); k.fade(K("key-go"), r - 0.4, 0.4); k.fade(K("key-keep"), r - 0.4, 0.4);
    k.draw([$("#s13-p2")], r, 0.4, 0);
    k.rise($("#s13-k"), r, { y: 12, dur: 0.45 });
    const go = $$(".K-key-go path");
    tl.fromTo(go, { opacity: 1, y: 0 }, { opacity: 0, y: 34, duration: 0.45, ease: "power2.in", stagger: 0.02, immediateRender: false }, w("most") - 0.15);
    k.countUp($("#s13-n"), w("most") - 0.1, 0.9, 41, 14);
    k.counter(w("powers") - 0.1, "MS SINCE ENTER", 77, 0.4);
    k.fade($("#s13-cs"), w("powers") + 0.1, 0.5);
    // ready; and a gate
    const a = w("stops") - 0.1;
    for (const [key, s] of [["gate-l", -1], ["gate-r", 1]]) {
      const o = (s < 0 ? 242 : 1358) + " 648";
      k.fade(K(key), a, 0.12);
      tl.fromTo(K(key), { rotation: s * 84, svgOrigin: o }, { rotation: 0, svgOrigin: o, duration: 0.6, ease: "bounce.out" }, a);
    }
    tl.fromTo($("#s13-k"), { opacity: 1 }, { opacity: 0.4, duration: 0.5, ease: "none", immediateRender: false }, a);
    tl.fromTo($("#s13-f"), { opacity: 1 }, { opacity: 0.4, duration: 0.5, ease: "none", immediateRender: false }, a);
    k.draw([$("#s13-p3")], w("gate") - 0.1, 0.3, 0);
    k.rise($("#s13-g"), w("gate") - 0.1, { y: 12, dur: 0.45 });
  },
  sfx(ctx) {
    return [{ name: "page", at: ctx.word("ones") - 0.1, vol: 0.2 }, { name: "keys", at: ctx.word("most") - 0.15, vol: 0.22 }, { name: "lock", at: ctx.word("stops") + 0.15, vol: 0.4 }];
  },
};
