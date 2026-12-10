// 05 · Two numbers. The elements plate engraves the app's eight orbits at its own radii; the
// table of the two numbers lands on "two numbers"; the J2000.0 positions (hollow) on "noon",
// as the HUD counts back to day 0; Saturn's starting angle L0 on "where it stood"; and on
// "how far it moves" the accent sweeps Saturn's n · t since J2000 (329.1°) while the planets
// take today's places (filled) and the HUD counts forward to day 9,839. Every number on the
// plate is in FACTS.md (solar-system.tsx:40 to :57, ephemeris.ts:120 to :127).

import { PL, KEYED_CSS } from "./_kit.mjs";

export default {
  id: "05",
  css: KEYED_CSS("s05") + `
#s05 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s05 .cap { width: 560px; }
`,
  html(ctx) {
    return `${ctx.fig(ctx.seg.fig, "TWO NUMBERS")}
<div class="pw" id="s05-pw">${ctx.plate("elements")}</div>
${ctx.cap("s05c", { big: "2", unit: "NUMBERS A PLANET", title: "Two numbers", line: "where it stood at J2000.0, and how far it goes a day" })}`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const W = (w) => k.word(seg, w);
    tl.fromTo(el.querySelector("#s05-pw"), { scale: 1.03, transformOrigin: "40% 50%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.drawPlate(svg, S, T, { acc: W("how") - 0.05, lbl: 1.0, mainSpread: 0.16, detSpread: 0.2 });
    k.capBlock("s05c", S);
    const key = (name, t, dur = 0.6, spread = 0.3) => {
      const g = svg.querySelector(".K-" + name);
      if (!g) return;
      k.draw(Array.from(g.querySelectorAll("path,line,circle,polyline,rect,ellipse")), t, dur, spread, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: Math.min(0.04, 1.2 / tx.length) }, t + 0.15);
    };
    key("table", W("two") - 0.1, 0.5, 0.4);
    key("epoch", W("noon") - 0.1, 0.5, 0.5);
    key("l0", W("where") - 0.1, 0.6, 0.2);
    key("today", W("moves") - 0.15, 0.5, 0.5);
    // the HUD: back to the epoch, then forward to today
    k.counter(S, "DAYS SINCE J2000", 9839, 0.3);
    k.counter(W("noon"), "DAYS SINCE J2000", 0, 1.0);
    k.counter(W("how") - 0.05, "DAYS SINCE J2000", 9839, 1.6);
  },
};
