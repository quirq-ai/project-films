// 08 · A panel each. The panels plate (js/content.js, js/main.js): the five globes with their
// own dots engrave first; on "opens" each sends its address (#work and so on) down to a
// panel; then each panel draws as the narrator names it, with its title, its count and the
// first words of its intro, its items as cards, tiles or videos. The HUD counts the panels.

import { PL, KEYED_CSS } from "./_kit.mjs";

export default {
  id: "08",
  css: KEYED_CSS("s08") + `
#s08 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
`,
  html(ctx) {
    return `${ctx.fig(7, "A PANEL EACH · JS/CONTENT.JS")}
<div class="pw" id="s08-pw">${ctx.plate("panels")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const SH = "path,line,circle,polyline,rect,ellipse";
    const g = (n) => svg.querySelector(".K-" + n);
    const key = (n, t, dur = 0.5, spread = 0.35) => {
      k.draw(Array.from(g(n).querySelectorAll(SH)), t, dur, spread, "power2.inOut");
      tl.fromTo(Array.from(g(n).querySelectorAll("text")), { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.35, ease: "power2.out", stagger: 0.05 }, t + 0.1);
    };
    const opens = k.word(seg, "opens") - 0.1;
    k.drawPlate(svg, S, T, { acc: opens, lbl: 0.25, lblSpan: 0.8, mainSpread: 0.1, detSpread: 0.1, accSpread: 0.8 });
    tl.fromTo(el.querySelector("#s08-pw"), { scale: 1.015, transformOrigin: "50% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    tl.fromTo(g("icons"), { opacity: 0 }, { opacity: 1, duration: 0.8, ease: "power1.inOut" }, S + 0.7);
    key("route", opens + 0.2, 0.3, 0);
    k.counter(S + 0.2, "PANELS", 0, 0.01);
    ["work", "products", "solutions", "notes", "videos"].forEach((w, i) => {
      const t = k.word(seg, w) - 0.15;
      key(w, t, 0.45, 0.4);
      k.counter(t + 0.1, "PANELS", i + 1, 0.25);
    });
  },
  sfx(ctx) {
    return [{ name: "page", at: ctx.word("work") - 0.15, vol: 0.12 }];
  },
};
