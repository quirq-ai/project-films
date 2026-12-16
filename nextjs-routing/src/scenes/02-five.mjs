// 02 · Five steps you would expect. The trip plate (FIG. 1): your browser, a server far away, one wire.
// Each of the five cards lands right of the line THE CLICK as its step happens above it: the question
// travels along the wire, a folder is found, the page is made, it travels back, and it is shown.

import { strip, stripCss, STEPS, skyCss, page, pic, winCss, pointer, withKit } from "./_parts.mjs";
import { SCREEN, BAY, RACK, TRIP } from "../../assets/plates/src/trip-geo.mjs";
import { shelves } from "../../assets/plates/src/trip-parts.mjs";

const M = { x: 160, y: 100 }; // the plate at its own size
const at = ([x, y]) => [x + M.x, y + M.y];
const [WX, WY] = at(TRIP.wire[0]); // where the wire leaves the browser
const rel = (pts, [ox, oy]) => pts.map(([x, y]) => [Math.round(x + M.x - ox), Math.round(y + M.y - oy)]);
const F = shelves(BAY);
const CARD = { w: 112, x: BAY.x + BAY.w / 2 + 4 + M.x - 56, y: BAY.y + 34 + M.y };
// the page goes from the bay to the wire, along it, and into the browser
const C0 = [CARD.x + 56, CARD.y + 30];
const back = rel([...TRIP.wire].reverse(), C0);
const s = SCREEN.w / 960;

