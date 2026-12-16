// 16 · New sites ask for less (FIG. 12, night). The twelve pages lose their own lines and turn out to be one
// and the same frame, with a hole in it: that frame is all that is fetched early. At the click it is there
// after 12 ms, and Orion's lines drop in after 120, when one small request has made the trip.

import { strip, stripCss, STEPS, SKY, page, sky, skyCss, win, winCss, pointer, onPage, withKit } from "./_parts.mjs";
import { FRAME, HOLE, MS, CLICK, TRIP } from "../../assets/plates/src/hole-geo.mjs";

const M = { x: 160, y: 100 };
// the twelve pages and the bar stand where frame 15 left them
const G = { x: 126, y: 208, w: 118, dx: 134.4, dy: 170 };
const H = Math.round(G.w * 1.28);
const place = (i) => [G.x + (i % 6) * G.dx, G.y + Math.floor(i / 6) * G.dy];
const OR = SKY.findIndex((c) => c.slug === "orion");
const ALL = 27857, NOW = 4713, OWN = 2316; // lab/out.txt, parts 3 and 7
const BAR = { x: 126, w: 790, y: 702, h: 46 };
const F = { x: FRAME.x + M.x, y: FRAME.y + M.y, w: FRAME.w, h: FRAME.h }, O = { x: HOLE.x + M.x, y: HOLE.y + M.y, w: HOLE.w, h: HOLE.h };
// each page's own lines, left and right of the frame
const TILE = { w: 100, dx: 116, dy: 118, y: 212 };
const tile = (i) => [(i < 6 ? 134 : 694) + (i % 2) * TILE.dx, TILE.y + Math.floor((i % 6) / 2) * TILE.dy];
const W = { x: 1066, y: 200, w: 640, h: 300 };
const [PX, PY] = onPage(W, 270, 366);
const X0 = CLICK + M.x, at = (ms) => X0 + ms * MS;

