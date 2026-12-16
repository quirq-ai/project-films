// 03 · Not in a corner of it. A fence keeps things apart only above the ground: everything stands on one
// operating system, and a hole in it leads under the fence. Then the fence goes, and the program gets a
// computer of its own, standing clear of that floor. It is the film's small computer, still without a wall.

import { FLOOR as F, B, WIDE, at, rectAt, mountCss, plateCss } from "./_mount.mjs";

const [sx, sy, sw, sh] = F.sheet, [a, b] = F.hole, g = F.y, [fx] = F.things[0];
const [cx, cy, cw, ch] = rectAt(F.own, B.SCR);

export default {
  id: "03",
  css: `${plateCss("#s03")}
${mountCss("#s03 .pw", WIDE)}
#s03 .plate-svg .K-hole path { fill: var(--bg); }
#s03 .plate-svg .K-sheet path { fill: var(--bg); }
#s03 .floor { stroke-width: 5; }
#s03 .own-l { font-size: 20px; letter-spacing: 3.6px; fill: var(--link); font-weight: 600; }
`,
  html(ctx) {
    const p = `class="dr" pathLength="100"`;
    return `${ctx.fig(3, "A FENCE ON A SHARED FLOOR")}
<div class="head" id="s03-h">Not in a corner of it</div>
<div class="pw" id="s03-pw">${ctx.plate("fence")}
<svg class="ov" viewBox="0 0 1600 1000">
  <path ${p} class="dr floor" id="s03-fl" d="M${sx + sw / 2} ${g}H1560"/>
  <g id="s03-go"><path ${p} d="M${sx + sw + 6} ${sy + sh - 60}C${a - 14} ${sy + sh - 60} ${a} ${sy + sh - 40} ${a} ${g + 6}V${g + 24}Q${a} ${g + 51} ${a + 34} ${g + 51}H${b - 34}Q${b} ${g + 51} ${b} ${g + 24}V${g - 64}Q${b} ${g - 92} ${b + 28} ${g - 92}H${fx - 126}M${fx - 138} ${g - 99}L${fx - 126} ${g - 92}L${fx - 138} ${g - 85}"/></g>
  <text class="mo own-l" id="s03-ol" x="${at(F.own, B.MON[0], 0)[0]}" y="${at(F.own, 0, B.MON[1])[1] - 22}">A COMPUTER OF ITS OWN</text>
</svg></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    const svg = $(".plate-svg"), G = (key) => svg.querySelector(".K-" + key);
    const sh = (n) => Array.from(n.querySelectorAll("path,rect,circle,line"));
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.05);
    k.rise($("#s03-h"), S + 0.05, { y: 14, dur: 0.5 });
    k.drawPlate(svg, S - 0.1, T, { lbl: 0.7, mainSpread: 0.06, detSpread: 0.08 });
    tl.fromTo(G("sheet"), { opacity: 0, y: -24 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S + 0.25);
    k.draw(sh(G("fence")), S + 0.35, 0.6, 0.7);
    // one floor for all of them
    k.draw([$("#s03-fl")], w("shares") - 0.05, 1.6, 0, "power1.inOut");
    tl.fromTo($("#s03-fl"), { opacity: 1 }, { opacity: 0, duration: 0.4, ease: "none", immediateRender: false }, w("one", 1) - 0.1);
    // one hole in it, and out
    const h = w("hole") - 0.15;
    tl.fromTo(G("hole"), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, h);
    k.draw(sh(G("hole")), h, 0.5, 0);
    k.draw(sh($("#s03-go")), w("lets") - 0.1, 1.15, 0, "power1.inOut");
    // the other way: not a better fence, another computer
    const o = w("give") - 0.15;
    tl.fromTo([G("fence"), $("#s03-go")], { opacity: 1 }, { opacity: 0, duration: 0.45, ease: "none", immediateRender: false }, o);
    tl.fromTo(G("hole"), { opacity: 1 }, { opacity: 0.4, duration: 0.45, ease: "none", immediateRender: false }, o);
    tl.fromTo(G("own"), { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none" }, o + 0.25);
    k.draw(sh(G("own")), o + 0.25, 0.45, 0.6);
    k.fade($("#s03-ol"), w("give") + 0.15, 0.3);
    // the six lines go onto its screen
    tl.fromTo(G("sheet"), { x: 0, y: 0, scale: 1 }, { x: -96.5, y: -104.2, scale: 0.45, transformOrigin: "50% 50%", duration: 0.6, ease: "power3.inOut", immediateRender: false }, w("its") - 0.15);
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("hole") - 0.05, vol: 0.24 },
      { name: "page", at: ctx.word("lets"), vol: 0.2 },
      { name: "pencil", at: ctx.word("give"), vol: 0.2 },
      { name: "seal", at: ctx.word("own") + 0.1, vol: 0.22 },
    ];
  },
};
