// 12 · Fielders (night). The field from above: the rope (62 m by 68 m from the middle), the pitch
// to scale, a schematic navmesh (baked at load, 134 polygons in 61 ms on the day). On "predict"
// the ball's path, a point every 0.05 s for 6.5 s; on "first" the fielder who can reach it
// first (7 m/s after 0.3 s to react) and the one who backs up, worked out with the game's own
// rule (fielding.gd:123 to :182); on "runs" his run; on "navmesh" the corridor of mesh
// triangles it crosses. Catch, dive and throw numbers sit in the caption (fielding.gd:16 to
// :20, :240 to :251). Positions and the shot are schematic.

import { PL, KEYED_CSS } from "./_kit.mjs";

export default {
  id: "12",
  css: KEYED_CSS("s12") + `
#s12 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s12 .cap { width: 560px; }
#s12 .cap-unit { white-space: nowrap; }
`,
  html(ctx) {
    return `${ctx.fig(ctx.seg.fig, "FIELDERS · ON A NAVMESH")}
<div class="pw" id="s12-pw">${ctx.plate("field")}</div>
${ctx.cap("s12c", { big: "0.95", unit: "M OF REACH", title: "Catch, dive, throw", line: "a dive reaches 2.3 m; a throw flies at 27 m/s" })}`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const W = (w, n = 0) => k.word(seg, w, n);
    tl.fromTo(el.querySelector("#s12-pw"), { scale: 1.03, transformOrigin: "45% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.9, mainSpread: 0.14, detSpread: 0.18 });
    k.capBlock("s12c", S + 0.6);
    const key = (name, t, dur = 0.6) => {
      const g = svg.querySelector(".K-" + name);
      if (!g) return;
      k.draw(Array.from(g.querySelectorAll("path,line,circle,polyline,rect,ellipse")), t, dur, 0.2, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.06 }, t + 0.25);
    };
    key("predict", W("predict") - 0.1, 0.9);
    key("first", W("first") - 0.2);
    key("runs", W("runs") - 0.1);
    key("mesh", W("navmesh") - 0.2, 0.5);
  },
};
