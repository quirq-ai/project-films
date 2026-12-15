// 15 · The commit they share. Night. The graph plate (FIG. 10): the two shared commits first,
// then the lab's two branches (lab/out.txt, step 6), each with its tag, while the store grows
// from 8 to 15. On "walks back" an accent line runs from each tip to the commit both reach,
// which is ringed on "share": `git merge-base main fix` says 7d77d73.

import { PL, box } from "./_mount.mjs";

export default {
  id: "15",
  css: `
#s15 .pw { position: absolute; ${box(PL)}; }
#s15 .plate-svg .K { color: var(--ink); }
#s15 .plate-svg .K text { fill: var(--ink); }
#s15 .plate-svg .K-walkm, #s15 .plate-svg .K-walkf, #s15 .plate-svg .K-ring, #s15 .plate-svg .K-tagm, #s15 .plate-svg .K-tagf { color: var(--link); }
#s15 .plate-svg .K-tagm text, #s15 .plate-svg .K-tagf text { fill: var(--link); }
#s15 .plate-svg .K-g, #s15 .plate-svg .K-tagg { display: none; }
#s15 .say { position: absolute; left: 428px; top: 300px; width: 560px; text-align: center; font: italic var(--serif-w) 40px/1.15 var(--serif); color: var(--link); }
#s15 .ln { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--link); stroke-width: 2.6; stroke-linecap: round; }
#s15 .ln path { stroke-dasharray: 100 110; }
`,
  html(ctx) {
    return `${ctx.fig(10, "LOCAL RUN · TWO BRANCHES")}
<div class="pw" id="s15-pw">${ctx.plate("graph")}</div>
<svg class="ln" viewBox="0 0 1920 1080"><path pathLength="100" id="s15-l" d="M${PL.x + 0.9 * 520} 450V404"/></svg>
<div class="say" id="s15-say">the last commit<br>they share</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const svg = $(".plate-svg");
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    k.drawPlate(svg, S, T, { lbl: 0.7, mainSpread: 0.06, detSpread: 0.08 });
    tl.fromTo($("#s15-pw"), { scale: 1.03, transformOrigin: "40% 50%" }, { scale: 1, duration: T, ease: "none" }, S);
    const group = (key, at, dur = 0.55, spread = 0.35) => {
      const g = svg.querySelector(".K-" + key);
      k.draw(Array.from(g.querySelectorAll("path,rect,circle,line")), at, dur, spread);
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.05 }, at + 0.25);
    };
    group("f", w("two") - 0.2);
    group("tagf", w("branches") - 0.1);
    k.counter(w("two"), "OBJECTS", 12, 0.5);
    group("m", w("have") - 0.1);
    group("tagm", w("moved") - 0.05);
    k.counter(w("have") + 0.15, "OBJECTS", 15, 0.5);
    group("walkm", w("walks") - 0.05, 0.9, 0);
    group("walkf", w("walks") + 0.15, 0.9, 0);
    group("ring", w("commit") - 0.3, 0.5, 0);
    k.draw([$("#s15-l")], w("commit"), 0.3, 0);
    k.rise($("#s15-say"), w("commit") + 0.1, { y: 10, dur: 0.45 });
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("two"), vol: 0.14 },
      { name: "tick", at: ctx.word("have"), vol: 0.14 },
      { name: "seal", at: ctx.word("commit"), vol: 0.22 },
    ];
  },
};
