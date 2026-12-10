// 05 · Twelve beacons. The same sheet as 04 (a pan): 04's labels fade, the view moves in, and
// the beacons arrive from world/world_info.json on their words. "Three": the three summit
// beacons in the accent with their heights and the 425 m between the first two
// (build_world.gd:172-184). "Nine": the other nine, and the camp they keep 160 m from. "Two
// hundred and sixty": the 260 m rule drawn round one beacon, and the closest pair, 278 m
// (build_world.gd:186-197). The HUD counter charts 3, then 12.

import { PL, KEYED_CSS } from "./_kit.mjs";

export default {
  id: "05",
  css: KEYED_CSS("s05") + `
#s05 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s05 .cap { width: 600px; }
`,
  html(ctx) {
    return `${ctx.fig(ctx.seg.fig, "THE ISLAND · ITS TWELVE BEACONS")}
<div class="pw" id="s05-pw">${ctx.plate("island")}</div>
${ctx.cap("s05c", { big: "12", unit: "BEACONS", title: "Three on the summits", line: "nine more on gentle ground, each over 260 m from the rest" })}`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const W = (w, n = 0) => k.word(seg, w, n);
    const pw = el.querySelector("#s05-pw");
    // the pan: from where 04 left the sheet, in towards the island's middle
    tl.fromTo(pw, { scale: 1, x: 0, y: 0, transformOrigin: "56% 50%" }, { scale: 1.14, x: -30, y: 6, duration: 1.8, ease: "power2.inOut" }, S);
    tl.fromTo(pw, { scale: 1.14 }, { scale: 1.17, duration: Math.max(0.2, T - 1.8), ease: "none", immediateRender: false }, S + 1.8);
    // 04's words leave the sheet
    const old = ["seed", "hills", "ridges", "coast"].map((n) => svg.querySelector(".K-" + n)).filter(Boolean);
    tl.fromTo(old, { opacity: 1 }, { opacity: 0, duration: 0.6, ease: "power1.out" }, S + 0.15);
    k.capBlock("s05c", S + 0.5);
    const key = (name, t, dur = 0.6) => {
      const g = svg.querySelector(".K-" + name);
      if (!g) return;
      k.draw(Array.from(g.querySelectorAll("path,line,circle,polyline,rect,ellipse")), t, dur, 0.2, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.06 }, t + 0.25);
    };
    const three = W("Three");
    key("sum", three - 0.1, 0.9);
    k.counter(three + 0.4, "BEACONS CHARTED", 3, 0.8);
    const nine = W("Nine");
    key("nine", nine - 0.15, 0.9);
    k.counter(nine + 0.3, "BEACONS CHARTED", 12, 1.2);
    key("camp", W("gentle") - 0.1, 0.5);
    key("gap", W("two") - 0.15, 0.9);
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("Three") + 0.1, vol: 0.14 },
      { name: "tick", at: ctx.word("Nine") + 0.05, vol: 0.14 },
    ];
  },
};
