// 13 · Known, not guessed (plate: sides). The call's two tracks on one time axis, each phrase
// where it was really said: the left track draws on "track", the right just after; on "own"
// the merge arrow, on "guessed" the six lines in time order, each with its label. On "people"
// the limit: two people on the far end would share one track, so one label.

import { PL } from "./_mount.mjs";

export default {
  id: "13",
  css: `
#s13 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s13 .plate-svg .K { color: var(--ink2); }
#s13 .plate-svg .K text { fill: var(--ink); }
#s13 .plate-svg .K-you, #s13 .plate-svg .K-them { color: var(--ink); }
#s13 .plate-svg .K-limit { color: var(--link); }
#s13 .plate-svg .K-limit text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(9, "EACH SIDE HEARD ON ITS OWN · FROM LISTEN.PY")}
<div class="pw" id="s13-pw">${ctx.plate("sides")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.4, mainSpread: 0.06, detSpread: 0.08 });
    tl.fromTo(el.querySelector("#s13-pw"), { scale: 1.03, transformOrigin: "50% 40%" }, { scale: 1, duration: T, ease: "power1.out" }, S);
    const keys = [["you", "track", -0.3], ["them", "track", 0.25], ["merge", "own", -0.2], ["lines", "nothing", -0.1], ["limit", "two", -0.2]];
    for (const [g0, w, off] of keys) {
      const g = svg.querySelector(".K-" + g0);
      if (!g) continue;
      const t = k.word(seg, w) + off;
      k.draw(Array.from(g.querySelectorAll("path,line,rect,circle,ellipse")), t, 0.6, g0 === "lines" ? 0.9 : 0.5, "power2.inOut");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: g0 === "lines" ? 0.07 : 0.1 }, t + 0.15);
    }
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("track") - 0.3, vol: 0.13 },
      { name: "page", at: ctx.word("nothing") - 0.1, vol: 0.14 },
      { name: "pencil", at: ctx.word("two") - 0.2, vol: 0.13 },
    ];
  },
};
