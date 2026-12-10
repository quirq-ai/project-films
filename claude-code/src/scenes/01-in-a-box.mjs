// 01 · In a box. The hook: the container engraves itself at once, its cutaway showing the
// command it starts; the Remote Control stem draws out of it on "driven", the browser
// (claude.ai/code) on "browser" and the phone (the Claude app) on "phone" (README.md:3-5).

import { PL } from "./_mount.mjs";

export default {
  id: "01",
  css: `
#s01 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s01 .plate-svg .K { color: var(--ink); }
#s01 .plate-svg .K text { fill: var(--ink2); }
#s01 .plate-svg .K-rc, #s01 .plate-svg .K-bp, #s01 .plate-svg .K-pp { color: var(--link); }
#s01 .plate-svg .K-rc text { fill: var(--link); }
`,
  html(ctx) {
    return `<div class="pw" id="s01-pw">${ctx.plate("box")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.9, lblSpan: 0.6, mainSpread: 0.22, detSpread: 0.28 });
    k.camera(el.querySelector("#s01-pw"), S, T, { from: { scale: 1.05, x: 0, y: 10 }, to: { scale: 1.035, x: 0, y: -6 }, settle: 1.4 });
    const key = (n, at, dur = 0.7) => {
      const g = svg.querySelector(".K-" + n);
      if (!g) return;
      k.draw(Array.from(g.querySelectorAll("path,line,circle,ellipse,rect")), at, dur, 0.25, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none" }, at + dur * 0.6);
    };
    const driven = k.word(seg, "driven") - 0.15;
    key("rc", driven, 0.5);
    const browser = k.word(seg, "browser") - 0.2;
    key("bp", browser - 0.1, 0.5);
    key("b", browser + 0.15, 0.8);
    const phone = k.word(seg, "phone") - 0.25;
    key("pp", phone - 0.1, 0.5);
    key("p", phone + 0.15, 0.7);
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("browser") - 0.1, vol: 0.14 }, { name: "tick", at: ctx.word("phone") - 0.15, vol: 0.14 }];
  },
};
