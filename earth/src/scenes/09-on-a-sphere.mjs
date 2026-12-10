// 09 · On a sphere (night). The sphere plate: the Earth cut along the great circle through
// Reykjavík and Cape Town. The circle and its radii engrave; the arc along the surface draws
// in the accent on "curve"; the angle at the centre (103.09°) on "103"; the mean radius the
// app uses (6,371,008.8 m) on "radius"; the working, the app's own haversine (index @197994),
// follows, and the result, 11,463.6 km against the app's 11,463.59, lands on "kilometres".

import { PL } from "./_kit.mjs";

export default {
  id: "09",
  css: `
#s09 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s09 .plate-svg .K { color: var(--ink); }
#s09 .plate-svg .K text { fill: var(--ink); }
#s09 .plate-svg .K-theta, #s09 .plate-svg .K-result { color: var(--link); }
#s09 .plate-svg .K-theta text, #s09 .plate-svg .K-result text { fill: var(--link); }
#s09 .plate-svg .K-work text { fill: var(--ink2); }
`,
  html(ctx) {
    return `${ctx.fig(6, "ON A SPHERE")}
<div class="pw" id="s09-pw">${ctx.plate("sphere")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: k.word(seg, "curve") - 0.2, lbl: 1.2, mainSpread: 0.15, detSpread: 0.2 });
    tl.fromTo(el.querySelector("#s09-pw"), { scale: 1.02, transformOrigin: "35% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    const show = (key, at, spread = 0.12) => {
      const g = svg.querySelector(".K-" + key);
      if (!g) return;
      const strokes = Array.from(g.querySelectorAll("path,circle,line,rect"));
      if (strokes.length) k.draw(strokes, at, 0.55, spread, "power2.inOut");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.45, ease: "power2.out", stagger: 0.22 }, at + 0.15);
    };
    show("theta", k.word(seg, "103") - 0.2);
    show("radius", k.word(seg, "radius") - 0.25);
    show("work", k.word(seg, "radius") + 0.35);
    show("result", k.word(seg, "kilometres") - 0.1);
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("kilometres"), vol: 0.16 }];
  },
};
