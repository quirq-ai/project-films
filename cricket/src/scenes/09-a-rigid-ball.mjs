// 09 · A rigid ball (night). The ball plate engraves itself: a RigidBody3D of radius 0.036 m and
// 0.16 kg on its own integrator (ball.gd:2 to :44), stepped by Jolt 120 times a second
// (project.binary). The step ticks (accent) land on "120"; then each force on its word: gravity
// 9.81, drag with Cd 0.42, the swing side force, the spin's Magnus force (ball.gd:12 to :18,
// :77 to :85). Every number is in FACTS.md.

import { PL, KEYED_CSS } from "./_kit.mjs";

export default {
  id: "09",
  css: KEYED_CSS("s09") + `
#s09 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s09 .cap { width: 560px; }
#s09 .cap-unit { white-space: nowrap; }
`,
  html(ctx) {
    return `${ctx.fig(ctx.seg.fig, "THE BALL · A RIGID BODY")}
<div class="pw" id="s09-pw">${ctx.plate("ball")}</div>
${ctx.cap("s09c", { big: "120", unit: "STEPS A SECOND", title: "Jolt Physics", line: "every step adds up the forces, then moves the ball" })}`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const W = (w, n = 0) => k.word(seg, w, n);
    tl.fromTo(el.querySelector("#s09-pw"), { scale: 1.03, transformOrigin: "45% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.drawPlate(svg, S, T, { acc: false, lbl: 1.0, mainSpread: 0.16, detSpread: 0.2 });
    k.capBlock("s09c", S + 0.6);
    const key = (name, t, dur = 0.6) => {
      const g = svg.querySelector(".K-" + name);
      if (!g) return;
      k.draw(Array.from(g.querySelectorAll("path,line,circle,polyline,rect,ellipse")), t, dur, 0.2, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.06 }, t + 0.25);
    };
    key("steps", W("120") - 0.1, 0.7);
    key("grav", W("gravity") - 0.15);
    key("drag", W("drag") - 0.15);
    key("swing", W("swing") - 0.15);
    key("spin", W("spin") - 0.15);
  },
};
