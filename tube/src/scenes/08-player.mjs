// 08 · The player (night). The player plate (assets/plates/src/player.mjs): the embed address
// and its six options, any page framing the player, the messages the page sends and the ones
// the player answers with, and the captions it leaves off. The address draws with the plate;
// the options' notes land on "options" (the HUD counts them to 6), the page's messages on
// "page", the player's answers after "orders", and the ring round the film's own burned-in line
// on "captions": every film already shows each spoken line (FACTS.md).

import { PL, KEYED_CSS } from "./_kit.mjs";

export default {
  id: "08",
  css: KEYED_CSS("s08") + `
#s08 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
`,
  html(ctx) {
    return `${ctx.fig(ctx.seg.fig, "THE PLAYER, ALONE · ITS OPTIONS AND MESSAGES")}
<div class="pw" id="s08-pw">${ctx.plate("player")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const W = (w) => k.word(seg, w);
    tl.fromTo(el.querySelector("#s08-pw"), { scale: 1.02, transformOrigin: "50% 50%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.9, lblSpan: 1.4, mainSpread: 0.14, detSpread: 0.18 });
    const key = (name, t, dur = 0.6, spread = 0.2) => {
      const g = svg.querySelector(".K-" + name);
      if (!g) return;
      const strokes = Array.from(g.querySelectorAll("path,line,circle,polyline,rect,ellipse"));
      if (strokes.length) k.draw(strokes, t, dur, spread, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.08 }, t + 0.25);
    };
    key("opt", W("options") - 0.25, 0.45, 0.9);
    key("send", W("page") - 0.25, 0.5, 0.2);
    key("hear", W("orders") + 0.15, 0.5, 0.2);
    key("cap", W("captions") - 0.2, 0.6, 0.25);
    k.counter(S + 0.05, "OPTIONS", 0, 0.01);
    k.counter(W("options") - 0.1, "OPTIONS", 6, 0.9);
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("options") + 0.8, vol: 0.18 }];
  },
};
