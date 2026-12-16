// 11 · Asked before the click (FIG. 8). The lower end of a phone with the list in it. As links come into
// view, or near it, the browser asks and the server sends, along the same wire as in frame 02, and the
// pages wait in the browser. "ask" and "send" cross the line. Then a scroll brings the last two.

import { strip, stripCss, SKY, page, skyCss, bayCss, bayIn, withKit } from "./_parts.mjs";
import { BAY2, RACK2, TRIP2 } from "../../assets/plates/src/trip-geo.mjs";

const M = { x: 160, y: 100 };
const Z = 0.8; // the phone's picture: 390 by 1395, its window 844 high
const PH = { x: 146, w: 390 * Z, edge: 512 }; // the window's lower edge on the screen
const TOP = PH.edge - 844 * Z; // where the page begins
const card = (i) => ({ x: (i % 2 ? 202 : 18) * Z, y: (79 + 219 * Math.floor(i / 2)) * Z, w: 170 * Z });
const T = { x: 676, y: 268, w: 74, dx: 86, dy: 112 };
const place = (i) => [T.x + (i % 4) * T.dx, T.y + Math.floor(i / 4) * T.dy];
const B = { x: BAY2.x + M.x, y: BAY2.y + M.y, w: BAY2.w, h: BAY2.h };
const W0 = [TRIP2.wire[0][0] + M.x, TRIP2.wire[0][1] + M.y];
const WIRE = TRIP2.wire.map(([x, y]) => [Math.round(x + M.x - W0[0]), Math.round(y + M.y - W0[1])]);
const RX = RACK2.x + M.x;

