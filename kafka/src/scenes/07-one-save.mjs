// 07 · Fifteen thousand messages, one save. First why anyone would not wait: our own timing of a
// plain write against the same write waiting for the disk, as two bars (lab/out.txt, step 4). Then
// the article's test: one mark for every ten messages it said yes to, and the crank, which turns
// once (kafka/the-log, Figure 3; FACTS.md 07).

import { VAULT, crankD } from "../../assets/plates/src/world.mjs";
import { worldCss, ov, crank } from "./_world.mjs";

const V = { s: 0.62, x: 800, y: 342, w: 992, h: 620 };
const N = 1557, PER = 130, DX = 8, DY = 23;
const row = (r) => {
  const n = Math.min(PER, N - r * PER);
  return Array.from({ length: n }, (_, i) => `M${2 + i * DX} ${r * DY}v15`).join("");
};
const ROWS = Math.ceil(N / PER);

export default {
  id: "07",
  css: `${worldCss("#s07", V)}
#s07 .bars { position: absolute; left: 124px; top: 212px; width: 1680px; height: 130px; }
#s07 .bars .n { position: absolute; left: 0; font: 500 19px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--ink2); white-space: nowrap; }
#s07 .b1 { position: absolute; left: 324px; top: 6px; width: 4px; height: 34px; background: var(--ink); }
#s07 .b2 { position: absolute; left: 324px; top: 60px; width: 1000px; height: 34px; border: 2.4px solid var(--ink); background: repeating-linear-gradient(-52deg, transparent 0 7px, var(--ink2) 7px 8.4px); transform-origin: 0 50%; }
#s07 .q { position: absolute; font: italic var(--serif-w) 34px/1 var(--serif); color: var(--ink2); white-space: nowrap; }
#s07 .src { left: 124px; top: 328px; font-size: 17px; letter-spacing: 1.4px; }
#s07 .big { position: absolute; font: var(--display-w) 132px/1 var(--display); white-space: nowrap; }
#s07 .yes { left: 118px; top: 392px; color: var(--ink); }
#s07 .one { left: 1218px; top: 392px; width: 90px; height: 132px; color: var(--link); }
#s07 .one span { position: absolute; left: 0; top: 0; }
#s07 #s07-o0 { color: var(--ink2); }
#s07 .what { position: absolute; font: var(--display-w) 50px/1 var(--display); color: var(--ink2); white-space: nowrap; }
#s07 .w1 { left: 452px; top: 461px; }
#s07 .w2 { left: 1218px; top: 520px; color: var(--link); }
#s07 .marks { position: absolute; left: 124px; top: 552px; width: 1040px; height: 290px; overflow: visible; fill: none; stroke: var(--ink); stroke-width: 2.2; }
#s07 .key { left: 124px; top: 844px; font-size: 18px; letter-spacing: 2px; }
#s07 .marks .g { opacity: 0.17; }
#s07 .small { left: 1336px; top: 384px; font-size: 17px; letter-spacing: 1.2px; line-height: 1.5; }
`,
  html(ctx) {
    return `${ctx.fig(4, "MEASURED FOR THE ARTICLE, NOV 2026 · ONE MACHINE, 12 SECONDS")}
<div class="bars"><div class="n" id="s07-n1" style="top:14px">A PLAIN WRITE</div><div class="b1" id="s07-b1"></div><div class="q" id="s07-q1" style="left:356px;top:5px">about 1 millionth of a second</div>
<div class="n" id="s07-n2" style="top:68px">WAITING FOR THE DISK</div><div class="b2" id="s07-b2"></div><div class="q" id="s07-q2" style="left:1352px;top:60px">4 to 5 thousandths</div></div>
<div class="lab src" id="s07-src">TIMED BY US, 16 DEC 2026, ON ONE MAC, WITHOUT KAFKA. THE THIN LINE IS DRAWN WIDER THAN IT IS.</div>
<div class="big yes" id="s07-yes">15,573</div><div class="what w1" id="s07-w1">times “yes”</div>
<svg class="marks" viewBox="0 0 1040 290"><g class="g" id="s07-g">${Array.from({ length: ROWS }, (_, r) => `<path d="${row(r)}"/>`).join("")}</g>${Array.from({ length: ROWS }, (_, r) => `<path class="r" id="s07-r${r}" d="${row(r)}"/>`).join("")}</svg>
<div class="lab key" id="s07-key">ONE MARK IS TEN MESSAGES</div>
<div class="pw" id="s07-pw">${ctx.plate("vault")}${ov(crank(VAULT, "s07-crank"))}</div>
<div class="big one" id="s07-one"><span id="s07-o0" data-layout-allow-overlap>0</span><span id="s07-o1" data-layout-allow-overlap>1</span></div><div class="what w2" id="s07-w2" data-layout-allow-overlap>save</div>
<div class="lab small" id="s07-sm">IT SAVES WHEN A FILE IS FULL,<br>HERE AT 8 MiB. AT THE DEFAULT,<br>1 GiB: NO SAVE, BY THE CODE.</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    const rows = Array.from(el.querySelectorAll(".marks .r"));
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    k.drawPlate($(".plate-svg"), S, T, { mainSpread: 0.07, detSpread: 0.1, lbl: 1.0 });
    k.fade($("#s07-crank"), S + 0.9, 0.3);
    // the wait
    k.rise([$("#s07-n1"), $("#s07-n2")], S + 0.05, { y: 8, dur: 0.4, stagger: 0.12 });
    k.fade($("#s07-b1"), S + 0.35, 0.1);
    k.rise($("#s07-q1"), S + 0.45, { y: 8, dur: 0.4 });
    tl.fromTo($("#s07-b2"), { scaleX: 0 }, { scaleX: 1, duration: 1.5, ease: "none" }, w("Waiting") + 0.1);
    k.rise($("#s07-q2"), w("slow") - 0.1, { y: 8, dur: 0.4 });
    k.rise($("#s07-src"), w("slow") + 0.1, { y: 8, dur: 0.4 });
    // so it does not wait
    k.pulseMeter(w("doesn't") - 0.1, 1.8);
    // yes, ten at a time
    const a = w("yes") - 0.15, d = w("messages") - a + 0.1;
    k.fade([$("#s07-yes"), $("#s07-w1"), $("#s07-o0"), $("#s07-w2")], S + 0.3, 0.4);
    k.fade($("#s07-g"), S + 0.4, 0.7, 0, 0.17);
    k.countUp($("#s07-yes"), a, d, 0, 15573);
    rows.forEach((r, i) => tl.fromTo(r, { clipPath: "inset(-4px 100% -4px 0)" }, { clipPath: "inset(-4px 0% -4px 0)", duration: d / rows.length + 0.04, ease: "none" }, a + (i * d) / rows.length));
    k.rise($("#s07-key"), S + 0.6, { y: 8, dur: 0.4 });
    // and one turn of the crank
    const t = w("save") - 0.1;
    tl.fromTo($("#s07-crank"), { rotation: 0, svgOrigin: $("#s07-crank").dataset.o }, { rotation: 360, duration: 1.25, ease: "power2.inOut" }, t);
    tl.fromTo($("#s07-o0"), { opacity: 1, y: 0 }, { opacity: 0, y: -30, duration: 0.2, ease: "power2.in", immediateRender: false }, w("just") - 0.1);
    k.pop($("#s07-o1"), w("just") + 0.05, { from: 0.6, dur: 0.5 });
    k.rise($("#s07-sm"), w("messages") + 0.1, { y: 8, dur: 0.4 });
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.word("yes"), vol: 0.18 },
      { name: "keys", at: ctx.word("thousand"), vol: 0.16 },
      { name: "lock", at: ctx.word("once") - 0.1, vol: 0.3 },
    ];
  },
};
