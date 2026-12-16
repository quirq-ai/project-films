// 11  Eight becomes six. Both bars move at the same moment, on one scale, and stay. An ant with
// its six legs; and the echo is crossed out.
import { act, card, ov, r1, tower, worldCss } from "./_world.mjs";
import { route, routeCss } from "./_floor.mjs";

const s = "#s11";
const B = { x: 736, w: 850, h: 72, y8: 258, y6: 388 }; // the scale: 0 to 100%, 850 px
const px = (v) => r1((B.w * v) / 100);
const X = 1240, Y = 792; // the route's corner

// an ant from above: body in three parts, six legs of three joints each
const A = { x: 800, y: 742 };
const el = (x, y, rx, ry) => `<ellipse class="f" cx="${A.x + x}" cy="${A.y + y}" rx="${rx}" ry="${ry}"/>`;
const bands = (x, rx, ry, n) => Array.from({ length: n }, (_, i) => { const t = -0.72 + (1.44 * i) / (n - 1), h = ry * Math.sqrt(1 - t * t) * 0.94; return `M${r1(A.x + x + rx * t)},${r1(A.y - h)}q${5},${r1(h)} 0,${r1(2 * h)}`; }).join("");
const legs = [[34, -1, [58, -56], [104, -92]], [22, -1, [20, -64], [8, -112]], [8, -1, [-26, -60], [-76, -98]], [34, 1, [58, 56], [104, 92]], [22, 1, [20, 64], [8, 112]], [8, 1, [-26, 60], [-76, 98]]];
const leg = ([x, d, [kx, ky], [fx, fy]]) => `<path class="a leg" d="M${A.x + x},${A.y + d * 17}L${A.x + kx},${A.y + ky}L${A.x + fx},${A.y + fy}l${fx > 50 ? 16 : fx > 0 ? 3 : -16},${d * 5}"/>`;

