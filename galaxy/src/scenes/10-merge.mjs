// 10 · Merge (night). Left, the merge plate: two cores and their stars; the two tests land on
// "close" and "slow" (sim.ts:492), the merge arrow and the merged core on "merge", momentum
// on "momentum", and the stars that stay on "stays". Right, a real merge on the live app
// (10 Dec 2026, recorded at 1x): a galaxy dropped at rest just ahead of the trio's big core
// merges with it at once; the HUD counts its stars on "merge" (4,700 to 5,657, still three
// cores, from the stats pill), and its pink stars wind round the one core.

import { KEYED_CSS, clip, overlay, CALLOUT_CSS } from "./_kit.mjs";

// the merge plate at 0.78, its drawing (x 90 to 1180) clear of the clip on the right
const PLL = { x: 50, y: 118, w: 1248, h: 780 };
const M = { x: 1040, y: 262, w: 760 }, H = 562;
// page px to screen: the clip shows x 230 to 750, y 120 to 505
const X = (x) => Math.round(M.x + (x - 230) * (760 / 520)), Y = (y) => Math.round(M.y + (y - 120) * (760 / 520));

export default {
  id: "10",
  css: KEYED_CSS("s10") + CALLOUT_CSS("s10") + `
#s10 .pw { position: absolute; left: ${PLL.x}px; top: ${PLL.y}px; width: ${PLL.w}px; height: ${PLL.h}px; }
#s10 .mcap { left: ${M.x}px; top: ${M.y - 44}px; }
#s10-ov .note { position: absolute; left: ${M.x}px; top: ${M.y + H + 22}px; font: italic var(--serif-w) 29px/1.2 var(--serif); color: var(--link); white-space: nowrap; }
`,
  html(ctx) {
    const m = clip(ctx, "merge.mp4", M, H, { id: "s10-m", start: ctx.seg.start, dur: ctx.seg.dur });
    return `${ctx.fig(ctx.seg.fig, "MERGE")}
<div class="pw" id="s10-pw">${ctx.plate("merge")}</div>
<div class="mcap" id="s10-mcap">LIVE · A GALAXY DROPPED ON THE BIG CORE</div>
${m.frame}`;
  },
  extra(ctx) {
    const m = clip(ctx, "merge.mp4", M, H, { id: "s10-m", start: ctx.seg.start, dur: ctx.seg.dur });
    // frame 94 ("merge"): the merged core near page (482, 313); frame 201 ("stays"): the core
    // near (545, 215) with the pink stars wound round it
    const inner = `<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <circle pathLength="100" class="cl" id="s10-c1" cx="${X(482)}" cy="${Y(313)}" r="70"/>
  <ellipse pathLength="100" class="cl" id="s10-c2" cx="${X(545)}" cy="${Y(222)}" rx="178" ry="128"/>
</svg>
<div class="note" id="s10-n1">merged at once: 5,657 stars, still 3 cores</div>`;
    return `${m.video}\n${overlay("s10-ov", ctx.seg.start, ctx.seg.dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    const svg = el.querySelector(".plate-svg");
    const W = (w) => k.word(seg, w);
    k.drawPlate(svg, S, T, { acc: W("merge") - 0.05, lbl: 0.9, mainSpread: 0.12, detSpread: 0.16 });
    tl.fromTo([$("s10-m"), $("s10-m-vw")], { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.05);
    k.rise($("s10-mcap"), S + 0.3, { y: 8, dur: 0.5 });
    const key = (name, t, dur = 0.6, spread = 0.2) => {
      const g = svg.querySelector(".K-" + name);
      if (!g) return;
      k.draw(Array.from(g.querySelectorAll("path,line,circle,polyline,rect,ellipse")), t, dur, spread, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.08 }, t + 0.2);
    };
    key("close", W("close") - 0.15, 0.4);
    key("slow", W("slow") - 0.15, 0.4);
    key("after", W("merge") + 0.2, 0.6);
    key("afterStars", W("merge") + 0.35, 0.7, 0.5);
    key("mom", W("momentum") - 0.15, 0.5);
    key("stay", W("stays") - 0.2, 0.6, 0.5);
    // the live merge: release lands on "merge" (capture frame 93)
    const tm = W("merge");
    k.draw([$("s10-c1")], tm + 0.05, 0.45, 0, "power2.inOut");
    tl.fromTo($("s10-c1"), { opacity: 1 }, { opacity: 0, duration: 0.4, ease: "none", immediateRender: false }, tm + 1.6);
    k.counter(tm + 0.02, "STARS", 5657, 0.8);
    k.rise($("s10-n1"), tm + 0.45, { y: 8, dur: 0.5 });
    k.draw([$("s10-c2")], W("stays") - 0.15, 0.6, 0, "power2.inOut");
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("merge") - 0.02, vol: 0.22 }];
  },
};
