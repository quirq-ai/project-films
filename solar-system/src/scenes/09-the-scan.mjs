// 09 · The scan (night). The scan plate is the predictor's own run from the live capture's
// "today" (10 Dec 2026, 04:26 UTC): the Moon's latitude for 66 days, the 0.95° central band
// hatched. On "steps" the first guess lands on 7 Jan 2027 (latitude −2.87°, a miss) with
// GUESS, REFINE and TEST; on the second "new moon" the step of one synodic month with STEP;
// on "falls" 6 Feb 2027 (−0.33°); on "within" the accent, the 1.45° limit. The HUD follows
// the scan: 9,839, then 9,868, then 9,898. ephemeris.ts:73 to :117.

import { PL, KEYED_CSS } from "./_kit.mjs";

export default {
  id: "09",
  css: KEYED_CSS("s09") + `
#s09 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s09 .cap { width: 520px; }
`,
  html(ctx) {
    return `${ctx.fig(ctx.seg.fig, "THE SCAN")}
<div class="pw" id="s09-pw">${ctx.plate("scan")}</div>
${ctx.cap("s09c", { big: "1.45°", unit: "OR CLOSER", title: "The scan", line: "one new moon at a time, up to 240 of them" })}`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const W = (w, n = 0) => k.word(seg, w, n);
    tl.fromTo(el.querySelector("#s09-pw"), { scale: 1.025, transformOrigin: "50% 40%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.drawPlate(svg, S, T, { acc: W("within") - 0.1, lbl: 0.7, mainSpread: 0.1, detSpread: 0.12 });
    k.capBlock("s09c", S);
    const key = (name, t, dur = 0.6) => {
      const g = svg.querySelector(".K-" + name);
      if (!g) return;
      const st = Array.from(g.querySelectorAll("path,line,circle,polyline,rect,ellipse"));
      if (st.length) k.draw(st, t, dur, 0.2, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.05 }, t + 0.15);
    };
    key("algo", S + 0.5, 0.5);
    const tJan = W("steps") - 0.1;
    key("jan", tJan, 0.8);
    key("a1", tJan + 0.1);
    key("a2", W("moon") - 0.05);
    key("a3", W("to") + 0.05);
    const tStep = W("new", 1) - 0.1;
    key("step", tStep, 0.7);
    key("a4", tStep + 0.15);
    key("feb", W("falls") - 0.15, 0.7);
    // the HUD: today, the miss, the hit
    k.counter(S, "DAYS SINCE J2000", 9839, 0.3);
    k.counter(tJan + 0.2, "DAYS SINCE J2000", 9868, 0.8);
    k.counter(W("falls") - 0.1, "DAYS SINCE J2000", 9898, 0.8);
  },
};
