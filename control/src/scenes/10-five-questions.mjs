// 10 · Five questions (night). The gates plate (FIG. 6): a signed job on its track; each of
// the node's five checks (src/controlled.js:43-87; DESIGN.md:100-121) draws as the narrator
// asks it, with its branch down to where the job stops, and CHECKS counts 1 to 5; the way
// through to the run in the accent on "policy".

import { PL } from "./_mount.mjs";

export default {
  id: "10",
  css: `
#s10 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s10 .plate-svg .K { color: var(--ink); }
#s10 .plate-svg .K text { fill: var(--ink2); }
#s10 .plate-svg .K-run text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(6, "BEFORE ANYTHING RUNS · FIVE CHECKS, IN THE CODE'S ORDER")}
<div class="pw" id="s10-pw">${ctx.plate("gates")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const svg = el.querySelector(".plate-svg");
    const pol = k.word(seg, "policy");
    k.drawPlate(svg, S, T, { acc: pol + 0.25, lbl: 0.8, mainSpread: 0.08, detSpread: 0.1, accSpread: 0.3 });
    tl.fromTo($("#s10-pw"), { scale: 1.03, transformOrigin: "40% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    const group = (key, at, dur, spread) => {
      const g = svg.querySelector(".K-" + key);
      if (!g) return;
      k.draw(Array.from(g.querySelectorAll("path,circle,rect,line")), at, dur, spread, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.07 }, at + 0.15);
    };
    k.counter(S + 0.05, "CHECKS", 0, 0.05);
    const at = [
      k.word(seg, "has") - 0.1,
      k.word(seg, "signed") - 0.1,
      k.word(seg, "Still") - 0.1,
      k.word(seg, "Cancelled") - 0.1,
      k.word(seg, "Allowed") - 0.1,
    ];
    at.forEach((t, i) => {
      group(String(i + 1), t, 0.6, 0.5);
      k.counter(t + 0.1, "CHECKS", i + 1, 0.2);
    });
    group("stop", at[0] + 0.7, 0.3, 0.2);
    group("run", pol + 0.5, 0.3, 0);
  },
  sfx(ctx) {
    const w = ["has", "signed", "Still", "Cancelled", "Allowed"];
    return [...w.map((x) => ({ name: "tick", at: ctx.word(x), vol: 0.14 })), { name: "seal", at: ctx.word("policy") + 0.3, vol: 0.2 }];
  },
};
