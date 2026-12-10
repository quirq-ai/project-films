// 11 · Jump (night). The live app at 1600x1000, recorded frame by frame (10 Dec 2026), paused
// on Dec 10, 2026 04:27 UTC with the prediction showing. The paused first frame is held 6
// frames so the click lands on "Jump": "Jump to the eclipse" sets the clock to Feb 6, 2027
// 15:52 UTC (page.tsx:104 to :110) and the badge reads "Solar eclipse · Sun-Moon separation
// 0.33°" (page.tsx:141 to :145); a click on the Earth 3 frames later flies the camera in,
// settling by frame 71, where the Moon's shadow lies on the Earth (solar-system.tsx:341 to
// :390). The HUD jumps with the app's clock: 9,839 to 9,898.

import { clip, overlay, CALLOUT_CSS } from "./_kit.mjs";

const M = { x: 110, y: 212, w: 1040 }, H = 650;
// page px (1600x1000) to screen
const X = (x) => Math.round(M.x + x * 0.65), Y = (y) => Math.round(M.y + y * 0.65);

export default {
  id: "11",
  css: CALLOUT_CSS("s11") + `
#s11-ov .bd circle { fill: rgba(5, 6, 12, 0.6); stroke: #a9c2ff; stroke-width: 2; }
#s11-ov .bd text { fill: #c8d7ff; font: 600 17px "JetBrains Mono", monospace; }
#s11-ov .li { position: absolute; left: ${M.x + M.w + 40}px; display: flex; gap: 14px; align-items: baseline; white-space: nowrap; }
#s11-ov .li b { font: 600 18px/1 "JetBrains Mono", monospace; color: var(--link); }
#s11-ov .li span { font: italic var(--serif-w) 29px/1.2 var(--serif); color: var(--link); }
#s11-ov .li em { display: block; font: 400 16px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); font-style: normal; margin-bottom: 10px; }
`,
  html(ctx) {
    const m = clip(ctx, "jump-mount.mp4", M, H, { id: "s11-m", start: ctx.seg.start, dur: ctx.seg.dur });
    return `${ctx.fig(ctx.seg.fig, "JUMP · LIVE, 10 DEC 2026")}
${m.frame}`;
  },
  extra(ctx) {
    const m = clip(ctx, "jump-mount.mp4", M, H, { id: "s11-m", start: ctx.seg.start, dur: ctx.seg.dur });
    // the button, page (1294, 230) to (1554, 262); the shadow on the Earth, page (920, 567), r 28
    const bt = { x: X(1294) - 5, y: Y(230) - 5, w: X(1554) - X(1294) + 10, h: Y(262) - Y(230) + 10 };
    const sp = { x: X(920), y: Y(567) };
    const badge = (id, n, x, y) => `<g class="bd" id="${id}"><circle cx="${x}" cy="${y}" r="15"/><text x="${x}" y="${y + 6}" text-anchor="middle">${n}</text></g>`;
    const inner = `<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" class="cl" id="s11-c1" x="${bt.x}" y="${bt.y}" width="${bt.w}" height="${bt.h}" rx="10"/>
  ${badge("s11-b1", 1, bt.x - 2, bt.y + 2)}
  <ellipse pathLength="100" class="cl" id="s11-c2" cx="${sp.x}" cy="${sp.y}" rx="36" ry="34"/>
  ${badge("s11-b2", 2, sp.x + 34, sp.y - 30)}
</svg>
<div class="li" id="s11-i1" style="top:300px"><b>1</b><span><em>JUMP</em>6 Feb 2027, 15:52 UTC</span></div>
<div class="li" id="s11-i2" style="top:450px"><b>2</b><span><em>THE MOON'S SHADOW</em>on the Earth</span></div>`;
    return `${m.video}\n${overlay("s11-ov", ctx.seg.start, ctx.seg.dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo([$("s11-m"), $("s11-m-vw")], { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, S);
    const pop = (id, t) => tl.fromTo($(id), { opacity: 0, scale: 0.6, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, transformOrigin: "50% 50%", duration: 0.3, ease: "back.out(2)" }, t);
    // 1 · the button, ringed before the click (clip frame 18, S + 0.6)
    k.draw([$("s11-c1")], S + 0.08, 0.42, 0, "power2.inOut");
    pop("s11-b1", S + 0.3);
    k.rise($("s11-i1"), S + 0.75, { y: 10, dur: 0.45 });
    // 2 · the shadow, once the camera has settled (frame 71, S + 2.37)
    const t2 = Math.max(S + 2.42, k.word(seg, "falls") - 0.12);
    k.draw([$("s11-c2")], t2, 0.5, 0, "power2.inOut");
    pop("s11-b2", t2 + 0.3);
    k.rise($("s11-i2"), t2 + 0.2, { y: 10, dur: 0.45 });
    // the HUD: the clock jumps at clip frame 19
    k.counter(S, "DAYS SINCE J2000", 9839, 0.3);
    k.counter(S + 19 / 30, "DAYS SINCE J2000", 9898, 0.5);
  },
};
