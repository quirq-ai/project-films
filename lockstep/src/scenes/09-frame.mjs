// 09 · One frame (night). The frame plate: the players and the server engrave; on "inputs" each
// player's three bytes run into the server (server.gd:204-215; a late player's last input
// repeats after 20 ticks, server.gd:22, 300-321); on "drones'" the server's own drone brain
// adds their moves (brain.gd:74-101); on "sends" the same frame fans out to everyone
// (server.gd:364-385); on "twenty-two" it is bracketed: 1 + 4 x 3 + 3 x 3 = 22 bytes
// (sim.gd:96-97).

import { PL } from "./_mount.mjs";

export default {
  id: "09",
  css: `
#s09 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y + 16}px; width: ${PL.w}px; height: ${PL.h}px; }
#s09 .plate-svg .K { color: var(--ink); }
#s09 .plate-svg .K text { fill: var(--ink2); }
#s09 .plate-svg .K-0 { color: var(--link); }
#s09 .plate-svg .K-0 text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(5, "ONE FRAME")}
<div class="pw" id="s09-pw">${ctx.plate("frame")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: k.word(seg, "twenty-two") - 0.1, lbl: 0.9, mainSpread: 0.1, detSpread: 0.14 });
    tl.fromTo(el.querySelector("#s09-pw"), { scale: 1.02, transformOrigin: "50% 40%" }, { scale: 1, duration: T, ease: "none" }, S);
    for (const [key, at] of [["1", k.word(seg, "inputs") - 0.2], ["2", k.word(seg, "drones'") - 0.15], ["3", k.word(seg, "sends") - 0.15], ["0", k.word(seg, "twenty-two") + 0.25]]) {
      const g = svg.querySelector(".K-" + key);
      if (!g) continue;
      const strokes = Array.from(g.querySelectorAll("path,circle,rect,line,ellipse"));
      if (strokes.length) k.draw(strokes, at, 0.6, Math.min(0.9, 0.08 * strokes.length), "power2.inOut");
      const texts = Array.from(g.querySelectorAll("text"));
      if (texts.length) tl.fromTo(texts, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.06 }, at + 0.2);
    }
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("twenty-two") - 0.05, vol: 0.2 }];
  },
};
