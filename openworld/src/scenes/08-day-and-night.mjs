// 08 · Day and night (night chapter). FIG. 4, the game's clock as a 24 hour dial
// (scripts/day_night.gd): the sun up from 06:00 to 18:00 (:39-40), the hand at the start time,
// 16:30 (:7). On "turns" the hand sweeps one whole day, the 24 real minutes of :8 (the sweep
// is the diagram's, not a recording). On "dusk" it runs on past sunset and the dim moon
// arrives (:3, :48-51); on "crickets" the night arc, after 19:18 and before 05:48 (:30-31),
// when crickets sing away from the shore (scripts/ambience.gd:4,35,40).

import { PL, KEYED_CSS } from "./_kit.mjs";

export default {
  id: "08",
  css: KEYED_CSS("s08") + `
#s08 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s08 .cap { width: 600px; }
`,
  html(ctx) {
    return `${ctx.fig(ctx.seg.fig, "THE CLOCK · ONE DAY ON A 24 HOUR DIAL")}
<div class="pw" id="s08-pw">${ctx.plate("clock")}</div>
${ctx.cap("s08c", { big: "24", unit: "MINUTES A DAY", title: "Day and night", line: "it starts at 16:30; T runs time 60 times faster" })}`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const W = (w, n = 0) => k.word(seg, w, n);
    tl.fromTo(el.querySelector("#s08-pw"), { scale: 1.03, transformOrigin: "52% 50%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.9, mainSpread: 0.12, detSpread: 0.18 });
    k.capBlock("s08c", S + 0.7);
    const key = (name, t, dur = 0.6) => {
      const g = svg.querySelector(".K-" + name);
      if (!g) return;
      k.draw(Array.from(g.querySelectorAll("path,line,circle,polyline,rect,ellipse")), t, dur, 0.2, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.06 }, t + 0.25);
    };
    key("hand", S + 0.45, 0.5);
    // the hand turns about the dial's centre (plate units 820, 500)
    const hand = Array.from(svg.querySelectorAll(".K-hand line, .K-hand circle"));
    const turn = W("turns") - 0.05;
    tl.fromTo(hand, { rotation: 0, svgOrigin: "820 500" }, { rotation: 360, svgOrigin: "820 500", duration: 2.2, ease: "power1.inOut" }, turn);
    const dusk = W("dusk");
    const d0 = Math.max(turn + 2.25, dusk - 0.45);
    tl.fromTo(hand, { rotation: 360, svgOrigin: "820 500" }, { rotation: 405, svgOrigin: "820 500", duration: 1.0, ease: "power2.inOut", immediateRender: false }, d0);
    key("dusk", dusk - 0.1, 0.7);
    const crickets = W("crickets");
    key("night", crickets - 0.25, 1.0);
    tl.fromTo(hand, { rotation: 405, svgOrigin: "820 500" }, { rotation: 427.5, svgOrigin: "820 500", duration: Math.max(0.3, S + T - (d0 + 1.0)), ease: "none", immediateRender: false }, d0 + 1.0);
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("turns") + 2.15, vol: 0.12 }];
  },
};
