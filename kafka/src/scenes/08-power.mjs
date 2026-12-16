// 08 · A crash is fine, a power cut is not. The list as frame 06 left it: 0 and 1 in the chest,
// the rest on the desk. The stamp falls over and the paper does not move (kafka/the-log: last
// accepted 15,588, the list ended at 15,589). Then the lamp goes out, and what only lay in the
// light goes with it. That half is not measured here, and the screen says where it comes from.

import { DESK, nameAt } from "../../assets/plates/src/world.mjs";
import { worldCss, ov, cell, stamp, crank, midOf, on } from "./_world.mjs";

const at = midOf(DESK, 6), n = nameAt(DESK), [mx, my] = on(n.memory);

export default {
  id: "08",
  css: `${worldCss("#s08")}
#s08 .veil { position: absolute; left: 44px; top: 40px; right: 44px; bottom: 40px; background: radial-gradient(ellipse 74% 70% at 52% 46%, var(--ink) 0%, var(--ink) 42%, transparent 100%); }
#s08 .um { left: ${mx - 80}px; top: ${my + 17}px; width: 160px; }
#s08 .in { left: 132px; top: 398px; font-size: 38px; }
#s08 .ghost .q { fill: none; stroke-dasharray: 7 8; stroke-width: 1.8; stroke: var(--ink2); }
#s08 .col { position: absolute; top: 672px; width: 390px; height: 160px; }
#s08 .c1 { left: 836px; } #s08 .c2 { left: 1188px; }
#s08 .pwr { left: 1262px; top: 256px; font-size: 38px; }
#s08 .col .h { font: var(--display-w) 50px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s08 .col .r { margin-top: 10px; font: italic var(--serif-w) 33px/1 var(--serif); color: var(--link); white-space: nowrap; }
#s08 .col .s { margin-top: 14px; font: 500 17px/1.45 "JetBrains Mono", monospace; letter-spacing: 0.4px; color: var(--ink2); white-space: nowrap; }
`,
  html(ctx) {
    const cells = (cls, id) => [2, 3, 4, 5, 6, 7].map((i) => cell(DESK, i - 2, { id: id + i, n: i, cls })).join("");
    return `${ctx.fig(5, "TWO WAYS TO STOP")}
<div class="veil" id="s08-v"></div>
<div class="pw" id="s08-pw">${ctx.plate("desk")}
${ov(`<g id="s08-gh">${[2, 3, 4, 5, 6, 7].map((i) => cell(DESK, i - 2, { n: "", cls: "ghost" })).join("")}</g><g id="s08-cells">${cells("", "s08-c")}</g>${crank(DESK, "s08-crank")}${stamp({ id: "s08-st", x: at[0], y: at[1] + 8, ns: [8] }).replace('id="s08-st"', `id="s08-st" data-dx="${(1606 - at[0]).toFixed(1)}" data-dy="${(858 - at[1] - 8).toFixed(1)}"`)}`)}</div>
<div class="it pwr" id="s08-on">the computer stays on</div><div class="it pwr k" id="s08-off">the computer goes off</div>
<div class="it in" id="s08-in">0 and 1 are in here</div>
<div class="rule k um" id="s08-um"></div>
<div class="col c1"><div class="h" id="s08-h1">Kafka crashes</div><div class="r" id="s08-r1">nothing is lost</div><div class="s" id="s08-s1">MEASURED: LAST “YES” 15,588,<br>THE LIST ENDED AT 15,589</div></div>
<div class="col c2"><div class="h" id="s08-h2">The power fails</div><div class="r" id="s08-r2">the newest can go with it</div><div class="s" id="s08-s2">KAFKA'S DESIGN DOCUMENTATION.<br>NOT MEASURED HERE</div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    tl.fromTo($("#s08-pw"), { scale: 1.02, transformOrigin: "50% 45%" }, { scale: 1, duration: 2.5, ease: "power2.out" }, S);
    tl.fromTo($("#s08-st"), { y: -26 }, { y: -20, duration: 0.6, ease: "sine.inOut" }, S);
    k.rise($("#s08-in"), S + 0.15, { y: 10, dur: 0.45 });
    // the crash: the stamp goes over, and that is all that happens
    const c = w("crashes") - 0.1;
    k.rise($("#s08-h1"), c - 0.1, { y: 12, dur: 0.45 });
    const st = $("#s08-st"), dx = +st.dataset.dx, dy = +st.dataset.dy;
    tl.fromTo(st, { x: 0 }, { x: dx, duration: 0.66, ease: "none", immediateRender: false }, c);
    tl.fromTo(st, { y: -20 }, { y: -84, duration: 0.2, ease: "power2.out", immediateRender: false }, c);
    tl.fromTo(st, { y: -84 }, { y: dy, duration: 0.4, ease: "power2.in", immediateRender: false }, c + 0.2);
    tl.fromTo(st, { y: dy }, { y: dy - 22, duration: 0.11, ease: "power2.out", immediateRender: false }, c + 0.6);
    tl.fromTo(st, { y: dy - 22 }, { y: dy, duration: 0.12, ease: "power2.in", immediateRender: false }, c + 0.71);
    tl.fromTo($("#s08-st-r"), { rotation: 0, svgOrigin: "0 -88" }, { rotation: 90, duration: 0.6, ease: "power1.in" }, c);
    k.rise($("#s08-r1"), w("nothing") - 0.1, { y: 10, dur: 0.4 });
    k.rise($("#s08-s1"), w("lost") - 0.1, { y: 8, dur: 0.4 });
    k.strike($("#s08-um"), w("memory") - 0.1, 0.45, 0);
    k.rise($("#s08-on"), w("belongs") - 0.1, { y: 10, dur: 0.45 });
    // the power: the light goes, and what only lay in it
    const p = w("fails") - 0.1;
    k.rise($("#s08-h2"), w("power") - 0.25, { y: 12, dur: 0.45 });
    tl.fromTo($(".K-light"), { opacity: 1 }, { opacity: 0.15, duration: 0.06, ease: "none" }, p);
    tl.fromTo($(".K-light"), { opacity: 0.15 }, { opacity: 0.8, duration: 0.07, ease: "none", immediateRender: false }, p + 0.08);
    tl.fromTo($(".K-light"), { opacity: 0.8 }, { opacity: 0, duration: 0.12, ease: "none", immediateRender: false }, p + 0.17);
    tl.fromTo($("#s08-on"), { opacity: 1 }, { opacity: 0, duration: 0.12, ease: "none", immediateRender: false }, p + 0.12);
    k.fade($("#s08-off"), p + 0.26, 0.25);
    tl.fromTo($("#s08-v"), { opacity: 0 }, { opacity: 0.2, duration: 0.3, ease: "power1.out" }, p + 0.14);
    tl.fromTo(st, { opacity: 1 }, { opacity: 0.7, duration: 0.3, ease: "power1.out", immediateRender: false }, p + 0.14);
    tl.fromTo($("#s08-gh"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, w("newest") - 0.1);
    [7, 6, 5, 4, 3, 2].forEach((i, j) => tl.fromTo($("#s08-c" + i), { opacity: 1 }, { opacity: 0, duration: 0.45, ease: "power1.in" }, w("newest") - 0.1 + j * 0.16));
    k.rise($("#s08-r2"), w("newest") - 0.1, { y: 10, dur: 0.4 });
    k.rise($("#s08-s2"), w("newest") + 0.2, { y: 8, dur: 0.4 });
  },
  sfx(ctx) {
    return [
      { name: "seal", at: ctx.word("crashes") + 0.4, vol: 0.34 },
      { name: "lock", at: ctx.word("fails") - 0.08, vol: 0.3 },
    ];
  },
};
