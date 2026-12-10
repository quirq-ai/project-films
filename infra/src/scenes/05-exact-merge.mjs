// 05 · The exact merge. The merge plate: main with the PR's base, PR #304 and its
// pull_request run (4,380 passed) engrave first. On "moved" #305 lands on main (08:37, the
// counter at 91 minutes); on "merge queue" the queue puts #304 on top of 2fa1de4 and tests
// that exact commit (4,383 passed, merged 09:13, the counter at 128); on "three" the accent
// carries #305's three new tests into the queue run. All from FACTS.md.

import { PL, acts, actsCss } from "./_kit.mjs";

export default {
  id: "05",
  css: `
${actsCss("#s05")}
#s05 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s05 .plate-svg .K { color: var(--ink); }
#s05 .plate-svg .K text { fill: var(--ink2); }
#s05 .plate-svg .K-3 { color: var(--link); }
#s05 .plate-svg .K-3 text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(4, "THE EXACT MERGE · XO-SPACE, 7 DEC 2026")}
${acts("s05", ["gate", "test-pipelines"])}
<div class="pw" id="s05-pw">${ctx.plate("merge")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.9, mainSpread: 0.12, detSpread: 0.12 });
    tl.fromTo(el.querySelector("#s05-pw"), { scale: 1.02, transformOrigin: "50% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    const mv = k.word(seg, "moved");
    const mq = k.word(seg, "merge");
    const at = { 1: mv - 0.1, 2: mq - 0.1, 3: k.word(seg, "three") - 0.1 };
    for (const n of [1, 2, 3]) {
      const g = svg.querySelector(".K-" + n);
      if (!g) continue;
      const strokes = Array.from(g.querySelectorAll("path,circle,rect,line,ellipse,polyline"));
      k.draw(strokes, at[n], n === 2 ? 1.1 : 0.6, n === 2 ? 0.5 : 0.15, "power2.inOut");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.05 }, at[n] + 0.25);
    }
    k.counter(mv + 0.1, "MIN SINCE PR #304", 91, 0.8);
    k.pop(el.querySelector("#s05-a0"), S + 0.2);
    k.fade(el.querySelector("#s05-al"), (S + 0.2) - 0.1, 0.3);
    k.counter(k.word(seg, "exact") + 0.1, "MIN SINCE PR #304", 128, 0.8);
    k.pop(el.querySelector("#s05-a1"), k.word(seg, "tests") - 0.05);
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("moved") + 0.1, vol: 0.2 },
      { name: "seal", at: ctx.word("exact") + 0.05, vol: 0.24 },
    ];
  },
};
