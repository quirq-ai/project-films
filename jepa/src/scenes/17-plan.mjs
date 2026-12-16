// 17 · Try the moves in its head. The lab's planner (lab/toy.py): a cup at place 3, a goal at place
// 20, and its first 300 tries of six pushes, every one a line. At the right, how far from the goal
// each try ends in the machine's own numbers. Then the same 300 tries through the collapsed one:
// in its numbers every one of them ends at the goal.

import { cupSvg, tableSvg } from "../../assets/plates/src/room-geo.mjs";
import { kitCss, print } from "./_kit.mjs";
import { DATA } from "./_toy.mjs";

const A = DATA.arms.copy, N = DATA.arms.none, u = 27, X0 = 132, TY = 788, F = { y0: 606, dy: 59 };
const X = (p) => X0 + (p + 3) * u, Y = (h) => F.y0 - h * F.dy;
const jit = (i, k) => { const v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v) - 0.5; };
const walk = (m) => { let x = 3; return [3, ...m.map((q) => (x = Math.max(0, Math.min(24, x + q))))]; };
const n1 = (v) => Math.round(v * 10) / 10;
const TRY = A.plans.map(([m, e], i) => { const w = walk(m), j = jit(i, 1) * 9; return { e, w, d: w.map((p, h) => `${h ? "L" : "M"}${n1(X(p) + (h ? j : 0))} ${n1(Y(h))}`).join(""), ex: n1(X(w[6]) + j), ey: n1(Y(6) - 9 - (jit(i, 2) + 0.5) * 26) }; });
const BEST = A.path.slice(0, 7).map((p, h) => `${h ? "L" : "M"}${X(p)} ${n1(Y(h))}`).join("");
const S = { x: 1088, w: 694, max: 6 }, sx = (e) => n1(S.x + (e / S.max) * S.w);
const ticks = (list, y, cls) => `<path class="${cls}" d="${list.map((e) => `M${sx(e)} ${y}v-34`).join("")}"/>`;

