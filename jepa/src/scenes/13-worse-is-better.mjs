// 13 · A worse score that finds the cup. The same map: the slow copy's real dots, nearly one spot at
// round 100, open into an arc. Its 25 places stand on it in order, far left to far right. All three
// errors on one scale, so that "hundreds of times worse" is a length. Then the cup slides in a toy
// picture and the ring follows it along the arc.

import { kitCss } from "./_kit.mjs";
import { dotCss, dotsSvg, map, MAP, onMap, runAttr } from "./_map.mjs";
import { DATA, pic, pixCss } from "./_toy.mjs";

const A = DATA.arms.copy, STEPS = ["100", "150", "200", "300", "400", "600", "800", "1000", "1200"];
const end = onMap(A.map["1200"], MAP.r), mean = (q) => { const r = end.filter((_, i) => i % 26 === q); return [0, 1].map((k) => Math.round((r.reduce((a, p) => a + p[k], 0) / r.length) * 10) / 10); };
const TRACK = Array.from({ length: 25 }, (_, q) => mean(q)), NONE = mean(25);
const X0 = 1012, W = 440, w = (e) => Math.max(2, (e / 0.0085) * W);
const ROWS = [["no guard", 0.000008, 0.000011, ""], ["slow copy", 0.001241, 0.003298, "148 to 335"], ["round cloud", 0.005386, 0.008464, "639 to 1,034"]];
const ry = (i) => 268 + i * 82;
const c = 8, P = { x: 806, y: 590 };
// the toy's cup, cell by cell, as paper laid over the empty table
const CUP = (() => { let d = ""; for (let y = 0; y < 7; y++) for (let x = 0; x < 8; x++) { const on = x < 6 || (y >= 1 && y < 5 && !(x === 6 && y >= 2 && y < 4)); if (on) d += `M${x * c} ${(19 + y) * c}h${c}v${c}h${-c}z`; } return d; })();

