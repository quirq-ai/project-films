// 05 · A day's changes. The plate: nine kinds of change, each with the state it carries
// (lib/model/build.ts:369-421); every change lands on its UTC date, newest first
// (lib/model/calendar.ts:23-32); and for a tree, canary or deploy, a later green marks the
// earlier alarm "since cleared" (build.ts:149-168). The kinds the narrator names draw into the
// day on their words; the opened day on "day"; the stamp, in the accent, on "cleared".

import { PL } from "./_mount.mjs";

export default {
  id: "05",
  css: `
#s05 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s05 .plate-svg .K { color: var(--ink); }
#s05 .plate-svg .K text { fill: var(--ink2); }
#s05 .plate-svg .K-day, #s05 .plate-svg .K-clear { color: var(--link); }
#s05 .plate-svg .K-day text, #s05 .plate-svg .K-clear text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(2, "A DAY'S CHANGES")}
<div class="pw" id="s05-pw">${ctx.plate("day")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.5, lblSpan: 1.2, mainSpread: 0.12, detSpread: 0.16 });
    tl.fromTo(el.querySelector("#s05-pw"), { scale: 1.02, transformOrigin: "50% 40%" }, { scale: 1, duration: T, ease: "none" }, S);
    const at = {
      merged: k.word(seg, "Merges") - 0.05,
      deploy: k.word(seg, "deploys") - 0.1,
      canary: k.word(seg, "canaries") - 0.1,
      tree: k.word(seg, "tree") - 0.1,
      day: k.word(seg, "day") - 0.1,
      clear: k.word(seg, "since") - 0.1,
    };
    for (const key of Object.keys(at)) {
      const g = svg.querySelector(".K-" + key);
      if (!g) continue;
      k.draw(Array.from(g.querySelectorAll("path,rect,circle")), at[key], 0.6, 0.12, "power2.inOut");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.05 }, at[key] + 0.25);
    }
  },
  sfx(ctx) {
    return [{ name: "seal", at: ctx.word("since") + 0.1, vol: 0.22 }];
  },
};
