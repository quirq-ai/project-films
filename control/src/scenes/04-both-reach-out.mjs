// 04 · Both reach out. The dialout plate (FIG. 1): the queue, the controller (alice) and the
// node (box) engrave first; the direct line between the two ends draws and is struck out on
// "Neither"; the two outbound connections draw in the accent on "reach out"; the queue's two
// forms arrive on "git" and "folder" (README.md:7-9); the poll clock on "fifteen"
// (src/config.js:33; the local run printed "poll 15s").

import { PL } from "./_mount.mjs";

export default {
  id: "04",
  css: `
#s04 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s04 .plate-svg .K { color: var(--ink); }
#s04 .plate-svg .K text { fill: var(--ink2); }
#s04 .plate-svg .K-no { color: var(--ink2); }
#s04 .plate-svg .K-poll { color: var(--link); }
#s04 .plate-svg .K-poll text { fill: var(--link); }
#s04 .plate-svg .K-outlbl text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(1, "BOTH ENDS REACH OUT")}
<div class="pw" id="s04-pw">${ctx.plate("dialout")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const svg = el.querySelector(".plate-svg");
    const out = k.word(seg, "reach");
    k.drawPlate(svg, S, T, { acc: out - 0.1, lbl: 1.2, mainSpread: 0.1, detSpread: 0.14, accSpread: 0.35 });
    tl.fromTo($("#s04-pw"), { scale: 1.02, transformOrigin: "50% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    const group = (key, at, dur, spread) => {
      const g = svg.querySelector(".K-" + key);
      if (!g) return;
      k.draw(Array.from(g.querySelectorAll("path,circle,rect,line")), at, dur, spread, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none", stagger: 0.08 }, at + 0.3);
    };
    group("no", k.word(seg, "Neither") + 0.05, 0.8, 0.6);
    group("git", k.word(seg, "git") - 0.15, 0.6, 0.4);
    group("dir", k.word(seg, "folder") - 0.15, 0.6, 0.3);
    group("outlbl", out + 0.2, 0.4, 0.2);
    group("poll", k.word(seg, "fifteen") - 0.2, 0.7, 0.3);
    group("foot", k.word(seg, "folder") + 0.5, 0.4, 0);
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("fifteen") + 0.1, vol: 0.16 }];
  },
};
