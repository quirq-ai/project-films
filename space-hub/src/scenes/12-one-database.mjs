// 12 · One database (night). The database plate: the hub as one SpacetimeDB database. The
// cylinder engraves first; its four tables draw on as the narrator names them (git_object
// on "objects", git_ref on "branches", activity on "activity", presence on "here"); one row
// in each lights in the accent on "rows". The HUD counter pulls back from the project to the
// whole hub (11,659).

import { PL } from "./_mount.mjs";

export default {
  id: "12",
  css: `
#s12 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s12 .plate-svg .K { color: var(--ink); }
#s12 .plate-svg .K text { fill: var(--ink2); }
#s12 .plate-svg .K-5 { color: var(--link); }
#s12 .plate-svg .K-5 text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(7, "ONE DATABASE")}
<div class="pw" id="s12-pw">${ctx.plate("database")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, Math.min(T, 4.5), { acc: false, lbl: 0.9, mainSpread: 0.12, detSpread: 0.2 });
    tl.fromTo(el.querySelector("#s12-pw"), { scale: 1.02, transformOrigin: "50% 40%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.counter(S + 0.4, "ACTIVITY · HUB", 11659, 1.6);
    const at = {
      1: k.word(seg, "objects") - 0.25,
      2: k.word(seg, "branches") - 0.2,
      3: k.word(seg, "activity") - 0.2,
      4: k.word(seg, "here") - 0.35,
      5: k.word(seg, "rows") - 0.15,
    };
    for (const n of [1, 2, 3, 4, 5]) {
      const g = svg.querySelector(".K-" + n);
      if (!g) continue;
      k.draw(Array.from(g.querySelectorAll("path,rect,line,circle")), at[n], 0.6, n === 5 ? 0.3 : 0.25, "power2.inOut");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.05 }, at[n] + 0.2);
    }
  },
  sfx(ctx) {
    return [{ name: "seal", at: ctx.word("rows") - 0.05, vol: 0.22 }];
  },
};
