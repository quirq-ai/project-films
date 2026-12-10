// 04 · One seed. The island plate engraves itself from the committed heightmap (FIG. 2,
// data/island.json): the coast and 20 m contours, then on their words the seed, the rolling
// hills, the ridged mountains, the ragged coast, and on "two" the 2,048 m side and its 8 by 8
// regions (tools/build_world.gd:11,13,106-123). The beacons wait for 05, on the same sheet.

import { PL, KEYED_CSS } from "./_kit.mjs";

export default {
  id: "04",
  css: KEYED_CSS("s04") + `
#s04 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s04 .plate-svg .K-sum, #s04 .plate-svg .K-nine, #s04 .plate-svg .K-gap, #s04 .plate-svg .K-camp { display: none; }
#s04 .cap { width: 600px; }
`,
  html(ctx) {
    return `${ctx.fig(ctx.seg.fig, "THE ISLAND · FROM ITS HEIGHTMAP")}
<div class="pw" id="s04-pw">${ctx.plate("island")}</div>
${ctx.cap("s04c", { big: "2,048", unit: "METRES A SIDE", title: "One seed", line: "the land inside is about 1.7 km across" })}`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const W = (w, n = 0) => k.word(seg, w, n);
    tl.fromTo(el.querySelector("#s04-pw"), { scale: 1.03, transformOrigin: "56% 50%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.drawPlate(svg, S, T, { acc: false, lbl: 1.2, mainSpread: 0.22, detSpread: 0.3 });
    k.capBlock("s04c", S + 0.7);
    const key = (name, t, dur = 0.6) => {
      const g = svg.querySelector(".K-" + name);
      if (!g) return;
      k.draw(Array.from(g.querySelectorAll("path,line,circle,polyline,rect,ellipse")), t, dur, 0.2, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.06 }, t + 0.25);
    };
    key("seed", W("seed") - 0.15, 0.5);
    key("hills", W("hills") - 0.25);
    key("ridges", W("ridged") - 0.2);
    key("coast", W("coast") - 0.25);
    key("dim", W("two") - 0.2, 0.8);
  },
};