export default {
  id: "11",
  css: `
${worldCss(s)}
${routeCss(s)}
${s} .bar { position: absolute; left: ${B.x}px; height: ${B.h}px; transform-origin: 0 50%; }
${s} #s11-b8 { top: ${B.y8}px; width: ${px(85.8)}px; background: var(--ink2); }
${s} #s11-b6 { top: ${B.y6}px; width: ${px(83.4)}px; background: var(--link); }
${s} .dis.n { font-size: 148px; left: 604px; width: 96px; text-align: center; }
${s} .dis.v { font-size: 74px; right: 112px; }
${s} .leg { stroke-width: 5; }
${s} .was { stroke: var(--ink); stroke-width: 2; stroke-dasharray: 7 7 !important; }
${s} .no { position: absolute; text-align: center; width: 34px; font: 500 22px/1 "JetBrains Mono", monospace; color: var(--link); }
${s} #s11-x { position: absolute; left: ${X - 8}px; top: 852px; width: 210px; height: 4px; background: var(--ink); transform-origin: 0 50%; }
`,
  html(ctx) {
    const no = legs.map(([, d, , [fx, fy]], i) => `<div class="no" id="s11-no${i}" style="left:${A.x + fx - 17 + (fx > 50 ? 30 : fx > 0 ? 0 : -30)}px;top:${r1(A.y + fy + (fx > 0 && fx < 50 ? d * 24 : d * 8) - 11)}px">${i + 1}</div>`).join("");
    const was = (v, y) => `<path class="was" d="M${B.x + px(v)},${y - 12}V${y + B.h + 12}"/>`;
    return `${ctx.fig(9, "HOW LIKELY EACH IS AS THE NEXT WORD · FROM THE PAPER, JULY 2026 · CLAUDE SONNET 4.5")}
${tower(ctx, { id: "s11-t", cls: "lit", sign: ["8", "6"] })}
<div class="dis n" style="top:${B.y8 - 38}px" data-layout-allow-overlap>8</div>
<div class="dis n blue" style="top:${B.y6 - 38}px" data-layout-allow-overlap>6</div>
<div class="bar" id="s11-b8"></div><div class="bar" id="s11-b6"></div>
<svg class="ov" id="s11-was" viewBox="0 0 1920 1080" width="1920" height="1080" fill="none">${was(85.8, B.y8)}${was(2.1, B.y6)}</svg>
<div class="dis v" id="s11-v8" style="top:${B.y8}px">85.8%</div>
<div class="dis v blue" id="s11-v6" style="top:${B.y6}px">2.1%</div>
${ov("s11-ax", `<path d="M${B.x},${B.y8 - 22}V492H${B.x + B.w}"/><path d="${[0, 25, 50, 75, 100].map((v) => `M${B.x + px(v)},492v12`).join("")}"/>`)}
${[[0, "0"], [50, "50"], [100, "100%"]].map(([v, t]) => `<div class="lab m ax" style="left:${B.x + px(v) - 50}px;width:100px;top:512px">${t}</div>`).join("")}
<div class="lab k" id="s11-bef" style="left:${B.x + 466}px;top:512px">DASHED: BEFORE THE SWAP</div>
${ov("s11-ant", legs.map(leg), el(-88, 0, 64, 41), el(-12, 0, 13, 12), el(24, 0, 34, 20), el(80, 0, 27, 24), `<path d="${bands(-88, 64, 41, 7)}" stroke-width="1.4"/><path d="${bands(24, 34, 20, 5)}" stroke-width="1.4"/><path d="M${A.x + 98},${A.y - 16}Q${A.x + 124},${A.y - 42} ${A.x + 158},${A.y - 34}M${A.x + 98},${A.y + 16}Q${A.x + 124},${A.y + 42} ${A.x + 158},${A.y + 34}M${A.x + 105},${A.y - 7}l14,5M${A.x + 105},${A.y + 7}l14,-5"/>`)}
${no}
${route({ id: "s11-r", x: X, y: Y, kind: "past" })}
<div class="it" id="s11-echo" style="left:${X}px;top:832px">only an echo</div>
<div id="s11-x"></div>
${route({ id: "s11-a", x: X, y: Y, kind: "through" })}
${card({ id: "s11-sp", x: X + 212 - 79, y: 630, w: 158, word: "spider" })}
${ov("s11-join", `<path class="a" d="M${X + 212},725V${Y - 26}" stroke-width="3.4"/>`)}
<div class="it" id="s11-lean" style="left:${X}px;top:832px">it leaned on a word nobody said</div>`;
  },
  motion: act(`(a, tl, S, T, k) => {
    const { $, $$, w, draw, to, then, show, hide } = a;
    show(".fig", S, 0.3);
    to(".dis.n", { opacity: 0, x: -16 }, { opacity: 1, x: 0 }, S + 0.05, 0.4, "power3.out", { stagger: 0.08 });
    draw("#s11-ax", S + 0.05, 0.6, 0.2);
    show(".ax", S + 0.4, 0.3);
    // before
    to("#s11-b8", { scaleX: 0 }, { scaleX: 1 }, S + 0.1, 0.6, "power3.out");
    to("#s11-b6", { scaleX: 0 }, { scaleX: 2.1 / 83.4 }, S + 0.1, 0.6, "power3.out");
    show(".dis.v", S + 0.4, 0.25);
    // the two bars move together, and stay
    const t = w("six") - 0.12, d = 1.15;
    show("#s11-was .was", t - 0.1, 0.25);
    show("#s11-bef", t + 0.5, 0.35);
    then("#s11-b8", { scaleX: 1 }, { scaleX: 1.7 / 85.8 }, t, d, "power2.inOut");
    then("#s11-b6", { scaleX: 2.1 / 83.4 }, { scaleX: 1 }, t, d, "power2.inOut");
    const count = (id, a0, b0) => { const o = { v: a0 }, e = $(id); e.textContent = a0.toFixed(1) + "%"; tl.fromTo(o, { v: a0 }, { v: b0, duration: d, ease: "power2.inOut", onUpdate: () => (e.textContent = o.v.toFixed(1) + "%") }, t); };
    count("#s11-v8", 85.8, 1.7);
    count("#s11-v6", 2.1, 83.4);
    to("#s11-t-n0", { opacity: 1, rotationX: 0 }, { opacity: 0, rotationX: 90 }, t + 0.1, 0.25, "power2.in");
    to("#s11-t-n1", { opacity: 0, rotationX: -90 }, { opacity: 1, rotationX: 0 }, t + 0.35, 0.35, "back.out(1.6)");
    k.counter(t + 0.15, "ANSWER", 6, 0.02);
    // the ant: six legs, counted
    to("#s11-ant ellipse", { fillOpacity: 0 }, { fillOpacity: 1 }, S + 0.5, 0.4, "none");
    draw("#s11-ant ellipse", S + 0.2, 0.5, 0.2);
    draw("#s11-ant path:not(.leg)", S + 0.7, 0.4, 0.3);
    const L = $$("#s11-ant .leg"), l0 = w("number");
    L.forEach((e, i) => { k.draw([e], l0 + i * 0.24, 0.3, 0, "power2.out"); show("#s11-no" + i, l0 + 0.16 + i * 0.24, 0.15); });
    // not an echo
    show("#s11-r-box", S + 0.5, 0.2); show("#s11-r-room", S + 0.5, 0.2); show("#s11-r-n", S + 0.5, 0.2);
    show("#s11-r-way", S + 0.6, 0.3); show("#s11-r-echo", S + 0.7, 0.3); show("#s11-echo", S + 0.7, 0.3);
    to("#s11-x", { scaleX: 0 }, { scaleX: 1 }, w("wasn't"), 0.4, "power3.inOut");
    const u = w("The", 2) - 0.05;
    hide(["#s11-r", "#s11-r-n", "#s11-echo", "#s11-x"].map((q) => $(q)), u, 0.25);
    // the answer leaned on the word
    show("#s11-a-box", u + 0.15, 0.2); show("#s11-a-room", u + 0.15, 0.2); show("#s11-a-n", u + 0.15, 0.2);
    draw("#s11-a-way", w("answer"), 0.6, 0.5);
    to("#s11-sp", { opacity: 0, y: -26 }, { opacity: 1, y: 0 }, w("leaning"), 0.5, "back.out(1.5)");
    draw("#s11-join", w("leaning") + 0.4, 0.3, 0);
    show("#s11-lean", w("word") - 0.1, 0.35);
    k.pulseMeter(w("nobody"), 2.0);
  }`),
  sfx: (ctx) => [
    { name: "whoosh", at: ctx.word("six") - 0.1, vol: 0.2 },
    { name: "seal", at: ctx.word("six") + 0.85, vol: 0.32 },
    { name: "tick", at: ctx.word("wasn't"), vol: 0.25 },
  ],
};
