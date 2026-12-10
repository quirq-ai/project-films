// 08 · The handshake (night). The sequence plate: visitor, Book, your agent, your calendar
// engrave first; then the seven numbered messages of README:29-34 draw on as the narrator
// names them: the read and the publish on "calendar" and "publishes", the visitor's request,
// the check on "checks", the invite on "sends", and the confirmation, in the accent, on
// "confirms", with the status coming back to the visitor.

import { PL } from "./_mount.mjs";

export default {
  id: "08",
  css: `
#s08 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s08 .plate-svg .K { color: var(--ink); }
#s08 .plate-svg .K text { fill: var(--ink2); }
#s08 .plate-svg .K-6 { color: var(--link); }
#s08 .plate-svg .K-6 text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(4, "THE HANDSHAKE")}
<div class="pw" id="s08-pw">${ctx.plate("handshake")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 1.0, mainSpread: 0.1, detSpread: 0.14 });
    tl.fromTo(el.querySelector("#s08-pw"), { scale: 1.02, transformOrigin: "50% 40%" }, { scale: 1, duration: T, ease: "none" }, S);
    const at = {
      1: k.word(seg, "calendar") - 0.1,
      2: k.word(seg, "publishes") - 0.1,
      3: k.word(seg, "times") + 0.25,
      4: k.word(seg, "checks") - 0.1,
      5: k.word(seg, "sends") - 0.1,
      6: k.word(seg, "confirms") - 0.1,
      7: k.word(seg, "confirms") + 0.55,
    };
    for (const n of [1, 2, 3, 4, 5, 6, 7]) {
      const g = svg.querySelector(".K-" + n);
      if (!g) continue;
      const strokes = Array.from(g.querySelectorAll("path,circle"));
      k.draw(strokes, at[n], 0.6, 0.15, "power2.inOut");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.05 }, at[n] + 0.2);
    }
  },
  sfx(ctx) {
    return [{ name: "seal", at: ctx.word("confirms") + 0.05, vol: 0.28 }];
  },
};