export default {
  id: "02",
  css: `${stripCss("#s02")}${skyCss("#s02")}${winCss("#s02")}
#s02 .pw { position: absolute; left: ${M.x}px; top: ${M.y}px; width: 1600px; height: 1000px; }
#s02 .scr { position: absolute; left: ${SCREEN.x + M.x + 2}px; top: ${SCREEN.y + M.y + 2}px; width: ${SCREEN.w - 4}px; height: ${SCREEN.h - 4}px; overflow: hidden; background: #faf7f0; border-radius: 3px; }
#s02 .plate-svg .K-shelf { color: var(--ink2); }
#s02 .plate-svg .K-hit { color: var(--link); }
#s02 .plate-svg .K-hit path { fill: color-mix(in oklab, var(--link) 16%, var(--surface)); }
#s02 .plate-svg .K-there, #s02 .plate-svg .K-back { color: var(--link); }
#s02 .name { position: absolute; top: 660px; text-align: center; font: italic var(--serif-w) 34px/1 var(--serif); color: var(--ink2); white-space: nowrap; }
#s02 .slip { position: absolute; left: ${WX - 62}px; top: ${WY + 12}px; width: 124px; height: 50px; border: 2.4px solid var(--link); border-radius: 8px; background: var(--surface); color: var(--link); font: italic 500 29px/44px var(--serif); text-align: center; }
#s02 .slip::before { content: ""; position: absolute; left: 50%; top: -14px; width: 2.4px; height: 12px; background: var(--link); }
#s02 .lens { position: absolute; left: ${F.at[0] + M.x - 40}px; top: ${F.at[1] + M.y - 40}px; width: 110px; height: 110px; overflow: visible; fill: none; stroke: var(--link); stroke-width: 5; stroke-linecap: round; }
#s02 .lens circle { fill: color-mix(in oklab, var(--link) 8%, transparent); }
`,
  html(ctx) {
    const px = SCREEN.x + M.x + 2 + 270 * s, py = SCREEN.y + M.y + 2 + 366 * s;
    return `${ctx.fig(1, "WHAT YOU WOULD EXPECT")}
<div class="pw" id="s02-pw">${ctx.plate("trip")}</div>
<div class="scr" id="s02-scr">${pic(ctx, "s02-p1", "list.png")}${pic(ctx, "s02-p2", "orion.png", { plain: true })}</div>
${pointer("s02-ptr", Math.round(px), Math.round(py))}
<div class="name" id="s02-nb" style="left:166px;width:452px">your browser</div>
<div class="name" id="s02-ns" style="left:${RACK.x + M.x - 60}px;width:${RACK.w + 160}px">another computer: a server</div>
<svg class="lens" id="s02-lens" viewBox="0 0 110 110"><circle cx="40" cy="40" r="31"/><path d="M63 63L88 88"/></svg>
${page("orion", { id: "s02-pg", x: Math.round(CARD.x), y: Math.round(CARD.y), w: CARD.w })}
<div class="slip" id="s02-slip" data-path='${JSON.stringify(rel(TRIP.wire, [WX, WY]))}'>Orion?</div>
<div id="s02-way" data-path='${JSON.stringify(back)}'></div>
${strip("s02", { right: STEPS, slots: STEPS })}`;
  },
  motion: withKit("s02", function (tl, S, T, k, seg, el, h) {
    const { $, $$, id, w } = h, L = "STEPS AFTER THE CLICK";
    const svg = $(".plate-svg"), K = (key) => $$(".K-" + key + " path, .K-" + key + " line");
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    k.drawPlate(svg, S - 0.15, T, { mainSpread: 0.17, detSpread: 0.17, acc: false });
    tl.fromTo(id("pw"), { y: 10 }, { y: 0, duration: 1.2, ease: "expo.out" }, S);
    h.on(id("scr"), S + 0.25, 0.3);
    h.on(id("ptr"), S + 0.5, 0.2);
    h.off(id("p2"), S, 0.01, 0); // the second page waits
    k.draw(K("shelf"), w("server") + 0.1, 0.5, 0.5);
    k.draw(K("hit"), w("server") + 0.5, 0.4, 0);
    tl.fromTo(K("hit"), { fillOpacity: 0 }, { fillOpacity: 0, duration: 0.01 }, S);
    k.rise(id("ns"), w("another") - 0.1, { y: 10, dur: 0.5 });
    k.rise(id("nb"), S + 0.7, { y: 10, dur: 0.5 });
    // the line stands there from the start, and five places open after it
    tl.fromTo(id("base"), { scaleX: 0 }, { scaleX: 1, duration: 1.0, ease: "expo.inOut" }, S + 0.3);
    tl.fromTo(id("vl"), { scaleY: 0 }, { scaleY: 1, duration: 0.6, ease: "power3.inOut" }, S + 0.8);
    k.rise([id("vlab"), id("bef"), id("aft")], S + 1.1, { y: 8, dur: 0.5 });
    k.pop(["ask", "find", "make", "send", "show"].map((s) => id("s-" + s)), w("five") - 0.05, { from: 0.8, stagger: 0.1, dur: 0.4 });
    // ask: the question leaves, and the wire lights up behind it
    const ask = w("asks");
    h.press(id("ptr"), ask - 0.45);
    h.land("ask", ask);
    k.counter(ask, L, 1, 0.3);
    const there = JSON.parse(id("slip").dataset.path), back = JSON.parse(id("way").dataset.path);
    h.on(id("slip"), ask - 0.3, 0.12);
    h.along(id("slip"), there, ask - 0.2, 1.2);
    k.draw(K("there"), ask - 0.2, 1.2, 0, "none");
    h.off(id("slip"), ask + 0.95, 0.12);
    tl.fromTo(K("there"), { opacity: 1 }, { opacity: 0, duration: 0.5, ease: "none", immediateRender: false }, ask + 1.2);
    // find: the glass goes along the shelves and stops at one folder
    const f = w("finds");
    h.on(id("lens"), f - 0.5, 0.15);
    h.glide(id("lens"), [[f - 0.5, -62, -84], [f - 0.12, 62, -84], [f + 0.3, 0, 0]]);
    tl.fromTo(K("hit"), { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.25, ease: "none", immediateRender: false }, f + 0.3);
    h.land("find", f);
    k.counter(f, L, 2, 0.3);
    // make: the shelves step back and the page is drawn
    const m = w("makes");
    h.off(id("lens"), m - 0.35, 0.2);
    tl.fromTo([...K("shelf"), ...K("hit")], { opacity: 1 }, { opacity: 0.16, duration: 0.3, ease: "none", immediateRender: false }, m - 0.3);
    const pg = id("pg"), dots = Array.from(pg.querySelectorAll(".sky circle")), sl = Array.from(pg.querySelectorAll(".sky line"));
    h.on(pg, m - 0.2, 0.15);
    tl.fromTo(dots, { scale: 0, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.16, ease: "back.out(2)", stagger: 0.04 }, m - 0.05);
    tl.fromTo(sl, { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none", stagger: 0.03 }, m + 0.15);
    h.land("make", m);
    k.counter(m, L, 3, 0.3);
    // send: it travels back on the same wire
    const s = w("sends");
    h.land("send", s);
    k.counter(s, L, 4, 0.3);
    tl.fromTo(pg, { scale: 1, transformOrigin: "50% 21%" }, { scale: 0.62, duration: 0.3, ease: "power2.inOut", immediateRender: false }, s - 0.1);
    h.along(pg, [[0, 0], ...back], s - 0.1, 1.5, false);
    k.draw(K("back"), s + 0.05, 1.3, 0, "none");
    h.off(pg, s + 1.3, 0.14);
    tl.fromTo([...K("shelf"), ...K("hit")], { opacity: 0.16 }, { opacity: 1, duration: 0.5, ease: "none", immediateRender: false }, s + 0.4);
    // show
    const sh = w("shows");
    h.on(id("p2"), sh, 0.1);
    h.land("show", sh);
    k.counter(sh, L, 5, 0.3);
  }),
  sfx(ctx) {
    const t = (w, vol = 0.2) => ({ name: "tick", at: ctx.word(w), vol });
    return [{ name: "pencil", at: ctx.seg.start + 0.1, vol: 0.16 }, t("asks"), t("finds"), { name: "keys", at: ctx.word("makes") - 0.05, vol: 0.14 }, t("makes"), t("sends"), { name: "page", at: ctx.word("shows"), vol: 0.24 }];
  },
};
