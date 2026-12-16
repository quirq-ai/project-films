// 15  Five million rows to fill.  Back can be pressed twice, so now has to keep more of the ribbon.
// The sheet on the right is the table, drawn to scale: every page kept makes it four times as
// large, so the view pulls back by two each way. The light is as many rows as there are clicks,
// 6,459: the whole sheet at first, one part in 812 at the end. Keep everything, and the ring of
// now has swallowed the whole ribbon.
import { CATS, DATA, backKey, kitCss, page, r1, ribbon } from "./_kit.mjs";

const Q = 596, X = 1200, Y = 236, CLICKS = 6459;
const OPEN = { x: 1012, y: 330, w: 140, h: 148 }, STEP = 73, FIRST = 886, KW = 60, KH = 70;
const D = `M942,330L136,330`, LEN = 942 - 136;
// ten pages kept, then what lies before them
const KEPT = [0, 1, 4, 2, 3, 2, 0, 1, 2, 4], kx = (i) => FIRST - i * STEP;

export default {
  id: "15",
  css: `${kitCss("#s15")}
#s15 .ring { position: absolute; border: 3.8px solid var(--link); border-radius: 17px; box-shadow: 0 0 0 5px color-mix(in oklab, var(--link) 14%, transparent); }
#s15 .hop { stroke: var(--link); stroke-width: 3.4; }
#s15 .win { fill: color-mix(in oklab, var(--ink) 4%, var(--bg)); stroke: var(--ink); stroke-width: 2.4; }
#s15 .row-d { fill: color-mix(in oklab, var(--ink) 21%, var(--bg)); stroke: none; }
#s15 .row-l { fill: var(--link); stroke: none; }
#s15 .flat { fill: color-mix(in oklab, var(--ink) 14%, var(--bg)); stroke: none; }
#s15 .flit { fill: var(--link); stroke: none; }
#s15 .lv { stroke: var(--ink2); stroke-width: 1.7; }
#s15 .big { position: absolute; font: var(--display-w) 128px/1 var(--display); color: var(--ink); white-space: nowrap; letter-spacing: -0.005em; font-variant-numeric: tabular-nums; }
#s15-l0 { left: ${X}px; top: 206px; }
#s15-l1 { left: 130px; top: 506px; } #s15-k { left: 126px; top: 532px; }
#s15-l2 { left: 348px; top: 506px; } #s15-r { left: 343px; top: 532px; }
#s15-l3 { left: 130px; top: 692px; } #s15 #s15-c { left: 126px; top: 718px; color: var(--link); }
#s15-src { left: 520px; top: 742px; width: 600px; }
#s15-src2 { left: 520px; top: 776px; width: 600px; }
#s15-no { left: ${X + 40}px; top: ${Y + 420}px; width: ${Q - 80}px; text-align: center; font-size: 38px; }
#s15-lead { stroke: var(--link); stroke-width: 2.6; }
#s15-all { left: 136px; top: 428px; font-size: 36px; color: var(--link); }
`,
  html: (ctx) => `${ctx.fig(10, "THE TABLE, DRAWN TO SCALE")}
<svg class="ov">${ribbon({ id: "s15-r0", d: D, W: 24 })}${ribbon({ id: "s15-r1", d: D, W: 24, cls: "lit" })}</svg>
<div class="ring" id="s15-ring"></div>
${KEPT.map((c, i) => page({ id: `s15-k${i}`, k: CATS[c], x: kx(i), y: 330, w: KW, h: KH, lines: 0, t: 0, top: 9, size: 48, lod: 0, style: "font-size:0" })).join("")}
${page({ id: "s15-open", k: "leopard", x: OPEN.x, y: OPEN.y, w: OPEN.w, h: OPEN.h, lines: 0 })}
<div class="tag" id="s15-tag" style="left:${OPEN.x}px;top:${OPEN.y - OPEN.h / 2 - 28}px;transform:translateX(-50%)" data-layout-allow-overlap>NOW</div>
<svg class="ov"><defs><pattern id="s15-a" patternUnits="userSpaceOnUse" width="${Q}" height="${Q}">${Array.from({ length: 20 }, (_, i) => `<rect class="row-d" x="11" y="${r1(i * (Q / 20) + 6)}" width="${Q - 22}" height="${r1(Q / 20 - 12)}" rx="3"/>`).join("")}</pattern>
<pattern id="s15-b" patternUnits="userSpaceOnUse" width="${Q}" height="${Q}">${Array.from({ length: 20 }, (_, i) => `<rect class="row-l" x="11" y="${r1(i * (Q / 20) + 6)}" width="${Q - 22}" height="${r1(Q / 20 - 12)}" rx="3"/>`).join("")}</pattern>
<clipPath id="s15-cw"><rect x="${X}" y="${Y}" width="${Q}" height="${Q}"/></clipPath></defs>
<rect class="win" id="s15-win" x="${X}" y="${Y}" width="${Q}" height="${Q}"/>
<g id="s15-sheet" clip-path="url(#s15-cw)"><rect class="flat" id="s15-fd" x="${X}" y="${Y}" width="${Q}" height="${Q}"/><rect id="s15-td" x="${X}" y="${Y}" width="${Q}" height="${Q}" fill="url(#s15-a)"/><rect class="flit" id="s15-fl" x="${X}" y="${Y}" width="${Q}" height="${Q}"/><rect id="s15-tl" x="${X}" y="${Y}" width="${Q}" height="${Q}" fill="url(#s15-b)"/>${Array.from({ length: 11 }, (_, i) => `<path class="lv" id="s15-lv${i}" d="M0,0"/>`).join("")}</g>
<rect class="win" x="${X}" y="${Y}" width="${Q}" height="${Q}" style="fill:none" id="s15-edge"/>
<path class="hop dr" id="s15-h0" pathLength="100" d="M${OPEN.x - 20},250C${OPEN.x - 36},222 ${kx(0) + 10},232 ${kx(0)},284M${kx(0) + 15},272L${kx(0)},286L${kx(0) - 9},269"/><path class="hop dr" id="s15-h1" pathLength="100" d="M${kx(0) - 12},284C${kx(0) - 18},246 ${kx(1) + 12},246 ${kx(1)},284M${kx(1) + 14},271L${kx(1)},286L${kx(1) - 10},269"/>
<g id="s15-kg">${backKey({ id: "s15-key", x: OPEN.x, y: 456, r: 32 })}</g>
<path class="dr" id="s15-lead" pathLength="100" d="M${X - 8},${Y + 11}H1158V703H420"/></svg>
<div class="lab" id="s15-l0">ROWS OF THE TABLE</div>
<div class="lab" id="s15-l1" data-layout-allow-overlap>PAGES KEPT</div><div class="big" id="s15-k" data-layout-allow-overlap>1</div>
<div class="lab" id="s15-l2" data-layout-allow-overlap>ROWS</div><div class="big" id="s15-r" data-layout-allow-overlap>20</div>
<div class="lab" id="s15-l3" data-layout-allow-overlap>CLICKS TO FILL THEM</div><div class="big" id="s15-c" data-layout-allow-overlap>6,459</div>
<div class="src" id="s15-src">Lit: as many rows as there are clicks.</div>
<div class="src" id="s15-src2">With ten pages kept that is one row in 812, and only if no two clicks share one.</div>
<div class="it" id="s15-all">the whole past</div><div class="it" id="s15-no">not one click in any of these</div>`,
  motion(tl, S, T, k, seg, el) {
    const w = (x, n) => k.word(seg, x, n), $ = (q) => el.querySelector(q), $$ = (q) => [...el.querySelectorAll(q)];
    const Q = 596, X = 1200, Y = 236, CLICKS = 6459, FIRST = 886, STEP = 73;
    const clamp = (v) => Math.max(0, Math.min(1, v)), ease = (u) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2), io = (u) => (u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2);
    // where frame 14 left it: this page and the one before it, twenty rows
    tl.set($("#s15-r0-m"), { strokeDashoffset: 0 }, S);
    tl.fromTo($("#s15-open"), { opacity: 0, x: 18 }, { opacity: 1, x: 0, duration: 0.35, ease: "power3.out" }, S);
    tl.fromTo([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => $("#s15-k" + i)), { opacity: 0, x: 14 }, { opacity: 1, x: 0, duration: 0.3, ease: "power3.out", stagger: 0.05 }, S + 0.08);
    k.fade($$("#s15-win, #s15-sheet, #s15-edge, #s15-l0"), S, 0.35);
    k.fade($$("#s15-l1, #s15-k, #s15-l2, #s15-r"), S + 0.25, 0.4);
    k.fade($$("#s15-l3, #s15-c, #s15-src"), S + 0.5, 0.4);
    k.fade($("#s15-kg"), S + 0.3, 0.3);
    tl.fromTo($("#s15-tag"), { opacity: 0, xPercent: -50, x: 0 }, { opacity: 1, xPercent: -50, x: 0, duration: 0.3, ease: "none" }, S + 0.2);
    // Back, twice
    [w("back") - 0.1, w("twice") + 0.1].forEach((t, i) => {
      tl.fromTo($("#s15-key-cap"), { y: 0 }, { y: 5, duration: 0.08, ease: "power2.in", immediateRender: i === 0 }, t);
      tl.fromTo($("#s15-key-cap"), { y: 5 }, { y: 0, duration: 0.2, ease: "back.out(2)", immediateRender: false }, t + 0.1);
      k.draw([$("#s15-h" + i)], t + 0.02, 0.4, 0);
    });
    const hops = $$(".hop");
    tl.fromTo(hops, { opacity: 1 }, { opacity: 0, duration: 0.4, ease: "none", immediateRender: false }, w("Each") - 0.1);
    // each page kept: four times the rows, so the view pulls back by two each way
    const ten = w("Ten") - 0.15, five = w("million") + 0.1;
    const steps = [[w("keep") - 0.05, w("more") + 0.3, 2], [w("page") - 0.15, w("keep", 1) - 0.1, 3], [w("makes") - 0.05, w("table") + 0.1, 4], [w("four") - 0.15, w("times") + 0.15, 5], [w("longer") - 0.25, w("longer") + 0.35, 6]];
    const zoom = (t) => { let z = 1; for (const [a, b, v] of steps) z += (v - z) * ease(clamp((t - a) / (b - a))); return z + (10 - z) * io(clamp((t - ten) / (five - ten))); };
    const all = w("everything") - 0.35;
    const pd = $("#s15-a"), pl = $("#s15-b"), td = $("#s15-td"), tln = $("#s15-tl"), fd = $("#s15-fd"), fl = $("#s15-fl"), ring = $("#s15-ring"), lit = $("#s15-r1-m"), rows = $("#s15-r"), kept = $("#s15-k"), lv = Array.from({ length: 11 }, (_, i) => $("#s15-lv" + i));
    const render = (t) => {
      const z = zoom(t), n = 5 * Math.pow(4, z), s = Math.pow(2, 1 - z), keep = Math.round(z);
      for (const p of [pd, pl]) p.setAttribute("patternTransform", `translate(${X} ${Y}) scale(${s.toFixed(6)})`);
      const L = Q * Math.min(1, Math.sqrt(CLICKS / n)), line = 1 - clamp((z - 4) / 1.2);
      // while the view moves, the rows melt into their mean tone and come back when it rests: sharp bars would strobe
      const speed = Math.abs(zoom(t + 1 / 60) - zoom(t - 1 / 60)) * 30, blur = 0.94 * io(clamp((speed - 0.05) / 0.5)), sharp = line * (1 - blur);
      td.style.opacity = sharp.toFixed(3); tln.style.opacity = sharp.toFixed(3); fd.style.opacity = (1 - sharp).toFixed(3); fl.style.opacity = (0.62 * line * blur + 0.82 * (1 - line) + (z > 9 ? 0.18 * (z - 9) : 0)).toFixed(3);
      for (const r of [tln, fl]) { r.setAttribute("width", L.toFixed(2)); r.setAttribute("height", L.toFixed(2)); }
      lv.forEach((p, j) => {
        if (!j) return;
        const side = Q * Math.pow(2, j - z), o = side < 5 || side > Q * 2.02 ? 0 : clamp((side - 5) / 12) * 0.9;
        p.style.opacity = o.toFixed(3);
        p.setAttribute("d", o ? `M${X},${(Y + side).toFixed(2)}H${(X + side).toFixed(2)}V${Y}` : "M0,0");
      });
      rows.textContent = (5 * Math.pow(4, keep)).toLocaleString("en-US");
      kept.textContent = String(keep);
      // now takes in as much of the ribbon
      const e = ease(clamp((t - all) / 0.9)), x1 = 1012 + 70 + 11, x0 = (FIRST - (z - 1) * STEP - 30 - 10) * (1 - e) + 112 * e;
      ring.style.left = `${x0.toFixed(1)}px`; ring.style.width = `${(x1 - x0).toFixed(1)}px`; ring.style.top = `${330 - 74 - 11}px`; ring.style.height = `${148 + 22}px`;
      lit.style.strokeDashoffset = `${(101 - clamp((942 - x0) / (942 - 136)) * 101).toFixed(2)}px`;
    };
    tl.fromTo({ v: 0 }, { v: 0 }, { v: 1, duration: T, ease: "none", onUpdate: () => render(tl.time()) }, S);
    render(S);
    k.fade(ring, S + 0.15, 0.3);
    k.counter(S, "ROWS", 20, 0.1);
    for (let i = 1, n = 1; i <= T * 120; i++) { const t = S + i / 120, q = Math.round(zoom(t)); if (q > n) { n = q; k.counter(t, "ROWS", 5 * Math.pow(4, q), 0.01); } }
    // only six thousand clicks to fill them
    tl.fromTo($("#s15-c"), { scale: 1, transformOrigin: "0% 60%" }, { scale: 1.09, duration: 0.24, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, w("six") - 0.08);
    k.draw([$("#s15-lead")], w("thousand"), 0.8, 0);
    k.fade($("#s15-src2"), w("with"), 0.45);
    k.rise($("#s15-no"), w("fill") - 0.05, { y: 10, dur: 0.4 });
    // keep everything: the whole past
    k.rise($("#s15-all"), w("whole") - 0.1, { y: 8, dur: 0.4 });
    tl.fromTo($("#s15-kg"), { opacity: 1 }, { opacity: 0.35, duration: 0.4, ease: "none", immediateRender: false }, w("Each"));
  },
  sfx: (ctx) => [
    { name: "lock", at: ctx.word("back") - 0.02, vol: 0.28 },
    { name: "lock", at: ctx.word("twice") + 0.18, vol: 0.28 },
    { name: "whoosh", at: ctx.word("Ten") - 0.1, vol: 0.18 },
    { name: "tick", at: ctx.word("six"), vol: 0.22 },
    { name: "seal", at: ctx.word("everything"), vol: 0.24 },
  ],
};
