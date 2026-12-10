// 04 · The scan, packed (paper, plate "scan"). How the violin travels and is drawn, from the
// scan file's own header and PlayCanvas's decode shader in the served bundle: the file and its
// 2,098,624 splats on "two million"; one splat's four 32-bit words on "packed"; the box that
// 256 neighbours share on "256"; the graphics card's decode on "graphics"; sorted and blended
// on "draws". The frames and panel titles engrave first.

import { KEYED_CSS, PL } from "./_kit.mjs";

export default {
  id: "04",
  css: KEYED_CSS("s04") + `
#s04 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s04 .plate-svg .K { color: var(--ink); }
#s04 .plate-svg .K text { fill: var(--ink2); }
#s04 .plate-svg .K-file .display { fill: var(--ink); }
#s04 .plate-svg .K-box { color: var(--link); }
#s04 .plate-svg .K-box text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(ctx.seg.fig, "THE SCAN, PACKED")}
<div class="pw" id="s04-pw">${ctx.plate("scan")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const W = (w, n = 0) => k.word(seg, w, n);
    tl.fromTo(el.querySelector("#s04-pw"), { scale: 1.02, transformOrigin: "50% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.fade(el.querySelector(".fig"), S + 0.2, 0.5);
    k.drawPlate(svg, S, 2.2, { acc: false, lbl: 0.25, lblSpan: 0.6 });
    const strokes = (g) => Array.from(g.querySelectorAll("path,line,circle,polyline,rect,ellipse"));
    const key = (name, t, dur = 0.7) => {
      const g = svg.querySelector(".K-" + name);
      if (!g) return;
      k.draw(strokes(g), t, dur, 0.3, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: Math.min(0.06, 0.6 / tx.length) }, t + 0.15);
    };
    key("file", W("two") - 0.2);
    key("bits", W("packed") - 0.25, 0.9);
    key("box", W("256") - 0.2, 1.0);
    key("gpu", W("graphics") - 0.25);
    key("draw", W("decodes") + 0.2, 1.0);
  },
};
