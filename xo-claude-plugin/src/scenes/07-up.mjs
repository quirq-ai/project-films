// 07 · Up. The up plate (xo_app.py:170-231, 272-351): the command engraves first, on "helper";
// then each station on its word: create on "creates", build on "builds", push on "pushes", the
// release on "waits" (the HUD counts WAIT · SECONDS up to 600, the default --timeout,
// xo_app.py:403), and READY, in the accent, on "ready".

import { PL } from "./_mount.mjs";

export default {
  id: "07",
  css: `
#s07 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s07 .plate-svg .K { color: var(--ink); }
#s07 .plate-svg .K text { fill: var(--ink2); }
#s07 .plate-svg .K-5 { color: var(--link); }
#s07 .plate-svg .K-5 text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(4, "UP · ONE HELPER, CREATE TO READY")}
<div class="pw" id="s07-pw">${ctx.plate("up")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: k.word(seg, "helper") - S - 0.1, mainSpread: 0.03, detSpread: 0.05 });
    tl.fromTo(el.querySelector("#s07-pw"), { scale: 1.02, transformOrigin: "50% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    const at = {
      1: k.word(seg, "creates") - 0.15,
      2: k.word(seg, "builds") - 0.15,
      3: k.word(seg, "pushes") - 0.15,
      4: k.word(seg, "waits") - 0.15,
      5: k.word(seg, "ready") - 0.25,
    };
    for (const n of [1, 2, 3, 4, 5]) {
      const g = svg.querySelector(".K-" + n);
      if (!g) continue;
      k.draw(Array.from(g.querySelectorAll("path,circle,rect,line")), at[n], 0.5, 0.12, "power2.inOut");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.07 }, at[n] + 0.18);
    }
    k.counter(at[4] + 0.1, "WAIT · SECONDS", 0, 0.05);
    k.counter(at[4] + 0.2, "WAIT · SECONDS", 600, 1.6);
  },
  sfx(ctx) {
    return [{ name: "whoosh", at: ctx.word("pushes") - 0.1, vol: 0.12 }, { name: "bell", at: ctx.word("ready") - 0.05, vol: 0.16 }];
  },
};
