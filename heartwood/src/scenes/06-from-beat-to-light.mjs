// 06 · From beat to light (plate 2). The audio clock, the tree on its ground and the shader
// engrave first; then the narrator's words key in the chain: a beat on the clock, scheduled
// 0.14 s ahead (music.js:196), heard when its time comes round (audio.js heardTime, events
// drained at that time, main.js:694), a ring off from the foot of the trunk (main.js:515),
// and the shader's three moves on every splat the ring passes (pulse.js): lift, swell, light.

export default {
  id: "06",
  css: `
#s06 .pw { position: absolute; left: 160px; top: -30px; width: 1600px; height: 1000px; }
#s06 .plate-svg .K { color: var(--link); }
#s06 .plate-svg .K text { fill: var(--ink2); }
#s06 .plate-svg .K-clock text, #s06 .plate-svg .K-shader text { fill: var(--ink); }
`,
  html(ctx) {
    return `${ctx.fig(3, "FROM BEAT TO LIGHT")}
<div class="pw" id="s06-pw">${ctx.plate("beat")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 1.0, mainSpread: 0.12, detSpread: 0.16 });
    tl.fromTo(el.querySelector("#s06-pw"), { scale: 1.02, transformOrigin: "50% 50%" }, { scale: 1, duration: T, ease: "none" }, S);
    const at = {
      beat: k.word(seg, "beat") - 0.1,
      clock: k.word(seg, "audio") - 0.15,
      hear: k.word(seg, "hear") - 0.15,
      ring: k.word(seg, "ring") - 0.15,
      shader: k.word(seg, "shader") - 0.2,
      lift: k.word(seg, "lifts") - 0.15,
      swell: k.word(seg, "swells") - 0.15,
      light: k.word(seg, "lights") - 0.15,
      every: k.word(seg, "every", 1) - 0.05,
    };
    for (const n of Object.keys(at)) {
      const g = svg.querySelector(".K-" + n);
      if (!g) continue;
      const strokes = Array.from(g.querySelectorAll("path,circle,line,ellipse,rect"));
      if (strokes.length) k.draw(strokes, at[n], 0.6, 0.15, "power2.inOut");
      const texts = Array.from(g.querySelectorAll("text"));
      if (texts.length) tl.fromTo(texts, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.05 }, at[n] + 0.2);
    }
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("hear") - 0.05, vol: 0.16 }];
  },
};
