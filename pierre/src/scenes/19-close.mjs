// 19 · The answer, on the road and the tab of 01 the other way round: the road is only a dashed
// place now, counted to its end, and the lines are drawn inside the tab and nowhere else
// (the vista-count plate). The question stands large where the answer will, then goes up to a
// line of its own. Numbers: FACTS.md, frames 06 and 19.

import { TAB } from "../../assets/plates/src/vista-geo.mjs";
import { closeCss, closeHtml } from "./_close.mjs";

const V = { s: 0.66, x: 792, y: 160 };
const cx = V.x + (TAB.x + TAB.w / 2) * V.s, cy = V.y + (TAB.y + TAB.bar + (TAB.h - TAB.bar) / 2) * V.s;

export default {
  id: "19",
  css: `${closeCss("#s19")}
#s19 .pw { position: absolute; left: ${V.x}px; top: ${V.y}px; width: ${1600 * V.s}px; height: ${1000 * V.s}px; }
#s19 .plate-svg .K-tab { color: var(--link); }
#s19 .plate-svg .K-tab path { fill: var(--bg); }
#s19 .plate-svg .K-lit { color: var(--ink); }
#s19 .q { position: absolute; left: 130px; top: 190px; font: italic var(--serif-w) 40px/1 var(--serif); color: var(--ink2); white-space: nowrap; }
#s19 .a { position: absolute; left: 126px; font: var(--display-w) 92px/1 var(--display); color: var(--ink); letter-spacing: -0.01em; white-space: nowrap; }
#s19 .a.hot { color: var(--link); }
#s19 .km { position: absolute; left: 1566px; top: 230px; font: var(--display-w) 64px/1 var(--display); color: var(--link); white-space: nowrap; font-variant-numeric: tabular-nums; }
#s19 .km small { display: block; margin-top: 8px; font: italic var(--serif-w) 28px/1 var(--serif); color: var(--link); }
#s19 .ask { position: absolute; left: ${(cx - 80).toFixed(1)}px; top: ${(cy - 60).toFixed(1)}px; width: 160px; height: 120px; display: grid; place-items: center; font: var(--display-w) 122px/1 var(--display); color: var(--link); }
`,
  html(ctx) {
    return `<div class="pw" id="s19-pw">${ctx.plate("vista-count")}</div>
<div class="ask" id="s19-ask" data-layout-allow-overlap>?</div>
<div class="q" id="s19-q">711 megabytes in a browser tab?</div>
<div class="a" id="s19-q1" style="top:262px">How do you open</div>
<div class="a" id="s19-q2" style="top:362px">711 megabytes</div>
<div class="a" id="s19-q3" style="top:462px">in a browser tab?</div>
<div class="a" id="s19-a1" style="top:262px">You don't draw it.</div>
<div class="a" id="s19-a2" style="top:362px">You count it,</div>
<div class="a hot" id="s19-a3" style="top:462px">and draw only the</div>
<div class="a hot" id="s19-a4" style="top:556px" data-layout-allow-overlap>part you can see.</div>
<div class="km" id="s19-km"><span id="s19-kn">103.5 km</span><small>counted</small></div>
${closeHtml("s19")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    const svg = $(".plate-svg"), tab = svg.querySelector(".K-tab"), lit = svg.querySelector(".K-lit");
    k.drawPlate(svg, S - 0.1, 3.4, { lbl: 0.9, mainSpread: 0.2, detSpread: 0.3 });
    tl.fromTo($("#s19-pw"), { scale: 1.03, transformOrigin: "60% 60%" }, { scale: 1, duration: 9, ease: "none" }, S);
    // the question, where the answer will stand
    const Q = [$("#s19-q1"), $("#s19-q2"), $("#s19-q3")];
    Q.forEach((e, i) => k.rise(e, S + 0.2 + i * 0.28, { y: 22, dur: 0.6 }));
    const q = w("You", 1) - 0.4;
    tl.fromTo(Q, { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, q);
    k.rise($("#s19-q"), q + 0.15, { y: 40, dur: 0.6 });
    // the tab of the opening, and its question
    const b = w("browser") - 0.25;
    tl.fromTo(tab, { opacity: 0, scale: 0.86, transformOrigin: "50% 60%" }, { opacity: 1, scale: 1, duration: 0.5, ease: "power3.out" }, b);
    k.draw(Array.from(tab.querySelectorAll("path")), b, 0.6, 0.2);
    k.pop($("#s19-ask"), w("tab") - 0.1, { from: 0.5, dur: 0.45 });
    // the answer
    k.rise($("#s19-a1"), w("don't") - 0.1, { y: 22, dur: 0.6 });
    k.rise($("#s19-a2"), w("count") - 0.25, { y: 22, dur: 0.6 });
    const c = w("count") - 0.1;
    k.rise($("#s19-km"), c, { y: 10, dur: 0.4 });
    k.countUp($("#s19-kn"), c, 0.9, 0, 103.5, (v) => v.toFixed(1) + " km");
    const d = w("draw", 1) - 0.15;
    tl.fromTo($("#s19-ask"), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, d - 0.1);
    k.rise($("#s19-a3"), d, { y: 22, dur: 0.6 });
    k.rise($("#s19-a4"), w("part") - 0.15, { y: 22, dur: 0.6 });
    k.draw(Array.from(lit.querySelectorAll("path, line")), d + 0.1, 0.45, w("see") - d);
    const end = seg.voStart + seg.vo.duration;
    k.rise($("#s19-more"), end + 0.1, { y: 16, dur: 0.7 });
    k.rise($("#s19-url"), end + 0.35, { y: 16, dur: 0.7 });
    k.rise($("#s19-credit"), end + 0.8, { y: 12, dur: 0.8 });
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("count"), vol: 0.18 },
      { name: "keys", at: ctx.word("only"), vol: 0.12 },
      { name: "seal", at: ctx.word("see"), vol: 0.24 },
    ];
  },
};
