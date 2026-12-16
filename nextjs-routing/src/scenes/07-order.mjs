// 07 · Exact addresses come first (FIG. 5). The table's rows as stencils in a frame, one under the
// other. /stars/tonight lines up in two of them, so the order decides: exact addresses first, any name
// last. The address comes down behind the rows, and the first that fits lets it through.

import { strip, stripCss, withKit } from "./_parts.mjs";
import { CH, ROW, TX, HOPPER, WINDOW } from "../../assets/plates/src/sorter-geo.mjs";

const M = { x: 160, y: 100 };
const X = TX + M.x, Y = ROW.y.map((y) => y + M.y), HY = HOPPER.y + M.y;
const PAGE = { x: 1526, y: 408, w: 284, h: 230 };

export default {
  id: "07",
  css: `${stripCss("#s07")}
#s07 .pw { position: absolute; left: ${M.x}px; top: ${M.y}px; width: 1600px; height: 1000px; }
#s07 .plate-svg .K-win { color: var(--link); }
#s07 .plate-svg .L-lbl { color: var(--ink); }
#s07 .rowbg { position: absolute; left: ${ROW.x + M.x - 8}px; width: ${ROW.w + 16}px; height: ${ROW.h}px; border-radius: 8px; background: var(--surface); }
#s07 .rowbg i { position: absolute; inset: 0; border-radius: 8px; background: color-mix(in oklab, var(--link) 12%, transparent); box-shadow: inset 0 0 0 4px var(--link); }
#s07 .t { position: absolute; left: ${X}px; height: ${ROW.h}px; font: 600 62px/${ROW.h}px "JetBrains Mono", monospace; letter-spacing: 0; white-space: pre; color: transparent; -webkit-text-stroke: 2px var(--ink2); }
#s07 .t.on { color: var(--link); -webkit-text-stroke: 0; }
#s07 .any { position: absolute; left: ${WINDOW.x + M.x}px; top: ${Y[2]}px; width: ${WINDOW.w}px; height: ${ROW.h}px; text-align: center; font: 500 46px/${ROW.h}px "JetBrains Mono", monospace; color: var(--muted); white-space: nowrap; }
#s07 .slip { position: absolute; left: ${HOPPER.x + M.x}px; top: ${HY}px; width: ${HOPPER.w}px; height: ${HOPPER.h}px; border: 3px solid var(--link); border-radius: 10px; background: color-mix(in oklab, var(--link) 10%, var(--surface)); font: 600 62px/${HOPPER.h - 6}px "JetBrains Mono", monospace; color: var(--link); white-space: pre; }
#s07 .slip span { position: absolute; left: ${TX - HOPPER.x - 3}px; top: 0; }
#s07 .say { position: absolute; left: 124px; width: 310px; font: italic var(--serif-w) 38px/1.12 var(--serif); color: var(--ink2); }
#s07 .say.k { color: var(--link); }
#s07 .br path { stroke: var(--link); stroke-width: 3; }
#s07 .fp { position: absolute; left: ${PAGE.x}px; top: ${PAGE.y}px; width: ${PAGE.w}px; height: ${PAGE.h}px; border: 2.4px solid var(--ink); border-radius: 10px; overflow: hidden; background: #faf7f0; box-shadow: 0 24px 44px -26px rgba(28,27,24,.5); }
#s07 .fp img { position: absolute; left: -14px; top: -60px; width: 442px; }
#s07 .own { position: absolute; left: ${PAGE.x}px; width: 284px; font: italic var(--serif-w) 34px/1.1 var(--serif); color: var(--link); }
`,
  html(ctx) {
    const row = (i, bg) => `<div class="rowbg" id="s07-b${i}" style="top:${Y[i]}px"><i id="s07-h${i}"></i></div>`;
    return `${ctx.fig(5, "THE TABLE'S ROWS, IN THEIR ORDER")}
<div class="slip" id="s07-g1"><span>/stars/tonight</span></div><div class="slip" id="s07-g2"><span>/stars/tonight</span></div>
<div class="slip" id="s07-slip"><span>/stars/tonight</span></div>
${[0, 1, 2].map(row).join("")}
<div class="pw">${ctx.plate("sorter")}</div>
<div class="t" style="top:${Y[0]}px">/</div><div class="t" style="top:${Y[1]}px">/stars/tonight</div><div class="t" style="top:${Y[2]}px">/stars/</div>
<div class="any" id="s07-any">[name]</div>
<div class="t on" id="s07-f0" style="top:${Y[0]}px" data-layout-allow-overlap>/</div>
<div class="t on" id="s07-f1" style="top:${Y[1]}px" data-layout-allow-overlap>/stars/tonight</div>
<div class="t on" id="s07-f2" style="top:${Y[2]}px" data-layout-allow-overlap>/stars/</div>
<div class="t on" id="s07-f3" style="top:${Y[2]}px;left:${(X + 7 * CH).toFixed(1)}px" data-layout-allow-overlap>tonight</div>
<div class="say" id="s07-one" style="top:${HY + 20}px">one address</div>
<svg class="callouts br" viewBox="0 0 1920 1080"><path pathLength="100" id="s07-br1" d="M458 ${Y[0] + 6}H440V${Y[1] + ROW.h - 6}H458"/><path pathLength="100" id="s07-br2" d="M458 ${Y[2] + 6}H440V${Y[2] + ROW.h - 6}H458"/></svg>
<div class="say k" id="s07-ex" style="top:${(Y[0] + Y[1] + ROW.h) / 2 - 42}px">exact addresses<br>first</div>
<div class="say k" id="s07-an" style="top:${Y[2] + ROW.h / 2 - 42}px">any name<br>last</div>
<div class="own" id="s07-own" style="top:${Y[1] + 42}px">its own folder</div>
<div class="own" id="s07-als" style="top:${Y[2] + 42}px">also a name</div>
<div class="fp" id="s07-fp"><img src="${ctx.capture("tonight.png")}" alt=""></div>
${strip("s07", { left: ["find"], right: ["ask", "make", "send", "show"], small: true })}`;
  },
  motion: withKit("s07", function (tl, S, T, k, seg, el, h) {
    const { $, $$, id, w } = h;
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    k.drawPlate($(".plate-svg"), S - 0.1, T, { mainSpread: 0.06, detSpread: 0.07, acc: false, lbl: 1.6, lblSpan: 0.3 });
    [0, 1, 2].forEach((i) => { h.on(id("b" + i), S + 0.3 + i * 0.1, 0.3); h.off(id("h" + i), S, 0.01, 0); });
    $$(".t:not(.on)").forEach((t, i) => tl.fromTo(t, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, S + 0.5 + i * 0.1));
    h.on(id("any"), S + 0.8, 0.3);
    // one address, two rows that fit
    const slip = id("slip"), a = w("address");
    tl.fromTo(slip, { opacity: 0, scale: 0.94, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.35, ease: "power3.out" }, w("one") - 0.1);
    k.rise(id("one"), w("one"), { y: 8, dur: 0.4 });
    const two = w("two"), step = [269, 409];
    h.on(id("g1"), a + 0.2, 0.04); h.on(id("g2"), a + 0.2, 0.04);
    tl.fromTo(id("g1"), { y: 0 }, { y: step[0], duration: 0.65, ease: "power2.inOut" }, a + 0.25);
    tl.fromTo(id("g2"), { y: 0 }, { y: step[1], duration: 0.85, ease: "power2.inOut" }, a + 0.25);
    h.off(id("g1"), a + 1.2, 0.1); h.off(id("g2"), a + 1.2, 0.1);
    const fits = (n, at) => { h.on(id("h" + n), at, 0.14); h.on(id("f" + n), at, 0.14); if (n === 2) { h.on(id("f3"), at, 0.14); h.off(id("any"), at - 0.32, 0.1); } };
    fits(1, two - 0.12);
    fits(2, w("rows") - 0.12);
    // its own folder, and also a name
    k.rise(id("own"), w("own") - 0.05, { y: 8, dur: 0.4 });
    k.rise(id("als"), w("yet") - 0.05, { y: 8, dur: 0.4 });
    tl.fromTo(id("f1"), { scale: 1, transformOrigin: "50% 50%" }, { scale: 1.035, duration: 0.22, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, w("tonight") - 0.05);
    tl.fromTo(id("f3"), { scale: 1, transformOrigin: "50% 50%" }, { scale: 1.07, duration: 0.22, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, w("tonight", 1) - 0.05);
    // the order
    const so = w("So");
    [id("h1"), id("f1"), id("h2"), id("f2"), id("f3")].forEach((e) => h.off(e, so, 0.3));
    h.dim(id("any"), so + 0.15, 0, 1, 0.3);
    h.off([id("own"), id("als")], so, 0.3);
    h.off(id("one"), so, 0.3);
    k.draw([id("br1")], w("exact") - 0.1, 0.5, 0);
    k.rise(id("ex"), w("exact"), { y: 10, dur: 0.4 });
    k.draw([id("br2")], w("any") - 0.1, 0.4, 0);
    k.rise(id("an"), w("any"), { y: 10, dur: 0.4 });
    // the address comes down behind the rows: the first that fits
    const f = w("fits"), win = w("wins"), go = w("last") + 0.25;
    const y0 = 129, y1 = step[0];
    tl.fromTo(slip, { y: 0 }, { y: y0, duration: 0.45, ease: "power2.inOut", immediateRender: false }, go);
    h.on(id("f0"), go + 0.4, 0.1);
    h.off(id("f0"), f - 0.5, 0.12);
    tl.fromTo(slip, { y: y0 }, { y: y1, duration: 0.45, ease: "power2.inOut", immediateRender: false }, f - 0.5);
    h.on(id("h1"), f - 0.04, 0.1); // the row lights again, and stays
    tl.fromTo(id("f1"), { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none", immediateRender: false }, f - 0.04);
    k.draw($$(".K-win path"), win - 0.15, 0.35, 0, "power2.out");
    tl.fromTo(id("fp"), { opacity: 0, x: -70 }, { opacity: 1, x: 0, duration: 0.45, ease: "power3.out" }, win + 0.1);
    h.dim([id("b2"), ...$$(".t:not(.on)").slice(2), id("any")], win, 1, 0.45, 0.4);
  }),
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.seg.start + 0.1, vol: 0.14 }, { name: "tick", at: ctx.word("two"), vol: 0.2 }, { name: "tick", at: ctx.word("rows"), vol: 0.2 }, { name: "tick", at: ctx.word("exact"), vol: 0.14 }, { name: "tick", at: ctx.word("any"), vol: 0.14 }, { name: "lock", at: ctx.word("fits"), vol: 0.26 }, { name: "page", at: ctx.word("wins"), vol: 0.2 }];
  },
};
