// 06 · One tilted ring. The orbit plate (js/scene.js): the ring and the five globes as the
// site's camera sees them engrave first, with the radius and the slow turn; the tilt on
// "tilted"; the drag's two formulas on "drag"; the spin axis on "spin"; the decay curve,
// 0.04 to the power of t, on "fades"; what is left after a second, 4%, on "second".

import { PL, KEYED_CSS } from "./_kit.mjs";

export default {
  id: "06",
  css: KEYED_CSS("s06") + `
#s06 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
`,
  html(ctx) {
    return `${ctx.fig(5, "ONE TILTED RING · JS/SCENE.JS")}
<div class="pw" id="s06-pw">${ctx.plate("orbit")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const SH = "path,line,circle,polyline,rect,ellipse";
    const g = (n) => svg.querySelector(".K-" + n);
    const key = (n, t, dur = 0.6, spread = 0.3) => {
      k.draw(Array.from(g(n).querySelectorAll(SH)), t, dur, spread, "power2.inOut");
      tl.fromTo(Array.from(g(n).querySelectorAll("text")), { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out", stagger: 0.12 }, t + 0.2);
    };
    k.drawPlate(svg, S, T, { acc: k.word(seg, "fades") - 0.1, lbl: 0.9, lblSpan: 1.4, mainSpread: 0.13, detSpread: 0.16, accSpread: 0.9 });
    tl.fromTo(el.querySelector("#s06-pw"), { scale: 1.015, transformOrigin: "50% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    key("tilt", k.word(seg, "tilted") - 0.12, 0.6, 0.3);
    key("drag", k.word(seg, "drag") - 0.12, 0.5, 0.4);
    key("graph", k.word(seg, "spin") - 0.15, 0.5, 0.3);
    key("four", k.word(seg, "second") - 0.1, 0.4, 0);
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("fades") - 0.1, vol: 0.14 }];
  },
};
