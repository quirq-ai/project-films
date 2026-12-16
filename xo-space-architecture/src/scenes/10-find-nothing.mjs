// 10 · What looking costs. A minute on one line: 58 looks, 58 ticks, nothing found. The time they took
// together, 1.87 seconds, stands on the same line at the same scale. Under it, from the first second, a
// bell's minute: empty all the while.
import { at } from "../../assets/plates/src/square-geo.mjs";
import { bell, bellCss } from "./_bells.mjs";
import { withKit } from "./_motion.mjs";
import { small, square, squareCss } from "./_square.mjs";

// the minute, on the screen: 1,600 pixels for 60 seconds
const X = 190, W = 1570, SEC = W / 60, Y = 664, TH = 50, YB = 838;
const N = 58, SUM = 1.87, HUNDRED = 19.94;
const TICKS = Array.from({ length: N }, (_, i) => `<i style="left:${(X + (i + 0.5) * (W / N)).toFixed(1)}px"></i>`).join("");
const axis = (y, id) => `<path id="${id}" pathLength="100" d="M${X} ${y}H${X + W}"/>` + Array.from({ length: 7 }, (_, i) => `<path class="${id}t" pathLength="100" d="M${X + i * 10 * SEC} ${y}v9"/>`).join("");
// every front at once: what is left of the light when the film runs faster than it can be shown
const FRONTS = [at(0, 752), at(0, 0), at(752, 0), at(752, 0, 112), at(0, 0, 112), at(0, 752, 112)].map((p) => p.map((v) => v.toFixed(1)).join(" "));

