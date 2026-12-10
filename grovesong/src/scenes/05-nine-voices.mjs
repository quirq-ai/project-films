// 05 · Nine voices. The voices plate engraves itself: one row per instrument, what it is built
// from and the shape of its D4 (app.pretty.js:111 to :310; tools/envelopes.mjs). The three
// ingredient columns draw on "oscillators", "noise" and "plucked". After the line, the bed
// drops away and the nine D4 trees play in the plate's order, 0.62 s apart, each note the
// app's own (tools/notes.mjs, group "nine"), and each row lights as its note sounds.

import { KEYED_CSS } from "./_kit.mjs";

// the plate's content runs y 60 to 830 and x 72 to 1552 in plate units (its bottom marks at
// 860): at the series' plate scale, centred, it fills frame y 225 to 874
const SC = 0.84;
const BOX = { x: Math.round(960 - 812 * SC), y: 175, w: Math.round(1600 * SC), h: Math.round(1000 * SC) };
const GAP = 0.62; // between the nine notes (tools/notes.mjs, NINE_GAP)
const AFTER = 0.28; // the first note this long after the line ends

export default {
  id: "05",
  css: KEYED_CSS("s05") + `
#s05 .pw { position: absolute; left: ${BOX.x}px; top: ${BOX.y}px; width: ${BOX.w}px; height: ${BOX.h}px; }
`,
  html(ctx) {
    return `${ctx.fig(ctx.seg.fig, "NINE VOICES · ONE D4 EACH")}
<div class="pw" id="s05-pw">${ctx.plate("voices")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const W = (w) => k.word(seg, w);
    tl.fromTo(el.querySelector("#s05-pw"), { scale: 1.025, transformOrigin: "50% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.drawPlate(svg, S, 5.2, { acc: false, lbl: 0.9, mainSpread: 0.4, detSpread: 0.45 });
    const key = (name, t, dur = 0.55) => {
      const g = svg.querySelector(".K-" + name);
      if (!g) return;
      k.draw(Array.from(g.querySelectorAll("path,line,circle,polyline,rect,ellipse")), t, dur, 0.25, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, t + 0.1);
    };
    key("osc", W("oscillators") - 0.1);
    key("noise", W("noise") - 0.1);
    key("pluck", W("plucked") - 0.1);
    // the nine notes: each row lights as it sounds, then rests at a third
    const first = seg.voStart + seg.vo.duration + 0.28;
    for (let i = 1; i <= 9; i++) {
      const g = svg.querySelector(".K-r" + i);
      if (!g) continue;
      const t = first + (i - 1) * 0.62;
      k.draw(Array.from(g.querySelectorAll("path,line,circle,polyline,rect,ellipse")), t - 0.02, 0.45, 0, "power2.out");
      if (i < 9) tl.fromTo(g, { opacity: 1 }, { opacity: 0.35, duration: 0.3, ease: "none", immediateRender: false }, t + 0.62);
    }
  },
  sfx(ctx) {
    const s = ctx.seg;
    // the file's first note sits 0.02 s in
    return [{ name: "grove-nine", at: s.voStart + s.vo.duration + AFTER - 0.02, vol: 0.34, track: 16 }];
  },
};
