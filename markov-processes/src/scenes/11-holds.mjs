// 11  On nine pages in ten, it holds.  Night. A hundred pages, each asked one question: does it
// help to know where its readers came from? On more than ninety the answer is "hardly"; those
// light up. The study's own scale runs from 0, nothing, to 1, everything; the line is at 0.1.
import { kitCss, r1 } from "./_kit.mjs";
import { rand } from "../../assets/plates/src/lib.mjs";

const X0 = 132, Y0 = 222, DX = 62, DY = 63, CW = 44, CH = 52;
// "less than 10% of pages": nine stand for them. Which nine is the drawing's choice.
const ODD = [7, 18, 33, 41, 56, 64, 72, 87, 95];
const GX = 900, GW = 880, GY = 660, HP = 1.42, at = (v) => r1(GX + v * GW);

const mark = (i) => {
  const c = i % 10, r = Math.floor(i / 10), x = X0 + c * DX, y = Y0 + r * DY, odd = ODD.includes(i);
  const ls = [12, 21, 28, 35, 42].map((d, j) => `M${x + 7},${y + d}H${r1(x + (j === 0 ? 24 : j === 4 ? 18 + rand(i, 5) * 12 : 33 + rand(i, j) * 5))}`).join("");
  return `<g class="mk${odd ? " odd" : ""}" id="s11-m${i}"><rect class="mr" x="${x}" y="${y}" width="${CW}" height="${CH}" rx="4"/><path class="ml" d="${ls}"/></g>`;
};