export default {
  id: "10",
  css: `${squareCss("#s10")}${bellCss("#s10")}
#s10 .blur { fill: var(--link); stroke: none; fill-opacity: 0.2; opacity: 0; stroke-dasharray: none; }
#s10 .tal { position: absolute; top: 312px; }
#s10 .tal b { display: block; font: var(--display-w) 150px/0.9 var(--display); color: var(--ink); font-variant-numeric: tabular-nums; }
#s10 .tal span { display: block; margin-top: 18px; font: 400 18px/1.45 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--ink2); white-space: nowrap; }
#s10 .tick i { position: absolute; top: ${Y - TH}px; width: 3px; height: ${TH}px; margin-left: -1.5px; background: var(--link); }
#s10 .ax { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; }
#s10 .ax > path { fill: none; stroke: var(--ink); stroke-width: 2.2; stroke-dasharray: 100 110; }
#s10 .ax .hun { stroke: var(--ink2); stroke-width: 1.6; stroke-dasharray: 7 6; fill: none; }
#s10 .sum { position: absolute; left: ${X}px; top: ${Y - TH}px; width: ${(SUM * SEC).toFixed(1)}px; height: ${TH}px; background: var(--link); transform-origin: 0 50%; }
#s10 .nu { position: absolute; top: ${Y + 16}px; width: 80px; margin-left: -40px; text-align: center; font: 400 18px/1 "JetBrains Mono", monospace; color: var(--ink2); }
#s10 .sm { line-height: 1; }
#s10 .in { color: var(--ink); font-weight: 500; }`,
  html(ctx) {
    const hx = X + HUNDRED * SEC;
    return `${ctx.fig(7, "LOCAL RUN · A QUIET MINUTE")}
<div class="ttl" id="s10-ttl">Most looks find nothing</div>
<div class="tal" style="left:118px" id="s10-t0"><b id="s10-n" data-layout-allow-overlap>0</b><span data-layout-allow-overlap>LOOKS<br>IN ONE MINUTE</span></div>
<div class="tal" style="left:408px" id="s10-t1"><b data-layout-allow-overlap>0</b><span data-layout-allow-overlap>CHANGES<br>FOUND</span></div>
${square(ctx, "s10-sq", { style: small(0.62, 681, 70) }).replace('<g class="lite"', `<path class="blur" id="s10-blur" d="M${FRONTS.join("L")}Z"/><g class="lite"`)}
<div class="say" style="left:118px;top:${Y - TH - 56}px" id="s10-lk">looking</div>
<div class="sm" style="right:${1920 - X - W}px;top:${Y - TH - 42}px" id="s10-p1">AS IN LIFE</div>
<div class="sm" style="right:${1920 - X - W}px;top:${Y - TH - 42}px" id="s10-p2">THE REST OF THE MINUTE, 30 TIMES FASTER</div>
<div class="tick" id="s10-ticks">${TICKS}</div>
<div class="sum" id="s10-sum"></div>
<svg class="ax" viewBox="0 0 1920 1080">${axis(Y, "s10-a")}${axis(YB, "s10-b")}<rect class="hun" id="s10-hun" x="${X}" y="${Y - TH}" width="${(HUNDRED * SEC).toFixed(1)}" height="${TH}"/>${bell("s10-bell", 138, 776, 0.94)}<path id="s10-rg" pathLength="100" d="M${X + 37 * SEC} ${YB - TH}V${YB}"/><path id="s10-bu" pathLength="100" d="M${X} 779C${X + 18} 776 ${X + 42} 781 ${X + 66} 777"/></svg>
${[0, 10, 20, 30, 40, 50, 60].map((s) => `<div class="nu" style="left:${(X + s * SEC).toFixed(1)}px">${s}${s === 60 ? " S" : ""}</div>`).join("")}
<div class="sm in" style="left:${X}px;top:${Y - TH - 28}px" id="s10-ten">TEN FOLDERS 1.9 S</div>
<div class="sm" style="left:${hx + 16}px;top:${Y - TH / 2 - 9}px" id="s10-hu">A HUNDRED 19.9 S</div>
<div class="sm" style="right:${1920 - X - W}px;top:${Y - TH / 2 - 9}px" id="s10-busy">THIS MAC WAS BUSY WITH OTHER WORK</div>
<div class="say" style="left:${X}px;top:${YB - TH - 44}px" id="s10-bl">a bell</div>
<div class="sm in" style="left:${X}px;top:${YB + 18}px" id="s10-z">NOTHING, UNTIL IT RINGS</div>`;
  },
  motion: withKit(function (tl, S, T, k, seg, el, H, G, $, $$, w) {
    const sq = $("#s10-sq"), ticks = $$("#s10-ticks i"), num = $("#s10-n"), bl = $("#s10-blur"), bell = $("#s10-bell");
    const t0 = 0.62, fast = 2.75, full = 4.65, add = w("looking") - 0.1, gone = add + 1.0, again = w("bell") + 0.4, rings = w("rings") - 0.05;
    k.rise($("#s10-ttl"), S + 0.1, { y: 14, dur: 0.5 });
    tl.fromTo(sq, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none" }, S + 0.05);
    k.rise([$("#s10-t0"), $("#s10-t1")], S + 0.2, { y: 14, dur: 0.45, stagger: 0.12 });
    k.draw([$("#s10-a")], S + 0.1, 0.5, 0);
    k.draw($$(".s10-at"), S + 0.3, 0.2, 0.3);
    k.fade($$(".nu"), S + 0.35, 0.3);
    k.rise($("#s10-lk"), S + 0.4, { y: 8, dur: 0.35 });
    // which look we are at: three at the true pace, the others faster
    const at = (i) => (i < 3 ? t0 + i : fast + ((i - 2.5) / 55) * (full - fast)), BEAR = 219;
    H.run((t) => {
      let n = 0;
      ticks.forEach((e, i) => {
        const a = at(i), on = t >= a;
        if (on) n = i + 1;
        const q = H.s01(t, add + (i / 58) * 0.45, add + 0.55 + (i / 58) * 0.45), x = parseFloat(e.style.left);
        const land = G.X + ((i + 0.5) / 58) * G.SUM * G.SEC;
        e.style.transform = "translateX(" + ((land - x) * q).toFixed(2) + "px) scale(" + (1 - 0.7 * q).toFixed(3) + "," + (on ? 0.55 + 0.45 * H.l01(t, a, a + 0.12) : 0).toFixed(3) + ")";
        e.style.transformOrigin = "50% 100%";
        e.style.opacity = on && t < gone + 0.02 ? 1 : 0;
      });
      num.textContent = n;
      // the lens: one turn a tick, then too fast to be seen, then as in life again
      const slow = t < fast ? t : t - again, lit = t < fast ? H.s01(t, 0.1, 0.4) * (1 - H.s01(t, fast - 0.15, fast + 0.1)) : H.s01(t, again, again + 0.5);
      H.look(sq, BEAR + 360 * (slow - (t < fast ? t0 : 0)), lit);
      sq.style.setProperty("--on", 1);
      bl.style.opacity = (H.s01(t, fast - 0.1, fast + 0.25) * (1 - H.s01(t, full, full + 0.4))).toFixed(3);
      H.bell(bell, t, [rings]);
    });
    k.fade($("#s10-p1"), S + 0.25, 0.25);
    H.to($("#s10-p1"), { opacity: 1 }, { opacity: 0 }, S + fast - 0.15, 0.15, "none");
    k.fade($("#s10-p2"), S + fast, 0.2);
    H.to($("#s10-p2"), { opacity: 1 }, { opacity: 0 }, S + add + 0.2, 0.25, "none");
    // all of them together
    tl.fromTo($("#s10-sum"), { opacity: 0 }, { opacity: 1, duration: 0.08, ease: "none" }, S + gone - 0.06);
    H.to($("#s10-lk"), { opacity: 1 }, { opacity: 0 }, S + gone - 0.35, 0.2, "none");
    k.rise($("#s10-ten"), S + gone - 0.1, { y: 8, dur: 0.35 });
    k.fade($("#s10-busy"), S + gone + 0.2, 0.4);
    k.fade([$("#s10-hun"), $("#s10-hu")], S + w("minute") - 0.1, 0.4);
    // a bell's minute, there from the start and empty; underlined when the voice comes to it
    k.draw([$("#s10-b")], S + 0.25, 0.5, 0);
    k.draw($$(".s10-bt"), S + 0.45, 0.2, 0.3);
    k.fade(bell, S + 0.45, 0.3);
    k.rise($("#s10-bl"), S + 0.5, { y: 8, dur: 0.35 });
    k.draw([$("#s10-bu")], S + w("bell") - 0.1, 0.35, 0);
    k.rise($("#s10-z"), S + w("nothing", 1) - 0.1, { y: 8, dur: 0.35 });
    k.draw([$("#s10-rg")], S + rings + 0.05, 0.2, 0);
  }, { X, SEC, SUM }),
  sfx(ctx) {
    const s = ctx.seg.start;
    return [...[0.62, 1.62, 2.62].map((x) => ({ name: "tick", at: s + x, vol: 0.16 })), { name: "whoosh", at: ctx.word("looking") + 0.1, vol: 0.16 }, { name: "pencil", at: ctx.word("bell") - 0.1, vol: 0.14 }, { name: "bell", at: ctx.word("rings") - 0.05, vol: 0.16 }];
  },
};
