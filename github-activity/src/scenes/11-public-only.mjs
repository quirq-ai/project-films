// 11 · Public only (night). The public plate: the query's `privacy: PUBLIC` gate draws on
// "public", the server's second check on "twice" (events through their own check just
// after), the route for any other repo on "pages", and the real not-found page of the local
// run (a repo name outside the public list, 10 Dec 2026) comes up on "not found".

import { PL, mount } from "./_mount.mjs";

// the not-found page's three lines (1x: 652..948 x 455..545)
const CROP = { x: 620, y: 440, w: 360, h: 120 };
const M = { x: 1245, y: 468, w: 520 };

export default {
  id: "11",
  css: `
#s11 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s11 .plate-svg .K { color: var(--ink); }
#s11 .plate-svg .K text { fill: var(--ink2); }
#s11 .plate-svg .K-1, #s11 .plate-svg .K-2 { color: var(--link); }
#s11 .plate-svg .K-1 text, #s11 .plate-svg .K-2 text { fill: var(--link); }
`,
  html(ctx) {
    const m = mount(ctx, "local-404@2x.png", CROP, M, { id: "s11-m" });
    return `${ctx.fig(7, "PUBLIC ONLY · LOCAL RUN, 10 DEC 2026")}
<div class="pw" id="s11-pw">${ctx.plate("public")}</div>
${m.html}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 1.0, mainSpread: 0.1, detSpread: 0.14 });
    tl.fromTo($("#s11-pw"), { scale: 1.02, transformOrigin: "40% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    const at = {
      1: k.word(seg, "public") - 0.1,
      2: k.word(seg, "twice") - 0.15,
      3: k.word(seg, "twice") + 0.45,
      4: k.word(seg, "pages") - 0.1,
    };
    for (const n of [1, 2, 3, 4]) {
      const g = svg.querySelector(".K-" + n);
      if (!g) continue;
      const strokes = Array.from(g.querySelectorAll("path,circle,rect,ellipse,line"));
      if (strokes.length) k.draw(strokes, at[n], 0.6, 0.15, "power2.inOut");
      const texts = Array.from(g.querySelectorAll("text"));
      if (texts.length) tl.fromTo(texts, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.05 }, at[n] + 0.2);
    }
    // the real not-found page
    tl.fromTo($("#s11-m"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, k.word(seg, "not") - 0.35);
  },
  sfx(ctx) {
    return [{ name: "seal", at: ctx.word("not") - 0.2, vol: 0.2 }];
  },
};
