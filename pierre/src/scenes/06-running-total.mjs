// 06 · A hundred kilometres, added up. The first ten files of the change laid end to end, each as
// long as its real height, and a counting wheel rolled over them: the number it shows at each
// join is where the next file starts. Then the same wheel over all of it, the road plate at the
// scale that 10 and 11 keep. Every start and the total are the live page's own (FACTS.md, 06).

import { DATA, ROAD, roadBox } from "../../assets/plates/src/geo.mjs";
import { wheelCss, wheelHtml } from "./_wheel.mjs";

const RY = 668, TH = 62, WS = 0.5; // the road's line, a plank's thickness, the wheel's size
const X0 = ROAD.x0, LEN = ROAD.x1 - ROAD.x0;
const last = DATA.first[DATA.first.length - 1], TEN = last[1] + last[2]; // 55,037
const at = (px) => X0 + (LEN * px) / TEN;
const NAMED = { ".clang-format": 0, ".gitignore": 1, ".mailmap": 0, CREDITS: 0 };
const join = at(DATA.first.find((f) => f[0] === ".mailmap")[1]);

export default {
  id: "06",
  css: `${wheelCss("#s06")}
#s06 .full { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; }
#s06 .lab { position: absolute; top: 214px; font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--ink2); white-space: nowrap; }
#s06 .num { position: absolute; left: 124px; top: 240px; font: var(--display-w) 148px/1 var(--display); color: var(--ink); letter-spacing: -0.01em; white-space: nowrap; font-variant-numeric: tabular-nums; }
#s06 .len { position: absolute; right: 126px; top: 240px; font: var(--display-w) 148px/1 var(--display); color: var(--link); letter-spacing: -0.01em; white-space: nowrap; text-align: right; font-variant-numeric: tabular-nums; }
#s06 .pl { position: absolute; top: ${RY}px; height: ${TH}px; background: var(--surface); border: 2.4px solid var(--ink); border-radius: 2px; }
#s06 .pl.thin { border-width: 1.6px; }
#s06 .pl i { position: absolute; left: 14px; right: 14px; top: 50%; height: 0; border-top: 2px dashed var(--con); }
#s06 .st { position: absolute; font: 500 22px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
#s06 .st span { display: block; margin-top: 9px; font: 400 18px/1 "JetBrains Mono", monospace; color: var(--muted); }
#s06 svg.ov { position: absolute; left: 0; top: 0; overflow: visible; fill: none; stroke: var(--link); stroke-width: 2.6; stroke-linecap: round; stroke-linejoin: round; }
#s06 svg.ov path { stroke-dasharray: 100 110; }
#s06 .ld { position: absolute; width: 1.6px; background: var(--con); }
#s06 .at { position: absolute; top: 402px; /* over the wheel's handle, so the wheel can pass */ font: italic var(--serif-w) 32px/1 var(--serif); color: var(--link); white-space: nowrap; }
#s06 .ten { position: absolute; left: 150px; top: 402px; font: italic var(--serif-w) 30px/1 var(--serif); color: var(--link); white-space: nowrap; }
#s06 .rd { position: absolute; }
`,
  html(ctx) {
    const p = `pathLength="100"`;
    const planks = DATA.first.map(([, t, h]) => { const x = at(t), w = at(t + h) - x; return `<div class="pl${w < 30 ? " thin" : ""}" style="left:${x.toFixed(1)}px;width:${Math.max(2.4, w).toFixed(1)}px">${w > 60 ? "<i></i>" : ""}</div>`; }).join("");
    const starts = DATA.first.filter(([n]) => n in NAMED).map(([n, t]) => { const low = NAMED[n], x = at(t); return `<div class="st" style="left:${(x + (low ? 10 : 1)).toFixed(1)}px;top:${RY + TH + 18 + low * 64}px">${t.toLocaleString("en-US")}<span>${n}</span></div>`; }).join("");
    const g = at(DATA.first.find((f) => f[0] === ".gitignore")[1]);
    return `${ctx.fig(4, "THE FIRST TEN FILES, THEN ALL 76,872")}
<div class="lab" id="s06-l1" style="left:130px">RUNNING TOTAL, IN PIXELS</div>
<div class="num" id="s06-num" data-layout-allow-overlap>0</div>
<div class="lab" id="s06-l2" style="right:130px">AT 96 PIXELS TO THE INCH</div>
<div class="len" id="s06-len" data-layout-allow-overlap>0.0 m</div>
<div class="full" id="s06-tenw" style="transform-origin:${X0}px ${RY}px">${planks}</div>
<div class="full" id="s06-starts">${starts}<div class="ld" style="left:${g.toFixed(1)}px;top:${RY + TH + 4}px;height:90px"></div></div>
<svg class="ov" viewBox="0 0 1920 1080" width="1920" height="1080"><path ${p} id="s06-j" d="M${join.toFixed(1)} ${RY + TH + 6}V398"/><path ${p} id="s06-t0" d="M122 ${RY + 8}V418H140"/></svg>
<div class="at" id="s06-a1" style="right:${(1920 - join + 14).toFixed(1)}px">one stops</div>
<div class="at" id="s06-a2" style="left:${(join + 14).toFixed(1)}px">the next starts</div>
<div class="full" id="s06-rv" style="left:${ROAD.x}px;width:${ROAD.w}px;overflow:hidden"><div class="full" id="s06-ri" style="left:${-ROAD.x}px"><div class="rd" style="${roadBox(RY)}">${ctx.plate("road")}</div></div></div>
<div class="ten" id="s06-ten">all ten files are thinner than this line</div>
${wheelHtml("s06-w", RY, WS)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const X0 = 130, X1 = 1790, R = 50, TURN = ((X1 - X0) / R) * (180 / Math.PI), TEN = 55037, ALL = 391316711;
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    k.rise([$("#s06-l1"), $("#s06-num"), $("#s06-l2"), $("#s06-len")], S + 0.1, { y: 14, dur: 0.6, stagger: 0.05 });
    // the ten files, laid end to end
    $$(".pl").forEach((p, i) => tl.fromTo(p, { opacity: 0, y: -46 }, { opacity: 1, y: 0, duration: 0.42, ease: "power3.out" }, S + 0.12 + i * 0.17));
    const st = $$(".st");
    [0.35, 1.2, 1.35, 1.95].forEach((t, i) => k.rise(st[i], S + t, { y: 8, dur: 0.35 }));
    k.fade($(".ld"), S + 1.15, 0.3);
    // where one stops, the next starts
    k.draw([$("#s06-j")], w("starts") + 0.35, 0.5, 0);
    k.rise($("#s06-a2"), w("starts") + 0.45, { y: 10, dur: 0.4 });
    k.rise($("#s06-a1"), w("stops") - 0.25, { y: 10, dur: 0.4 });
    // the wheel over the ten
    const a0 = w("running") - 0.35, a1 = w("place") + 0.15, b0 = a1 + 0.25, b1 = b0 + 0.85, c0 = b1 + 0.1, c1 = w("kilometres") + 0.15;
    const wh = $("#s06-w"), roll = $("#s06-w-r"), hand = $("#s06-w-h");
    k.fade(wh, S + 2.1, 0.4);
    tl.fromTo(wh, { x: X0 }, { x: X1, duration: a1 - a0, ease: "power1.inOut" }, a0);
    tl.fromTo(roll, { rotation: 0, svgOrigin: "0 0" }, { rotation: TURN, svgOrigin: "0 0", duration: a1 - a0, ease: "power1.inOut" }, a0);
    tl.fromTo(hand, { rotation: 0, svgOrigin: "-62 -196" }, { rotation: 160, svgOrigin: "-62 -196", duration: a1 - a0, ease: "power1.inOut" }, a0);
    const out = [$("#s06-starts"), $("#s06-a1"), $("#s06-a2"), $("#s06-j")];
    out.forEach((e) => tl.fromTo(e, { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, b0 - 0.1));
    // pull back: ten files become one end of the road
    tl.fromTo($("#s06-tenw"), { scaleX: 1, scaleY: 1 }, { scaleX: 0.0012, scaleY: 0.37, duration: b1 - b0, ease: "power2.inOut" }, b0);
    tl.fromTo(wh, { x: X1 }, { x: X0, duration: b1 - b0, ease: "power2.inOut", immediateRender: false }, b0);
    k.draw([$("#s06-t0")], b1 - 0.1, 0.5, 0);
    k.rise($("#s06-ten"), b1 + 0.05, { y: 10, dur: 0.45 });
    // ... and the wheel over all of it
    const D = c1 - c0;
    tl.fromTo(wh, { x: X0 }, { x: X1, duration: D, ease: "power1.inOut", immediateRender: false }, c0);
    tl.fromTo(roll, { rotation: TURN, svgOrigin: "0 0" }, { rotation: TURN * 2, svgOrigin: "0 0", duration: D, ease: "power1.inOut", immediateRender: false }, c0);
    tl.fromTo(hand, { rotation: 160, svgOrigin: "-62 -196" }, { rotation: 1240, svgOrigin: "-62 -196", duration: D, ease: "power1.inOut", immediateRender: false }, c0);
    tl.fromTo($("#s06-rv"), { x: -1700 }, { x: 0, duration: D, ease: "power1.inOut" }, c0);
    tl.fromTo($("#s06-ri"), { x: 1700 }, { x: 0, duration: D, ease: "power1.inOut" }, c0);
    // both numbers read the wheel
    const num = $("#s06-num"), len = $("#s06-len"), q = (p) => (p <= 0 ? 0 : p >= 1 ? 1 : p < 0.5 ? 2 * p * p : 1 - 2 * (1 - p) * (1 - p));
    const show = (t) => {
      const px = t < c0 ? TEN * q((t - a0) / (a1 - a0)) : TEN + (ALL - TEN) * q((t - c0) / D), m = (px / 96) * 0.0254;
      num.textContent = Math.round(px).toLocaleString("en-US");
      len.textContent = m < 999.95 ? m.toFixed(1) + " m" : (m / 1000).toFixed(1) + " km";
    };
    const clock = { t: S };
    tl.fromTo(clock, { t: S }, { t: S + T, duration: T, ease: "none", onUpdate: () => show(clock.t) }, S);
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.seg.start + 0.3, vol: 0.12 },
      { name: "tick", at: ctx.word("stops"), vol: 0.16 },
      { name: "whoosh", at: ctx.word("whole") - 0.3, vol: 0.14 },
      { name: "seal", at: ctx.word("kilometres") + 0.1, vol: 0.2 },
    ];
  },
};
