// 13 · Crank-Nicolson (night). The cn plate: the one-dimensional benches advance
// (1 + i dt/2 H) ψ(t+dt) = (1 - i dt/2 H) ψ(t) (wave1d.js:1 to :5). Drawn first, the tunneling
// line, 6,001 points over 192 nm with absorbing edges (tunneling.js:16, :62); on
// "Crank-Nicolson" the scheme; on "tridiagonal" the three diagonals; the accent, the forward
// sweep and back substitution (wave1d.js:62 to :114), on "solve"; on "stationary" a level of
// the box, unchanged step after step. The HUD follows the benches named: tunneling (03), then
// the box (04).

import { PL, KEYED_CSS } from "./_kit.mjs";

export default {
  id: "13",
  css: KEYED_CSS("s13") + `
#s13 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s13 .cap { width: 450px; }
`,
  html(ctx) {
    return `${ctx.fig(ctx.seg.fig, "CRANK-NICOLSON")}
<div class="pw" id="s13-pw">${ctx.plate("cn")}</div>
${ctx.cap("s13c", { big: "35", unit: "attoseconds a step", title: "Crank-Nicolson", line: "tunneling: one solve every step" })}`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const W = (w) => k.word(seg, w);
    tl.fromTo(el.querySelector("#s13-pw"), { scale: 1.025, transformOrigin: "40% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.drawPlate(svg, S, T, { acc: W("solve") - 0.15, accSpread: 0.5, lbl: 1.0, mainSpread: 0.14, detSpread: 0.18 });
    k.capBlock("s13c", S);
    k.counter(S + 0.05, "BENCH", 3, 0.6);
    k.counter(W("box") - 0.05, "BENCH", 4, 0.6);
    const key = (name, t, dur = 0.6, spread = 0.2) => {
      const g = svg.querySelector(".K-" + name);
      if (!g) return;
      k.draw(Array.from(g.querySelectorAll("path,line,circle,polyline,rect,ellipse")), t, dur, spread, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.08 }, t + 0.25);
    };
    key("eq", W("Crank-Nicolson") - 0.2, 0.5, 0.1);
    key("tri", W("tridiagonal") - 0.25, 0.6, 0.3);
    key("still", W("stationary") - 0.25, 0.6, 0.5);
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.seg.start + 0.1, vol: 0.1 }];
  },
};
