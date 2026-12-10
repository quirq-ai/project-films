// 08 · The tilt (night). The nodes plate, a side view not to scale: the Sun's edge, three new
// moons, the Earth. The Moon's orbit tilts on "tilts" (5.1°, drawn larger); the shadow passes
// over the Earth on "above" and under it on "below"; on "node" the accent, the one that
// lands, with its words on "shadow". The tilt: solar-system.tsx:207 to :246 (5.145°) and
// ephemeris.ts:51 (5.128°); the nodes' 18.6 years: ephemeris.ts:59 to :62.

import { KEYED_CSS } from "./_kit.mjs";

// no caption block here: the plate sits centred
const P8 = { x: 288, y: 100, w: 1344, h: 840 };

export default {
  id: "08",
  css: KEYED_CSS("s08") + `
#s08 .pw { position: absolute; left: ${P8.x}px; top: ${P8.y}px; width: ${P8.w}px; height: ${P8.h}px; }
`,
  html(ctx) {
    return `${ctx.fig(ctx.seg.fig, "THE TILT")}
<div class="pw" id="s08-pw">${ctx.plate("nodes")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const W = (w) => k.word(seg, w);
    tl.fromTo(el.querySelector("#s08-pw"), { scale: 1.03, transformOrigin: "70% 50%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.9, mainSpread: 0.2, detSpread: 0.25 });
    const strokes = (g) => Array.from(g.querySelectorAll("path,line,circle,polyline,rect,ellipse"));
    const texts = (g) => Array.from(g.querySelectorAll("text"));
    const key = (name, t, tt = t + 0.2, dur = 0.6) => {
      const g = svg.querySelector(".K-" + name);
      if (!g) return;
      k.draw(strokes(g), t, dur, 0.25, "power2.inOut");
      const tx = texts(g);
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.05 }, tt);
    };
    key("tilt", W("tilts") - 0.1, W("five") - 0.1);
    key("r1", W("above") - 0.2);
    key("r2", W("below") - 0.15);
    key("r3", W("node") - 0.15, W("shadow") - 0.1, 0.7);
  },
};
