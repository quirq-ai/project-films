// 10 · One ribbon (night). How the site stages its glass, as a plate (README.md:35-43;
// components/stage-page.tsx; components/scroll-runtime.tsx:78-93): the page's five sections
// engrave first; the one glass ribbon, in the accent, on "glass"; the beat numbers and the
// pose each section binds to on "section"; and on "beat" the viewport, its fractional beat
// (the README's own example, 1.42) and the arrow to the ribbon, which F11 then shows live.

import { PL, KEYED_CSS } from "./_kit.mjs";

export default {
  id: "10",
  css: KEYED_CSS("s10", ["ribbon"]) + `
#s10 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
`,
  html(ctx) {
    return `${ctx.fig(7, "ONE CONTINUOUS SHOT")}
<div class="pw" id="s10-pw">${ctx.plate("stage")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.8, mainSpread: 0.16, detSpread: 0.2, lblSpan: 0.4 });
    tl.fromTo(el.querySelector("#s10-pw"), { scale: 1.02, transformOrigin: "50% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    const at = {
      ribbon: k.word(seg, "glass") - 0.1,
      beats: k.word(seg, "section") - 0.15,
      eye: k.word(seg, "beat") - 0.1,
    };
    const dur = { ribbon: 1.1, beats: 0.4, eye: 0.6 };
    const spread = { ribbon: 0.4, beats: 0.6, eye: 0.6 };
    for (const key of Object.keys(at)) {
      const g = svg.querySelector(".K-" + key);
      if (!g) continue;
      const strokes = Array.from(g.querySelectorAll("path,line,circle,ellipse,rect,polyline,polygon"));
      if (strokes.length) k.draw(strokes, at[key], dur[key], spread[key], "power2.inOut");
      const texts = Array.from(g.querySelectorAll("text"));
      if (texts.length) tl.fromTo(texts, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: Math.min(0.08, 0.6 / texts.length) }, at[key] + 0.25);
    }
  },
};
