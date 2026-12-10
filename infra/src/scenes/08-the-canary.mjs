// 08 · The canary (night). The canary plate: the real run of 8 Dec 2026 for xo-space as a
// timeline, each stage as long as its seconds. On "last known good" release's lkgr pointer
// (1d90251, generation 21, moved 16:15 on 7 Dec; the counter at 549 minutes); on "recipes"
// the build (19.8 s, the artifact digest, the remote-build note); on "suite" verify; on
// "thousand", in the accent, the fuzz smoke with 1,000 examples. Deploy, probe and promote
// draw last, quietly, as the line ends, for the next frame to name.

import { PL, acts, actsCss } from "./_kit.mjs";

export default {
  id: "08",
  css: `
${actsCss("#s08")}
#s08 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s08 .plate-svg .K { color: var(--ink); }
#s08 .plate-svg .K text { fill: var(--ink2); }
#s08 .plate-svg .K-4 { color: var(--link); }
#s08 .plate-svg .K-4 text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(6, "THE DAILY CANARY · XO-SPACE, 8 DEC 2026")}
${acts("s08", ["release", "recipes"])}
<div class="pw" id="s08-pw">${ctx.plate("canary")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.7, mainSpread: 0.1, detSpread: 0.12 });
    tl.fromTo(el.querySelector("#s08-pw"), { scale: 1.02, transformOrigin: "50% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.pop(el.querySelector("#s08-a0"), S + 0.15);
    k.fade(el.querySelector("#s08-al"), (S + 0.15) - 0.1, 0.3);
    const at = {
      1: k.word(seg, "last") - 0.1,
      2: k.word(seg, "recipes") - 0.15,
      3: k.word(seg, "suite") - 0.2,
      4: k.word(seg, "thousand") - 0.5,
      5: k.word(seg, "examples") + 0.3,
    };
    for (const n of [1, 2, 3, 4, 5]) {
      const g = svg.querySelector(".K-" + n);
      if (!g) continue;
      const strokes = Array.from(g.querySelectorAll("path,circle,rect,line,ellipse,polyline"));
      k.draw(strokes, at[n], n === 3 || n === 4 ? 0.9 : 0.6, 0.2, "power2.inOut");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.06 }, at[n] + 0.3);
    }
    k.pop(el.querySelector("#s08-a1"), k.word(seg, "recipes") - 0.1);
  },
  sfx(ctx) {
    return [{ name: "seal", at: ctx.word("thousand") - 0.1, vol: 0.2 }];
  },
};
