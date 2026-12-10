// 05 · The state. The state plate: the track and the two side states engrave first; the
// README's Status row draws on "row", then the three stations as the narrator names them:
// proposed (hollow), researching (ringed, its outer ring pulsing as the hub's map pulses)
// and published (filled, in the accent), each with the README's own meaning.

import { PL } from "./_mount.mjs";

export default {
  id: "05",
  css: `
#s05 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s05 .plate-svg .K { color: var(--ink); }
#s05 .plate-svg .K text { fill: var(--ink2); }
#s05 .plate-svg .K text.mono[font-weight] { fill: var(--ink); }
#s05 .plate-svg .K-4 { color: var(--link); }
#s05 .plate-svg .K-4 text, #s05 .plate-svg .K-4 text.mono[font-weight] { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(2, "ONE ROW, THREE STATES · FROM THE REPO")}
<div class="pw" id="s05-pw">${ctx.plate("state")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.8, mainSpread: 0.08, detSpread: 0.1 });
    tl.fromTo(el.querySelector("#s05-pw"), { scale: 1.02, transformOrigin: "50% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    const at = {
      1: k.word(seg, "row") - 0.2,
      2: k.word(seg, "proposed") - 0.15,
      3: k.word(seg, "researching") - 0.2,
      4: k.word(seg, "published") - 0.2,
    };
    for (const n of [1, 2, 3, 4]) {
      const g = svg.querySelector(".K-" + n);
      if (!g) continue;
      const strokes = Array.from(g.querySelectorAll("path,circle,rect,line,ellipse"));
      k.draw(strokes, at[n], 0.65, 0.2, "power2.inOut");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.05 }, at[n] + 0.2);
    }
    // the researching station's outer ring pulses, as a topic in research does on the map
    const rings = Array.from(svg.querySelectorAll(".K-3 circle"));
    const outer = rings[rings.length - 1];
    if (outer) {
      const r0 = Number(outer.getAttribute("r"));
      const t0 = at[3] + 0.9;
      for (let i = 0; i < 3; i++) tl.fromTo(outer, { attr: { r: r0 }, opacity: 1 }, { attr: { r: r0 * 1.4 }, opacity: 0, duration: 1.1, ease: "power1.out", immediateRender: false }, t0 + i * 1.3);
      tl.set(outer, { attr: { r: r0 }, opacity: 1 }, t0 + 3 * 1.3 + 0.05);
    }
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("row") - 0.2, vol: 0.16 },
      { name: "tick", at: ctx.word("proposed") - 0.1, vol: 0.18 },
      { name: "tick", at: ctx.word("researching") - 0.15, vol: 0.18 },
      { name: "seal", at: ctx.word("published") - 0.1, vol: 0.22 },
    ];
  },
};
