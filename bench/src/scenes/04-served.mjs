// 04 · Served on one card. The rig plate: the vLLM server and the run's files engrave first;
// the card under the server draws on "one card" (the badge glows), the benchmark client on
// "benchmark", and on "times every request" the requests fly out, the tokens come back and
// the stopwatch hand sweeps (the accent).

import { plateBox } from "./_mount.mjs";

export default {
  id: "04",
  css: `
#s04 .cam { position: absolute; inset: 0; transform-origin: 900px 520px; }
#s04 .pw { ${plateBox(170, 80)} }
#s04 .plate-svg .X-card, #s04 .plate-svg .X-client { color: var(--ink); }
#s04 .plate-svg .X-flow { color: var(--ink2); }
`,
  html(ctx) {
    return `${ctx.fig(3, "ONE RUN, SERVED")}
<div class="cam" id="s04-cam"><div class="pw" id="s04-pw">${ctx.plate("rig")}</div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const SH = "path,line,circle,ellipse,rect,polyline,polygon";
    const svg = $(".plate-svg");
    const part = (name, at, dur, spread) => {
      const g = svg.querySelector(".X-" + name);
      if (!g) return;
      k.draw(Array.from(g.querySelectorAll(SH)), at, dur, spread, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none", stagger: 0.06 }, at + 0.25);
    };
    const tCard = k.word(seg, "card"), tOne = k.word(seg, "one"), tBench = k.word(seg, "benchmark"), tTimes = k.word(seg, "times");
    k.drawPlate(svg, S, T, { acc: tTimes - 0.05, lbl: 0.45, mainSpread: 0.22, detSpread: 0.28, accSpread: 0.5 });
    part("card", tOne - 0.25, 0.7, 0.6);
    k.pulseMeter(tOne, 2.0);
    part("client", tBench - 0.2, 0.7, 0.8);
    // requests out, tokens back
    const flow = svg.querySelector(".X-flow");
    if (flow) {
      const strokes = Array.from(flow.querySelectorAll("path"));
      k.draw(strokes.slice(0, 4), tTimes - 0.35, 0.45, 0.4, "power2.out");
      k.draw(strokes.slice(4), tTimes + 0.3, 0.5, 0.4, "power1.out");
      tl.fromTo(Array.from(flow.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none", stagger: 0.5 }, tTimes - 0.2);
    }
    tl.fromTo($("#s04-cam"), { scale: 1.02, y: 10 }, { scale: 1, y: 0, duration: T, ease: "power2.out" }, S);
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("times") + 0.05, vol: 0.22 }, { name: "tick", at: ctx.word("every") + 0.05, vol: 0.2 }];
  },
};
