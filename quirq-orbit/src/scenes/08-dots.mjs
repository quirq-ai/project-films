// 08 · A globe of dots (night). The globe plate (assets/plates/src/globe.mjs, from
// js/scene.js:71-110): the frame of the canvas, the sphere and the side view draw first; on
// "icon" the Work icon's mask outlines itself on its 256 px canvas; on "canvas" its size;
// on "covers" the icon is laid on the sphere (the accent arrow, the 0.66 span); on "dot" the
// 418 front dots appear, ring by ring from the bottom; on "835" the back face and the count.
// The HUD counts DOTS 0, 418, 835.

import { PL, KEYED_CSS } from "./_kit.mjs";

export default {
  id: "08",
  css: KEYED_CSS("s08") + `
#s08 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
`,
  html(ctx) {
    return `${ctx.fig(ctx.seg.fig, "A GLOBE OF DOTS · JS/SCENE.JS")}
<div class="pw" id="s08-pw">${ctx.plate("globe")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const W = (w) => k.word(seg, w);
    tl.fromTo(el.querySelector("#s08-pw"), { scale: 1.02, transformOrigin: "50% 50%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.drawPlate(svg, S, T, { acc: W("covers") - 0.2, accSpread: 0.5, lbl: 0.9, lblSpan: 1.2, mainSpread: 0.1, detSpread: 0.14 });
    const key = (name, t, dur = 0.6, spread = 0.2) => {
      const g = svg.querySelector(".K-" + name);
      if (!g) return;
      const strokes = Array.from(g.querySelectorAll("path,line,circle:not(.dt),polyline,rect,ellipse"));
      if (strokes.length) k.draw(strokes, t, dur, spread, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.08 }, t + 0.25);
    };
    key("icon", W("icon") - 0.25, 0.9, 0);
    key("cnv", W("canvas") - 0.2, 0.4);
    key("lay", W("covers") - 0.15, 0.5, 0.3);
    // the front dots, ring by ring from the bottom
    const dots = Array.from(svg.querySelectorAll(".K-dots .dt"));
    tl.fromTo(dots, { opacity: 0 }, { opacity: 1, duration: 0.18, ease: "none", stagger: 0.85 / dots.length }, W("dot") - 0.2);
    key("dots", W("dot") + 0.3, 0.4);
    key("back", W("835") - 0.35, 0.5, 0.2);
    key("all", W("Work") + 0.15, 0.4, 0.2);
    k.counter(S + 0.05, "DOTS", 0, 0.01);
    k.counter(W("dot") - 0.1, "DOTS", 418, 0.9);
    k.counter(W("835") - 0.2, "DOTS", 835, 0.9);
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("835") + 0.5, vol: 0.18 }];
  },
};
