// 10 · Swing and turn (night). Two of my deliveries from above, as the live tracker measured them: the
// inswinger (129 km/h) bends 1.9 deg in the air and runs straight once it pitches, because the
// side force stops at the first bounce (ball.gd:148 to :150); the off-spinner (77 km/h) flies
// straight and turns 5.4 deg off the pitch. No script turns it: the landing only records the
// pitch point, and friction between the spinning ball and the pitch does the rest
// (match.gd:527 to :533, ball.gd:51, ground.gd:144). Pitch to scale, sideways drawn 3x.

import { PL, KEYED_CSS } from "./_kit.mjs";

export default {
  id: "10",
  css: KEYED_CSS("s10") + `
#s10 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s10 .cap { width: 560px; }
#s10 .cap-unit { white-space: nowrap; }
`,
  html(ctx) {
    return `${ctx.fig(ctx.seg.fig, "SWING, THEN TURN · FROM ABOVE")}
<div class="pw" id="s10-pw">${ctx.plate("turn")}</div>
${ctx.cap("s10c", { big: "5.4°", unit: "OFF THE PITCH", title: "Turn is friction", line: "no script turns the ball: the spin grips the pitch" })}`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const W = (w, n = 0) => k.word(seg, w, n);
    tl.fromTo(el.querySelector("#s10-pw"), { scale: 1.03, transformOrigin: "45% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.9, mainSpread: 0.12, detSpread: 0.16 });
    k.capBlock("s10c", S + 0.6);
    const key = (name, t, dur = 0.6) => {
      const g = svg.querySelector(".K-" + name);
      if (!g) return;
      k.draw(Array.from(g.querySelectorAll("path,line,circle,polyline,rect,ellipse")), t, dur, 0.2, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.06 }, t + 0.25);
    };
    key("swing", W("bends") - 0.25, 0.8);
    key("pitch", W("pitches") - 0.1);
    key("spin", W("spin") - 0.15);
    key("grip", W("grips") - 0.1, 0.5);
    key("turn", W("turns") - 0.2);
  },
};
