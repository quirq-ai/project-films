// 17 · The outline holds. A drawing of the idea, not a plot: round the violin, the nearest one in
// a hundred. More dots arrive as the crowd grows, and the ring stays where it was, for both
// models; that ring is the coastline of frame 12 and of the last frame. Inside it, the streets
// differ. The three hundreds are Koepke 2026, figure 4: 13.5, then about 12 and about 12.

import { hundred, hundredCss, icon, iconCss, mapCss, smallCss, thingCss } from "./_parts.mjs";
import { coast, lanes, pin, pairCss, sheet, PINS } from "./_maps.mjs";
import { MAP, onLand, r1, rng } from "../../assets/plates/src/world.mjs";

const S = 0.97, CX = [430, 1080], Y = 470;
/** Dots over the whole sheet: [inside the ring, outside], as one path each. */
const dots = (seed, n) => {
  const R = rng(seed), out = ["", ""];
  for (let i = 0; i < n; i++) {
    const x = (R() - 0.5) * (MAP.w - 34), y = MAP.cy + (R() - 0.5) * (MAP.h - 34);
    out[onLand(x, y) ? 0 : 1] += `M${r1(x)} ${r1(y)}h.01`;
  }
  return out;
};
const LAYERS = [[70, 7], [420, 4.6], [2400, 2.6]];
const panel = (id, x, seed, T) => `<g class="map" id="${id}" transform="translate(${x} ${Y + 18 * S}) scale(${S})">${sheet()}
${LAYERS.map(([n, w], i) => { const [a, b] = dots(seed + i, n); return `<g class="dl d${i + 1}" stroke-width="${w}"><path class="o" d="${b}"/><path class="i" d="${a}"/></g>`; }).join("")}
<g class="ctry">${lanes(T)}</g>${coast()}${pin(`${id}-v`, "violin", PINS[T].violin)}</g>`;
const ROWS = [["10", "1,024", "13.5", 13.5], ["10,000", "a million", "about 12", 12], ["150,000", "fifteen million", "about 12", 12]];

export default {
  id: "17",
  css: `${thingCss("#s17")}${mapCss("#s17")}${pairCss("#s17")}${hundredCss("#s17")}${iconCss("#s17")}${smallCss("#s17")}
#s17 .map .dl path { stroke-dasharray: none; stroke: var(--muted); }
#s17 .map .dl .i { stroke: var(--link); }
#s17 .map .dl .o { opacity: .62; }
#s17 .map .m-water { display: none; }
#s17 .map .m-coast path { stroke: var(--link); stroke-width: 4.6; }
#s17 .hd { top: 218px; }
#s17 .row { position: absolute; left: 1452px; width: 360px; height: 176px; }
#s17 .row .hundred { left: 0; top: 0; }
#s17 .row b { position: absolute; left: 180px; top: 2px; font: var(--display-w) 52px/1 var(--display); color: var(--link); white-space: nowrap; }
#s17 .row i { position: absolute; left: 182px; top: 66px; font: italic var(--serif-w) 27px/1.15 var(--serif); color: var(--ink2); white-space: nowrap; }
#s17 .key { position: absolute; left: 118px; top: 742px; font: var(--display-w) 56px/1.08 var(--display); color: var(--ink); white-space: nowrap; }
#s17 .key em { font-style: normal; color: var(--link); }`,
  html(ctx) {
    return `${ctx.fig(12, "KOEPKE AND OTHERS, 2026 · THE LIST IS ALWAYS THE NEAREST ONE IN A HUNDRED")}
<div class="hd" id="s17-h1" style="left:120px">${icon("sees", 36)}<span>SEES</span></div><div class="hd" id="s17-h2" style="left:770px">${icon("reads", 36)}<span>READS</span></div>
<svg class="over" viewBox="0 0 1920 1080">${panel("s17-a", CX[0], 301, "A")}${panel("s17-b", CX[1], 907, "B")}</svg>
<div class="key" id="s17-k1">The nearest one in a hundred</div>
<div class="key" id="s17-k2"><em>The same outline.</em> <span id="s17-k3">Other streets inside it.</span></div>
<div class="small" id="s17-n" style="left:120px;top:822px">A DRAWING OF THE IDEA, NOT A PLOT</div>
<div class="small" id="s17-rh" style="left:1452px;top:214px">MATCHED, IN A HUNDRED</div>
${ROWS.map(([a, b, t, v], i) => `<div class="row" id="s17-r${i + 1}" style="top:${256 + i * 204}px">${hundred(v, 160)}<b>${t}</b><i>${a}<br>of ${b}</i></div>`).join("")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    tl.fromTo($$(".map"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, S + 0.02);
    k.rise($$("#s17-h1, #s17-h2"), S + 0.15, { y: 10, dur: 0.4, stagger: 0.1 });
    k.pop($$(".pi"), S + 0.2, { from: 0.4, stagger: 0.1 });
    tl.fromTo($$(".d1"), { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "none" }, S + 0.3);
    k.fade($("#s17-n"), S + 0.5, 0.5);
    k.fade($("#s17-rh"), S + 0.4, 0.5);
    tl.fromTo($$(".row .b"), { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "none", stagger: 0.1 }, S + 0.4);
    const put = (n, at) => {
      tl.fromTo($("#s17-r" + n + " i"), { opacity: 0, x: 8 }, { opacity: 1, x: 0, duration: 0.35, ease: "power2.out" }, at);
    };
    const fill = (n, at) => {
      tl.fromTo($$("#s17-r" + n + " .f"), { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none", stagger: 0.03 }, at);
      tl.fromTo($("#s17-r" + n + " b"), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" }, at + 0.15);
    };
    // the crowd grows, and the list with it
    put(1, S + 0.6);
    fill(1, S + 0.7);
    tl.fromTo($$(".d2"), { opacity: 0 }, { opacity: 1, duration: 0.7, ease: "none" }, w("grow") - 0.1);
    put(2, w("grow"));
    tl.fromTo($$(".d3"), { opacity: 0 }, { opacity: 1, duration: 0.8, ease: "none" }, w("crowd") - 0.1);
    put(3, w("crowd"));
    // the nearest one in a hundred: the ring
    k.draw($$(".m-coast path"), w("nearest") - 0.3, 1.2, 0.05, "power2.inOut");
    k.rise($("#s17-k1"), w("nearest") - 0.1, { y: 12, dur: 0.45 });
    // holds steady
    fill(2, w("holds") - 0.25);
    fill(3, w("steady") - 0.35);
    // the rough outline, not the details
    const out = w("rough") - 0.35;
    tl.fromTo($$(".dl"), { opacity: 1 }, { opacity: 0, duration: 0.5, ease: "none", immediateRender: false }, out);
    tl.fromTo($("#s17-k1"), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, out - 0.1);
    k.rise($("#s17-k2"), out + 0.15, { y: 12, dur: 0.45 });
    tl.fromTo($("#s17-k3"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, w("not") - 0.1);
    for (const id of ["#s17-a", "#s17-b"]) {
      k.draw($$(id + " .m-mains path"), w("not") - 0.25, 0.4, 0.3);
      k.draw($$(id + " .m-lanes path"), w("not") - 0.1, 0.3, 0.7, "none");
    }
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("nearest"), vol: 0.2 },
      { name: "tick", at: ctx.word("steady"), vol: 0.18 },
      { name: "page", at: ctx.word("details") - 0.2, vol: 0.18 },
    ];
  },
};
