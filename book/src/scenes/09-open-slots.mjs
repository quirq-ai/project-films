// 09 · Open slots (night). One example week under Book's example settings: the hours and
// the busy blocks engrave, the open half hours (computed with the rule in src/slots.js)
// cascade in the accent on "open", and each rule is named as the narrator says it: hours,
// buffer, notice, three weeks ahead.

import { PL } from "./_mount.mjs";

export default {
  id: "09",
  css: `
#s09 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s09 .plate-svg .K { color: var(--ink2); }
#s09 .plate-svg .K text { fill: var(--ink); }
#s09 .plate-svg .K-open { color: var(--link); }
#s09 .plate-svg .K-open text { fill: var(--link); }
#s09 .plate-svg .K-notice text { fill: var(--ink); }
`,
  html(ctx) {
    return `${ctx.fig(5, "OPEN SLOTS, WORKED OUT · EXAMPLE SETTINGS")}
<div class="pw" id="s09-pw">${ctx.plate("slots")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const open = k.word(seg, "open");
    k.drawPlate(svg, S, T, { acc: open - 0.1, accSpread: 1.2, lbl: 0.8, mainSpread: 0.12, detSpread: 0.14 });
    tl.fromTo(el.querySelector("#s09-pw"), { scale: 1.02, transformOrigin: "40% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    const keys = [["open", "slots", 0.1], ["hours", "hours", -0.1], ["buffer", "buffer", -0.1], ["notice", "notice", -0.1], ["weeks", "weeks", -0.15]];
    for (const [g0, w, off] of keys) {
      const g = svg.querySelector(".K-" + g0);
      if (!g) continue;
      const t = k.word(seg, w) + off;
      k.draw(Array.from(g.querySelectorAll("path,rect")), t, 0.6, 0.35, "power2.inOut");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.06 }, t + 0.15);
    }
  },
};
