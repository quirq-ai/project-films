// 08 · Taller trees sing lower (night). The height plate engraves itself: Bell Hollow's 26
// trees at their real heights, tallest first, each with its note, over the staircase of the
// 26 notes the region hands out (tools/facts.mjs runs the app's own world builder;
// app.pretty.js:3011 to :3043 and :3086 to :3094). The tallest tree is ringed on "tallest",
// the staircase draws on "climbs", the scale's name lands on "major". After the line the bed
// drops away and the region's eleven tallest trees play from the top, A2 up to A4, one every
// third of a second (the composer's fastest tempo, 180 a minute): each note the app's own
// (tools/notes.mjs, group "run"), each tree and its step lit as it sounds.

import { KEYED_CSS } from "./_kit.mjs";

// the plate's ink runs x 89 to 1511 and y 112 to 893 in plate units: fit it to frame y 215
// to 876, centred
const SC = 0.846;
const BOX = { x: Math.round(960 - 800 * SC), y: Math.round(215 - 112 * SC), w: Math.round(1600 * SC), h: Math.round(1000 * SC) };
const AFTER = 0.28; // the first note this long after the line ends

export default {
  id: "08",
  css: KEYED_CSS("s08") + `
#s08 .pw { position: absolute; left: ${BOX.x}px; top: ${BOX.y}px; width: ${BOX.w}px; height: ${BOX.h}px; }
`,
  html(ctx) {
    return `${ctx.fig(ctx.seg.fig, "HEIGHT TO PITCH")}
<div class="pw" id="s08-pw">${ctx.plate("height")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const W = (w) => k.word(seg, w);
    tl.fromTo(el.querySelector("#s08-pw"), { scale: 1.025, transformOrigin: "50% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.drawPlate(svg, S, 5.6, { acc: false, lbl: 0.9, mainSpread: 0.36, detSpread: 0.4 });
    const key = (name, t, dur = 0.6) => {
      const g = svg.querySelector(".K-" + name);
      if (!g) return;
      k.draw(Array.from(g.querySelectorAll("path,line,circle,polyline,rect,ellipse")), t, dur, 0.2, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.05 }, t + 0.2);
    };
    key("tall", W("tallest") - 0.1);
    key("steps", W("climbs") - 0.15, 1.1);
    key("scale", W("major") - 0.45);
    // the run: one tree every third of a second, each staying lit as the next one sounds
    const first = seg.voStart + seg.vo.duration + 0.28;
    for (let i = 1; i <= 11; i++) {
      const g = svg.querySelector(".K-n" + i);
      if (!g) continue;
      k.draw(Array.from(g.querySelectorAll("path,line,circle,polyline,rect,ellipse")), first + (i - 1) / 3 - 0.02, 0.28, 0, "power2.out");
    }
  },
  sfx(ctx) {
    const s = ctx.seg;
    return [{ name: "grove-run", at: s.voStart + s.vo.duration + AFTER - 0.02, vol: 0.36, track: 15 }];
  },
};
