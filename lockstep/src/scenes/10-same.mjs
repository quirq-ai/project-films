// 10 · Same world (night). The frame from 09 goes into three machines, the server one of them
// (server.gd:322-328, client.gd:289-321), each stepping it through the same sim.gd with Jolt
// Physics (the exported project settings) at 60 ticks a second (sim.gd:20). The arena in each
// is drawn from arena.gd; the bodies on it are an example state, the same in all three. The
// server is ringed on "server", the frame drops in on "steps", the Jolt chips on "Jolt", and
// the equals signs and SAME WORLD bracket on the second "same".

import { PL } from "./_mount.mjs";

export default {
  id: "10",
  css: `
#s10 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s10 .plate-svg .K { color: var(--ink); }
#s10 .plate-svg .K text { fill: var(--ink2); }
#s10 .plate-svg .K-0 { color: var(--link); }
#s10 .plate-svg .K-0 text { fill: var(--link); }
#s10 .cap { width: 560px; }
#s10 .cap-line { max-width: 540px; }
`,
  html(ctx) {
    return `${ctx.fig(6, "SAME WORLD")}
<div class="pw" id="s10-pw">${ctx.plate("same")}</div>
${ctx.cap("s10", { big: "60", unit: "ticks a second", title: "In step", line: "Each tick, every machine moves its world on by one frame." })}`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: k.word(seg, "same", 1) - 0.1, lbl: 0.9, mainSpread: 0.1, detSpread: 0.14 });
    tl.fromTo(el.querySelector("#s10-pw"), { scale: 1.02, transformOrigin: "50% 40%" }, { scale: 1, duration: T, ease: "none" }, S);
    for (const [key, at] of [["2", k.word(seg, "server") - 0.15], ["1", k.word(seg, "steps") - 0.15], ["3", k.word(seg, "Jolt") - 0.15], ["0", k.word(seg, "same", 1) + 0.25]]) {
      const g = svg.querySelector(".K-" + key);
      if (!g) continue;
      const strokes = Array.from(g.querySelectorAll("path,circle,rect,line,ellipse"));
      if (strokes.length) k.draw(strokes, at, 0.6, Math.min(0.9, 0.08 * strokes.length), "power2.inOut");
      const texts = Array.from(g.querySelectorAll("text"));
      if (texts.length) tl.fromTo(texts, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.06 }, at + 0.2);
    }
    k.capBlock("s10", k.word(seg, "physics") + 0.1);
  },
  sfx(ctx) {
    return [{ name: "seal", at: ctx.word("same", 1) - 0.05, vol: 0.18 }];
  },
};
