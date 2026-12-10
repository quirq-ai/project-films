// 01 · Fifty-one inside one globe. The live home page (10 Dec 2026, no sign-in), recorded
// for 14 s after a 9 s settle (orbit-long.mp4): five dot-pattern globes on a slow ring. The
// count lands first ("Fifty-one", the Work globe's 51 repositories, js/repos.js); on "blue"
// a ring finds the Work globe (#4d8dff, js/content.js) and follows it round the orbit
// (tools/track.py on the recording, smoothed). Then the name on "quirq", the promise, and
// "no build step" on "build". The HUD counts the five globes.

import { clip, overlay, LIVE, CALLOUT_CSS, SIDE_CSS, smooth } from "./_kit.mjs";

const M = { x: 110, y: 224, w: 1024 };
// The Work globe's centre in orbit-long.mp4, page px, every 0.5 s (tools/track.py, hue of
// #4d8dff in the box 700,150 to 1590,900). The first seconds are lowered by up to 10 px:
// the XO globe hides the bottom of Work's glow there, which lifts the tracked box.
const TRACK = [
  [0, 1276, 498], [0.5, 1268, 487.5], [1, 1260, 483], [1.5, 1250, 480.5], [2, 1242, 476], [2.5, 1232, 471.5],
  [3, 1222, 463], [3.5, 1210, 456.5], [4, 1200, 448], [4.5, 1188, 443.5], [5, 1176, 437], [5.5, 1164, 428.5],
  [6, 1152, 424], [6.5, 1140, 417.5], [7, 1128, 411], [7.5, 1114, 404.5], [8, 1100, 402], [8.5, 1088, 397.5],
  [9, 1074, 387], [9.5, 1060, 386.5], [10, 1046, 382], [10.5, 1032, 384], [11, 1018, 376], [11.5, 1002, 372],
];

export default {
  id: "01",
  css: CALLOUT_CSS("s01") + SIDE_CSS("s01") + `
#s01 #s01-big { top: 232px; }
#s01 #s01-unit { top: 452px; }
#s01 #s01-l1 { top: 486px; }
#s01 #s01-rule { top: 568px; width: 560px; }
#s01 #s01-name { top: 594px; }
#s01 #s01-l2 { top: 710px; }
#s01 #s01-l3 { top: 784px; }
`,
  html(ctx) {
    const m = clip(ctx, "orbit-long.mp4", M, { id: "s01-m", start: ctx.seg.start, dur: ctx.seg.dur });
    return `${LIVE("QUIRQ ORBIT · THE HOME PAGE")}
${m.frame}
<div class="sd big" id="s01-big">51</div>
<div class="sd unit" id="s01-unit">REPOSITORIES</div>
<div class="sd ln" id="s01-l1">inside one <em>blue</em> globe</div>
<div class="sd rl" id="s01-rule"></div>
<div class="sd nm" id="s01-name">quirq orbit</div>
<div class="sd ln" id="s01-l2">quirq's agency site as an orbit of globes</div>
<div class="sd ml" id="s01-l3">PLAIN FILES · NO BUILD STEP</div>`;
  },
  extra(ctx) {
    const m = clip(ctx, "orbit-long.mp4", M, { id: "s01-m", start: ctx.seg.start, dur: ctx.seg.dur });
    const keys = smooth(TRACK, 0, Math.ceil(ctx.seg.dur * 2) / 2, 0.5);
    const c = { x: m.X(keys[0][1]), y: m.Y(keys[0][2]) }, r = Math.round(120 * m.s);
    // ring offsets from its first position, screen px, every 0.5 s
    const data = keys.map(([t, x, y]) => `${t},${(m.X(x) - c.x).toFixed(1)},${(m.Y(y) - c.y).toFixed(1)}`).join(";");
    const inner = `<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <g id="s01-rg" data-k="${data}"><circle pathLength="100" class="halo" cx="${c.x}" cy="${c.y}" r="${r}"/><circle pathLength="100" class="thick" cx="${c.x}" cy="${c.y}" r="${r}"/></g>
</svg>`;
    return `${m.video}\n${overlay("s01-ov", ctx.seg.start, ctx.seg.dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    const W = (w) => k.word(seg, w);
    tl.fromTo([$("s01-m"), $("s01-m-vw")], { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.02);
    // the count, its unit, its line
    k.rise($("s01-big"), W("Fifty-one") - 0.12, { y: 24, dur: 0.6 });
    k.countUp($("s01-big"), W("Fifty-one") - 0.12, 1.0, 0, 51);
    k.fade($("s01-unit"), W("repositories") - 0.1, 0.5);
    k.rise($("s01-l1"), W("inside") - 0.1, { y: 12 });
    // the ring finds the blue globe and rides round with it
    const g = $("s01-rg");
    k.draw(Array.from(g.querySelectorAll("circle")), W("blue") - 0.15, 0.6, 0, "power2.out");
    const key = g.dataset.k.split(";").map((s) => s.split(",").map(Number));
    for (let i = 0; i < key.length - 1; i++) {
      const [t, x, y] = key[i], [t2, x2, y2] = key[i + 1];
      if (S + t >= S + T) break;
      tl.fromTo(g, { x, y }, { x: x2, y: y2, duration: t2 - t, ease: "none", immediateRender: i === 0 }, S + t);
    }
    // the name and the promise
    k.strike($("s01-rule"), W("This") - 0.1, 0.7);
    k.rise($("s01-name"), W("quirq") - 0.12, { y: 20, dur: 0.7 });
    k.rise($("s01-l2"), W("quirq's") - 0.05, { y: 12 });
    k.rise($("s01-l3"), W("build") - 0.15, { y: 10 });
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("Fifty-one") + 0.85, vol: 0.18 }];
  },
};
