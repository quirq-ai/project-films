// 13 · One frozen copy, nine silent seconds. The table draws back to make room for time. Above, the
// next message waits for machine 3. Below, the article's test: the answers to 20 messages a second,
// the gap of 9,215 ms, and the two clocks that can end it. Both are Kafka's own defaults and the
// test left them alone: a silent machine goes after 9 s, a slow but living one after 30 (FACTS.md 13).

import { THREE, M } from "../../assets/plates/src/world.mjs";
import { worldCss, ov, PL, slip, on } from "./_world.mjs";
import { threeCss, trio, trioCss, c3, crank3, stamp3, STEP, ask, PILE, START } from "./_three.mjs";

const P = { s: 0.6, x: 96, y: 66, w: 960, h: 600 };
const X0 = 124, SEC = 106, FREEZE = X0 + 3 * SEC, BACK = FREEZE + 9.215 * SEC, END = 1806, Y = 640;
const tick = (a, b) => { let d = ""; for (let t = a; t <= b; t += SEC / 20) d += `M${t.toFixed(1)} ${Y}v42`; return d; };
// icicles along an edge: x, width, length
const ice = (y, list) => list.map(([x, w, l]) => `<path d="M${x} ${y}L${(x + w * 0.42).toFixed(1)} ${(y + l * 0.6).toFixed(1)}L${(x + w * 0.5).toFixed(1)} ${y + l}L${(x + w * 0.64).toFixed(1)} ${(y + l * 0.55).toFixed(1)}L${x + w} ${y}Z"/>`).join("");
const m3 = THREE[2], slabY = m3.oy - m3.s * (M.H - M.slab);
const DESKICE = [[4, 18, 40], [26, 14, 24], [44, 22, 58], [70, 14, 30], [88, 18, 44], [112, 14, 22], [130, 20, 50], [156, 14, 28], [176, 20, 62], [202, 14, 34], [222, 18, 46], [246, 16, 26]].map(([x, w, l]) => [m3.ox + x, w, l]);
const LAMPICE = [[1318, 14, 26], [1340, 12, 16], [1360, 16, 34], [1386, 12, 18], [1404, 14, 28]];
const name = (i) => `<div class="lab nm" id="s13-m${i}" style="left:${on([THREE[i].ox + 30, 0], P)[0]}px">MACHINE ${i + 1}</div>`;

