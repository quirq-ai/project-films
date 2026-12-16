// 01 · What did it just work out? The surveyor's instrument on an empty plot, and the command the
// viewer knows. The answer comes back in the one place it will come back to at the end (frame 20):
// here nothing stands above it but the empty plot, and the place for its reason is blank.

import { artCss, planCard, planCss } from "./_art.mjs";

export default {
  id: "01",
  css: `${artCss("#s01")}${planCss("#s01")}
#s01 .none { position: absolute; left: 660px; top: 258px; width: 760px; text-align: center; font: italic var(--serif-w) 36px/1 var(--serif); color: var(--ink2); }
#s01 .why { position: absolute; left: 360px; top: 716px; width: 1200px; height: 116px; display: flex; align-items: center; justify-content: center; }
#s01 .why svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
#s01 .why rect { fill: none; stroke: var(--link); stroke-width: 2.4; stroke-dasharray: 11 9; }
#s01 .why b { position: relative; font: var(--display-w) 84px/1 var(--display); color: var(--link); white-space: nowrap; }
`,
  html(ctx) {
    return `<div class="pw" id="s01-pw">${ctx.plate("site")}</div>
<div class="none" id="s01-none">nothing is built</div>
${planCard("s01", "EXAMPLE, FROM THE SOURCE")}
<div class="why" id="s01-why"><svg viewBox="0 0 1200 116"><rect x="1" y="1" width="1198" height="114" rx="16"/></svg><b id="s01-ask">What did it just work out?</b></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), w = (x, n) => k.word(seg, x, n);
    const G = (key, at, dur = 0.7, spread = 0.5) => {
      const g = el.querySelector(".K-" + key);
      k.draw(Array.from(g.querySelectorAll("path,rect,circle,line,ellipse")), at, dur, spread);
      tl.fromTo(g, { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, at);
      const pf = g.querySelectorAll(".pf");
      if (pf.length) tl.fromTo(pf, { fillOpacity: 0 }, { fillOpacity: 1, duration: dur * 0.6, ease: "none" }, at + dur * 0.5);
    };
    tl.fromTo($("#s01-pw"), { y: 10 }, { y: 0, duration: 1.4, ease: "expo.out" }, S);
    G("cloud", S + 0.02, 0.9, 0.5);
    G("instr", S + 0.15, 0.6, 0.9);
    G("staff", S + 0.9, 0.5, 0.2);
    G("sight", S + 1.1, 0.9, 0);
    ["p0", "p1", "p2"].forEach((p, i) => G(p, S + 1.0 + i * 0.22, 0.5, 0.1));
    tl.fromTo($("#s01-plan"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, S + 0.03);
    k.typeOn($("#s01-cmd"), w("terraform") - 0.05, 1.15);
    // nothing, then the answer, then three dashed crates where nothing stands
    k.rise($("#s01-none"), w("Nothing") - 0.05, { y: 10, dur: 0.5 });
    tl.fromTo($("#s01-l1"), { opacity: 0 }, { opacity: 1, duration: 0.08, ease: "none" }, w("answer") - 0.05);
    tl.fromTo($("#s01-none"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, w("three") - 0.3);
    ["c0", "c1", "c2"].forEach((c, i) => G(c, w("three") - 0.05 + i * 0.2, 0.5, 0.2));
    k.strike($("#s01-u"), w("three") - 0.05, 0.5, 0);
    k.fade($("#s01-why svg"), w("answer") + 0.1, 0.4);
    k.rise($("#s01-ask"), w("What") - 0.1, { y: 22, dur: 0.6 });
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.word("terraform"), vol: 0.24 },
      { name: "tick", at: ctx.word("three"), vol: 0.2 },
      { name: "tick", at: ctx.word("three") + 0.2, vol: 0.18 },
      { name: "tick", at: ctx.word("three") + 0.4, vol: 0.16 },
    ];
  },
};
