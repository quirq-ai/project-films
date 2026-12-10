// 04 · A Gaussian splat (plate 1). One splat engraves first: its contour, its inner contours
// and the cross-section of its falloff. Then the narrator's words key in its parts: the
// soft falloff, the position, the size on three axes, the tilt, the colour and opacity
// (the shader hooks of pulse.js: modifySplatCenter, modifySplatRotationScale,
// modifySplatColor). On "Millions" the tree draws itself out of many small splats, with
// the count, 5.9 million (lod-meta.json), and on "blended" the note.

export default {
  id: "04",
  css: `
#s04 .pw { position: absolute; left: 160px; top: -30px; width: 1600px; height: 1000px; }
#s04 .plate-svg .K { color: var(--link); }
#s04 .plate-svg .K text { fill: var(--ink2); }
#s04 .plate-svg .K-grove { color: var(--ink2); }
#s04 .plate-svg .K-many { color: var(--ink); }
#s04 .plate-svg .K-many text { fill: var(--ink); }
`,
  html(ctx) {
    return `${ctx.fig(1, "A GAUSSIAN SPLAT")}
<div class="pw" id="s04-pw">${ctx.plate("splat")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 1.3, mainSpread: 0.14, detSpread: 0.18 });
    tl.fromTo(el.querySelector("#s04-pw"), { scale: 1.02, transformOrigin: "50% 50%" }, { scale: 1, duration: T, ease: "none" }, S);
    const at = {
      soft: k.word(seg, "soft") - 0.1,
      pos: k.word(seg, "position") - 0.15,
      size: k.word(seg, "size") - 0.15,
      tilt: k.word(seg, "tilt") - 0.15,
      colour: k.word(seg, "colour") - 0.15,
      grove: k.word(seg, "millions") - 0.2,
      many: k.word(seg, "millions") + 0.2,
      tree: k.word(seg, "blended") - 0.05,
    };
    for (const n of Object.keys(at)) {
      const g = svg.querySelector(".K-" + n);
      if (!g) continue;
      const strokes = Array.from(g.querySelectorAll("path,circle,line,ellipse,rect"));
      if (strokes.length) k.draw(strokes, at[n], n === "grove" ? 0.45 : 0.6, n === "grove" ? 1.5 : 0.15, "power2.inOut");
      const texts = Array.from(g.querySelectorAll("text"));
      if (texts.length) tl.fromTo(texts, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.05 }, at[n] + (n === "many" ? 0.35 : 0.2));
    }
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("millions") + 0.5, vol: 0.18 }];
  },
};
