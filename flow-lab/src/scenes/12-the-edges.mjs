// 12 · The edges (night). The edges plate for the channel experiments (fluid.ts:52 to :72):
// the inlet face held at U (:56) on "enters", the last column copied outward with zero
// pressure beyond (:57 to :58, :90) on "leaves", walls and the cylinder that stop flow
// through them and let it slide (free-slip, :60 to :72) on "slides", closed boxes on
// "walls". On "learning" the app's own notes paragraph rises (live, 10 Dec 2026) and its
// sentence "This is a qualitative learning model, not a validated engineering CFD tool"
// is underlined (page.tsx:97). Cap: the default inlet speed, 0.6 (fluid.ts:4).

import { PL, KEYED_CSS, still, NOTES } from "./_kit.mjs";

const CROP = { x: 70, y: 1506, w: 710, h: 88 };
const M = { x: 990, y: 740, w: 816 };

export default {
  id: "12",
  css: KEYED_CSS("s12") + `
#s12 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s12 .cap { width: 470px; }
#s12 .ul { stroke: var(--link); stroke-width: 3; fill: none; stroke-dasharray: 100 110; stroke-linecap: round; }
`,
  html(ctx) {
    const m = still(ctx, "notes-full@2x.png", NOTES, CROP, M, { id: "s12-m" });
    const { X, Y } = m;
    return `${ctx.fig(ctx.seg.fig, "THE EDGES")}
<div class="pw" id="s12-pw">${ctx.plate("edges")}</div>
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <path pathLength="100" class="ul" id="s12-u1" d="M${X(426)} ${Y(1557)}L${X(711)} ${Y(1557)}"/>
  <path pathLength="100" class="ul" id="s12-u2" d="M${X(79)} ${Y(1583)}L${X(341)} ${Y(1583)}"/>
</svg>
${ctx.cap("s12c", { big: "0.6", unit: "INLET SPEED", title: "The edges", line: "in at a fixed speed, out freely" })}`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const W = (w) => k.word(seg, w);
    tl.fromTo(el.querySelector("#s12-pw"), { scale: 1.02, transformOrigin: "50% 40%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.drawPlate(svg, S, T, { acc: W("slides") - 0.1, accSpread: 0.5, lbl: 0.9, mainSpread: 0.12, detSpread: 0.2 });
    k.capBlock("s12c", S);
    const key = (name, t, dur = 0.6, spread = 0.2) => {
      const g = svg.querySelector(".K-" + name);
      if (!g) return;
      k.draw(Array.from(g.querySelectorAll("path,line,circle,polyline,rect,ellipse")), t, dur, spread, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.08 }, t + 0.25);
    };
    key("inlet", W("enters") - 0.2, 0.5, 0.5);
    key("outlet", W("leaves") - 0.2, 0.5, 0.5);
    key("walls", W("slides") - 0.2, 0.55, 0.4);
    key("closed", W("walls") + 0.2, 0.4);
    k.rise(el.querySelector("#s12-m"), W("learning") - 0.25, { y: 14, dur: 0.6 });
    k.draw([el.querySelector("#s12-u1")], W("learning") + 0.3, 0.6, 0, "power2.inOut");
    k.draw([el.querySelector("#s12-u2")], W("engineering") - 0.05, 0.5, 0, "power2.inOut");
  },
};