export default {
  id: "13",
  css: `${kitCss("#s13")}${pixCss("#s13")}${dotCss("#s13")}
#s13 .rd { left: ${MAP.x - 200}px; width: 400px; top: 806px; font-size: 50px; line-height: 1; text-align: center; }
#s13 .in { position: absolute; font: italic var(--serif-w) 26px/1 var(--serif); color: var(--ink2); white-space: nowrap; text-shadow: 0 0 10px var(--bg), 0 0 10px var(--bg), 0 0 6px var(--bg); }
#s13 .ring { fill: none; stroke: var(--ink); stroke-width: 4; }
#s13 .nm { left: 800px; font-size: 30px; line-height: 1; color: var(--ink); white-space: nowrap; }
#s13 .bz { position: absolute; left: ${X0}px; height: 40px; border-radius: 3px; transform-origin: 0 50%; background: repeating-linear-gradient(-45deg, var(--link) 0 2px, transparent 2px 9px), color-mix(in oklab, var(--link) 18%, transparent); border: 2px solid var(--link); overflow: hidden; }
#s13 .bz u { position: absolute; left: 0; top: 0; bottom: 0; background: var(--link); opacity: .8; }
#s13 .bz.z { background: var(--ink); border-color: var(--ink); border-width: 1px; border-radius: 0; }
#s13 .mu { left: ${X0 + W + 26}px; font-size: 48px; line-height: 1; color: var(--link); }
#s13 .mt { left: ${X0 + W + 28}px; font-size: 23px; white-space: nowrap; line-height: 1; }
#s13 .ax { position: absolute; left: ${X0}px; top: 262px; width: 2px; height: 222px; background: var(--ink2); transform-origin: 50% 0; }
#s13 .cup { fill: var(--surface); stroke: none; }
#s13 .big { left: 1104px; top: 620px; font-size: 118px; line-height: 1; color: var(--link); }
#s13 .ln { position: absolute; left: 1110px; top: 746px; width: 560px; height: 2px; background: var(--ink2); transform-origin: 0 50%; }
#s13 .tx { font-size: 27px; color: var(--ink2); white-space: nowrap; }
`,
  html(ctx) {
    const mx = (p, dx = 0) => MAP.x + p[0] + dx, my = (p, dy = 0) => MAP.y + p[1] + dy;
    return `${ctx.fig(9, "LOCAL RUN, FIVE SEEDS · WITH A GUARD")}
<div class="lab" id="s13-h0" style="left:126px;top:208px">THE SLOW COPY’S MAP</div>
${map({ id: "s13-m", ...MAP, dots: `${dotsSvg("s13-d", onMap(A.map["100"], MAP.r))}<circle class="ring" id="s13-o" r="21" transform="translate(${TRACK[2]})"/>` })}
<i id="s13-run" data-run='${runAttr(A.map, STEPS, MAP.r)}' data-track='${JSON.stringify(TRACK)}'></i>
<div class="in" id="s13-i0" style="left:${mx(TRACK[0], 30)}px;top:${my(TRACK[0], -22)}px">cup far left</div><div class="in" id="s13-i1" style="left:${mx(TRACK[24], -46)}px;top:${my(TRACK[24], -54)}px">far right</div><div class="in" id="s13-i2" style="left:${mx(NONE, -34)}px;top:${my(NONE, 18)}px">no cup</div>
<div class="dis rd" id="s13-rd">round 100</div>
<div class="lab" id="s13-h1" style="left:800px;top:208px">THEIR ERRORS, ON ONE SCALE</div>
<div class="ax" id="s13-ax"></div>
${ROWS.map(([n, lo, hi, m], i) => `<div class="src nm" id="s13-r${i}" style="top:${ry(i) + 6}px">${n}</div><div class="bz ${i ? "" : "z"}" id="s13-b${i}" style="top:${ry(i)}px;width:${w(hi).toFixed(1)}px">${i ? `<u style="width:${w(lo).toFixed(1)}px"></u>` : ""}</div>${i ? `<div class="dis mu" id="s13-u${i}" style="top:${ry(i) - 16}px">${m}</div><div class="src mt" id="s13-v${i}" style="top:${ry(i) + 36}px">times worse</div>` : `<div class="src mt" id="s13-v0" style="left:${X0 + 22}px;top:${ry(0) + 9}px">0.00001, too short to see: the best score</div>`}`).join("")}
<div class="src" id="s13-s0" style="left:800px;top:514px;font-size:22px;white-space:nowrap">Solid: the best of five runs. Hatched: up to the worst. This size is the toy’s, at these settings.</div>
${pic({ id: "s13-p", x: P.x, y: P.y, cell: c, grid: DATA.photo.none, inner: `<g id="s13-cup" transform="translate(${2 * c} 0)"><path class="cup" d="${CUP}"/></g>` })}
<div class="lab" id="s13-h2" style="left:1108px;top:584px">WHICH OF 25 PLACES IS THE CUP IN?</div>
<div class="ln" id="s13-ln"></div><div class="dis big" id="s13-n">1,000 of 1,000</div>
<div class="src tx" id="s13-t0" style="left:1110px;top:760px">with either guard, fresh pictures, all five runs</div>
<div class="src tx" id="s13-t1" style="left:1110px;top:802px">no guard: 3.4 to 5.0%, and pure guessing is 4%</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    const run = JSON.parse($("#s13-run").dataset.run), track = JSON.parse($("#s13-run").dataset.track), dots = Array.from($("#s13-d").children), rd = $("#s13-rd");
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    tl.fromTo($("#s13-m"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, S);
    k.rise([$("#s13-h0"), $("#s13-rd"), $("#s13-h1")], S + 0.12, { y: 8, dur: 0.4, stagger: 0.06 });
    tl.fromTo($("#s13-ax"), { scaleY: 0 }, { scaleY: 1, duration: 0.5, ease: "power3.out" }, S + 0.25);
    k.rise($("#s13-r0"), S + 0.3, { y: 8, dur: 0.4 });
    k.fade($("#s13-b0"), S + 0.35, 0.3);
    k.rise($("#s13-v0"), S + 0.45, { y: 8, dur: 0.4 });
    // the dots open, round 100 to 1,200, more slowly at the start, as they did
    const a = S + 0.35, b = w("scores") + 0.25, o = { v: 100 };
    tl.fromTo(o, { v: 100 }, { v: 1200, duration: b - a, ease: "power1.in", onUpdate: () => {
      let i = 0;
      while (i < run.length - 2 && o.v > run[i + 1][0]) i++;
      const p = run[i], n = run[i + 1], f = k.clamp((o.v - p[0]) / (n[0] - p[0]), 0, 1);
      dots.forEach((d, j) => d.setAttribute("transform", `translate(${(p[1 + 2 * j] + (n[1 + 2 * j] - p[1 + 2 * j]) * f).toFixed(1)} ${(p[2 + 2 * j] + (n[2 + 2 * j] - p[2 + 2 * j]) * f).toFixed(1)})`));
      rd.textContent = "round " + Math.round(o.v).toLocaleString("en-US");
    } }, a);
    // hundreds of times worse, as lengths
    [1, 2].forEach((i) => {
      const t = w("either") + (i - 1) * 0.22;
      k.rise($("#s13-r" + i), t, { y: 8, dur: 0.4 });
      const g = w("scores") - 0.1 + (i - 1) * 0.3;
      k.fade($("#s13-b" + i), g, 0.1);
      tl.fromTo($("#s13-b" + i), { scaleX: 0.004 }, { scaleX: 1, duration: 1.0, ease: "power3.out" }, g);
      k.rise($("#s13-u" + i), w("hundreds") + (i - 1) * 0.2, { y: 12, dur: 0.45 });
      k.rise($("#s13-v" + i), w("times") + (i - 1) * 0.14, { y: 8, dur: 0.4 });
    });
    k.rise($("#s13-s0"), w("worse") - 0.2, { y: 8, dur: 0.45 });
    // but now it knows where the cup is
    const c = 8, g = w("But") - 0.15;
    tl.fromTo($("#s13-p"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S + 0.5);
    k.rise($("#s13-h2"), S + 0.65, { y: 8, dur: 0.4 });
    tl.fromTo($("#s13-ln"), { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: "power3.out" }, S + 0.75);
    k.fade([$("#s13-i0"), $("#s13-i1"), $("#s13-i2")], g + 0.1, 0.4);
    k.pop($("#s13-o"), g + 0.2, { from: 0.4 });
    const q = { v: 2 }, cup = $("#s13-cup"), ring = $("#s13-o");
    tl.fromTo(q, { v: 2 }, { v: 22, duration: w("time") + 0.5 - (w("now") + 0.2), ease: "power1.inOut", onUpdate: () => {
      const i = Math.min(23, Math.floor(q.v)), f = q.v - i, A = track[i], B = track[i + 1];
      cup.setAttribute("transform", `translate(${Math.round(q.v) * c} 0)`);
      ring.setAttribute("transform", `translate(${(A[0] + (B[0] - A[0]) * f).toFixed(1)} ${(A[1] + (B[1] - A[1]) * f).toFixed(1)})`);
    } }, w("now") + 0.2);
    k.rise($("#s13-n"), w("every") - 0.1, { y: 22, dur: 0.5 });
    k.rise($("#s13-t0"), w("every") - 0.05, { y: 10, dur: 0.45 });
    k.rise($("#s13-t1"), w("knows") - 0.1, { y: 10, dur: 0.45 });
  },
  sfx(ctx) {
    return [
      { name: "whoosh", at: ctx.word("either"), vol: 0.14 },
      { name: "tick", at: ctx.word("hundreds"), vol: 0.2 },
      { name: "tick", at: ctx.word("worse"), vol: 0.18 },
      { name: "seal", at: ctx.word("every"), vol: 0.24 },
    ];
  },
};
