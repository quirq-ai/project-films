// 01 · Every port closed. The hook: the closed plate. The machine engraves from the first
// frame; the command and its arrow draw on "command" and stop short with a cross; the six
// shutters close in the accent on "closed"; the boundary and its padlock draw on "stay",
// and the HUD badge (NODE · 0 PORTS OPEN) glows. The sockets are a metaphor for the
// README's "without opening a port on it" (STORYBOARD.md, Truthfulness).

import { PL } from "./_mount.mjs";

export default {
  id: "01",
  css: `
#s01 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s01 .plate-svg .K { color: var(--ink); }
#s01 .plate-svg .K text { fill: var(--ink2); }
#s01 .plate-svg .K-shut { color: var(--link); }
#s01 .plate-svg .K-shut text { fill: var(--link); }
`,
  html(ctx) {
    return `<div class="pw" id="s01-pw">${ctx.plate("closed")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.9, mainSpread: 0.12, detSpread: 0.16 });
    tl.fromTo(el.querySelector("#s01-pw"), { scale: 1.05, transformOrigin: "62% 46%" }, { scale: 1, duration: T, ease: "power1.out" }, S);
    const group = (key, at, dur, spread) => {
      const g = svg.querySelector(".K-" + key);
      if (!g) return;
      k.draw(Array.from(g.querySelectorAll("path,circle,rect,line")), at, dur, spread, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, at + 0.25);
    };
    group("cmd", k.word(seg, "command") - 0.15, 0.7, 0.5);
    const closed = k.word(seg, "closed");
    group("shut", closed - 0.2, 0.5, 0.7);
    group("stay", k.word(seg, "stay") - 0.15, 0.8, 0.5);
    k.pulseMeter(closed, 1.8);
  },
  sfx(ctx) {
    return [
      { name: "seal", at: ctx.word("closed") + 0.1, vol: 0.22 },
      { name: "lock", at: ctx.word("stay") + 0.35, vol: 0.2 },
    ];
  },
};
