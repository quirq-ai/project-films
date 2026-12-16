// 05 · Nobody can guess every leaf. The lab's own drawing machine (lab/toy.py, version "draw"):
// the two pictures it saw, what came next, and what it drew, all from lab/data.json. The engraved
// room turns into the same room in 32 by 32 pixels, the drawing comes out row by row (the HUD counts
// its 1,024 pixels), and the window comes out as one grey: the average of every leaf it could be.

import { roomSvg } from "../../assets/plates/src/room-geo.mjs";
import { kitCss } from "./_kit.mjs";
import { DATA, inWindow, pic, pixCss, rows } from "./_toy.mjs";

const D = DATA.drawn, Y = 262, c = 13;
const SEEN = { x: 134, c: 6 }, NEXT = { x: 392 }, DREW = { x: 868 }, R = { x: 1352, w: 440 };
const only = (grid) => rows(grid, c, { from: 2, to: 14, skip: (x, y) => !inWindow(x, y) });

export default {
  id: "05",
  css: `${kitCss("#s05")}${pixCss("#s05")}
#s05 .win { fill: var(--surface); }
#s05 .wo { fill: none; stroke: var(--link); stroke-width: 4; stroke-dasharray: 100 110; }
#s05 .head { stroke: var(--link); stroke-width: 4; }
#s05 .eng { position: absolute; left: 10px; top: 10px; background: var(--pbg); overflow: hidden; }
#s05 .n { left: ${R.x - 6}px; top: 262px; font-size: 188px; line-height: 0.92; color: var(--link); }
#s05 .nt { left: ${R.x}px; top: 456px; font-size: 46px; }
#s05 .bar { position: absolute; left: ${R.x}px; width: ${R.w}px; height: 40px; border: 2px solid var(--ink); border-radius: 3px; overflow: hidden; }
#s05 .bar i { position: absolute; left: 0; top: 0; bottom: 0; background: repeating-linear-gradient(-45deg, var(--link) 0 2px, transparent 2px 9px), color-mix(in oklab, var(--link) 22%, transparent); border-right: 2.5px solid var(--link); transform-origin: 0 50%; }
#s05 .bl { left: ${R.x}px; font-size: 25px; color: var(--ink2); white-space: nowrap; }
#s05 .g { left: ${DREW.x - 8}px; top: 704px; font-size: 30px; }
#s05 .also { left: ${NEXT.x - 8}px; top: 784px; width: 1400px; font-size: 26px; }
`,
  html(ctx) {
    const w = 32 * c;
    return `${ctx.fig(2, "LOCAL RUN, FIVE SEEDS · A SMALL MACHINE THAT DRAWS")}
<div class="lab" id="s05-h0" style="left:${SEEN.x - 8}px;top:226px">IT SAW THESE</div>
<div class="lab" id="s05-h1" style="left:${NEXT.x - 8}px;top:226px">WHAT CAME NEXT</div>
<div class="lab" id="s05-h2" style="left:${DREW.x - 8}px;top:226px">WHAT IT DREW</div>
<div class="lab" id="s05-h3" style="left:${R.x}px;top:226px">WHERE ITS ERROR IS</div>
${pic({ id: "s05-s0", x: SEEN.x, y: Y, cell: SEEN.c, grid: D.seen[0] })}${pic({ id: "s05-s1", x: SEEN.x, y: Y + 224, cell: SEEN.c, grid: D.seen[1] })}
${pic({ id: "s05-t", x: NEXT.x, y: Y, cell: c, grid: D.truth,
      inner: `<g id="s05-w1" opacity="0"><rect class="win" x="${4 * c}" y="${2 * c}" width="${24 * c}" height="${12 * c}"/>${only(D.seen[0])}</g><g id="s05-w2" opacity="0"><rect class="win" x="${4 * c}" y="${2 * c}" width="${24 * c}" height="${12 * c}"/>${only(D.seen[1])}</g><rect class="wo" id="s05-o1" pathLength="100" x="${4 * c - 5}" y="${2 * c - 5}" width="${24 * c + 10}" height="${12 * c + 10}" rx="4"/>`,
      over: `<div class="eng" id="s05-eng" style="width:${w}px;height:${w}px"><svg class="en" style="--sw:2.1px" width="${w}" height="${w}" viewBox="0 0 ${w} ${w}">${roomSvg({ u: c, id: "s05e", cup: 14 })}</svg></div>` })}
${pic({ id: "s05-g", x: DREW.x, y: Y, cell: c, grid: D.guess, inner: `<line class="head" id="s05-head" x1="-6" x2="${w + 6}" y1="0" y2="0"/><rect class="wo" id="s05-o2" pathLength="100" x="${4 * c - 5}" y="${2 * c - 5}" width="${24 * c + 10}" height="${12 * c + 10}" rx="4"/>` })}
<div class="it g" id="s05-n1">one grey, the average leaf</div>
<div class="dis n" id="s05-n" data-layout-allow-overlap>89%</div><div class="dis nt" id="s05-nt">of its error is leaves</div>
<div class="src bl" id="s05-b1t" style="top:536px">the window, of the picture<span id="s05-b1v">: 28%</span></div><div class="bar" id="s05-b1" style="top:572px"><i style="width:${(100 * 24 * 12) / 1024}%"></i></div>
<div class="src bl" id="s05-b2t" style="top:630px">the window, of the error<span id="s05-b2v">: 88.7 to 89.3%</span></div><div class="bar" id="s05-b2" style="top:666px"><i style="width:89%"></i></div>
<div class="src also" id="s05-also">It does find the cup, in 1,000 of 1,000 fresh pictures: drawing works.</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    tl.fromTo([$("#s05-t"), $("#s05-s0"), $("#s05-s1"), $("#s05-g")], { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out", stagger: 0.08 }, S + 0.02);
    ["#s05-h1", "#s05-h0", "#s05-h2", "#s05-h3"].forEach((q, i) => k.rise($(q), S + 0.16 + i * 0.1, { y: 8, dur: 0.4 }));
    // the engraving becomes pixels, top to bottom
    tl.fromTo($("#s05-eng"), { clipPath: "inset(0% 0% 0% 0%)" }, { clipPath: "inset(100% 0% 0% 0%)", duration: 0.9, ease: "power1.inOut" }, S + 0.55);
    // the drawing comes out row by row; the counter counts its pixels
    const rows = Array.from($("#s05-g .rows").children), a = w("drawing") + 0.1, b = w("window") + 0.6, dt = (b - a) / 32, H = 32 * 13;
    rows.forEach((r, i) => {
      tl.fromTo(r, { opacity: 0 }, { opacity: 1, duration: 0.06, ease: "none" }, a + i * dt);
      k.counter(a + i * dt, "PIXELS DRAWN", (i + 1) * 32, 0.08);
    });
    tl.fromTo($("#s05-head"), { y: 0, opacity: 1 }, { y: H, opacity: 1, duration: b - a, ease: "none" }, a);
    tl.fromTo($("#s05-head"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, b);
    // the leaves move: three real windows, one after another, ending on the true one
    const o = { v: 0 }, w1 = $("#s05-w1"), w2 = $("#s05-w2"), f0 = w("leaves") - 0.1, f1 = w("window") + 0.9;
    tl.fromTo(o, { v: 0 }, { v: 1, duration: f1 - f0, ease: "none", onUpdate: () => {
      const i = o.v <= 0 || o.v >= 1 ? 0 : Math.floor(((o.v * (f1 - f0)) / 0.2) % 3);
      w1.setAttribute("opacity", i === 1 ? 1 : 0);
      w2.setAttribute("opacity", i === 2 ? 1 : 0);
    } }, f0);
    k.draw([$("#s05-o1")], w("window") - 0.1, 0.6, 0);
    k.draw([$("#s05-o2")], w("guess") - 0.05, 0.6, 0);
    k.rise($("#s05-n1"), w("each") - 0.05, { y: 12, dur: 0.5 });
    // where the error is
    const e = w("nine") - 0.25;
    k.rise([$("#s05-b1t"), $("#s05-b1"), $("#s05-b2t"), $("#s05-b2")], S + 0.5, { y: 10, dur: 0.5, stagger: 0.06 });
    tl.fromTo($("#s05-b1 i"), { scaleX: 0 }, { scaleX: 1, duration: 0.7, ease: "power3.out" }, w("window") + 0.1);
    tl.fromTo($("#s05-b2 i"), { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: "power3.out" }, e);
    k.fade($("#s05-b1v"), w("window") + 0.4, 0.3);
    k.fade($("#s05-b2v"), w("tenths"), 0.3);
    k.fade($("#s05-n"), e, 0.25);
    k.countUp($("#s05-n"), e, 1.1, 0, 89, (v) => Math.round(v) + "%");
    k.rise($("#s05-nt"), w("error") - 0.1, { y: 14, dur: 0.5 });
    k.rise($("#s05-also"), w("draw") - 0.1, { y: 10, dur: 0.5 });
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.word("drawing") + 0.1, vol: 0.16 },
      { name: "keys", at: ctx.word("leaves") + 0.4, vol: 0.14 },
      { name: "tick", at: ctx.word("nine") + 0.6, vol: 0.2 },
    ];
  },
};
