// 16 · Add a push. The same room, wider, with an arm on the table. First the question: if the arm
// nudges the cup by this much, what will the next picture mean? The machine answers with the card,
// and only then does the arm make the push: the cup slides into the dashed place.

import { cupSvg } from "../../assets/plates/src/room-geo.mjs";
import { wide, WIDE } from "./_bench-arm.mjs";
import { card, kitCss, list, machine } from "./_kit.mjs";
import { KEY } from "./_bench.mjs";

const u = 14, K = 0.72, P = { x: 138, y: 244 }, CY = P.y + 16 * u;
const PU = { x: 862, w: 156, h: 251 }, M = { x: 1094, w: 312 }, C = { x: 1494, w: 226, h: 364 };
const px = (a) => Math.round((a - WIDE.left) * u * 10) / 10;

export default {
  id: "16",
  css: `${kitCss("#s16")}
#s16 .ghost path, #s16 .ghost ellipse { fill: none !important; stroke: var(--link) !important; stroke-width: 2.6px !important; stroke-dasharray: 8 7; }
#s16 .all { position: absolute; inset: 0; }
#s16 .wait { fill: none; stroke: var(--muted); stroke-width: 2; stroke-dasharray: 8 8; }
#s16 .go { stroke: var(--ink2); stroke-width: 2.6; fill: none; stroke-dasharray: 100 110; stroke-linecap: round; stroke-linejoin: round; }
#s16 .pu { stroke: var(--link); stroke-width: 5; fill: none; stroke-dasharray: 100 110; stroke-linecap: round; stroke-linejoin: round; }
#s16 .plus { left: 796px; width: 56px; top: ${CY - 34}px; font-size: 64px; line-height: 1; text-align: center; }
#s16 .push { position: absolute; left: ${PU.x}px; top: ${CY - PU.h / 2}px; width: ${PU.w}px; height: ${PU.h}px; background: var(--surface); border: 2.6px solid var(--ink2); border-radius: 10px; }
#s16 .push .dis { left: 0; width: 100%; text-align: center; top: 46px; font-size: 96px; line-height: 1; color: var(--link); }
#s16 .push svg { position: absolute; left: 28px; top: 168px; }
#s16 .big { left: 128px; top: 728px; font-size: 132px; line-height: 1; }
#s16 .sm { left: 862px; top: 768px; font-size: 26px; line-height: 1.42; }
`,
  html(ctx) {
    const arrow = (x0, x1) => `<path class="go" pathLength="100" d="M${x0} ${CY}H${x1}M${x1 - 12} ${CY - 9}L${x1} ${CY}L${x1 - 12} ${CY + 9}"/>`;
    return `${ctx.fig(11, "EXAMPLE · THE NUMBERS ARE FROM THE LOCAL RUN")}
<div class="all" id="s16-all">
<svg class="ov" width="1920" height="1080" viewBox="0 0 1920 1080"><g id="s16-w0"><rect class="wait" x="${PU.x}" y="${CY - PU.h / 2}" width="${PU.w}" height="${PU.h}" rx="10"/></g><g id="s16-w1"><rect class="wait" x="${C.x}" y="${CY - C.h / 2}" width="${C.w}" height="${C.h}" rx="12"/></g></svg>
${wide({ id: "s16-p", x: P.x, y: P.y, u, k: K, cup: 8, wrist: [1.5, 9.5], grip: 14, ghost: `<g id="s16-gh" class="ghost" transform="translate(${12 * u} 0)">${cupSvg({ u, lod: 0 })}</g>`, inner: `<g id="s16-arg"><path class="pu" id="s16-ar" pathLength="100" d="M${10.6 * u} ${17.1 * u}H${15.4 * u}M${14.5 * u} ${16.3 * u}L${15.4 * u} ${17.1 * u}L${14.5 * u} ${17.9 * u}"/></g>` })}
<div class="dis plus" id="s16-pl">+</div>
<div class="push" id="s16-pu"><div class="dis">+4</div><svg width="100" height="40" viewBox="0 0 100 40"><path class="pu" id="s16-pa" pathLength="100" d="M6 20H92M76 6L92 20L76 34"/></svg></div>
<div class="lab ctr" id="s16-h1" style="left:${PU.x - 30}px;width:${PU.w + 60}px;top:${CY - PU.h / 2 - 36}px">THE PUSH</div>
<svg class="ov" width="1920" height="1080" viewBox="0 0 1920 1080"><g id="s16-a0">${arrow(PU.x + PU.w + 20, M.x - 6)}</g><g id="s16-a1">${arrow(M.x + M.w + 14, C.x - 20)}</g></svg>
${machine({ id: "s16-M", x: M.x, y: CY - 188 * (M.w / 400), w: M.w, sw: 2 })}
<div class="lab ctr" id="s16-h2" style="left:${M.x}px;width:${M.w}px;top:${CY + 130}px">THE MACHINE</div>
<div class="lab ctr" id="s16-h3" style="left:${C.x - 60}px;width:${C.w + 120}px;top:${CY - C.h / 2 - 36}px">THE NEXT PICTURE</div>
${list({ id: "s16-L", x: C.x, y: CY - C.h / 2, w: C.w, h: C.h, v: KEY, d: 2, fs: 33 })}
${card({ id: "s16-C", x: C.x, y: CY - C.h / 2, w: C.w, h: C.h })}</div>
<div class="dis big" id="s16-nm">a world model</div>
<div class="src sm" id="s16-s">V-JEPA 2-AC (2025) learned it from<br>about 62 hours of robot video.</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    // the arm: where the wrist is, in units of the room, gives both joints
    const u = 14, K = 0.72, FX = -7.6 * u, FY = 25.75 * u, L1 = 250 * K, L2 = 232 * K, SX = FX, SY = FY - 142 * K, deg = 180 / Math.PI;
    const part = (n) => $("#s16-p-a-" + n);
    const pose = (X, Y) => {
      const wx = X * u, wy = Y * u, dx = wx - SX, dy = wy - SY, D = Math.min(L1 + L2 - 0.5, Math.hypot(dx, dy));
      const t1 = Math.atan2(dy, dx) - Math.acos((L1 * L1 + D * D - L2 * L2) / (2 * L1 * D)), ex = SX + L1 * Math.cos(t1), ey = SY + L1 * Math.sin(t1);
      const set = (e, x, y, a) => e.setAttribute("transform", `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${a.toFixed(3)}) scale(${K})`);
      set(part("up"), SX, SY, t1 * deg); set(part("fo"), ex, ey, Math.atan2(wy - ey, wx - ex) * deg); set(part("el"), ex, ey, 0); set(part("ha"), wx, wy, 0);
    };
    const go = (a, b, at, dur, ease, also) => { const o = { v: 0 }; tl.fromTo(o, { v: 0 }, { v: 1, duration: dur, ease, immediateRender: at <= S + 0.01, onUpdate: () => { pose(a[0] + (b[0] - a[0]) * o.v, a[1] + (b[1] - a[1]) * o.v); if (also) also(o.v); } }, at); };
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    tl.fromTo($("#s16-p"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" }, S + 0.02);
    tl.fromTo($("#s16-M"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S + 0.2);
    k.rise($("#s16-h2"), S + 0.4, { y: 8, dur: 0.4 });
    k.fade([$("#s16-w0"), $("#s16-w1")], S + 0.4, 0.4);
    tl.fromTo($("#s16-all"), { y: 44 }, { y: 0, duration: 0.65, ease: "power2.inOut" }, w("Guess") - 0.15);
    // a push is added to the photo
    const p = w("push");
    k.rise($("#s16-pl"), w("add") - 0.05, { y: 10, dur: 0.35 });
    tl.fromTo($("#s16-pu"), { opacity: 0, y: -50 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, p - 0.2);
    k.rise($("#s16-h1"), p, { y: 8, dur: 0.4 });
    tl.fromTo($("#s16-w0"), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, p + 0.2);
    k.draw([$("#s16-pa")], p + 0.2, 0.4, 0);
    k.draw([$("#s16-a0 path")], p + 0.4, 0.4, 0);
    // if the arm nudges the cup: the arm comes to it, the push is only marked
    const hold = [6.36, 14.5];
    go([1.5, 9.5], [4.4, 12.4], S + 0.5, w("If") - S - 0.5, "power1.inOut");
    go([4.4, 12.4], hold, w("arm") - 0.1, 0.5, "power2.inOut");
    k.draw([$("#s16-ar")], w("nudges"), 0.45, 0);
    k.fade($("#s16-gh"), w("cup") - 0.1, 0.35);
    // what will the next picture mean?
    const c = w("next");
    tl.fromTo($("#s16-C"), { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none" }, w("what") + 0.05);
    tl.fromTo($("#s16-C"), { x: 260, rotation: 8 }, { x: 0, rotation: 0, duration: 0.6, ease: "power3.out" }, w("what") + 0.05);
    k.draw([$("#s16-a1 path")], w("will") + 0.1, 0.4, 0);
    tl.fromTo($("#s16-w1"), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, w("what") + 0.5);
    k.rise($("#s16-h3"), c - 0.05, { y: 8, dur: 0.4 });
    k.pop($("#s16-C-q"), c + 0.05, { from: 0.4 });
    const m = w("mean") - 0.02;
    tl.fromTo($("#s16-C"), { scaleX: 1 }, { scaleX: 0, duration: 0.2, ease: "power2.in", immediateRender: false }, m);
    tl.fromTo($("#s16-L"), { scaleX: 0 }, { scaleX: 1, duration: 0.28, ease: "power3.out" }, m + 0.2);
    // then the push is made, and the cup comes to stand where the dashed one was
    const cup = $("#s16-p-cup");
    go(hold, [hold[0] + 4, hold[1]], w("that") + 0.1, w("world") - w("that") - 0.15, "power2.inOut", (v) => cup.setAttribute("transform", `translate(${((8 + 4 * v) * u).toFixed(1)} 0)`));
    tl.fromTo($("#s16-arg"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, w("that") + 0.1);
    tl.fromTo($("#s16-nm"), { opacity: 0, y: 36 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, w("world") - 0.15);
    k.rise($("#s16-s"), w("Guess") + 0.2, { y: 12, dur: 0.5 });
  },
  sfx(ctx) {
    return [
      { name: "page", at: ctx.word("push") - 0.15, vol: 0.2 },
      { name: "page", at: ctx.word("what") + 0.1, vol: 0.18 },
      { name: "keys", at: ctx.word("mean"), vol: 0.18 },
      { name: "whoosh", at: ctx.word("that") + 0.15, vol: 0.14 },
      { name: "seal", at: ctx.word("world"), vol: 0.24 },
    ];
  },
};