export default {
  id: "17",
  css: `${kitCss("#s17")}
#s17 .ghost path, #s17 .ghost ellipse { fill: none !important; stroke: var(--link) !important; stroke-width: 2.8px !important; stroke-dasharray: 9 8; }
#s17 .wait { fill: none; stroke: var(--muted); stroke-width: 2; stroke-dasharray: 8 8; }
#s17 .tr { fill: none; stroke: var(--ink); stroke-width: 1.1; opacity: .3; }
#s17 .tb { fill: none; stroke: var(--link); stroke-width: 1.5; opacity: .55; }
#s17 .bs { fill: none; stroke: var(--link); stroke-width: 7; stroke-linejoin: round; stroke-linecap: round; stroke-dasharray: 100 110; }
#s17 .en1 { fill: var(--ink); opacity: .5; }
#s17 .en2 { fill: var(--link); }
#s17 .goal { stroke: var(--link); stroke-width: 2; stroke-dasharray: 4 8; }
#s17 .lv { stroke: var(--line); stroke-width: 1; }
#s17 .tk { font: 500 18px/1 "JetBrains Mono", monospace; fill: var(--muted); }
#s17 .ax { stroke: var(--ink2); stroke-width: 2; }
#s17 .t1 { stroke: var(--link); stroke-width: 1.6; opacity: .6; }
#s17 .rr { fill: none; stroke: var(--link); stroke-width: 3.5; }
#s17 .nu { font-size: 62px; line-height: 1; }
#s17 .t { font-size: 25px; color: var(--ink2); white-space: nowrap; }
`,
  html(ctx) {
    const cup = (id, p, c = "", lod = 2) => `<g id="${id}" class="${c}" transform="translate(${X0 + p * u} ${n1(TY - 25.4 * u)})">${cupSvg({ u, lod })}</g>`;
    return `${ctx.fig(12, "LOCAL RUN · 300 TRIES OF SIX PUSHES")}
<svg class="en" style="--sw:2.3px" width="1920" height="1080" viewBox="0 0 1920 1080"><clipPath id="s17-tc"><rect x="${X0 - 6}" y="${TY - 10}" width="${32 * u + 12}" height="92"/></clipPath><g clip-path="url(#s17-tc)"><g transform="translate(${X0} ${n1(TY - 25.4 * u)})">${tableSvg({ u, h: 28.8, under: false })}</g></g>
<g id="s17-lv">${[1, 2, 3, 4, 5, 6].map((h) => `<path class="lv" d="M${X(0) - 24} ${Y(h)}H${X(24) + 30}"/><text class="tk" stroke="none" x="${X(24) + 44}" y="${Y(h) + 6}">${h}</text>`).join("")}</g>
<path class="goal" id="s17-gl" d="M${X(20)} ${Y(6) - 48}V${TY - 6.2 * u}"/>
<clipPath id="s17-fc"><rect id="s17-fr" x="${X0 - 20}" y="${F.y0}" width="${32 * u + 60}" height="420"/></clipPath>
<g clip-path="url(#s17-fc)"><g id="s17-f1"><g stroke="none">${TRY.map((t) => `<path class="tr" d="${t.d}"/>`).join("")}</g></g><g id="s17-f2">${TRY.map((t) => `<path class="tb" d="${t.d}"/>`).join("")}</g></g>
<g id="s17-e1">${TRY.map((t) => `<circle class="en1" stroke="none" r="3.2" cx="${t.ex}" cy="${t.ey}"/>`).join("")}</g><g id="s17-e2">${TRY.map((t) => `<circle class="en2" stroke="none" r="4" cx="${t.ex}" cy="${t.ey}"/>`).join("")}</g>
<path class="bs" id="s17-bs" pathLength="100" d="${BEST}"/>
${cup("s17-gh", 20, "ghost", 0)}${cup("s17-cup", 3)}</svg>
<div class="lab" id="s17-h0" style="left:${X(24) + 34}px;top:${Y(6) - 40}px;font-size:17px;letter-spacing:3px">PUSH</div>
${print({ id: "s17-p", x: 1094, y: 232, u: 6, cup: 20, lod: 1, sw: 1.6 })}
<div class="lab" id="s17-h1" style="left:1312px;top:232px">THE GOAL, AS A PHOTO</div>
<div class="src t" id="s17-t1" style="left:1310px;top:268px;line-height:1.5">300 tries, all in its head.<br>It refines them five times,<br>makes the best, looks again.</div>
<svg class="ov" width="1920" height="1080" viewBox="0 0 1920 1080">
<rect class="wait" id="s17-w0" x="1088" y="226" width="204" height="204" rx="4"/>
<g id="s17-s1"><path class="ax" d="M${S.x} 540H${S.x + S.w}"/><g id="s17-s1t">${ticks(TRY.map((t) => t.e), 538, "t1")}</g><text class="tk" x="${S.x}" y="564">0</text><text class="tk" x="${S.x + S.w}" y="564" text-anchor="end">6</text></g>
<g id="s17-s2"><path class="ax" d="M${S.x} 664H${S.x + S.w}"/><g id="s17-s2t">${ticks(N.plans.map(([, e]) => e), 662, "t1")}<circle class="rr" r="20" cx="${sx(0.013)}" cy="645"/></g><text class="tk" x="${S.x}" y="690">0</text><text class="tk" x="${S.x + S.w}" y="690" text-anchor="end">6</text></g></svg>
<div class="lab" id="s17-h2" style="left:1088px;top:464px;letter-spacing:3px">HOW FAR FROM THE GOAL EACH ONE ENDS</div>
<div class="lab" id="s17-h3" style="left:1088px;top:588px;letter-spacing:3px">THE SAME 300, TO A COLLAPSED ONE</div>
<div class="lab" id="s17-h4" style="left:1088px;top:722px;letter-spacing:3px">REACHED THE GOAL, OF 100</div>
${[["99 to 100", "slow copy", 1084, 1], ["3 to 13", "random pushes", 1372, 0], ["9 to 17", "collapsed", 1612, 0]].map(([a, b, x, c], i) => `<div class="dis nu" id="s17-n${i}" style="left:${x}px;top:754px${c ? ";color:var(--link)" : ""}">${a}</div><div class="src t" id="s17-m${i}" style="left:${x + 4}px;top:820px">${b}</div>`).join("")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    const u = 27, X0 = 132, TY = 788, path = [3, 6, 8, 11, 14, 17, 20], cup = $("#s17-cup"), cy = (TY - 25.4 * u).toFixed(1);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    tl.fromTo(el.querySelector(".en"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, S);
    tl.fromTo($("#s17-lv"), { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "none" }, S + 0.3);
    k.rise($("#s17-h0"), S + 0.35, { y: 8, dur: 0.4 });
    k.fade($("#s17-w0"), S + 0.4, 0.4);
    k.rise($("#s17-h2"), S + 0.55, { y: 8, dur: 0.4 });
    k.fade($("#s17-s1"), S + 0.6, 0.4);
    // a photo of the goal
    const g = w("photo");
    tl.fromTo($("#s17-p"), { opacity: 0, y: -26, rotation: 4 }, { opacity: 1, y: 0, rotation: 0, duration: 0.6, ease: "power3.out" }, g - 0.3);
    k.rise($("#s17-h1"), g, { y: 8, dur: 0.4 });
    tl.fromTo($("#s17-w0"), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, g + 0.15);
    k.fade($("#s17-gh"), w("goal") - 0.2, 0.4);
    k.fade($("#s17-gl"), w("goal"), 0.4);
    // hundreds of moves: the fan grows push by push
    const a = w("tries") - 0.05, b = w("head") + 0.15, fr = $("#s17-fr"), o = { v: 0 };
    tl.fromTo(o, { v: 0 }, { v: 1, duration: b - a, ease: "power1.inOut", onUpdate: () => { const h = 356 * o.v; fr.setAttribute("y", (606 - h).toFixed(1)); fr.setAttribute("height", (h + (o.v > 0 ? 8 : 0)).toFixed(1)); } }, a);
    k.fade($("#s17-e1"), b - 0.1, 0.3);
    k.rise($("#s17-t1"), w("hundreds") - 0.1, { y: 10, dur: 0.5 });
    k.fade($("#s17-s1t"), b - 0.15, 0.4);
    // the best one is made, and it looks again
    const m = w("best") - 0.15, c0 = w("one") - 0.05, c1 = w("again") + 0.25;
    tl.fromTo([$("#s17-f1"), $("#s17-e1")], { opacity: 1 }, { opacity: 0.4, duration: 0.4, ease: "none", immediateRender: false }, m);
    k.draw([$("#s17-bs")], m, 0.6, 0);
    const q = { v: 0 };
    tl.fromTo(q, { v: 0 }, { v: 6, duration: c1 - c0, ease: "power1.inOut", onUpdate: () => { const i = Math.min(5, Math.floor(q.v)); cup.setAttribute("transform", `translate(${(X0 + (path[i] + (path[i + 1] - path[i]) * (q.v - i)) * u).toFixed(1)} ${cy})`); } }, c0);
    // the same tries, to a collapsed one
    const z = w("collapsed") - 0.35, r = { v: 1 };
    tl.fromTo($("#s17-bs"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, z);
    tl.fromTo(r, { v: 1 }, { v: 0, duration: 0.5, ease: "power2.inOut", immediateRender: false, onUpdate: () => { if (tl.time() >= z) cup.setAttribute("transform", `translate(${(X0 + (3 + 17 * r.v) * u).toFixed(1)} ${cy})`); } }, z);
    k.rise($("#s17-h3"), w("collapsed") - 0.1, { y: 8, dur: 0.4 });
    k.fade($("#s17-s2"), w("collapsed"), 0.4);
    const e = w("every");
    tl.fromTo($("#s17-f2"), { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "none" }, e - 0.05);
    tl.fromTo($("#s17-e2"), { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "none" }, w("ends") - 0.1);
    k.fade($("#s17-s2t"), w("ends") - 0.05, 0.3);
    // how often the goal was reached: the real planner's as it looks again, the collapsed one's at the end
    k.rise($("#s17-h4"), w("looks") + 0.1, { y: 8, dur: 0.4 });
    [w("again") + 0.15, w("again") + 0.4, w("goal", 1) - 0.05].forEach((t, i) => { k.rise($("#s17-n" + i), t, { y: 14, dur: 0.45 }); k.rise($("#s17-m" + i), t + 0.1, { y: 8, dur: 0.4 }); });
  },
  sfx(ctx) {
    return [
      { name: "page", at: ctx.word("photo") - 0.2, vol: 0.18 },
      { name: "keys", at: ctx.word("hundreds"), vol: 0.16 },
      { name: "tick", at: ctx.word("best"), vol: 0.2 },
      { name: "whoosh", at: ctx.word("every"), vol: 0.14 },
      { name: "tick", at: ctx.word("goal", 1), vol: 0.18 },
    ];
  },
};
