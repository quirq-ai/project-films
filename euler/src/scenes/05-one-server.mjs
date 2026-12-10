// 05 · One server. The server plate: a browser asks localhost:2713; one Node process listens
// on 127.0.0.1:2713 and hands each path to its handler inside the same process (FACTS.md,
// Where each app runs). On "2713" the socket is ringed and the HUD badge glows; on "serves"
// the routes fan out; on "each" the paths are underlined; on "proxy" and "iframe" the two
// designs Euler does not use draw in and are crossed out (docs/architecture.md:17).

import { PL } from "./_mount.mjs";

export default {
  id: "05",
  css: `
#s05 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s05 .plate-svg .K { color: var(--ink2); }
#s05 .plate-svg .K text { fill: var(--ink2); }
#s05 .plate-svg .K-port, #s05 .plate-svg .K-serve, #s05 .plate-svg .K-path { color: var(--link); }
#s05 .plate-svg .K-port text { fill: var(--link); }
#s05 .plate-svg .K-xproxy, #s05 .plate-svg .K-xiframe { color: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(2, "ONE SERVER, ONE PORT")}
<div class="pw" id="s05-pw">${ctx.plate("server")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.45, lblSpan: 1.0, mainSpread: 0.12, detSpread: 0.14 });
    tl.fromTo(el.querySelector("#s05-pw"), { scale: 1.02, transformOrigin: "50% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    const p = k.word(seg, "proxy"), f = k.word(seg, "iframe");
    const keys = [
      ["port", k.word(seg, "2713") - 0.15, 0.5, 0],
      ["serve", k.word(seg, "serves") - 0.15, 0.6, 0.35],
      ["path", k.word(seg, "each") - 0.1, 0.45, 0.6],
      ["proxy", p - 0.4, 0.5, 0.25],
      ["xproxy", p + 0.25, 0.3, 0.12],
      ["iframe", f - 0.4, 0.5, 0.25],
      ["xiframe", f + 0.3, 0.3, 0.12],
    ];
    for (const [g0, t, dur, spread] of keys) {
      const g = svg.querySelector(".K-" + g0);
      if (!g) continue;
      k.draw(Array.from(g.querySelectorAll("path,line,rect,circle")), t, dur, spread, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out", stagger: 0.06 }, t + 0.15);
    }
    k.pulseMeter(k.word(seg, "2713") - 0.1, 2.4);
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("2713") - 0.05, vol: 0.14 },
      { name: "pencil", at: ctx.word("proxy") + 0.2, vol: 0.12 },
      { name: "pencil", at: ctx.word("iframe") + 0.25, vol: 0.12 },
    ];
  },
};
