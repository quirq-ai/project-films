// 11 · A clean run (night). The clean plate (FIG. 7): the job's own process group engraves
// first; then, each on its word, argv straight to the program with the shell struck out
// ("shell"), the environment of PATH, HOME and what the policy passes ("environment"), the
// timeout ("timeout"), the output strip ("known") with its token blacked out in the accent
// ("blacked"), and the way out of the node to the queue, capped at 1 MiB ("leaves").
// src/executor.js:1-2, 37-54; src/policy.js:84-93; src/redact.js:1-23.

import { PL } from "./_mount.mjs";

export default {
  id: "11",
  css: `
#s11 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s11 .plate-svg .K { color: var(--ink); }
#s11 .plate-svg .K text { fill: var(--ink2); }
#s11 .plate-svg .K-redact { color: var(--link); }
#s11 .plate-svg .K-redact text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(7, "HOW AN ALLOWED JOB RUNS")}
<div class="pw" id="s11-pw">${ctx.plate("clean")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.6, mainSpread: 0.05, detSpread: 0.08 });
    tl.fromTo($("#s11-pw"), { scale: 1.03, transformOrigin: "48% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    const group = (key, at, dur, spread) => {
      const g = svg.querySelector(".K-" + key);
      if (!g) return;
      k.draw(Array.from(g.querySelectorAll("path,circle,rect,line")), at, dur, spread, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.06 }, at + 0.15);
    };
    group("shell", k.word(seg, "shell") - 0.35, 0.6, 0.6);
    group("env", k.word(seg, "environment") - 0.35, 0.6, 0.4);
    group("timer", k.word(seg, "timeout") - 0.2, 0.6, 0.3);
    group("log", k.word(seg, "known") - 0.3, 0.5, 0.2);
    group("redact", k.word(seg, "blacked") - 0.15, 0.5, 0.1);
    group("out", k.word(seg, "leaves") - 0.4, 0.6, 0.3);
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("timeout"), vol: 0.14 },
      { name: "seal", at: ctx.word("blacked"), vol: 0.18 },
    ];
  },
};