export default {
  id: "13",
  css: `${worldCss("#s13", P)}${threeCss("#s13")}${trioCss("#s13")}
#s13 .nm { top: 570px; width: 200px; margin-left: -18px; text-align: center; font-size: 18px; letter-spacing: 2px; color: var(--ink2); }
#s13 .wait .b { fill: none; stroke-dasharray: 7 7; stroke: var(--ink2); }
#s13 .wait text { fill: var(--ink2); }
#s13 .tt { left: 1104px; top: 222px; width: 700px; height: 130px; }
#s13 .tt div { position: absolute; left: 0; font: var(--display-w) 62px/1 var(--display); white-space: nowrap; }
#s13 .why { left: 1106px; top: 382px; font-size: 18px; line-height: 1.6; }
#s13 .fr { left: 1106px; top: 474px; font-size: 40px; }
#s13 .time { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; fill: none; stroke: var(--ink); stroke-width: 2.4; }
#s13 .time .z { stroke: var(--ink2); stroke-width: 1.6; stroke-dasharray: 3 9; }
#s13 .time .cut { stroke: var(--link); stroke-width: 3; }
#s13 .head { position: absolute; left: ${FREEZE}px; top: ${Y - 12}px; width: 4px; height: 66px; background: var(--link); }
#s13 .ax { left: ${X0}px; top: 608px; font-size: 17px; letter-spacing: 2px; }
#s13 .clock { position: absolute; left: ${FREEZE + 22}px; top: 712px; font: var(--display-w) 168px/1 var(--display); color: var(--link); white-space: nowrap; font-variant-numeric: tabular-nums; }
#s13 .clock i { font: inherit; font-size: 92px; margin-left: 10px; }
#s13 .set { position: absolute; left: ${FREEZE + 408}px; width: 570px; height: 74px; border-top: 2.4px solid var(--ink); }
#s13 .bar { position: absolute; left: ${FREEZE + 408}px; top: 706px; width: 570px; height: 5px; background: var(--link); transform-origin: 0 50%; }
#s13 .this { left: ${FREEZE + 408 + 452}px; top: 757px; font-size: 17px; letter-spacing: 1.4px; }
#s13 .set b { position: absolute; left: 0; top: 8px; width: 96px; font: var(--display-w) 58px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s13 .set span { position: absolute; left: 112px; top: 14px; font: italic var(--serif-w) 27px/1 var(--serif); color: var(--ink2); white-space: nowrap; }
#s13 .set em { position: absolute; left: 113px; top: 47px; font: 500 19px/1 "JetBrains Mono", monospace; color: var(--ink2); white-space: nowrap; }
#s13 .u1 { top: 708px; }
#s13 .u2 { top: 790px; }
#s13 .df { left: ${FREEZE + 408}px; top: 868px; font-size: 16px; letter-spacing: 1.6px; }
#s13 .l2 { left: ${Math.round(BACK) + 24}px; top: 704px; }
#s13 .l2 { font-size: 17px; line-height: 1.5; letter-spacing: 1.6px; }
`,
  html(ctx) {
    const [x0, y0] = PILE[0], [x1, y1] = PILE[1];
    return `${ctx.fig(9, "MEASURED FOR THE ARTICLE, NOV 2026 · THREE COPIES, DEFAULT TIMEOUTS")}
<div class="pw" id="s13-pw" data-from="${((PL.x - P.x)).toFixed(1)} ${(PL.y - P.y).toFixed(1)} ${(PL.s / P.s).toFixed(4)}" data-step="${STEP.toFixed(2)}" data-go="${(START[0][0] - x0).toFixed(1)} ${(START[0][1] - y0).toFixed(1)}">${trio(ctx, "s13", P)}
${ov(`${crank3("s13", 0)}${crank3("s13", 1)}${c3(1, 0)}${c3(0, 0)}${c3(0, 1, { id: "s13-n0" })}${c3(1, 1, { id: "s13-n1" })}${stamp3("s13-st", 0, [1, 2])}
<g id="s13-old">${ask("s13-o0", 0, "1, please")}${ask("s13-o1", 1, "1, please")}</g>${ask("s13-a", 0, "2, please")}${slip({ id: "s13-w", x: x1, y: y1, text: "and 3?", w: 162, h: 46, size: 23, cls: "wait" })}
<g id="s13-g3">${crank3("s13", 2)}${c3(2, 0)}<g class="ice">${ice(344, LAMPICE)}${ice(slabY, DESKICE)}</g></g>`)}</div>
${[0, 1, 2].map(name).join("")}
<div class="it tt"><div id="s13-t1" style="top:0">One slow copy</div><div id="s13-t2" style="top:66px">holds everybody up.</div></div>
<div class="lab why" id="s13-y">MACHINES 1 AND 2 HAVE THE NEXT MESSAGE.<br>THE ANSWER WAITS FOR MACHINE 3.</div>
<div class="it k fr" id="s13-f">Machine 3 freezes.</div><div class="it k fr" id="s13-f2">Machine 3 is out.</div>
<div class="lab ax" id="s13-ax">ANSWERS, TO 20 MESSAGES A SECOND</div>
<svg class="time" viewBox="0 0 1920 1080"><path class="z" id="s13-z" d="M${FREEZE + 8} ${Y + 21}H${BACK - 8}"/><path id="s13-g0" d="${tick(X0, FREEZE - 1)}"/><path id="s13-g1" d="${tick(BACK + 4, END)}"/></svg>
<div class="head" id="s13-hd" data-go="${(9.215 * SEC).toFixed(1)}"></div>
<div class="clock" id="s13-c"><span id="s13-cn">0.0</span><i>s</i></div>
<div class="set u1" id="s13-u1"><b>9 s</b><span>a silent machine is dropped</span><em>broker.session.timeout.ms</em></div>
<div class="set u2" id="s13-u2"><b>30 s</b><span>a living but slow one is dropped</span><em>replica.lag.time.max.ms</em></div>
<div class="lab df" id="s13-df">KAFKA'S DEFAULTS. THE TEST LEFT BOTH ALONE.</div>
<div class="bar" id="s13-b"></div><div class="lab k this" id="s13-th">THIS TEST</div><div class="lab l2" id="s13-l2">ANSWERS AGAIN</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    const num = (s) => s.split(" ").map(Number), P = $("#s13-pw");
    const gone = (e, at, to = 0) => tl.fromTo(e, { opacity: 1 }, { opacity: to, duration: 0.2, ease: "none", immediateRender: false }, at);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    // the same table, further away
    const [px, py, ps] = num(P.dataset.from), step = +P.dataset.step;
    tl.fromTo(P, { x: px, y: py, scale: ps, transformOrigin: "0 0" }, { x: 0, y: 0, scale: 1, duration: 0.95, ease: "power3.inOut" }, S + 0.02);
    k.rise([$("#s13-m0"), $("#s13-m1"), $("#s13-m2")], S + 0.8, { y: 8, dur: 0.4, stagger: 0.08 });
    k.rise($("#s13-ax"), S + 0.6, { y: 8, dur: 0.4 });
    // the answers come in, until they do not
    const fz = w("froze") - 0.05;
    tl.fromTo($("#s13-g0"), { clipPath: "inset(-4px 100% -4px 0)" }, { clipPath: "inset(-4px 0% -4px 0)", duration: fz - S - 0.5, ease: "none" }, S + 0.5);
    // the next message: on two lists, and one receipt is missing
    tl.fromTo($("#s13-st"), { x: step, y: 0 }, { x: step, y: -26, duration: 0.2, ease: "power2.out" }, w("one") - 0.3);
    tl.fromTo($("#s13-st"), { y: -26 }, { y: 0, duration: 0.14, ease: "power3.in", immediateRender: false }, w("one") - 0.08);
    tl.fromTo($("#s13-n0"), { opacity: 0 }, { opacity: 1, duration: 0.05, ease: "none" }, w("one") + 0.06);
    tl.fromTo($("#s13-st"), { x: step }, { x: step * 2, duration: 0.4, ease: "power2.inOut", immediateRender: false }, w("one") + 0.2);
    tl.fromTo($("#s13-st-n0"), { opacity: 1 }, { opacity: 0, duration: 0.04, ease: "none", immediateRender: false }, w("one") + 0.4);
    tl.fromTo($("#s13-st-n1"), { opacity: 0 }, { opacity: 1, duration: 0.04, ease: "none" }, w("one") + 0.4);
    k.fade($("#s13-n1"), w("slow") + 0.2, 0.2);
    gone($("#s13-old"), w("slow"));
    const [ax, ay] = num(P.dataset.go), a = $("#s13-a"), go = w("copy") - 0.1;
    tl.fromTo(a, { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none" }, go);
    tl.fromTo(a, { x: ax }, { x: 0, duration: 0.6, ease: "power2.inOut" }, go);
    tl.fromTo(a, { y: ay }, { y: 0, duration: 0.25, ease: "power1.inOut" }, go + 0.35);
    k.fade($("#s13-w"), w("holds") + 0.1, 0.3);
    k.rise($("#s13-t1"), w("slow") - 0.15, { y: 16, dur: 0.5 });
    k.rise($("#s13-t2"), w("holds") - 0.1, { y: 16, dur: 0.5 });
    k.rise($("#s13-y"), w("up") - 0.1, { y: 8, dur: 0.4 });
    // how long Kafka will wait: the rules first, then the test
    k.rise($("#s13-c"), S + 1.0, { y: 12, dur: 0.45 });
    k.rise($("#s13-u1"), w("everybody") + 0.1, { y: 10, dur: 0.4 });
    k.rise($("#s13-u2"), w("up") + 0.1, { y: 10, dur: 0.4 });
    k.rise($("#s13-df"), w("test") - 0.1, { y: 8, dur: 0.4 });
    // froze
    const ices = Array.from(el.querySelectorAll(".ice path"));
    tl.fromTo(ices, { scaleY: 0, opacity: 0, transformOrigin: "50% 0%" }, { scaleY: 1, opacity: 1, duration: 0.5, ease: "power2.out", stagger: 0.025 }, fz - 0.1);
    k.rise($("#s13-f"), fz, { y: 12, dur: 0.45 });
    k.fade($("#s13-z"), fz, 0.4);
    // the clock, in the test's own seconds
    const c0 = w("no") - 0.1, c1 = w("dropped") + 0.05, o = { v: 0 }, cn = $("#s13-cn");
    k.fade($("#s13-hd"), fz + 0.1, 0.25);
    tl.fromTo(o, { v: 0 }, { v: 9.215, duration: c1 - c0, ease: "none", onUpdate: () => (cn.textContent = (Math.floor(o.v * 10 + 1e-6) / 10).toFixed(1)) }, c0);
    tl.fromTo($("#s13-hd"), { x: 0 }, { x: +$("#s13-hd").dataset.go, duration: c1 - c0, ease: "none" }, c0);
    // dropped
    tl.fromTo([$("#s13-p2"), $("#s13-g3"), $("#s13-m2")], { opacity: 1 }, { opacity: 0.22, duration: 0.35, ease: "power1.out", immediateRender: false }, c1);
    tl.fromTo($("#s13-w"), { opacity: 1 }, { opacity: 0, duration: 0.15, ease: "none", immediateRender: false }, c1);
    gone($("#s13-f"), c1 - 0.05);
    k.rise($("#s13-f2"), c1 + 0.12, { y: 12, dur: 0.4 });
    tl.fromTo($("#s13-g1"), { clipPath: "inset(-4px 100% -4px 0)" }, { clipPath: "inset(-4px 0% -4px 0)", duration: 1.1, ease: "none" }, c1 + 0.05);
    k.rise($("#s13-l2"), c1 + 0.2, { y: 8, dur: 0.35 });
    k.strike($("#s13-b"), c1 - 0.05, 0.35, 0);
    k.fade($("#s13-th"), c1 + 0.1, 0.25);
  },
  sfx(ctx) {
    return [
      { name: "seal", at: ctx.word("one") + 0.05, vol: 0.2 },
      { name: "lock", at: ctx.word("froze"), vol: 0.26 },
      { name: "tick", at: ctx.word("dropped") + 0.05, vol: 0.3 },
    ];
  },
};
