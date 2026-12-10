// 08 · From a push to live. The deploy plate: the frames, the line of commits on main, the
// five CI steps and the deploy axis engrave first; the push splits into the two lanes on
// "push"; drift check, install and build fill on "built"; test and the result sink, with the
// tally of 25 runs for 24 pushes, on "tested"; vercel.json's build settings and the Production
// deployment on "Vercel's"; the accent arrow and www.quirq.dev on "live"; and on
// "twenty-five" the production deploys tick onto the axis at their real times while the HUD
// turns to DEPLOYS and counts them.

import { PL, KEYED_CSS } from "./_kit.mjs";

export default {
  id: "08",
  css: KEYED_CSS("s08") + `
#s08 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s08 .plate-svg .K-5 text { fill: var(--ink); }
`,
  html(ctx) {
    return `${ctx.fig(7, "FROM A PUSH TO THE LIVE SITE")}
<div class="pw" id="s08-pw">${ctx.plate("deploy")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const live = k.word(seg, "live:");
    k.drawPlate(svg, S, T, { acc: live - 0.2, lbl: 0.6, mainSpread: 0.1, detSpread: 0.12 });
    tl.fromTo(el.querySelector("#s08-pw"), { scale: 1.015, transformOrigin: "50% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    const at = {
      1: k.word(seg, "push") - 0.15,
      2: k.word(seg, "built") - 0.12,
      3: k.word(seg, "tested,") - 0.12,
      4: k.word(seg, "Vercel's") - 0.12,
      5: live - 0.05,
      6: k.word(seg, "twenty-five") - 0.12,
    };
    for (const n of [1, 2, 3, 4, 5, 6]) {
      const g = svg.querySelector(".K-" + n);
      if (!g) continue;
      const strokes = Array.from(g.querySelectorAll("path,circle,rect,line"));
      // the deploys tick on in time order, over about a second and a half
      if (n === 6) k.draw(strokes, at[n], 0.3, 1.4, "power2.out");
      else k.draw(strokes, at[n], 0.5, 0.2, "power2.inOut");
      const texts = Array.from(g.querySelectorAll("text"));
      if (texts.length) tl.fromTo(texts, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.05 }, at[n] + 0.12);
    }
    k.counter(at[6] - 0.02, "DEPLOYS", 0, 0.01);
    k.counter(at[6], "DEPLOYS", 25, 1.5);
  },
  sfx(ctx) {
    return [{ name: "keys", at: ctx.word("built") - 0.1, vol: 0.1 }, { name: "tick", at: ctx.word("twenty-five") - 0.1, vol: 0.16 }];
  },
};
