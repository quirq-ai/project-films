// 02 · The hub. The live front page of research.quirq.dev (10 Dec 2026): its name, its
// promise and its topic map. The name is ringed on "hub", the lede underlined on
// "checked", the map's one node ringed on "mapped", and the legend's three counts on
// "published", "research" and "proposed" (scripts/build-hub.mjs:51-56 writes them).

import { mount } from "./_mount.mjs";

const CROP = { x: 200, y: 110, w: 1110, h: 440 };
const M = { x: 180, y: 206, w: 1560 };
// Boxes measured on the live page at 1600 x 1000 (FACTS.md).
const EYEBROW = [224, 144, 375, 178];
const LEDE = [224, 388, 462]; // "Checked against sources." (x from, baseline y, x to)
const NODE = [1100, 168];
const LEGEND = [[224, 496, 321, 516], [345, 496, 451, 516], [475, 496, 569, 516]];

export default {
  id: "02",
  css: `
#s02 .callout-label { font-size: 30px; }
`,
  html(ctx) {
    const m = mount(ctx, "live-index@2x.png", CROP, M, { id: "s02-m" });
    const { X, Y, s } = m;
    const box = (id, [x0, y0, x1, y1], p = 8) => `<rect pathLength="100" id="${id}" x="${X(x0) - p}" y="${Y(y0) - p}" width="${Math.round((x1 - x0) * s) + 2 * p}" height="${Math.round((y1 - y0) * s) + 2 * p}" rx="10"/>`;
    return `<div class="rig" id="s02-rig" style="position:absolute;inset:0">
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  ${box("s02-c1", EYEBROW, 9)}
  <path pathLength="100" id="s02-c2" d="M${X(LEDE[0])} ${Y(LEDE[1]) + 9}L${X(LEDE[2])} ${Y(LEDE[1]) + 9}"/>
  <circle pathLength="100" id="s02-c3" cx="${X(NODE[0])}" cy="${Y(NODE[1])}" r="${Math.round(20 * s)}"/>
  ${LEGEND.map((b, i) => box(`s02-l${i}`, b, 7)).join("\n  ")}
</svg>
<div class="callout-label" id="s02-t3" style="left:${X(NODE[0]) + Math.round(32 * s)}px;top:${Y(NODE[1]) - 20}px">every topic, on one map</div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s02-m"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s02-rig"), { scale: 1, transformOrigin: "50% 45%" }, { scale: 1.02, duration: T, ease: "none" }, S);
    k.draw([$("#s02-c1")], k.word(seg, "hub") - 0.2, 0.7, 0, "power2.inOut");
    k.draw([$("#s02-c2")], k.word(seg, "checked") - 0.1, 0.8, 0, "power2.out");
    k.draw([$("#s02-c3")], k.word(seg, "mapped") - 0.15, 0.7, 0, "power2.inOut");
    k.rise($("#s02-t3"), k.word(seg, "mapped") + 0.3, { y: 10, dur: 0.5 });
    k.draw([$("#s02-l0")], k.word(seg, "published") - 0.1, 0.5, 0, "power2.inOut");
    k.draw([$("#s02-l1")], k.word(seg, "research", 2) - 0.1, 0.5, 0, "power2.inOut");
    k.draw([$("#s02-l2")], k.word(seg, "proposed") - 0.1, 0.5, 0, "power2.inOut");
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("hub") - 0.2, vol: 0.16 },
      { name: "pencil", at: ctx.word("checked") - 0.1, vol: 0.14 },
      { name: "tick", at: ctx.word("published") - 0.1, vol: 0.18 },
      { name: "tick", at: ctx.word("research", 2) - 0.1, vol: 0.18 },
      { name: "tick", at: ctx.word("proposed") - 0.1, vol: 0.18 },
    ];
  },
};
