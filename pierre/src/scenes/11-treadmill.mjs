// 11 · So the page is a treadmill. At the top the road at its own scale, with Chrome's 8.9 km
// and the 3.2 km page marked on it; below, that page 21 times larger, as a walking machine. The
// tab walks to 11,000,000, the belt takes it back to 2,000,000, the panel keeps the difference,
// and on the road nothing has moved. The two rows of numbers are the live page's own, read
// before and after one turn of the wheel (lab/live.mjs, step 5; FACTS.md, frame 11).

import { CHROME, ROAD, TOTAL, roadBox, sx } from "../../assets/plates/src/geo.mjs";

const MP = { s: 0.95, x: 120, y: 66 }; // where the machine's plate sits
const RY = 244, YOU = sx(11_000_156), MILL = (ROAD.x1 - ROAD.x0) * (12_000_000 / TOTAL);

export default {
  id: "11",
  css: `
#s11 .rd { position: absolute; }
#s11 .ml { position: absolute; left: ${MP.x}px; top: ${MP.y}px; width: ${1600 * MP.s}px; height: ${1000 * MP.s}px; }
#s11 .plate-svg .K { color: var(--ink); }
#s11 .plate-svg .K-cleats { color: var(--ink2); }
#s11 .plate-svg .K-cleats path { stroke-dasharray: none; }
#s11 .plate-svg .K-win { color: var(--link); }
#s11 .plate-svg .K-win path { fill: var(--surface); }
#s11 .plate-svg .K-win .ln { fill: none; color: var(--ink2); stroke: var(--ink2); }
#s11 .ttl { position: absolute; left: 250px; top: 356px; font: var(--display-w) 66px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s11 .ttl b { font-weight: var(--display-w); color: var(--link); }
#s11 svg.ov { position: absolute; left: 0; top: 0; overflow: visible; fill: none; stroke: var(--link); stroke-width: 2.6; stroke-linecap: round; stroke-linejoin: round; }
#s11 svg.ov path { stroke-dasharray: 100 110; }
#s11 .mini { position: absolute; left: ${ROAD.x0}px; top: ${RY + 27}px; width: ${MILL.toFixed(1)}px; height: 9px; background: var(--link); border-radius: 2px; }
#s11 .tag { position: absolute; font: italic var(--serif-w) 25px/1 var(--serif); color: var(--ink2); white-space: nowrap; }
#s11 .you { position: absolute; left: ${(YOU - 9).toFixed(1)}px; top: ${RY - 24}px; width: 0; height: 0; border: 9px solid transparent; border-top: 18px solid var(--link); border-bottom: 0; }
#s11 .odo { position: absolute; left: ${MP.x + 1246 * MP.s}px; width: ${264 * MP.s}px; top: ${MP.y + 334 * MP.s}px; height: ${70 * MP.s}px; display: grid; place-items: center; font: 600 38px/1 "JetBrains Mono", monospace; color: var(--link); }
#s11 .odl { position: absolute; left: ${MP.x + 1246 * MP.s}px; width: ${264 * MP.s}px; top: ${MP.y + 304 * MP.s}px; text-align: center; font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--ink2); }
#s11 .tr { position: absolute; left: 556px; width: 560px; height: 36px; font: 500 25px/36px "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
#s11 .tr span { position: absolute; top: 0; }
#s11 .tr .a { left: 0; width: 152px; text-align: right; } #s11 .tr .p { left: 162px; } #s11 .tr .b { left: 186px; width: 150px; text-align: right; } #s11 .tr .q { left: 350px; } #s11 .tr .c { left: 380px; width: 152px; text-align: right; }
#s11 .tr.h { font: 500 17px/20px "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--ink2); }
#s11 .tr.n .b, #s11 .tr.n .c { color: var(--link); font-weight: 600; }
#s11 .wp { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; }
#s11 .back { position: absolute; left: 556px; width: 560px; top: 600px; text-align: center; font: italic var(--serif-w) 32px/1 var(--serif); color: var(--link); }
#s11 .same { position: absolute; left: 1496px; top: 520px; font: var(--display-w) 52px/1.06 var(--display); color: var(--link); white-space: nowrap; }
#s11 .same small { display: block; margin-top: 16px; font: 500 20px/1.45 "JetBrains Mono", monospace; color: var(--ink2); }
`,
  html(ctx) {
    const p = `pathLength="100"`, CX = sx(CHROME);
    const row = (id, cls, a, b, c) => `<div class="tr ${cls}" id="s11-${id}"><span class="a">${a}</span><span class="p">+</span><span class="b">${b}</span><span class="q">=</span><span class="c">${c}</span></div>`;
    return `${ctx.fig(8, "TO SCALE ON THE ROAD, AND 21 TIMES LARGER BELOW")}
<div class="rd" style="${roadBox(RY)}" id="s11-rd">${ctx.plate("road-line")}</div>
<div class="mini" id="s11-mini"></div>
<div class="you" id="s11-you"></div><div class="tag" id="s11-yl" style="left:${(YOU + 17).toFixed(1)}px;top:${RY - 32}px;color:var(--link)">you</div>
<div class="tag" id="s11-cl" style="left:${(CX + 12).toFixed(1)}px;top:${RY - 32}px">8.9 km, where Chrome stops</div>
<div class="wp" id="s11-wp"><div class="tr h" id="s11-th" style="top:476px"><span class="a">PAGE</span><span class="b">CARRIED</span><span class="c">YOUR PLACE</span></div>
${row("r1", "", "10,999,756", "0", "10,999,756").replace('class="tr "', 'class="tr" style="top:502px"')}
<svg class="ov" viewBox="0 0 1920 1080" width="1920" height="1080"><path ${p} id="s11-bk" d="M1112 648H558M576 638L556 648L576 658"/></svg>
<div class="back" id="s11-bl">back 2.4 km</div></div>
${row("r2", "n", "2,000,000", "9,000,156", "11,000,156").replace('class="tr n"', 'class="tr n" style="top:546px"')}
<div class="ml" id="s11-ml">${ctx.plate("mill")}</div>
<svg class="ov" viewBox="0 0 1920 1080" width="1920" height="1080">
<path ${p} id="s11-cm" style="stroke:var(--ink);stroke-width:3" d="M${CX.toFixed(1)} ${RY - 26}V${RY + 34}"/>
<path ${p} id="s11-ar" d="M119 ${RY + 14}C78 400 96 560 178 652M158 634L178 652L173 626"/>
</svg>
<div class="ttl" id="s11-t">DiffsHub's page is a treadmill,</div><div class="ttl" id="s11-t2" style="left:934px;color:var(--link)">3.2 km long</div>
<div class="odl" id="s11-ol">CARRIED BY THE BELT</div><div class="odo" id="s11-odo">0</div>
<div class="same" id="s11-sm">Same lines<small>the same 2 files,<br>the same 1,783 pieces</small></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const ml = $("#s11-ml .plate-svg"), mx = (px) => 120 + (px / 1e6) * 96;
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    k.drawPlate($("#s11-rd .plate-svg"), S - 0.2, 2.4, { lbl: 0.4, lblSpan: 0.4, mainSpread: 0.1, detSpread: 0.1 });
    k.draw([$("#s11-cm")], S + 0.5, 0.4, 0);
    k.fade($("#s11-cl"), S + 0.65, 0.4);
    k.rise($("#s11-t"), S + 0.15, { y: 18, dur: 0.6 });
    k.drawPlate(ml, S + 0.05, 4.2, { lbl: 1.5, lblSpan: 0.4, mainSpread: 0.2, detSpread: 0.2 });
    k.draw([...$$(".K-drumA path"), ...$$(".K-drumB path")], S + 0.9, 0.5, 0.1);
    k.fade($(".K-cleats"), S + 1.1, 0.5);
    k.fade([$("#s11-ol"), $("#s11-odo")], S + 1.2, 0.4);
    // the page on the road, and the same page below
    const win = $(".K-win"), run = $(".run"), th = w("three") - 0.15;
    k.fade(win, w("treadmill") - 0.45, 0.4);
    tl.fromTo($("#s11-mini"), { scaleX: 0, transformOrigin: "0% 50%" }, { scaleX: 1, duration: 0.5, ease: "power3.out" }, th);
    k.draw([$("#s11-ar")], th + 0.25, 0.8, 0);
    k.rise($("#s11-t2"), th, { y: 14, dur: 0.5 });
    // walk: the tab goes down the page
    const a = w("treadmill") + 0.5, b = w("end") + 0.05, c = w("puts") - 0.05, d = w("two") + 0.35, x0 = mx(1250000), x1 = mx(10999756), x2 = mx(2000000);
    tl.fromTo(win, { x: x0 }, { x: x1, duration: b - a, ease: "sine.inOut" }, a);
    const you = [$("#s11-you"), $("#s11-yl")], yx = (px) => (1660 * (px - 11000156)) / 391316711;
    k.fade(you, a, 0.3);
    tl.fromTo(you, { x: yx(1250000) }, { x: 0, duration: b - a, ease: "sine.inOut" }, a);
    // the belt takes it back
    const D = d - c, E = "power2.inOut";
    tl.fromTo(win, { x: x1 }, { x: x2, duration: D, ease: E, immediateRender: false }, c);
    tl.fromTo(run, { x: 0 }, { x: x2 - x1, duration: D, ease: E }, c);
    // ... and where it passed, it leaves behind what it did: the sum before, and how far back.
    // They come out from under its right edge, so the cut of this clip is always behind the tab
    const edge = (x) => "inset(0px 0px 0px " + (120 + 0.95 * x + 102).toFixed(1) + "px)";
    tl.fromTo($("#s11-wp"), { clipPath: edge(x1) }, { clipPath: edge(x2), duration: D, ease: E }, c);
    const turn = ((x2 - x1) / 44) * (180 / Math.PI);
    tl.fromTo($(".K-drumA"), { rotation: 0, svgOrigin: "120 684" }, { rotation: turn, svgOrigin: "120 684", duration: D, ease: E }, c);
    tl.fromTo($(".K-drumB"), { rotation: 0, svgOrigin: "1272 684" }, { rotation: turn, svgOrigin: "1272 684", duration: D, ease: E }, c);
    // ... on the road the page moves on, and you do not
    tl.fromTo($("#s11-mini"), { x: 0 }, { x: (1660 * 9000156) / 391316711, duration: D, ease: E }, c);
    // the panel keeps count
    const odo = $("#s11-odo"), o = { t: S }, q = (p) => (p <= 0 ? 0 : p >= 1 ? 1 : p < 0.5 ? 2 * p * p : 1 - 2 * (1 - p) * (1 - p));
    tl.fromTo(o, { t: S }, { t: S + T, duration: T, ease: "none", onUpdate: () => { odo.textContent = Math.round(9000156 * q((o.t - c) / D)).toLocaleString("en-US"); } }, S);
    k.rise($("#s11-r2"), w("keeps") - 0.1, { y: 8, dur: 0.4 });
    // what you were reading has not moved
    const s = w("lines") - 0.15;
    k.rise($("#s11-sm"), s, { y: 14, dur: 0.55 });
    tl.fromTo($("#s11-you"), { scale: 1, transformOrigin: "50% 100%" }, { scale: 1.7, duration: 0.35, ease: "power2.out", immediateRender: false }, w("don't") - 0.05);
    tl.fromTo($("#s11-you"), { scale: 1.7, transformOrigin: "50% 100%" }, { scale: 1, duration: 0.5, ease: "power2.inOut", immediateRender: false }, w("don't") + 0.35);
    k.counter(S + 0.4, "PIECES ON PAGE", 1783, 0.8);
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.seg.start + 0.2, vol: 0.12 },
      { name: "whoosh", at: ctx.word("puts"), vol: 0.16 },
      { name: "tick", at: ctx.word("count"), vol: 0.18 },
    ];
  },
};
