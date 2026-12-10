// 11 · The proof (night). The verify plate (assets/plates/src/proof.mjs, from
// src/pipeline.js:372-396 and src/registry.js:114-131): Liftoff and the registry engrave
// with the digest docker push reported (the local run's deploy #8); then the question goes
// out on "asks", the tag shows on "tag", the answer comes back on "now", the pushed digest is
// underlined on "pushed", the two are brought together on "counts" and the seal lands, in
// the accent, on "verified". As the line ends, the other answers and what each makes of the
// deploy settle underneath.

import { PL } from "./_mount.mjs";

export default {
  id: "11",
  css: `
#s11 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s11 .plate-svg .K { color: var(--ink); }
#s11 .plate-svg .K text { fill: var(--ink2); }
#s11 .plate-svg .K-pushed, #s11 .plate-svg .K-seal { color: var(--link); }
#s11 .plate-svg .K-seal text { fill: var(--link); }
#s11 .plate-svg .K-cmp text { fill: var(--ink); }
`,
  html(ctx) {
    return `${ctx.fig(7, "THE PROOF · src/registry.js")}
<div class="pw" id="s11-pw">${ctx.plate("proof")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.6, lblSpan: 0.8, mainSpread: 0.08, detSpread: 0.1 });
    tl.fromTo(el.querySelector("#s11-pw"), { scale: 1.02, transformOrigin: "50% 40%" }, { scale: 1, duration: T, ease: "none" }, S);
    const end = seg.voStart + seg.vo.duration;
    const at = {
      ask: k.word(seg, "asks") - 0.1,
      tag: k.word(seg, "tag") - 0.1,
      answer: k.word(seg, "now") - 0.2,
      pushed: k.word(seg, "pushed") - 0.1,
      cmp: k.word(seg, "counts") - 0.1,
      seal: k.word(seg, "verified") - 0.1,
      out: end + 0.25,
    };
    for (const [key, t] of Object.entries(at)) {
      const g = svg.querySelector(".K-" + key);
      if (!g) continue;
      const strokes = Array.from(g.querySelectorAll("path,circle,rect,line,ellipse,polyline,polygon"));
      if (strokes.length) k.draw(strokes, t, key === "seal" ? 0.7 : 0.55, 0.12, key === "seal" ? "expo.out" : "power2.inOut");
      const texts = Array.from(g.querySelectorAll("text"));
      if (texts.length) tl.fromTo(texts, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: key === "out" ? 0.08 : 0.05 }, t + 0.15);
    }
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("asks") - 0.05, vol: 0.16 },
      { name: "tick", at: ctx.word("now") - 0.15, vol: 0.16 },
      { name: "seal", at: ctx.word("verified") + 0.05, vol: 0.3 },
    ];
  },
};
