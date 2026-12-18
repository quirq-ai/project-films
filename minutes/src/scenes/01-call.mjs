// 01 · One made-up call. The hook: Maya's laptop draws on her name, Theo's on his, the call
// between them on its topic, and on "made up" the EXAMPLE stamp lands (plate: call). The HUD
// starts at SECONDS SAVED 0: nothing is recorded yet.

import { PL } from "./_mount.mjs";

export default {
  id: "01",
  css: `
#s01 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s01 .plate-svg .K { color: var(--ink2); }
#s01 .plate-svg .K text { fill: var(--ink); }
#s01 .plate-svg .K-call, #s01 .plate-svg .K-ex { color: var(--link); }
#s01 .plate-svg .K-call text, #s01 .plate-svg .K-ex text { fill: var(--link); }
`,
  html(ctx) {
    return `<div class="pw" id="s01-pw">${ctx.plate("call")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.5 });
    tl.fromTo(el.querySelector("#s01-pw"), { scale: 1.04, transformOrigin: "50% 48%" }, { scale: 1, duration: T, ease: "power1.out" }, S);
    const keys = [["maya", "Maya", -0.3], ["theo", "Theo", -0.2], ["call", "Saturday's", -0.15], ["ex", "made", -0.15]];
    for (const [g0, w, off] of keys) {
      const g = svg.querySelector(".K-" + g0);
      if (!g) continue;
      const t = k.word(seg, w) + off;
      k.draw(Array.from(g.querySelectorAll("path,line,rect,circle,ellipse")), t, 0.7, g0 === "ex" ? 0.2 : 0.6, "power2.inOut");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.08 }, t + 0.25);
    }
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("Maya") - 0.3, vol: 0.16 },
      { name: "pencil", at: ctx.word("Theo") - 0.2, vol: 0.16 },
      { name: "seal", at: ctx.word("made") - 0.05, vol: 0.22 },
    ];
  },
};
