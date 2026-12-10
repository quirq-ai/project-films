// 11 · Fingerprints (night). Every 30 ticks each player hashes its whole world with MD5 and
// reports it (client.gd:306-312, sim.gd:493-525); the server checks it against its own
// (server.gd:236-249). The prints at t and t + 30 match on "fingerprint"; at t + 60 a core is
// 1 mm off (the client's test hook, client.gd:313-315) on "millimetre"; on "snapshot" the
// server sends a snapshot that everyone loads, itself included (server.gd:339-361).

import { PL } from "./_mount.mjs";

export default {
  id: "11",
  css: `
#s11 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s11 .plate-svg .K { color: var(--ink); }
#s11 .plate-svg .K text { fill: var(--ink2); }
#s11 .plate-svg .K-0 { color: var(--link); }
#s11 .plate-svg .K-0 text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(7, "FINGERPRINTS")}
<div class="pw" id="s11-pw">${ctx.plate("check")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.9, mainSpread: 0.1, detSpread: 0.12 });
    tl.fromTo(el.querySelector("#s11-pw"), { scale: 1.02, transformOrigin: "50% 40%" }, { scale: 1, duration: T, ease: "none" }, S);
    for (const [key, at] of [["1", k.word(seg, "reports") - 0.1], ["2", k.word(seg, "millimetre") - 0.15], ["3", k.word(seg, "snapshot") - 0.15]]) {
      const g = svg.querySelector(".K-" + key);
      if (!g) continue;
      const strokes = Array.from(g.querySelectorAll("path,circle,rect,line,ellipse"));
      if (strokes.length) k.draw(strokes, at, 0.6, Math.min(0.9, 0.08 * strokes.length), "power2.inOut");
      const texts = Array.from(g.querySelectorAll("text"));
      if (texts.length) tl.fromTo(texts, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.06 }, at + 0.2);
    }
  },
  sfx(ctx) {
    return [{ name: "lock", at: ctx.word("snapshot") - 0.05, vol: 0.26 }];
  },
};
