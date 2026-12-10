// 10 · How a note is made (night, plate "tone"). Rosin's synth from its own code: no
// recordings. The two sawtooth oscillators on "two sawtooth"; the tone filter, level, body,
// room and compressor on "through filters"; the body's curve (computed from its seven filters)
// on "body"; the bow's vibrato and noise, and the bowed level, on "Bowing"; the plucked level
// beside it on "vibrato". The frame holds a second after the line so both can be read.

import { KEYED_CSS, PL } from "./_kit.mjs";

export default {
  id: "10",
  css: KEYED_CSS("s10") + `
#s10 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s10 .plate-svg .K { color: var(--ink); }
#s10 .plate-svg .K text { fill: var(--ink2); }
#s10 .plate-svg .K-body { color: var(--link); }
#s10 .plate-svg .K-body text { fill: var(--ink2); }
`,
  html(ctx) {
    return `${ctx.fig(ctx.seg.fig, "HOW A NOTE IS MADE")}
<div class="pw" id="s10-pw">${ctx.plate("tone")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const W = (w, n = 0) => k.word(seg, w, n);
    tl.fromTo(el.querySelector("#s10-pw"), { scale: 1.02, transformOrigin: "50% 40%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.fade(el.querySelector(".fig"), S + 0.2, 0.5);
    k.drawPlate(svg, S, 1.6, { acc: false, lbl: 0.2, lblSpan: 0.4 });
    const strokes = (g) => Array.from(g.querySelectorAll("path,line,circle,polyline,rect,ellipse"));
    const key = (name, t, dur = 0.7) => {
      const g = svg.querySelector(".K-" + name);
      if (!g) return;
      k.draw(strokes(g), t, dur, 0.3, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: Math.min(0.05, 0.6 / tx.length) }, t + 0.15);
    };
    key("saw", W("two") - 0.2, 0.6);
    key("chain", W("through") - 0.2, 1.2);
    key("body", W("body") - 0.3, 1.0);
    key("bow", W("Bowing") - 0.15, 1.0);
    key("pluck", W("vibrato") + 0.35, 0.9);
  },
};
