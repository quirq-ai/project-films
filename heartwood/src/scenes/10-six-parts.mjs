// 10 · Six parts, six lights (plate 3, night). The six parts of a studio song (studio.js:9-16)
// and the light each one makes (README:85-88, main.js:510-551): the legend and the tree
// engrave first; then the heart's rings, the chords' swell and the melody's sheet through the
// trunk key in on the narrator's words, the notes on "trunk" and "higher notes higher up" last.
// The notes drawn are the Heart song's melody, as the studio shows it in scene 09.

export default {
  id: "10",
  css: `
#s10 .pw { position: absolute; left: 160px; top: -30px; width: 1600px; height: 1000px; }
#s10 .plate-svg .K { color: var(--link); }
#s10 .plate-svg .K text { fill: var(--ink2); }
`,
  html(ctx) {
    return `${ctx.fig(6, "SIX PARTS, SIX LIGHTS")}
<div class="pw" id="s10-pw">${ctx.plate("parts")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.9, mainSpread: 0.12, detSpread: 0.16 });
    tl.fromTo(el.querySelector("#s10-pw"), { scale: 1.02, transformOrigin: "50% 50%" }, { scale: 1, duration: T, ease: "none" }, S);
    const at = {
      heart: k.word(seg, "heart") - 0.1,
      chords: k.word(seg, "chords") - 0.1,
      melody: k.word(seg, "melody") - 0.1,
      notes: k.word(seg, "sheet") + 0.2,
      higher: k.word(seg, "higher") - 0.1,
    };
    for (const n of Object.keys(at)) {
      const g = svg.querySelector(".K-" + n);
      if (!g) continue;
      const strokes = Array.from(g.querySelectorAll("path,circle,line,ellipse,rect"));
      if (strokes.length) k.draw(strokes, at[n], n === "notes" ? 0.35 : 0.7, n === "notes" ? 0.9 : 0.2, "power2.inOut");
      const texts = Array.from(g.querySelectorAll("text"));
      if (texts.length) tl.fromTo(texts, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.08 }, at[n] + 0.25);
    }
  },
};
