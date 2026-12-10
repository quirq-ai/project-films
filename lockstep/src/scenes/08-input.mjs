// 08 · Three bytes (night). The input plate: a player's whole say for one tick is a buttons byte
// (DASH 1, BRAKE 2, HOP 4) and a direction in two signed bytes (sim.gd:24-26, 106-110). The
// keys, the stick and the empty bytes engrave first; the strip is bracketed as one input on
// "three"; the button bits fill on "buttons", the direction on "direction", and on "sent" the
// input is queued D ticks ahead (client.gd:279-286; D from ping and jitter, server.gd:254-255).
// The HUD badge glows on "three".

import { PL } from "./_mount.mjs";

export default {
  id: "08",
  css: `
#s08 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s08 .plate-svg .K { color: var(--ink); }
#s08 .plate-svg .K text { fill: var(--ink2); }
#s08 .plate-svg .K-0 { color: var(--link); }
#s08 .plate-svg .K-0 text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(4, "ONE INPUT")}
<div class="pw" id="s08-pw">${ctx.plate("input")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: k.word(seg, "three") - 0.1, lbl: 0.9, mainSpread: 0.12, detSpread: 0.16 });
    tl.fromTo(el.querySelector("#s08-pw"), { scale: 1.02, transformOrigin: "50% 40%" }, { scale: 1, duration: T, ease: "none" }, S);
    for (const [key, at] of [["0", k.word(seg, "three") + 0.25], ["1", k.word(seg, "buttons") - 0.15], ["2", k.word(seg, "direction") - 0.15], ["3", k.word(seg, "sent") - 0.15]]) {
      const g = svg.querySelector(".K-" + key);
      if (!g) continue;
      const strokes = Array.from(g.querySelectorAll("path,circle,rect,line,ellipse"));
      if (strokes.length) k.draw(strokes, at, 0.6, Math.min(0.9, 0.08 * strokes.length), "power2.inOut");
      const texts = Array.from(g.querySelectorAll("text"));
      if (texts.length) tl.fromTo(texts, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.06 }, at + 0.2);
    }
    k.pulseMeter(k.word(seg, "three") - 0.1, 2.4);
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("three") - 0.05, vol: 0.2 }];
  },
};
