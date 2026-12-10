// 06 · One address, one window. The windows plate: the click, the question and the two
// window stacks engrave first; the address /launch/docs draws on "address" and its underline,
// the accent, on "window" (the address is the window's key); a new window lands on top on
// "new"; an open one comes forward on "forward"; and in the launch window's row, the refusal,
// "Oops" with Open in new tab, draws on "refused".

import { PL, KEYED_CSS } from "./_kit.mjs";

export default {
  id: "06",
  css: KEYED_CSS("s06") + `
#s06 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s06 .plate-svg .K-1 { color: var(--link); }
#s06 .plate-svg .K-1 text { fill: var(--ink); }
`,
  html(ctx) {
    return `${ctx.fig(5, "ONE ADDRESS, ONE WINDOW")}
<div class="pw" id="s06-pw">${ctx.plate("windows")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: k.word(seg, "window:") - 0.1, lbl: 0.7, mainSpread: 0.12, detSpread: 0.14 });
    tl.fromTo(el.querySelector("#s06-pw"), { scale: 1.015, transformOrigin: "50% 40%" }, { scale: 1, duration: T, ease: "none" }, S);
    const at = {
      1: k.word(seg, "address") - 0.15,
      2: k.word(seg, "new") - 0.12,
      3: k.word(seg, "come") - 0.25,
      4: k.word(seg, "refused") - 0.12,
    };
    for (const n of [1, 2, 3, 4]) {
      const g = svg.querySelector(".K-" + n);
      if (!g) continue;
      k.draw(Array.from(g.querySelectorAll("path,circle,rect,line")), at[n], 0.6, 0.2, "power2.inOut");
      const texts = Array.from(g.querySelectorAll("text"));
      if (texts.length) tl.fromTo(texts, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.06 }, at[n] + 0.15);
    }
  },
};
