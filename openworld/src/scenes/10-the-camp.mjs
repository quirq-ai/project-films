// 10 · The camp (night). FIG. 6: the camp from above, north up, everything where
// scripts/main.gd puts it (:54-55, :237-306): the fire and its stones, five tents, four crates,
// the truck, the player's start. On "Six" the villagers at their start places (main.gd:67-80);
// on "two" the pair who sit by the fire; on "wander" the 30 m box the other four pick points in
// (npc.gd:9, :54-59); on "navmesh" the inset: the 220 m square baked at load, with the real
// contours and trees around it (nav_baker.gd:7,14-22; data/camp.json).

import { PL, KEYED_CSS } from "./_kit.mjs";

export default {
  id: "10",
  css: KEYED_CSS("s10") + `
#s10 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s10 .cap { width: 600px; }
`,
  html(ctx) {
    return `${ctx.fig(ctx.seg.fig, "THE CAMP · FROM ABOVE, NORTH UP")}
<div class="pw" id="s10-pw">${ctx.plate("camp")}</div>
${ctx.cap("s10c", { big: "6", unit: "VILLAGERS", title: "On a navmesh", line: "baked once at load, 220 m around the camp" })}`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const W = (w, n = 0) => k.word(seg, w, n);
    tl.fromTo(el.querySelector("#s10-pw"), { scale: 1.03, transformOrigin: "40% 50%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.drawPlate(svg, S, T, { acc: false, lbl: 1.0, mainSpread: 0.14, detSpread: 0.2 });
    k.capBlock("s10c", S + 0.7);
    const key = (name, t, dur = 0.6) => {
      const g = svg.querySelector(".K-" + name);
      if (!g) return;
      k.draw(Array.from(g.querySelectorAll("path,line,circle,polyline,rect,ellipse")), t, dur, 0.2, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.06 }, t + 0.25);
    };
    key("six", W("Six") + 0.05, 0.6);
    key("fire", W("two") - 0.1, 0.6);
    key("wander", W("wander") - 0.25, 0.9);
    const nav = W("navmesh");
    key("navd", nav - 0.3, 1.1);
    key("nav", nav - 0.1, 0.8);
  },
};