export default {
  id: "11",
  css: `${stripCss("#s11")}${skyCss("#s11")}${bayCss("#s11")}
#s11 .pw { position: absolute; left: ${M.x}px; top: ${M.y}px; width: 1600px; height: 1000px; }
#s11 .plate-svg .K { color: var(--link); }
#s11 .bt p { padding: 0 7px; font-size: 13px; letter-spacing: -0.5px; }
#s11 .top { position: absolute; left: 110px; top: 195px; width: 400px; height: 505px; overflow: hidden; -webkit-mask-image: linear-gradient(to bottom, transparent 0, #000 52px, #000 452px, transparent 505px); mask-image: linear-gradient(to bottom, transparent 0, #000 52px, #000 452px, transparent 505px); }
#s11 .top > div { position: absolute; left: -110px; top: -195px; width: 1920px; height: 1080px; }
#s11 .view { position: absolute; left: ${PH.x}px; width: ${PH.w}px; overflow: hidden; }
#s11 .view .sc { position: absolute; left: 0; width: ${PH.w}px; }
#s11 .view img { display: block; width: 100%; }
#s11 .body { position: absolute; left: ${PH.x - 14}px; top: 60px; width: ${PH.w + 28}px; height: ${PH.edge - 60 + 18}px; border: 3px solid var(--ink); border-radius: 46px; background: var(--ink); box-shadow: 0 40px 70px -36px rgba(28,27,24,.6); }
#s11 .glow { position: absolute; left: ${PH.x}px; top: 80px; width: ${PH.w}px; height: ${PH.edge - 80}px; border: 5px solid var(--link); border-radius: 30px; }
#s11 .rk { position: absolute; border: 4.5px solid var(--link); border-radius: 12px; }
#s11 .zone { position: absolute; left: ${PH.x - 14}px; width: ${PH.w + 28}px; top: ${PH.edge + 20}px; height: ${200 * Z - 20}px; background: color-mix(in oklab, var(--link) 12%, transparent); border-bottom: 3px dashed var(--link); }
#s11 .lb { position: absolute; left: 506px; font: 500 18px/1.42 "JetBrains Mono", monospace; letter-spacing: 1.4px; color: var(--ink); white-space: nowrap; }
#s11 .nt { position: absolute; left: 504px; top: 206px; font: italic var(--serif-w) 31px/1.08 var(--serif); color: var(--link); white-space: nowrap; }
#s11 .ep { position: absolute; width: ${T.w}px; height: ${Math.round(T.w * 1.28)}px; border: 2px dashed var(--con); border-radius: 8px; }
#s11 .kt { position: absolute; left: ${T.x}px; top: 210px; width: 340px; font: italic var(--serif-w) 34px/1 var(--serif); color: var(--ink2); white-space: nowrap; }
#s11 .of { position: absolute; left: ${T.x}px; top: ${T.y + 3 * T.dy - 2}px; font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--ink2); white-space: nowrap; }
#s11 .of b { font-weight: 700; color: var(--link); display: inline-block; width: 24px; text-align: right; }
#s11 .box { position: absolute; left: ${T.x - 14}px; top: 196px; width: 360px; height: 433px; border: 2px solid var(--line); border-radius: 16px; background: color-mix(in oklab, var(--surface) 55%, transparent); }
#s11 .wh { position: absolute; top: 654px; text-align: center; font: italic var(--serif-w) 34px/1 var(--serif); color: var(--ink2); white-space: nowrap; }
#s11 .q { position: absolute; left: ${W0[0] - 15}px; top: ${W0[1] - 18}px; width: 30px; height: 36px; border: 2.4px solid var(--link); border-radius: 6px; background: var(--surface); font: 600 23px/30px var(--serif); text-align: center; color: var(--link); }
#s11 .gh { position: absolute; left: ${W0[0] - 34}px; top: ${W0[1] - 8}px; width: 68px; height: 87px; border: 2.6px dashed var(--ink2); border-radius: 8px; background: color-mix(in oklab, var(--surface) 70%, transparent); }
#s11 .big { position: absolute; left: 1030px; top: 214px; width: 490px; text-align: center; font: italic var(--serif-w) 84px/1 var(--serif); color: var(--link); white-space: nowrap; }
`,
  html(ctx) {
    const shot = `<img src="${ctx.capture("phone.png")}" alt="">`;
    const ring = (i) => { const c = card(i); return `<div class="rk" id="s11-r${i}" style="left:${(c.x - 4).toFixed(1)}px;top:${(c.y - 4).toFixed(1)}px;width:${(c.w + 8).toFixed(1)}px;height:${(c.w + 8).toFixed(1)}px"></div>`; };
    const ring2 = (i) => ring(i).replace(`s11-r${i}`, `s11-u${i}`);
    return `${ctx.fig(8, "LOCAL RUN · NEXT.JS 16.5.1 · A WINDOW OF 390 BY 844")}
<div class="top"><div>
<div class="view" id="s11-v2" style="opacity:.55;top:${PH.edge + 20}px;height:200px"><div class="sc" id="s11-s2" style="top:${(TOP - PH.edge - 20).toFixed(1)}px">${shot}${[8, 9, 10, 11].map(ring2).join("")}</div></div>
<div class="zone" id="s11-zone"></div>
<div class="body" id="s11-body"></div>
<div class="view" style="top:80px;height:${PH.edge - 80}px;border-radius:30px"><div class="sc" id="s11-s1" style="top:${(TOP - 80).toFixed(1)}px">${shot}${[4, 5, 6, 7, 8, 9, 10, 11].map(ring).join("")}</div></div>
<div class="glow" id="s11-glow"></div>
</div></div>
<div class="pw">${ctx.plate("trip2")}</div>
${bayIn("s11", B)}
<svg class="callouts" viewBox="0 0 1920 1080"><path pathLength="100" id="s11-b1" d="M480 300H492V${PH.edge - 8}H480"/><path pathLength="100" id="s11-b2" d="M480 ${PH.edge + 8}H492V${PH.edge + 200 * Z}H480"/></svg>
<div class="nt" id="s11-nt">nobody has<br>clicked yet</div>
<div class="lb" id="s11-l1" style="top:392px">IN VIEW,</div><div class="lb" id="s11-l2" style="top:${PH.edge + 42}px">OR WITHIN<br>200 PIXELS<br>OF IT</div>
<div class="box" id="s11-box"></div>
<div class="kt" id="s11-kt">kept in your browser</div>
${SKY.map((c, i) => { const [x, y] = place(i); return `<div class="ep" id="s11-e${i}" style="left:${x}px;top:${y}px"></div>`; }).join("")}
<div class="of" id="s11-of"><b id="s11-n">0</b> OF 12 PAGES, FOR 5 MINUTES</div>
<div class="wh" id="s11-w1" style="left:${T.x}px;width:332px">your browser</div><div class="wh" id="s11-w2" style="left:1060px;width:420px">far away</div><div class="wh" id="s11-w3" style="left:${RX - 20}px;width:290px">the server</div>
<svg class="callouts" viewBox="0 0 1920 1080"><path pathLength="100" id="s11-a1" d="M1196 674H1016M1032 665L1016 674L1032 683"/><path pathLength="100" id="s11-a2" d="M1344 674H1572M1556 665L1572 674L1556 683"/></svg>
<div class="gh" id="s11-gh"></div>
${SKY.map((c, i) => `<div class="q" id="s11-q${i}">?</div>`).join("")}
${SKY.map((c, i) => { const [x, y] = place(i); return page(c.slug, { id: `s11-p${i}`, x, y, w: T.w, name: false, mark: c.slug === "orion", attr: `data-x="${(W0[0] - x - T.w / 2).toFixed(1)}" data-y="${(W0[1] - y - 14).toFixed(1)}"` }); }).join("")}
<div class="big" id="s11-big">prefetching</div>
<div id="s11-way" data-path='${JSON.stringify(WIRE)}' data-up="${(551 * Z).toFixed(1)}"></div>
${strip("s11", { left: ["ask", "find", "make", "send"], right: ["show"], moved: ["ask", "send"] })}`;
  },
  motion: withKit("s11", function (tl, S, T, k, seg, el, h) {
    const { $, $$, id, w } = h, L = "STEPS AFTER THE CLICK";
    const K = (key) => $$(".K-" + key + " path");
    const way = JSON.parse(id("way").dataset.path), back = [...way].reverse(), up = +id("way").dataset.up;
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    k.counter(S, L, 3, 0.2);
    k.drawPlate($(".plate-svg"), S - 0.15, T, { mainSpread: 0.06, detSpread: 0.07, acc: false });
    tl.fromTo($(".top"), { opacity: 0, y: -30 }, { opacity: 1, y: 0, duration: 0.7, ease: "expo.out" }, S);
    h.on(id("bt"), S + 0.7, 0.3); h.on(id("bp"), S + 0.8, 0.3);
    k.rise([id("box"), id("kt"), id("of")], S + 0.2, { y: 8, dur: 0.4 });
    $$(".ep").forEach((e, i) => tl.fromTo(e, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, S + 0.35 + i * 0.04));
    k.rise([id("w1"), id("w3")], S + 0.6, { y: 8, dur: 0.4 });
    [...$$(".rk"), id("glow"), id("zone")].forEach((e) => h.off(e, S, 0.01, 0));
    // a page still has to travel, and the way is long
    const tr = w("travel");
    h.on(id("gh"), tr - 0.35, 0.15);
    h.along(id("gh"), back, tr - 0.2, 2.5);
    h.off(id("gh"), tr + 2.2, 0.35);
    k.rise(id("w2"), w("far") - 0.1, { y: 8, dur: 0.4 });
    k.draw([id("a1"), id("a2")], w("far"), 0.6, 0, "power2.out");
    // it does not wait for the click
    k.rise(id("nt"), w("wait") - 0.1, { y: 8, dur: 0.4 });
    // a link comes into view
    const v = w("comes");
    h.on(id("glow"), w("link") - 0.1, 0.2);
    k.draw([id("b1")], w("link") - 0.1, 0.4, 0);
    k.rise(id("l1"), w("link"), { y: 8, dur: 0.35 });
    [4, 5, 6, 7].forEach((i, n) => tl.fromTo(id("r" + i), { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 0.25, ease: "back.out(2)" }, v - 0.05 + n * 0.07));
    h.on(id("zone"), w("view") - 0.15, 0.25);
    k.draw([id("b2")], w("view") - 0.1, 0.35, 0);
    k.rise(id("l2"), w("view"), { y: 8, dur: 0.35 });
    [8, 9].forEach((i, n) => tl.fromTo(id("u" + i), { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 0.25, ease: "back.out(2)" }, w("view") + 0.1 + n * 0.07));
    // your browser asks, the server sends
    const ask = w("asks"), send = w("sends"), N = id("n");
    h.cross("ask", ask);
    k.counter(ask, L, 2, 0.4);
    const q = (i, at) => { const e = id("q" + i); h.on(e, at, 0.04); h.along(e, way, at, 0.85); h.off(e, at + 0.8, 0.06); };
    for (let i = 0; i < 10; i++) q(i, ask - 0.25 + i * 0.075);
    k.draw(K("there"), ask - 0.25, 0.85, 0, "none");
    h.off($(".K-there"), ask + 1.35, 0.3);
    h.cross("send", send);
    k.counter(send, L, 1, 0.4);
    const p = (i, at) => {
      const e = id("p" + i), x = +e.dataset.x, y = +e.dataset.y;
      h.on(e, at, 0.04);
      tl.fromTo(e, { scale: 0.62, transformOrigin: "50% 12%" }, { scale: 0.62, duration: 0.02 }, at);
      h.along(e, back.map(([a, b]) => [a + x, b + y]), at, 0.95);
      tl.fromTo(e, { x, y, scale: 0.62 }, { x: 0, y: 0, scale: 1, duration: 0.4, ease: "power3.out", immediateRender: false }, at + 0.96);
    };
    const o = { v: 0 };
    for (let i = 0; i < 10; i++) p(i, send - 0.2 + i * 0.085);
    k.draw(K("back"), send - 0.2, 0.95, 0, "none");
    h.off($(".K-back"), send + 1.6, 0.3);
    const tally = (a, b, at, d) => tl.fromTo(o, { v: a }, { v: b, duration: d, ease: "none", immediateRender: false, onUpdate: () => (N.textContent = String(Math.round(o.v))) }, at);
    tally(0, 10, send + 1.1, 0.85);
    // its name
    k.rise(id("big"), w("prefetching") - 0.1, { y: 16, dur: 0.5 });
    // and the last two, when the page is scrolled
    const sc = w("prefetching") + 0.5;
    [id("s1"), id("s2")].forEach((e) => tl.fromTo(e, { y: 0 }, { y: -up, duration: 1.5, ease: "power2.inOut", immediateRender: false }, sc));
    [8, 9].forEach((i) => h.on(id("r" + i), sc, 0.02));
    [10, 11].forEach((i) => { h.on(id("r" + i), sc + 0.5, 0.15); h.on(id("u" + i), sc + 0.5, 0.15); });
    [10, 11].forEach((i, n) => { q(i, sc + 0.55 + n * 0.09); p(i, sc + 1.5 + n * 0.1); });
    tally(10, 12, sc + 2.75, 0.2);
  }),
  sfx(ctx) {
    const sc = ctx.word("prefetching") + 0.5;
    return [{ name: "pencil", at: ctx.seg.start + 0.1, vol: 0.14 }, { name: "tick", at: ctx.word("comes"), vol: 0.2 }, { name: "whoosh", at: ctx.word("asks") - 0.2, vol: 0.14 }, { name: "whoosh", at: ctx.word("sends") - 0.1, vol: 0.16 }, { name: "page", at: ctx.word("sends") + 0.9, vol: 0.2 }, { name: "whoosh", at: sc + 0.2, vol: 0.1 }, { name: "page", at: sc + 2.4, vol: 0.16 }];
  },
};
