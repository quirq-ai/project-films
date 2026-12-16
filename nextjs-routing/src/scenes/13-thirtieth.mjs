// 13 · A thirtieth of a second (FIG. 10). Two clicks on one true scale, with the click as its zero. The trip
// to the server is the same road in both rows: with the Next.js link it lies before the click, with an
// ordinary link it begins there. The clock runs ten times slower, and says so.

import { strip, stripCss, page, skyCss, withKit } from "./_parts.mjs";
import { MS, CLICK, BAR, TRIP } from "../../assets/plates/src/scale-geo.mjs";

const M = { x: 160, y: 100 };
const X0 = CLICK + M.x, YA = BAR.a + M.y, YB = BAR.b + M.y;
const A = 30, B = 137; // lab/out.txt, part 4: the middle of 25 clicks, with the server 100 ms away
const ENDA = X0 + A * MS, ENDB = X0 + B * MS, TX = X0 + 100 * MS;

export default {
  id: "13",
  css: `${stripCss("#s13")}${skyCss("#s13")}
#s13 .pw { position: absolute; left: ${M.x}px; top: ${M.y}px; width: 1600px; height: 1000px; }
#s13 .plate-svg .L-lbl { color: var(--ink); }
#s13 .plate-svg .K { color: var(--ink); }
#s13 .plate-svg .K rect { fill: color-mix(in oklab, var(--link) 8%, var(--surface)); stroke: var(--ink); }
#s13 .plate-svg .K-none { color: var(--con); }
#s13 .bar { position: absolute; height: ${BAR.h}px; background: var(--link); border-radius: 0 8px 8px 0; transform-origin: 0 50%; }
#s13 .wipe { position: absolute; left: ${X0}px; top: ${YB - 4}px; width: ${100 * MS + 4}px; height: ${BAR.h + 8}px; overflow: hidden; }
#s13 .wipe > div { position: absolute; inset: 0; overflow: hidden; }
#s13 .rw { position: absolute; left: 124px; width: 190px; font: italic var(--serif-w) 38px/1.1 var(--serif); color: var(--ink); }
#s13 .un { position: absolute; font: italic var(--serif-w) 32px/1 var(--serif); color: var(--ink2); white-space: nowrap; }
#s13 .z { position: absolute; top: ${YA - 18}px; display: flex; align-items: baseline; gap: 18px; }
#s13 .z b { font: var(--display-w) 160px/1 var(--display); color: var(--link); }
#s13 .z span { font: 500 20px/1.35 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--ink2); white-space: nowrap; }
#s13 .n { position: absolute; margin-top: 15px; font: var(--display-w) 170px/.82 var(--display); color: var(--link); white-space: nowrap; text-align: right; }
#s13 .ms { position: absolute; font: 500 24px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--ink); white-space: nowrap; }
#s13 .ev { position: absolute; left: 1262px; top: ${YA + BAR.h + 25}px; font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 1.2px; color: var(--ink2); white-space: nowrap; }
#s13 .ab { position: absolute; left: 1500px; top: ${YA + 48}px; font: italic var(--serif-w) 34px/1.15 var(--serif); color: var(--ink2); white-space: nowrap; }
#s13 .nb { position: absolute; left: 124px; font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 1.2px; color: var(--ink2); white-space: nowrap; }
#s13 .nb.k { color: var(--link); }
#s13 .pr { position: absolute; left: ${X0}px; width: 84px; height: 84px; margin: -42px 0 0 -42px; border: 4px solid var(--link); border-radius: 50%; opacity: 0; }
`,
  html(ctx) {
    return `${ctx.fig(10, "LOCAL RUN · NEXT.JS 16.5.1 · TEN TIMES SLOWER")}
<div class="pw" id="s13-pw">${ctx.plate("scale")}</div>
<div class="rw" id="s13-ra" style="top:${YA + 14}px">a Next.js<br>link</div><div class="rw" id="s13-rb" style="top:${YB + 14}px">an ordinary<br>link</div>
<div class="un" id="s13-ua" style="left:${TRIP.before + M.x}px;top:${YA + BAR.h + 14}px">the trip, made earlier</div>
<div class="un" id="s13-ub" style="left:${X0 + 14}px;top:${YB + BAR.h + 14}px">the trip, after the click</div>
<div class="z" id="s13-z1" style="left:1000px"><b data-layout-allow-overlap>0</b><span>ASKED</span></div><div class="z" id="s13-z2" style="left:1330px"><b data-layout-allow-overlap>0</b><span>SENT</span></div>
<div class="bar" id="s13-a" style="left:${X0}px;top:${YA}px;width:${A * MS}px"></div>
<div class="bar" id="s13-b" style="left:${TX}px;top:${YB}px;width:${(B - 100) * MS}px"></div>
<div class="pr" id="s13-p1" style="top:${YA + BAR.h / 2}px"></div><div class="pr" id="s13-p2" style="top:${YB + BAR.h / 2}px"></div>
${page("orion", { id: "s13-o1", x: Math.round(ENDA) + 12, y: YA, w: 86, name: false, mark: true })}
${page("orion", { id: "s13-o2", x: Math.round(ENDB) + 10, y: YB, w: 86, name: false, mark: true })}
<div class="n" id="s13-na" data-layout-allow-overlap style="left:1254px;top:${YA - 30}px;width:140px">0</div><div class="ms" id="s13-ma" style="left:1410px;top:${YA + 92}px">MS</div>
<div class="ev" id="s13-ev" data-layout-allow-overlap>SERVER NEXT DOOR 31 MS, 100 MS AWAY 30 MS</div>
<div class="ab" id="s13-ab">about a thirtieth<br>of a second</div>
<div class="n" id="s13-nb" style="left:1500px;top:${YB + BAR.h + 4}px;width:240px">0</div><div class="ms" id="s13-mb" style="left:1754px;top:${YB + BAR.h + 126}px">MS</div>
<div class="nb k" id="s13-hn" style="top:686px">WITH THE SERVER NEXT DOOR BOTH ARE ABOUT EQUAL: 31 AND 29 MS.</div>
<div class="nb" id="s13-how" style="top:732px">SERVER 100 MS AWAY, SIMULATED. MIDDLE OF 25 CLICKS ON THIS MAC.</div>
${strip("s13", { left: ["ask", "find", "make", "send"], right: ["show"], small: true })}`;
  },
  motion: withKit("s13", function (tl, S, T, k, seg, el, h) {
    const { $, $$, id, w } = h;
    const K = (key) => $$(`.K-${key} path, .K-${key} line, .K-${key} rect, .K-${key} circle`);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    k.drawPlate($(".plate-svg"), S - 0.15, T, { mainSpread: 0.04, detSpread: 0.03, acc: false, lbl: 0.7, lblSpan: 0.2 });
    // the trip is behind us already
    k.draw(K("before"), S + 0.05, 0.6, 0.5);
    tl.fromTo($(".K-before rect"), { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.4, ease: "none" }, S + 0.3);
    k.rise(id("ra"), S + 0.1, { y: 10, dur: 0.45 });
    k.rise(id("ua"), S + 0.6, { y: 8, dur: 0.4 });
    k.rise(id("how"), S + 0.8, { y: 8, dur: 0.4 });
    h.off([id("p1"), id("p2")], S, 0.01, 0);
    const ring = (e, at) => tl.fromTo(e, { opacity: 0.95, scale: 0.2 }, { opacity: 0, scale: 1.5, duration: 0.8, ease: "power2.out", immediateRender: false }, at);
    // after the click: nothing asked, nothing sent
    ring(id("p1"), w("nothing") - 0.3);
    k.pop(id("z1"), w("asked") - 0.1, { from: 0.6 });
    k.pop(id("z2"), w("sent") - 0.1, { from: 0.6 });
    // the page is on the screen: 30 ms on a clock ten times slower
    const pg = w("page") - 0.1, on = w("screen");
    h.off([id("z1"), id("z2")], on - 0.56, 0.16);
    ring(id("p1"), on - 0.32);
    tl.fromTo(id("a"), { scaleX: 0 }, { scaleX: 1, duration: 0.3, ease: "none" }, on - 0.3);
    h.on(id("o1"), on, 0.05);
    const run = (n, at, dur, to) => { const o = { v: 0 }; tl.fromTo(o, { v: 0 }, { v: to, duration: dur, ease: "none", onUpdate: () => (n.textContent = String(Math.round(o.v))) }, at); };
    h.on(id("na"), on - 0.3, 0.1); run(id("na"), on - 0.3, 0.3, 30);
    h.on(id("ma"), on, 0.2);
    k.rise(id("ab"), w("about") - 0.05, { y: 8, dur: 0.4 });
    // however far away: the same time with the server next door
    k.rise(id("ev"), w("however") - 0.05, { y: 8, dur: 0.4 });
    // an ordinary link: the same trip begins at the click
    const li = w("link"), c = w("trip") - 0.25;
    tl.fromTo(id("rb"), { opacity: 0 }, { opacity: 0.4, duration: 0.5, ease: "none" }, S + 0.5);
    h.dim(id("rb"), w("ordinary") - 0.15, 0.4, 1, 0.3);
    k.draw(K("none"), S + 0.4, 0.8, 0, "none");
    k.rise(id("hn"), li, { y: 8, dur: 0.4 });
    ring(id("p2"), c - 0.02);
    // the road is uncovered from the click on, 100 ms in one second
    const after = $(".K-after");
    k.draw(K("after"), S, 0.02, 0);
    tl.fromTo(after, { clipPath: "inset(-4px 100% -4px 0)" }, { clipPath: "inset(-4px 0% -4px 0)", duration: 1.0, ease: "none" }, c);
    tl.fromTo(id("b"), { scaleX: 0 }, { scaleX: 1, duration: 0.37, ease: "none" }, c + 1.0);
    h.on(id("o2"), c + 1.37, 0.05);
    h.on(id("nb"), c, 0.1); run(id("nb"), c, 1.37, 137);
    h.on(id("mb"), c + 1.3, 0.2);
    k.rise(id("ub"), w("after") - 0.1, { y: 8, dur: 0.35 });
  }),
  sfx(ctx) {
    const c = ctx.word("trip") - 0.25;
    return [{ name: "pencil", at: ctx.seg.start + 0.1, vol: 0.14 }, { name: "tick", at: ctx.word("asked"), vol: 0.16 }, { name: "tick", at: ctx.word("sent"), vol: 0.16 }, { name: "tick", at: ctx.word("screen") - 0.3, vol: 0.32 }, { name: "page", at: ctx.word("screen"), vol: 0.2 }, { name: "tick", at: c, vol: 0.32 }, { name: "whoosh", at: c + 0.1, vol: 0.14 }, { name: "page", at: c + 1.37, vol: 0.2 }];
  },
};
