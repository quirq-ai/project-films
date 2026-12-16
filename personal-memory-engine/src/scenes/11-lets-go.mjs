// 11 It also lets go. Two remarks on two shelves, and one rule for both, a day to a tick. The
// cards move along with the days. After thirty the upper board ends and its card goes into the
// box under the roof; seven days later it is gone. The other one is pinned, and its shelf goes on.

import { css, house, homeLabel, card, mini, drawerFront } from "./_parts.mjs";
import { drawer, BOX } from "../../assets/plates/src/house-geo.mjs";
import { RULE, SHELF, dayX } from "../../assets/plates/src/rule-geo.mjs";

const [dx, dy, dw, dh] = drawer(0);
const CW = 268, CH = SHELF.h, x0 = dayX(0) - CW, [ya, yb] = SHELF.rows.map((y) => y - CH); // the leading edge stands on the day
export default {
  id: "11",
  css: `
${css("#s11")}
#s11 .K-light .solid { fill: color-mix(in oklab, var(--ink) 15%, var(--bg)); stroke: none; }
#s11 .dim { fill: none; stroke: var(--ink2); stroke-width: 1.8; stroke-dasharray: 100 110; }
#s11 .dl { position: absolute; transform: translateX(-50%); font: italic var(--serif-w) 29px/1.2 var(--serif); color: var(--ink); white-space: nowrap; }
#s11 .mark path { fill: none; stroke: var(--link); stroke-width: 2; stroke-dasharray: 2 7; stroke-linecap: round; } #s11 .mark .tri { fill: var(--link); stroke: none; }
#s11 .num { font: 500 17px "JetBrains Mono", monospace; fill: var(--muted); text-anchor: middle; }
#s11 .gone { position: absolute; left: ${x0}px; top: ${ya}px; width: ${CW}px; height: ${CH}px; }
#s11 .gone svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; } #s11 .gone path { fill: none; stroke: var(--ink2); stroke-width: 2; stroke-dasharray: 8 7; }
#s11 .gone i { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; font: italic var(--serif-w) 34px/1 var(--serif); color: var(--ink); }
#s11 .cd > svg.pin { inset: auto; left: ${CW / 2 - 18}px; top: -28px; width: 36px; height: 46px; }
#s11 .pin path { fill: none; stroke: var(--ink); stroke-width: 2.4; stroke-linecap: round; } #s11 .pin circle { fill: var(--surface); stroke: var(--ink); stroke-width: 2.4; }
#s11 .pin .in { fill: var(--link); stroke: var(--link); }
#s11 .ring { fill: none; stroke: var(--link); stroke-width: 3; stroke-dasharray: 100 110; }
#s11 .cnt { position: absolute; left: 1000px; top: 752px; width: 78px; text-align: right; font: var(--display-w) 74px/1 var(--display); color: var(--ink); }
`,
  html(ctx) {
    const D0 = dayX(0), D30 = dayX(30), D37 = dayX(37);
    const pin = `<svg class="pin" viewBox="0 0 36 46"><path d="M18,24V43M10,25H26"/><circle cx="18" cy="13" r="10"/><circle class="in" cx="18" cy="13" r="5"/></svg>`;
    return `${ctx.fig(7, "THIRTY DAYS, THEN SEVEN")}
${house(ctx, "s11", { on: ["cab", "row0", "row1", "row2", "row3", "row4", "up", "box", "night"], hide: ["hands10"], under: { box: `<g id="s11-mi">${mini({ x: BOX[0], y: BOX[1] - 16, w: 42, h: 30 })}</g>` } })}
${homeLabel("s11")}
<svg class="ov" viewBox="0 0 1920 1080">${drawerFront({ id: "s11-d0", x: dx, y: dy, w: dw, h: dh })}</svg>
<div class="sheet" id="s11-rule">${ctx.plate("rule")}</div>
<div class="say" id="s11-grow" style="left:1000px;top:210px">forty a week is 2,080 a year</div>
<svg class="ov" viewBox="0 0 1920 1080">
<path class="dim" pathLength="100" id="s11-dm" d="M${D0},318H${D30}"/><path class="dim" pathLength="100" id="s11-dm1" d="M${D0},309V327M${D30},309V327"/>
<path class="dim" pathLength="100" id="s11-dw" d="M${D30},318H${D37}"/><path class="dim" pathLength="100" id="s11-dw1" d="M${D37},309V327"/>
<g id="s11-nums">${[0, 10, 20, 30, 37].map((d) => `<text class="num" x="${dayX(d)}" y="${RULE.y + 62}">${d}</text>`).join("")}</g></svg>
<div class="dl" id="s11-l30" style="left:${(D0 + D30) / 2}px;top:276px">thirty days</div>
<div class="dl" id="s11-l7" style="left:${(D30 + D37) / 2 + 4}px;top:276px">a week</div>
<div class="gone" id="s11-gone"><svg viewBox="0 0 ${CW} ${CH}"><path d="M1,1H${CW - 22}L${CW - 1},22V${CH - 1}H1Z"/></svg><i id="s11-as" data-layout-allow-overlap>set aside</i><i id="s11-de" data-layout-allow-overlap>deleted</i></div>
${card({ id: "s11-a", x: x0, y: ya, w: CW, h: CH, lines: ["The printer on the", "second floor is", "out of toner."], size: 23, attr: "data-layout-allow-overlap" })}
${card({ id: "s11-b", x: x0, y: yb, w: CW, h: CH, lines: ["I am allergic", "to peanuts."], size: 28, extra: pin })}
<svg class="ov" viewBox="0 0 1920 1080"><g class="mark" id="s11-mark"><path d="M${D0},334V${RULE.y - 14}"/><path class="tri" d="M${D0 - 8},${RULE.y - 14}H${D0 + 8}L${D0},${RULE.y - 2}Z"/></g>
<ellipse class="ring" pathLength="100" id="s11-ring" cx="${dayX(40) - CW / 2}" cy="${yb - 12}" rx="30" ry="30"/></svg>
<div class="say hot" id="s11-pinned" style="left:${dayX(40) - CW - 128}px;top:${yb + 34}px;font-size:36px">pinned</div>
<div class="cnt" id="s11-n">0</div>
<div class="say" id="s11-nt" style="left:1092px;top:758px;font-size:27px">days nobody<br>needed it</div>
<div class="fine" id="s11-fast" style="left:1000px;top:846px;font-size:17px">Days run faster here.</div>
<div class="fine" id="s11-fine" style="left:1292px;top:846px;font-size:17px">Being found protects it for another thirty days.</div>`;
  },
  motion(tl, S, T, k, seg) {
    const { $, $$ } = k, w = (x, n) => k.word(seg, x, n), shapes = "path,line,circle,ellipse,rect";
    const r = $("#s11-rule"), g = (c) => $(".K-" + c, r), DAY = 12.2;
    for (const [c, at] of [["up", 0.05], ["low", 0.2], ["rule", 0.4]]) {
      k.fade(g(c), S + at, 0.3);
      k.draw($$(shapes, g(c)), S + at, 0.5, 0.5);
    }
    k.fade($("#s11-nums"), S + 0.9, 0.4);
    const a = $("#s11-a"), b = $("#s11-b"), gone = $("#s11-gone"), mark = $("#s11-mark");
    tl.fromTo(a, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, S + 0.5);
    tl.fromTo(b, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, S + 0.8);
    tl.fromTo(a, { y: -34 }, { y: 0, duration: 0.45, ease: "power2.in" }, S + 0.5);
    tl.fromTo(b, { y: -34 }, { y: 0, duration: 0.45, ease: "power2.in" }, S + 0.8);
    k.rise($("#s11-grow"), w("heap") - 0.1, { y: 10 });
    // the days run: one clock for the cards, the mark and the number
    const t0 = w("nobody") - 0.45, t1 = w("set") - 0.05, t2 = t1 + 0.75, t3 = w("deleted") - 0.05;
    const num = $("#s11-n"), o = { d: 0 };
    const run = (d0, d1, at, dur, els) => {
      for (const e of els) tl.fromTo(e, { x: d0 * DAY }, { x: d1 * DAY, duration: dur, ease: "sine.inOut", immediateRender: d0 === 0 }, at);
      tl.fromTo(o, { d: d0 }, { d: d1, duration: dur, ease: "sine.inOut", immediateRender: d0 === 0, onUpdate: () => (num.textContent = String(Math.round(o.d))) }, at);
    };
    k.fade([mark, num, $("#s11-nt"), $("#s11-fast")], t0 - 0.5, 0.4);
    run(0, 30, t0, t1 - t0, [a, b, mark]);
    k.draw([$("#s11-dm1")], w("thirty") - 0.15, 0.25, 0);
    k.draw([$("#s11-dm")], w("thirty") - 0.1, 0.5, 0);
    k.rise($("#s11-l30"), w("thirty") - 0.1, { y: 8, dur: 0.4 });
    k.fade($("#s11-fine"), w("thirty") + 0.5, 0.5);
    // thirty: the board ends, and the card goes up into the box
    k.fade(gone, t1, 0.2);
    tl.fromTo(gone, { x: 30 * DAY }, { x: 30 * DAY, duration: 0.01 }, S);
    tl.fromTo(a, { x: 30 * DAY, scale: 1, rotation: 0 }, { x: -568, scale: 0.157, rotation: -8, duration: 0.8, ease: "power2.inOut", immediateRender: false }, t1);
    tl.fromTo(a, { y: 0 }, { y: -62, duration: 0.8, ease: "power2.in", immediateRender: false }, t1); // low at first: it passes under the two labels
    tl.fromTo(a, { opacity: 1 }, { opacity: 0, duration: 0.08, ease: "none", immediateRender: false }, t1 + 0.8);
    const mi = $("#s11-mi");
    tl.fromTo(mi, { opacity: 0 }, { opacity: 1, duration: 0.06, ease: "none" }, t1 + 0.78);
    tl.fromTo(mi, { y: -22 }, { y: 0, duration: 0.3, ease: "power2.in" }, t1 + 0.82);
    k.fade(g("lath"), t1 + 0.1, 0.3);
    k.draw($$(shapes, g("lath")), t1 + 0.1, 0.5, 0.2);
    k.fade($("#s11-as"), t1 + 0.1, 0.25);
    // a week later it is gone, from the box as well
    k.draw([$("#s11-dw")], w("week") - 0.1, 0.35, 0);
    k.draw([$("#s11-dw1")], w("week") + 0.2, 0.2, 0);
    k.rise($("#s11-l7"), w("week") - 0.1, { y: 8, dur: 0.4 });
    run(30, 37, t2, t3 - t2, [b, mark, gone]);
    tl.fromTo($("#s11-gone svg"), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none" }, t3);
    tl.fromTo($("#s11-as"), { opacity: 1 }, { opacity: 0, duration: 0.1, ease: "none", immediateRender: false }, t3);
    k.fade($("#s11-de"), t3 + 0.08, 0.2);
    tl.fromTo(mi, { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, t3);
    // the pinned one stays on its shelf
    run(37, 40, t3 + 0.2, 0.7, [b, mark]);
    const p = w("pinned");
    k.draw([$("#s11-ring")], p - 0.15, 0.5, 0);
    k.rise($("#s11-pinned"), p - 0.1, { y: 8, dur: 0.4 });
  },
  sfx(ctx) {
    const S = ctx.seg.start, t = (x, o = 0) => ctx.word(x) + o;
    return [{ name: "pencil", at: S + 0.1, vol: 0.18 }, { name: "tick", at: S + 0.92, vol: 0.2 }, { name: "tick", at: S + 1.22, vol: 0.2 }, { name: "page", at: t("set"), vol: 0.26 }, { name: "seal", at: t("deleted"), vol: 0.24 }, { name: "tick", at: t("pinned", -0.05), vol: 0.34 }];
  },
};
