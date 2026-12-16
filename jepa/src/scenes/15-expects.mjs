// 15 · It expects what comes next. The lab's long clip (lab/more.json), picture by picture: the cup
// slides, jumps back twelve places, stands, then every leaf changes each time. The pen draws the
// error of every guess on one straight scale. The dashed cup stands where the guess points to: the
// run read that out too. When the cup jumps to place 2, the guess still points to place 15.

import { cupSvg } from "../../assets/plates/src/room-geo.mjs";
import { kitCss, print } from "./_kit.mjs";
import { MORE } from "./_toy.mjs";

const A = MORE.arms.copy, T = MORE.trace, u = 15, P = { x: 136, y: 240 };
const G = { x0: 716, dx: 35.4, y0: 560, y1: 262, max: 3.6 };
const gx = (i) => G.x0 + i * G.dx, gy = (e) => G.y0 - ((G.y0 - G.y1) * e) / G.max;
const PTS = A.trace.map((e, i) => [i, e]).filter(([, e]) => e != null);
const n1 = (v) => Math.round(v * 10) / 10;

export default {
  id: "15",
  css: `${kitCss("#s15")}
#s15 .strip { fill: var(--surface); stroke: var(--line); stroke-width: 1.5; }
#s15 .grid { stroke: var(--line); stroke-width: 1; fill: none; }
#s15 .cu { stroke: var(--link); stroke-width: 4.5; fill: none; stroke-linejoin: round; stroke-linecap: round; }
#s15 .pen { fill: var(--link); }
#s15 .stem { stroke: var(--ink2); stroke-width: 3; }
#s15 .ghost path, #s15 .ghost ellipse { fill: none !important; stroke: var(--link) !important; stroke-width: 3px !important; stroke-dasharray: 8 7; }
#s15 .ghost .d, #s15 .ghost .s { display: none; }
#s15 .num { font-size: 74px; line-height: 1; color: var(--link); }
#s15 .t { font-size: 27px; color: var(--ink2); line-height: 1.3; white-space: nowrap; }
#s15 .s2 { font-size: 23px; white-space: nowrap; }
#s15 .sep { position: absolute; top: 596px; width: 2px; height: 206px; background: var(--line); transform-origin: 50% 0; }
`,
  html(ctx) {
    const d = PTS.map(([i, e], k) => `${k ? "L" : "M"}${n1(gx(i))} ${n1(gy(e))}`).join("");
    let grid = "";
    for (let i = 0; i <= 30; i += 1) grid += `M${n1(gx(i))} ${G.y1 - 18}V${G.y0 + 12}`;
    const w = 32 * u;
    return `${ctx.fig(10, "LOCAL RUN · THE SLOW COPY, ONE LONG CLIP")}
${print({ id: "s15-p", x: P.x, y: P.y, u, cup: 2, sw: 2.2, inner: `<svg class="en ghost" id="s15-gh" style="--sw:2.6px" width="${w}" height="${w}" viewBox="0 0 ${w} ${w}"><g id="s15-g"><g transform="translate(0 0)">${cupSvg({ u, lod: 0 })}</g></g></svg>` })}
<i id="s15-d" data-cup='${JSON.stringify(T.cup)}' data-ex='${JSON.stringify(A.expects)}' data-e='${JSON.stringify(A.trace.map((e) => (e == null ? null : +e.toFixed(6))))}' data-shake='${JSON.stringify(T.kind.map((q) => (q === "shake" ? 1 : 0)))}'></i>
<div class="it blue" id="s15-gt" style="left:${P.x - 4}px;top:${P.y + w + 22}px;font-size:28px">dashed: where its guess points</div>
<div class="lab" id="s15-h" style="left:706px;top:214px">HOW WRONG EACH GUESS IS</div>
<svg class="ov" width="1920" height="1080" viewBox="0 0 1920 1080"><g id="s15-st"><rect class="strip" x="${gx(0) - 22}" y="${G.y1 - 18}" width="${30 * G.dx + 60}" height="${G.y0 - G.y1 + 34}" rx="3"/><path class="grid" d="${grid}M${gx(0) - 22} ${G.y0}H${gx(30) + 38}"/></g>
<clipPath id="s15-cl"><rect id="s15-cr" x="${gx(2) - 4}" y="${G.y1 - 40}" width="0" height="${G.y0 - G.y1 + 80}"/></clipPath><path class="cu" clip-path="url(#s15-cl)" d="${d}"/>
<g id="s15-pen" transform="translate(${n1(gx(2))} ${n1(gy(A.trace[2]))})"><circle class="pen" id="s15-pd" r="9"/></g></svg>
${[946, 1392].map((x, i) => `<div class="sep" id="s15-v${i}" style="left:${x}px"></div>`).join("")}
<div class="lab" id="s15-a0" style="left:706px;top:604px">SLIDE</div><div class="dis num" id="s15-b0" style="left:702px;top:640px">1</div><div class="src t" id="s15-c0" style="left:706px;top:728px">its usual error</div>
<div class="lab" id="s15-a1" style="left:974px;top:604px">JUMP</div><div class="dis num" id="s15-b1" style="left:970px;top:640px">1,474 to 3,320</div><div class="src t" id="s15-c1" style="left:974px;top:728px">times the usual, five runs<br><span style="color:var(--muted);font-size:23px">with the round cloud, 156 to 232</span></div>
<div class="lab" id="s15-a2" style="left:1420px;top:604px">NEW LEAVES</div><div class="dis num" id="s15-b2" style="left:1416px;top:640px">1.00 to 1.01</div><div class="src t" id="s15-c2" style="left:1420px;top:728px">times the usual<br><span style="color:var(--muted);font-size:23px">with the round cloud, 1.04 to 1.08</span></div>
<div class="src s2" id="s15-s" style="left:706px;top:834px">Full size: given two clips, V-JEPA picks the impossible one 98% of the time (IntPhys, 2025), but not for every kind.</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    const D = $("#s15-d").dataset, cup = JSON.parse(D.cup), ex = JSON.parse(D.ex), E = JSON.parse(D.e), shake = JSON.parse(D.shake);
    const u = 15, G = { x0: 716, dx: 35.4, y0: 560, y1: 262, max: 3.6 };
    const cupEl = $("#s15-p .cupat"), gEl = $("#s15-g"), ghost = $("#s15-gh"), pen = $("#s15-pen"), clip = $("#s15-cr"), leaves = Array.from($("#s15-p").querySelectorAll(".lf"));
    const hash = (a, b) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
    const show = (c) => {
      const i = Math.min(30, Math.floor(c + 1e-6)), f = k.clamp(c - i, 0, 1);
      // between two pictures of the slide the cup glides; the jump is a jump
      const at = i < 12 ? cup[i] + f : i === 12 ? cup[12] : cup[i];
      cupEl.setAttribute("transform", `translate(${(at * u).toFixed(1)} 0)`);
      const g = i < 2 ? null : i < 12 ? ex[i] + f : ex[i];
      ghost.setAttribute("opacity", g == null || Math.abs(g - at) < 0.02 && i < 13 ? (i < 2 ? 0 : 1) : 1);
      if (g != null) gEl.setAttribute("transform", `translate(${(g * u).toFixed(1)} 0)`);
      const e0 = E[Math.max(2, i)], e1 = E[Math.min(30, Math.max(2, i) + 1)], e = i < 2 ? E[2] : e0 + (e1 - e0) * f, x = G.x0 + Math.max(2, c) * G.dx;
      pen.setAttribute("transform", `translate(${x.toFixed(1)} ${(G.y0 - ((G.y0 - G.y1) * e) / G.max).toFixed(1)})`);
      clip.setAttribute("width", Math.max(0, x - G.x0 - 2 * G.dx + 4).toFixed(1));
      leaves.forEach((l, j) => l.setAttribute("transform", shake[i] ? `rotate(${((hash(j + 1, i) - 0.5) * 96).toFixed(1)}) scale(${(0.82 + 0.36 * hash(j + 7, i + 3)).toFixed(2)})` : ""));
    };
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    tl.fromTo($("#s15-p"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" }, S + 0.02);
    tl.fromTo($("#s15-st"), { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "none" }, S + 0.2);
    k.rise($("#s15-h"), S + 0.35, { y: 8, dur: 0.4 });
    k.fade($("#s15-pd"), S + 0.6, 0.35);
    [0, 1].forEach((i) => tl.fromTo($("#s15-v" + i), { scaleY: 0 }, { scaleY: 1, duration: 0.5, ease: "power3.out" }, S + 0.5 + i * 0.08));
    k.rise([0, 1, 2].map((i) => $("#s15-a" + i)), S + 0.6, { y: 8, dur: 0.4, stagger: 0.08 });
    // a first step or two, so that it has something to expect from
    const run = (from, to, t0, t1) => { const o = { v: from }; tl.fromTo(o, { v: from }, { v: to, duration: t1 - t0, ease: "none", immediateRender: from === 0, onUpdate: () => show(o.v) }, t0); };
    const j = w("jump") - 0.02, q = w("Shake") - 0.05;
    run(0, 2, w("starts"), w("expect") + 0.5);
    k.rise($("#s15-gt"), w("expect"), { y: 10, dur: 0.45 });
    run(2, 12, w("Slide") - 0.1, w("holds") + 0.35);
    run(12.99, 13, j, j + 0.05);
    run(13, 14, w("error") - 0.1, w("leaps") + 0.1);
    run(14, 18.9, w("leaps") + 0.15, q - 0.05);
    run(19, 30, q, w("nothing") + 0.75);
    const block = (i, t) => { k.rise($("#s15-b" + i), t + 0.1, { y: 16, dur: 0.5 }); k.rise($("#s15-c" + i), t + 0.25, { y: 10, dur: 0.45 }); };
    block(0, w("holds") - 0.25);
    block(1, w("leaps") - 0.2);
    block(2, w("nothing") - 0.2);
    k.rise($("#s15-s"), w("leaps") + 0.1, { y: 8, dur: 0.5 });
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("Slide"), vol: 0.14 },
      { name: "whoosh", at: ctx.word("jump") - 0.05, vol: 0.2 },
      { name: "tick", at: ctx.word("leaps"), vol: 0.22 },
      { name: "tick", at: ctx.word("nothing"), vol: 0.16 },
    ];
  },
};