export default {
  id: "11",
  css: `${kitCss("#s11")}
#s11 .mr { fill: var(--surface); stroke: var(--ink2); stroke-width: 1.8; }
#s11 .ml { stroke: var(--muted); stroke-width: 1.5; opacity: .8; }
#s11 .lt .mr { fill: color-mix(in oklab, var(--link) 24%, var(--bg)); stroke: var(--link); stroke-width: 2.2; }
#s11 .lt .ml { stroke: var(--link); }
#s11-cap { left: ${X0}px; top: 852px; }
#s11-card { position: absolute; left: ${GX}px; top: 222px; width: 846px; }
#s11-card b { display: block; font: var(--display-w) 56px/1.08 var(--display); color: var(--ink); }
#s11-by { left: ${GX}px; top: 362px; width: 880px; }
#s11-q { left: ${GX}px; top: 456px; font-size: 34px; }
#s11 .ga { stroke: var(--ink); stroke-width: 2.4; }
#s11 .gz { fill: color-mix(in oklab, var(--link) 34%, var(--bg)); stroke: var(--link); stroke-width: 2.4; }
#s11 .gr { fill: color-mix(in oklab, var(--ink) 7%, var(--bg)); stroke: var(--ink2); stroke-width: 2; }
#s11 .gt { position: absolute; top: ${GY + 10}px; font: 500 22px/1.3 "JetBrains Mono", monospace; color: var(--muted); white-space: nowrap; }
#s11-n90 { left: ${at(0.1) + 22}px; top: ${GY - 130}px; font-size: 60px; color: var(--link); }
#s11-n10 { right: ${1920 - GX - GW}px; top: ${GY - 60}px; font-size: 31px; }
#s11-hold { left: ${GX - 4}px; top: 752px; font-size: 104px; color: var(--link); }
#s11-own { left: ${GX + 330}px; top: 768px; width: 560px; }
`,
  html: (ctx) => `${ctx.fig(6, "A HUNDRED PAGES, ONE QUESTION")}
<svg class="ov">${Array.from({ length: 100 }, (_, i) => mark(i)).join("")}
<path class="ga dr" id="s11-ax" pathLength="100" d="M${GX - 6},${GY}H${GX + GW + 6}"/><rect class="gz" id="s11-z" x="${GX}" y="${r1(GY - 91 * HP)}" width="${GW * 0.1}" height="${r1(91 * HP)}"/><rect class="gr" id="s11-w" x="${at(0.1)}" y="${r1(GY - 9 * HP)}" width="${r1(GW * 0.9)}" height="${r1(9 * HP)}"/></svg>
<div class="lab" id="s11-cap">ONE MARK: ONE PAGE IN A HUNDRED</div>
<div id="s11-card"><b>Wikipedia Reader Navigation: When Synthetic Data Is Enough</b></div>
<div class="src" id="s11-by">Arora, Gerlach, Piccardi, García-Durán, West, 2022. Server logs of March 2021, eight languages, pages with more than 100 trails.</div>
<div class="it" id="s11-q">Does the page before say where they go next?</div>
<div class="gt" id="s11-g0" style="left:${GX}px">0<br>nothing</div><div class="gt" id="s11-g1" style="left:${at(0.1) - 20}px">0.1</div><div class="gt rgt" id="s11-g2" style="right:${1920 - GX - GW}px">1<br>everything</div>
<div class="dis" id="s11-n90">more than 90 in 100</div><div class="it" id="s11-n10">fewer than 10 in 100</div>
<div class="dis" id="s11-hold">It holds.</div><div class="src" id="s11-own">So far. The authors: "we cannot claim that readers follow a Markovian process of order 1".</div>`,
  motion(tl, S, T, k, seg, el) {
    const w = (x, n) => k.word(seg, x, n), $ = (q) => el.querySelector(q), $$ = (q) => [...el.querySelectorAll(q)];
    const all = $$(".mk"), odd = $$(".odd"), even = all.filter((e) => !odd.includes(e));
    // a hundred pages at once, then the question
    tl.fromTo(all, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out", stagger: 0.006 }, S + 0.02);
    k.fade($("#s11-cap"), S + 0.6, 0.4);
    k.rise($("#s11-q"), S + 0.35, { y: 12, dur: 0.45 });
    k.draw([$("#s11-ax")], w("real"), 0.8, 0);
    k.fade($$("#s11-g0, #s11-g2"), w("people"), 0.4);
    // the study
    k.rise($("#s11-card"), w("Researchers") - 0.15, { y: 16, dur: 0.5 });
    k.fade($("#s11-by"), w("tested"), 0.5);
    // more than nine in ten light up
    const a = w("more") - 0.1, b = w("ten") + 0.25;
    even.forEach((e, i) => tl.set(e, { attr: { class: "mk lt" } }, a + ((b - a) * i) / even.length));
    tl.fromTo($("#s11-z"), { scaleY: 0, transformOrigin: "50% 100%" }, { scaleY: 1, duration: 0.5, ease: "power3.out" }, a + 0.3);
    k.rise($("#s11-n90"), w("nine") - 0.1, { y: 12, dur: 0.45 });
    k.fade($("#s11-g1"), w("pages"), 0.4);
    // where they came from says hardly anything: the few where it does step back
    const h = w("hardly") - 0.1;
    tl.fromTo($("#s11-w"), { scaleX: 0, transformOrigin: "0% 50%" }, { scaleX: 1, duration: 0.6, ease: "power3.inOut" }, w("where") - 0.1);
    k.fade($("#s11-n10"), w("where") + 0.35, 0.4);
    tl.fromTo(odd, { opacity: 1 }, { opacity: 0.42, duration: 0.5, ease: "none", immediateRender: false }, w("where"));
    tl.fromTo($("#s11-z"), { opacity: 1 }, { opacity: 0.45, duration: 0.25, ease: "power1.inOut", yoyo: true, repeat: 3, immediateRender: false }, h);
    // so far, it holds
    k.fade($("#s11-own"), w("where", 1) - 0.55, 0.4);
    tl.fromTo($("#s11-hold"), { opacity: 0, scale: 1.16, transformOrigin: "0% 60%" }, { opacity: 1, scale: 1, duration: 0.4, ease: "power3.out" }, w("it") - 0.05);
    k.pulseMeter(w("holds"), 2.0);
  },
  sfx: (ctx) => [
    { name: "page", at: ctx.word("Researchers"), vol: 0.2 },
    { name: "pencil", at: ctx.word("more"), vol: 0.2 },
    { name: "seal", at: ctx.word("holds"), vol: 0.26 },
  ],
};
