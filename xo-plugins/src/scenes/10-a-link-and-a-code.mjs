// 10 · A link and a code. The device plate (FACTS.md "F10"): Claude Code, your hub and any
// browser draw from the start; step 1, find your hub, on "first" (STEPS 1); step 2, start, and
// the link and the code Claude shows (the script's own words, EXAMPLE), on "shows" (STEPS 2);
// step 3, you carry them to any browser and approve, on "Approve" (STEPS 3); step 4, wait:
// "Connected.", after "browser" (STEPS 4); the accent, they never need to reach each other, only
// the hub (connect-hub.mjs:2-3), on "even", through "SSH".

import { PL } from "./_mount.mjs";

export default {
  id: "10",
  css: `
#s10 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s10 .plate-svg .K { color: var(--ink); }
#s10 .plate-svg .K text { fill: var(--ink2); }
#s10 .plate-svg .K-5 { color: var(--link); }
#s10 .plate-svg .K-5 text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(6, "CONNECT ONCE · THE HUB'S DEVICE LOGIN")}
<div class="pw" id="s10-pw">${ctx.plate("device")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.35, lblSpan: 0.8, mainSpread: 0.08, detSpread: 0.1 });
    tl.fromTo(el.querySelector("#s10-pw"), { scale: 1.02, transformOrigin: "50% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    const at = {
      1: k.word(seg, "first") - 0.1,
      2: k.word(seg, "shows") - 0.15,
      3: k.word(seg, "Approve") - 0.15,
      4: k.word(seg, "browser") + 0.35,
      5: k.word(seg, "even") - 0.05,
    };
    for (const n of [1, 2, 3, 4, 5]) {
      const g = svg.querySelector(".K-" + n);
      if (!g) continue;
      const strokes = Array.from(g.querySelectorAll("path,circle,rect,line,ellipse"));
      if (strokes.length) k.draw(strokes, at[n], n === 3 || n === 5 ? 0.6 : 0.4, n === 3 || n === 5 ? 0.45 : 0.15, "power2.inOut");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.05 }, at[n] + 0.15);
    }
    k.counter(at[1] + 0.1, "STEPS", 1, 0.3);
    k.counter(at[2] + 0.1, "STEPS", 2, 0.3);
    k.counter(at[3] + 0.1, "STEPS", 3, 0.3);
    k.counter(at[4] + 0.1, "STEPS", 4, 0.3);
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("first"), vol: 0.12 },
      { name: "tick", at: ctx.word("shows"), vol: 0.12 },
      { name: "seal", at: ctx.word("Approve"), vol: 0.16 },
      { name: "tick", at: ctx.word("browser") + 0.45, vol: 0.12 },
    ];
  },
};
