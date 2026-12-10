// 12 · Twelve for twelve (night). The check plate: the app's predictor asked twelve times in
// a row from the live capture's "today", each search starting just after the last hit (as
// Predict does after a Jump). Each stem lands in turn from "Ask" to "2031" while the HUD
// follows the eclipse days (9,898 to 11,640); on "match" the accent, NASA's type for the same
// day, with a tick for each. Dates and types: FACTS.md (NASA SEdecade2021 and SEdecade2031,
// read 10 Dec 2026; the app's run through assets/plates/src/eph.mjs, identical to
// lib/ephemeris.ts).

import { PL, KEYED_CSS } from "./_kit.mjs";

// floor(t) of each eclipse the app finds, in order (assets/plates/src/check.mjs prints them)
const DAYS = [9898, 10074, 10252, 10429, 10606, 10754, 10784, 10931, 11108, 11285, 11462, 11640];

export default {
  id: "12",
  css: KEYED_CSS("s12") + `
#s12 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s12 .cap { width: 520px; }
`,
  html(ctx) {
    return `${ctx.fig(ctx.seg.fig, "TWELVE FOR TWELVE")}
<div class="pw" id="s12-pw" data-days="${DAYS.join(",")}">${ctx.plate("check")}</div>
${ctx.cap("s12c", { big: "12", unit: "OF 12 ON NASA'S DAY", title: "Checked", line: "2027 to 2031, against NASA's catalog" })}`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const pw = el.querySelector("#s12-pw");
    const W = (w, n = 0) => k.word(seg, w, n);
    tl.fromTo(pw, { scale: 1.025, transformOrigin: "50% 40%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.5, mainSpread: 0.1, detSpread: 0.12 });
    k.capBlock("s12c", S);
    const key = (name, t, dur = 0.5) => {
      const g = svg.querySelector(".K-" + name);
      if (!g) return;
      const st = Array.from(g.querySelectorAll("path,line,circle,polyline,rect,ellipse"));
      if (st.length) k.draw(st, t, dur, 0.15, "power2.out");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none", stagger: 0.03 }, t + 0.1);
    };
    // the twelve, from "Ask" to "2031", the HUD on each eclipse day
    const days = pw.dataset.days.split(",").map(Number);
    const t0 = W("Ask") - 0.1, t1 = W("2031");
    k.counter(S, "DAYS SINCE J2000", 9898, 0.3);
    days.forEach((d, i) => {
      const t = t0 + ((t1 - t0) * i) / 11;
      key("e" + i, t, 0.4);
      if (i > 0) k.counter(t, "DAYS SINCE J2000", d, 0.3);
    });
    // NASA's row on "match": types, ticks, the source
    const g = svg.querySelector(".K-nasa");
    const ticks = Array.from(g.querySelectorAll("path"));
    const tx = Array.from(g.querySelectorAll("text"));
    const tm = W("match") - 0.1;
    tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.06 }, tm);
    k.draw(ticks, tm + 0.15, 0.3, 0.9, "power2.out");
  },
};
