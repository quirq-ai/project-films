// 05 · Two sides, two tracks (plate: tracks). The browser's channel merger engraves first, an
// empty box with two inputs; the microphone draws in on "microphone" and its lane on "left",
// the tab's sound on "tab's" and its lane on "right"; on "two sides" the one file with its
// two halves draws, and the code's own comment settles under it just after.

import { PL } from "./_mount.mjs";

export default {
  id: "05",
  css: `
#s05 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s05 .plate-svg .K { color: var(--ink2); }
#s05 .plate-svg .K text { fill: var(--ink); }
#s05 .plate-svg .K-left, #s05 .plate-svg .K-right { color: var(--link); }
#s05 .plate-svg .K-left text, #s05 .plate-svg .K-right text { fill: var(--link); }
#s05 .plate-svg .K-quote text { fill: var(--ink2); }
`,
  html(ctx) {
    return `${ctx.fig(2, "TWO SIDES, TWO TRACKS · FROM RECORDER.JS")}
<div class="pw" id="s05-pw">${ctx.plate("tracks")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.4, mainSpread: 0.08, detSpread: 0.08 });
    tl.fromTo(el.querySelector("#s05-pw"), { scale: 1.03, transformOrigin: "50% 50%" }, { scale: 1, duration: T, ease: "power1.out" }, S);
    const keys = [["mic", "microphone", -0.35, 0], ["left", "left", -0.15, 0], ["tab", "tab's", -0.35, 0], ["right", "right", -0.15, 0], ["file", "two", -0.3, 0], ["quote", "two", 0.25, 0]];
    for (const [g0, w, off, nth] of keys) {
      const g = svg.querySelector(".K-" + g0);
      if (!g) continue;
      const t = k.word(seg, w, nth) + off;
      k.draw(Array.from(g.querySelectorAll("path,line,rect,circle,ellipse")), t, 0.7, 0.45, "power2.inOut");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.08 }, t + 0.2);
    }
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("microphone") - 0.3, vol: 0.14 },
      { name: "pencil", at: ctx.word("tab's") - 0.3, vol: 0.14 },
      { name: "seal", at: ctx.word("two") - 0.2, vol: 0.16 },
    ];
  },
};