export default {
  id: "16",
  css: `${stripCss("#s16")}${skyCss("#s16")}${winCss("#s16")}
#s16 .pw { position: absolute; left: ${M.x}px; top: ${M.y}px; width: 1600px; height: 1000px; }
#s16 .plate-svg .K, #s16 .plate-svg .L-lbl { color: var(--ink); }
#s16 .plate-svg .K-trip rect { fill: color-mix(in oklab, var(--link) 12%, var(--surface)); }
#s16 .board { position: absolute; left: ${F.x}px; top: ${F.y}px; width: ${F.w}px; height: ${F.h}px; border-radius: 12px; background: var(--surface); }
#s16 .deep { position: absolute; left: ${O.x}px; top: ${O.y}px; width: ${O.w}px; height: ${O.h}px; background: #000; box-shadow: inset 16px 18px 26px -4px rgba(0,0,0,.9); }
#s16 .own { position: absolute; left: ${O.x + 22}px; top: ${O.y + 26}px; width: ${O.w - 30}px; }
#s16 .own b { display: block; margin-top: 10px; text-align: center; font: 500 30px/1 var(--serif); color: var(--ink); }
#s16 .pg .hl { position: absolute; left: 8%; right: 8%; top: 15%; bottom: 7%; background: #000; border: 1.8px solid var(--ink2); border-radius: 3px; }
#s16 .tl { position: absolute; width: ${TILE.w}px; height: ${TILE.w}px; border: 2px dashed var(--con); border-radius: 6px; padding: 5px; }
#s16 .tl.o { border: 3.4px solid var(--link); padding: 3.6px; }
#s16 .say { position: absolute; font: italic var(--serif-w) 32px/1.12 var(--serif); color: var(--ink2); white-space: nowrap; }
#s16 .say.k { color: var(--link); }
#s16 .bl { position: absolute; left: ${BAR.x}px; top: ${BAR.y - 30}px; font: 500 19px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--ink); white-space: nowrap; }
#s16 .bar { position: absolute; left: ${BAR.x}px; top: ${BAR.y}px; width: ${BAR.w}px; height: ${BAR.h}px; transform-origin: 0 50%; background: var(--link); }
#s16 .was { position: absolute; left: ${BAR.x}px; top: ${BAR.y}px; width: ${BAR.w}px; height: ${BAR.h}px; border: 2px dashed var(--con); }
#s16 .new { position: absolute; left: ${BAR.x}px; top: 764px; font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 1.4px; color: var(--link); white-space: nowrap; }
#s16 .fl { position: absolute; top: 557px; font: 500 20px/1 "JetBrains Mono", monospace; letter-spacing: 0.6px; color: var(--ink); white-space: nowrap; }
#s16 .fl b { color: var(--link); font-weight: 700; }
#s16 .slow { position: absolute; left: ${X0 + 24}px; top: 768px; font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 1.4px; color: var(--ink2); white-space: nowrap; }
#s16 .hand { position: absolute; left: ${X0 - 2}px; top: 588px; width: 4px; height: 158px; background: var(--link); }
#s16 .mk { z-index: 1; }
#s16 .tk path { stroke-width: 4; }
`,
  html(ctx) {
    const plate = ctx.plate("hole");
    return `${ctx.fig(12, "LOCAL RUN · NEXT.JS 16.5.1 · SERVER 100 MS AWAY, SIMULATED")}
${SKY.map((c, i) => { const [x, y] = place(i); return page(c.slug, { id: `s16-p${i}`, x, y, w: G.w, size: 18, attr: `data-x="${(F.x + F.w / 2 - x - G.w / 2).toFixed(1)}" data-y="${(F.y + F.h / 2 - y - H / 2).toFixed(1)}"` }).replace('<div class="pb">', `<div class="hl" id="s16-h${i}"></div><div class="pb">`); }).join("")}
<div class="board" id="s16-board"></div><div class="deep" id="s16-deep"></div>
<div class="own" id="s16-own" data-x="${(tile(OR)[0] + TILE.w / 2 - (O.x + 22) - (O.w - 30) / 2).toFixed(1)}" data-y="${(tile(OR)[1] + TILE.w / 2 - (O.y + 26) - (O.w - 30) / 2).toFixed(1)}" data-s="${((TILE.w - 14) / (O.w - 30)).toFixed(4)}">${sky("orion")}<b id="s16-nm">Orion</b></div>
<div class="pw">${plate}</div>
${SKY.map((c, i) => { const [x, y] = tile(i); return `<div class="tl${i === OR ? " o" : ""}" id="s16-t${i}" style="left:${x}px;top:${y}px">${sky(c.slug)}</div>`; }).join("")}
<div class="say" id="s16-s1" style="left:134px;top:${TILE.y + 3 * TILE.dy + 8}px">their own lines:<br>not fetched yet</div>
<div class="say k" id="s16-s2" style="left:${F.x}px;width:${F.w}px;top:${F.y + F.h + 26}px;text-align:center">the shared part</div>
<div class="bl" id="s16-bl">ASKED FOR EARLY: <span id="s16-n">27,857</span> BYTES</div>
<div class="was" id="s16-was"></div><div class="bar" id="s16-bar"></div>
<div class="new" id="s16-new">NEW PROJECTS SINCE OCTOBER 2026. OLDER SITES WORK AS BEFORE.</div>
${win(ctx, { id: "s16-w", ...W, pages: [["s16-a1", "list-rigel.png", "/"], ["s16-a2", "orion-shared.png", "/stars/orion"], ["s16-a3", "orion.png", "/stars/orion"]] })}
${pointer("s16-ptr", PX, PY)}
<svg class="callouts tk" viewBox="0 0 1920 1080"><path pathLength="100" id="s16-m1" d="M${at(12)} 590V746"/><path pathLength="100" id="s16-m2" d="M${at(120)} 590V746"/></svg>
<div class="hand" id="s16-hand"></div><div class="slow" id="s16-slow">20 TIMES SLOWER</div>
<div class="fl" id="s16-f1" style="left:${at(12) - 2}px"><b>12 MS</b> THE SHARED PART</div><div class="fl" id="s16-f2" style="right:110px"><b>120 MS</b> ORION'S LINES</div>
<div class="say" id="s16-rq" style="left:${at(12) + 14}px;top:${TRIP.y + M.y - 37}px;font-size:29px">one small request, 2,316 bytes</div>
${strip("s16", { left: ["find", "make"], right: ["ask", "send", "show"], slots: ["ask", "find", "make", "send"], moved: ["ask", "send"], small: true })}`;
  },
  motion: withKit("s16", function (tl, S, T, k, seg, el, h) {
    const { $, $$, id, w } = h, L = "STEPS AFTER THE CLICK", OR = 7;
    const K = (key) => $$(`.K-${key} path, .K-${key} line, .K-${key} rect, .K-${key} circle`);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    k.counter(S, L, 1, 0.2);
    k.drawPlate($(".plate-svg"), S, T, { mainSpread: 0.03, detSpread: 0.03, acc: false, lbl: 0.6, lblSpan: 0.2 });
    tl.fromTo(id("w"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.1);
    const pages = Array.from({ length: 12 }, (_, i) => id("p" + i));
    tl.fromTo(pages, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, S);
    pages.forEach((p, i) => h.off(id("h" + i), S, 0.01, 0));
    k.rise([id("bl"), id("bar")], S + 0.1, { y: 0, dur: 0.3 });
    k.rise(id("new"), w("started") - 0.1, { y: 8, dur: 0.4 });
    // less: each page without its own lines
    const less = w("less") - 0.1, part = w("one") - 0.15;
    pages.forEach((p, i) => { const t = less + i * 0.045; h.off([p.querySelector(".pb"), p.querySelector(".pn")], t, 0.2); h.on(id("h" + i), t, 0.2); });
    const o = { v: 27857 }, N = id("n");
    tl.fromTo(o, { v: 27857 }, { v: 4713, duration: 0.7, ease: "power2.inOut", onUpdate: () => (N.textContent = Math.round(o.v).toLocaleString("en-US")) }, less);
    tl.fromTo(id("bar"), { scaleX: 1 }, { scaleX: 4713 / 27857, duration: 0.7, ease: "power2.inOut", immediateRender: false }, less);
    h.on(id("was"), less, 0.2);
    // and then all twelve are one and the same frame
    pages.forEach((p, i) => {
      const d = p.dataset;
      tl.fromTo(p, { x: 0, y: 0, scale: 1 }, { x: +d.x, y: +d.y, scale: 2.34, duration: 0.6, ease: "power3.inOut", immediateRender: false }, part + i * 0.012);
      h.off(p, part + 0.66, 0.16);
    });
    h.on([id("board"), id("deep")], part + 0.56, 0.14);
    k.draw(K("frame"), part + 0.4, 0.5, 0.15);
    k.draw(K("cut"), part + 0.55, 0.45, 0.1);
    k.rise(id("s2"), w("part") + 0.45, { y: 8, dur: 0.35 });
    const all = w("all");
    for (let i = 0; i < 12; i++) k.pop(id("t" + i), all + 0.05 + i * 0.09, { from: 0.7, dur: 0.3 });
    k.rise(id("s1"), w("twelve") + 0.1, { y: 8, dur: 0.35 });
    h.off(id("own"), S, 0.01, 0);
    // the click, on a clock twenty times slower: 12 ms are 0.24 s, 120 ms are 2.4 s
    const c = w("shows") + 0.02, slow = 0.02, ms = 5.5;
    h.on(id("ptr"), w("click") - 0.75, 0.15);
    h.glide(id("ptr"), [[w("click") - 0.75, 260, 70], [c - 0.12, 0, 0]]);
    h.press(id("ptr"), c);
    k.rise(id("slow"), c - 0.9, { y: 6, dur: 0.35 });
    h.on(id("hand"), c, 0.03);
    tl.fromTo(id("hand"), { x: 0 }, { x: 120 * ms, duration: 120 * slow, ease: "none" }, c);
    h.off(id("hand"), c + 120 * slow + 0.1, 0.2);
    const t1 = c + 12 * slow, t2 = c + 120 * slow;
    h.on(id("a2"), t1, 0.04);
    h.off(id("a1-a"), t1, 0.04); h.on(id("a2-a"), t1, 0.04); h.off(id("a3-a"), S, 0.01, 0);
    k.draw([id("m1")], t1, 0.2, 0);
    k.rise(id("f1"), t1 + 0.02, { y: 8, dur: 0.3 });
    // the request makes the trip
    const trip = $(".K-trip");
    k.draw(K("trip"), S, 0.02, 0);
    tl.fromTo(trip, { clipPath: "inset(-4px 100% -4px 0)" }, { clipPath: "inset(-4px 0% -4px 0)", duration: 100 * slow, ease: "none" }, c);
    h.on(id("a3"), t2, 0.04);
    k.draw([id("m2")], t2, 0.2, 0);
    k.rise(id("f2"), t2 + 0.02, { y: 8, dur: 0.3 });
    // Orion's own lines drop into the hole
    const own = id("own"), d = own.dataset;
    h.off(id("s1"), w("Orion's") - 0.15, 0.25);
    h.on(own, t2 - 0.02, 0.04);
    h.off(id("t" + OR).querySelector(".sky"), t2 - 0.02, 0.04);
    tl.fromTo(own.querySelector(".sky"), { x: +d.x, y: +d.y, scale: +d.s }, { x: 0, y: 0, scale: 1, duration: 0.5, ease: "power3.inOut" }, t2 - 0.02);
    k.rise(id("nm"), t2 + 0.42, { y: 8, dur: 0.3 });
    h.dim([0, 1, 2, 3, 4, 5, 6, 8, 9, 10, 11].map((i) => id("t" + i)), t2, 1, 0.4, 0.3);
    // so two steps stand after the click again
    const one = w("one", 1), rq = w("request");
    k.rise(id("rq"), w("after") - 0.1, { y: 6, dur: 0.35 });
    h.cross("ask", one, { back: true, dur: 0.8 });
    k.counter(one, L, 2, 0.4);
    h.cross("send", rq, { back: true, dur: 0.8 });
    k.counter(rq, L, 3, 0.4);
  }),
  sfx(ctx) {
    const c = ctx.word("shows") + 0.02;
    return [{ name: "whoosh", at: ctx.word("less"), vol: 0.12 }, { name: "lock", at: ctx.word("part") + 0.2, vol: 0.18 }, { name: "tick", at: c, vol: 0.34 }, { name: "page", at: c + 0.24, vol: 0.18 }, { name: "page", at: c + 2.4, vol: 0.24 }, { name: "tick", at: ctx.word("one", 1) + 0.75, vol: 0.18 }, { name: "tick", at: ctx.word("request") + 0.75, vol: 0.18 }];
  },
};
