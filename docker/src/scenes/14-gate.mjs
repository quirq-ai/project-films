// 14 · Waiting at the gate. Its network window is shut and there is nothing behind it. A cable
// comes in from dockerd's side and becomes eth0, and only then do both arms lift.

import { on, BOOTH, tagCss } from "./_mount.mjs";
import { boothCss, booth, win, JAMB } from "./_booth.mjs";
import { GATE } from "../../assets/plates/src/booth-geo.mjs";

const gy = on(BOOTH, [0, GATE])[1], N = win("net"), cy = on(BOOTH, [0, 636])[1];

export default {
  id: "14",
  css: `${boothCss("#s14")}${tagCss("#s14")}
#s14 .callouts path { stroke: var(--link); stroke-width: 2; }
#s14 .wl b.two { display: grid; } #s14 .wl b.two em { grid-area: 1 / 1; font-style: normal; }
#s14 .plate-booth .K-cable { stroke-width: 4.6; }`,
  html(ctx) {
    return `${booth(ctx, "s14", { tags: [["t2", "runc:[2:INIT]"]] })}
${ctx.fig(10, "A CABLE, AND THEN THE WORD")}
<div class="hd" id="s14-hd">Waiting at the gate</div>
<svg class="callouts" viewBox="0 0 1920 1080"><path id="s14-p1" pathLength="100" d="${N.line.replace(/,\d+H/, (m) => "," + (N.y - 10) + "H")}"/><path id="s14-p3" pathLength="100" d="M1448,${gy}H${JAMB.r + 16}"/></svg>
<div class="wl l" id="s14-n" style="top:${N.y - 44}px"><b class="two"><em id="s14-n0" data-layout-allow-overlap>network: empty</em><em id="s14-n1" data-layout-allow-overlap>network: eth0</em></b><span>network namespace</span></div>
<div class="wl l" id="s14-d" style="top:${cy + 26}px"><b>dockerd plugs it in</b><span>veth pair: vethfa07218, eth0</span></div>
<div class="wl r" id="s14-g" style="top:${gy - 34}px"><b class="two"><em id="s14-g0" data-layout-allow-overlap>still shut</em><em id="s14-g1" data-layout-allow-overlap>go</em></b><span class="two" style="display:grid"><em id="s14-h0" style="grid-area:1/1;font-style:normal" data-layout-allow-overlap>exec.fifo</em><em id="s14-h1" style="grid-area:1/1;font-style:normal" data-layout-allow-overlap>runc start</em></span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n), K = (key) => $(".K-" + key);
    for (const key of ["old", "key-go", "sh", "view-pid", "view-net", "view-uts", "view-mnt", "view-ipc", "view-cgroup"]) k.fade(K(key), S, 0.01, 0, 0);
    for (const x of ["pid", "uts", "mnt", "ipc", "cgroup"]) tl.fromTo(K("sh-" + x), { opacity: 0.45 }, { opacity: 0.3, duration: 0.4, ease: "none" }, S);
    tl.fromTo(K("sh-net"), { opacity: 0.45 }, { opacity: 1, duration: 0.4, ease: "none" }, w("network") - 0.2);
    tl.fromTo([K("new"), K("rack"), K("key-keep")], { opacity: 1 }, { opacity: 0.4, duration: 0.6, ease: "none" }, S);
    k.rise($("#s14-hd"), S + 0.1, { y: 18, dur: 0.6 });
    k.draw([$("#s14-p3")], S, 0.01, 0);
    k.fade($("#s14-g"), S, 0.2);
    k.fade($("#s14-g1"), S, 0.01, 0, 0); k.fade($("#s14-h1"), S, 0.01, 0, 0); k.fade($("#s14-n1"), S, 0.01, 0, 0);
    k.draw([$("#s14-p1")], w("network") - 0.15, 0.4, 0);
    k.rise($("#s14-n"), w("network") - 0.15, { y: 12, dur: 0.45 });
    // the cable
    const c = $$(".K-cable path"), at = w("plugs") - 0.45;
    k.fade(K("cable"), at, 0.05); k.fade(K("plug"), S, 0.01, 0, 0);
    tl.fromTo(c[0], { strokeDashoffset: 101 }, { strokeDashoffset: 0, duration: 0.8, ease: "power2.inOut" }, at);
    tl.fromTo(K("plug"), { opacity: 0, scale: 0.4, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(2)", immediateRender: false }, w("plugs") + 0.3);
    tl.fromTo(c[1], { strokeDashoffset: 101 }, { strokeDashoffset: 0, duration: 0.8, ease: "power2.inOut" }, w("virtual") - 0.05);
    k.counter(w("plugs"), "MS SINCE ENTER", 80, 0.4);
    k.rise($("#s14-d"), w("plugs") - 0.1, { y: 12, dur: 0.45 });
    tl.fromTo($("#s14-n0"), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, w("cable") + 0.25);
    tl.fromTo($("#s14-n1"), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none", immediateRender: false }, w("cable") + 0.35);
    // go
    const g = w("go") - 0.08;
    k.counter(w("says") - 0.1, "MS SINCE ENTER", 95, 0.5);
    for (const [a, b] of [["#s14-g0", "#s14-g1"], ["#s14-h0", "#s14-h1"]]) {
      tl.fromTo($(a), { opacity: 1 }, { opacity: 0, duration: 0.12, ease: "none", immediateRender: false }, g - 0.1);
      tl.fromTo($(b), { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none", immediateRender: false }, g);
    }
    for (const [key, s] of [["gate-l", -1], ["gate-r", 1]]) {
      const o = (s < 0 ? 242 : 1358) + " 648";
      tl.fromTo(K(key), { rotation: 0, svgOrigin: o }, { rotation: s * 84, svgOrigin: o, duration: 0.7, ease: "power2.inOut" }, g);
    }
  },
  sfx(ctx) {
    return [{ name: "lock", at: ctx.word("plugs") + 0.3, vol: 0.34 }, { name: "whoosh", at: ctx.word("go") - 0.1, vol: 0.14 }, { name: "seal", at: ctx.word("go"), vol: 0.26 }];
  },
};
