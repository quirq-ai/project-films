// 11 · One layer per film (night). The layers plate (assets/plates/src/layers.mjs): the image
// the site ships in, from the bottom: Node 22 on Alpine without npm, npx or yarn, one layer per
// film in name order, the small parts that change on top (FACTS.md). The base and the top draw
// with the plate; the forty-one film layers stack on "film" (the HUD counts them); on "re-cut"
// one slides out and is cut again (an example, not a real re-cut), and on "re-uploads" the push
// takes that layer alone up.

import { PL, KEYED_CSS } from "./_kit.mjs";

export default {
  id: "11",
  css: KEYED_CSS("s11") + `
#s11 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
`,
  html(ctx) {
    return `${ctx.fig(ctx.seg.fig, "ONE LAYER PER FILM · THE IMAGE THE SITE SHIPS IN")}
<div class="pw" id="s11-pw">${ctx.plate("layers")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const W = (w) => k.word(seg, w);
    tl.fromTo(el.querySelector("#s11-pw"), { scale: 1.02, transformOrigin: "50% 50%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.6, lblSpan: 1.2, mainSpread: 0.12, detSpread: 0.15 });
    const key = (name, t, dur = 0.6, spread = 0.2) => {
      const g = svg.querySelector(".K-" + name);
      if (!g) return;
      const strokes = Array.from(g.querySelectorAll("path,line,circle,polyline,rect,ellipse"));
      if (strokes.length) k.draw(strokes, t, dur, spread, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.08 }, t + 0.25);
    };
    key("films", W("film") - 0.3, 0.45, 1.2);
    key("recut", W("re-cut") - 0.25, 0.5, 0.2);
    key("push", W("re-uploads") - 0.1, 0.7, 0.3);
    k.counter(S + 0.05, "FILM LAYERS", 0, 0.01);
    k.counter(W("film") - 0.2, "FILM LAYERS", (seg.counter && seg.counter[1]) || 0, 1.3);
  },
  sfx(ctx) {
    return [{ name: "whoosh", at: ctx.word("re-uploads") + 0.1, vol: 0.12 }];
  },
};
