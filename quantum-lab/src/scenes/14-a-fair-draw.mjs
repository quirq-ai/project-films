// 14 · A fair draw (night). The draw plate: the 520 screen rows each weigh max(0, J), the current
// through them (double-slit.js:452 to :454); on "sum" their running sum (M.cdf, math.js:88 to
// :93); on "random" u from Math.random() times the total (M.sample, math.js:94 to :97); on
// "lands" the binary search, the fractional row and one more dot on the screen (math.js:98 to
// :105).

import { PL, KEYED_CSS } from "./_kit.mjs";

export default {
  id: "14",
  css: KEYED_CSS("s14") + `
#s14 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s14 .cap { width: 450px; }
`,
  html(ctx) {
    return `${ctx.fig(ctx.seg.fig, "A FAIR DRAW")}
<div class="pw" id="s14-pw">${ctx.plate("draw")}</div>
${ctx.cap("s14c", { big: "1", unit: "random number a dot", title: "A fair draw", line: "sum, pick, find the row" })}`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const W = (w) => k.word(seg, w);
    tl.fromTo(el.querySelector("#s14-pw"), { scale: 1.025, transformOrigin: "50% 50%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.9, mainSpread: 0.14, detSpread: 0.2 });
    k.capBlock("s14c", S);
    const key = (name, t, dur = 0.6, spread = 0.2) => {
      const g = svg.querySelector(".K-" + name);
      if (!g) return;
      k.draw(Array.from(g.querySelectorAll("path,line,circle,polyline,rect,ellipse")), t, dur, spread, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.08 }, t + 0.25);
    };
    key("sum", W("sum") - 0.2, 0.9, 0.2);
    key("pick", W("random") - 0.3, 0.5, 0.2);
    key("lands", W("lands") - 0.3, 0.5, 0.3);
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("lands") + 0.2, vol: 0.18 }];
  },
};
