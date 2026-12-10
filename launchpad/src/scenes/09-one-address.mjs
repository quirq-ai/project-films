// 09 · One address. The address plate: the key and the approved address engrave first; the one
// route, in the accent, on "approved" (client.py:154-160, 199-200); the NEVER line and the
// redirect on the first "never" (client.py:177-179, 215-216); Docker on the second
// (cli.py:389-393, output.py:1); the screen on the third ([redacted], client.py:163-174, 210, 231).

import { PL } from "./_mount.mjs";

export default {
  id: "09",
  css: `
#s09 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s09 .plate-svg .K { color: var(--ink); }
#s09 .plate-svg .K text { fill: var(--ink2); }
#s09 .plate-svg .K-1 { color: var(--link); }
#s09 .plate-svg .K-1 text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(5, "ONE ADDRESS · WHERE THE KEY GOES")}
<div class="pw" id="s09-pw">${ctx.plate("address")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.5, mainSpread: 0.1, detSpread: 0.12 });
    tl.fromTo(el.querySelector("#s09-pw"), { scale: 1.02, transformOrigin: "30% 50%" }, { scale: 1, duration: T, ease: "none" }, S);
    const at = {
      1: k.word(seg, "approved") - 0.15,
      2: k.word(seg, "never") - 0.1,
      3: k.word(seg, "never", 1) - 0.05,
      4: k.word(seg, "never", 2) - 0.05,
    };
    for (const n of [1, 2, 3, 4]) {
      const g = svg.querySelector(".K-" + n);
      if (!g) continue;
      const strokes = Array.from(g.querySelectorAll("path,circle,rect,line"));
      k.draw(strokes, at[n], n === 1 ? 0.9 : 0.7, n === 1 ? 0.1 : 0.25, "power2.inOut");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.1 }, at[n] + 0.35);
    }
  },
  sfx(ctx) {
    return [
      { name: "seal", at: ctx.word("approved") + 0.3, vol: 0.2 },
      { name: "tick", at: ctx.word("redirect") + 0.1, vol: 0.16 },
      { name: "tick", at: ctx.word("Docker") + 0.1, vol: 0.16 },
      { name: "tick", at: ctx.word("screen") + 0.1, vol: 0.16 },
    ];
  },
};
