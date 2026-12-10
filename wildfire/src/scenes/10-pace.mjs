// 10 · Pace (night). What one step of the sweep costs (src/fire.js:119-129): the formula on
// "takes", what the speed is made of on "speed", then the four factors on their own words:
// the fuel's base rate on "fuel's" (src/field.js:11-12), moisture on "damp"
// (src/fire.js:70-72), wind on "wind" (src/fire.js:88-90, 120-121), slope on "slope"
// (src/fire.js:122-123). Values at the default 8% moisture and 24 km/h south-west wind.

import { PL } from "./_kit.mjs";

export default {
  id: "10",
  css: `
#s10 .pw { position: absolute; left: ${PL.x - 40}px; top: ${PL.y + 20}px; width: ${PL.w}px; height: ${PL.h}px; }
#s10 .plate-svg .K-f1 { color: var(--ink); }
#s10 .plate-svg .K-f2 { color: var(--link); }
#s10 .plate-svg .K-fuel, #s10 .plate-svg .K-damp, #s10 .plate-svg .K-wind, #s10 .plate-svg .K-slope { color: var(--ink); }
`,
  html(ctx) {
    return `${ctx.fig(ctx.seg.fig, "THE PACE OF ONE STEP · DEFAULT WEATHER, 8% MOISTURE, 24 KM/H FROM THE SOUTH-WEST")}
<div class="pw" id="s10-pw">${ctx.plate("pace")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const W = (w, n) => k.word(seg, w, n);
    tl.fromTo(el.querySelector("#s10-pw"), { scale: 1.02, transformOrigin: "50% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.4, mainSpread: 0.06, detSpread: 0.1 });
    const key = (name, t, dur = 0.6, spread = 0.2) => {
      const g = svg.querySelector(".K-" + name);
      if (!g) return;
      const st = Array.from(g.querySelectorAll("path,line,circle,polyline,rect,ellipse"));
      if (st.length) k.draw(st, t, dur, spread, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.35, ease: "power2.out", stagger: Math.min(0.05, 0.4 / tx.length) }, t + 0.1);
    };
    key("f1", W("takes") - 0.15);
    key("f2", W("speed") - 0.1);
    key("fuel", W("fuel's") - 0.15, 0.6, 0.4);
    key("damp", W("damp") - 0.2, 0.6, 0.3);
    key("wind", W("wind") - 0.2, 0.6, 0.3);
    key("slope", W("slope") - 0.2, 0.6, 0.3);
  },
};
