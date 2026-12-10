// 12 · Two waves a cell (night). The paths plate: one texel of the RGBA32F state holds two
// complex waves, RG and BA (wave2d.js:3 to :4). Unwatched (drawn first), wave 1 alone crosses
// both slits and its current at the screen carries the stripes. On "Watched" the second bench:
// each slit drives its own wave (double-slit.js:61, :125); on "adds" the screen sums the two
// currents (double-slit.js:454); the accent, one smooth hump, lands on "odds".

import { PL, KEYED_CSS } from "./_kit.mjs";

export default {
  id: "12",
  css: KEYED_CSS("s12") + `
#s12 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s12 .cap { width: 450px; }
`,
  html(ctx) {
    return `${ctx.fig(ctx.seg.fig, "TWO WAVES A CELL")}
<div class="pw" id="s12-pw">${ctx.plate("paths")}</div>
${ctx.cap("s12c", { big: "2", unit: "waves in every cell", title: "Two waves a cell", line: "watched, the screen adds odds" })}`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const W = (w) => k.word(seg, w);
    tl.fromTo(el.querySelector("#s12-pw"), { scale: 1.025, transformOrigin: "50% 55%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.drawPlate(svg, S, T, { acc: W("odds") - 0.15, accSpread: 0.5, lbl: 1.2, mainSpread: 0.14, detSpread: 0.16 });
    k.capBlock("s12c", S);
    const key = (name, t, dur = 0.6, spread = 0.2) => {
      const g = svg.querySelector(".K-" + name);
      if (!g) return;
      k.draw(Array.from(g.querySelectorAll("path,line,circle,polyline,rect,ellipse")), t, dur, spread, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.08 }, t + 0.25);
    };
    key("cell", W("cell") - 0.3, 0.5, 0.3);
    key("watched", W("Watched") - 0.2, 0.5, 0.2);
    key("own", W("own") - 0.6, 0.6, 0.5);
    key("adds", W("adds") - 0.15, 0.4, 0.2);
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.seg.start + 0.1, vol: 0.1 }];
  },
};
