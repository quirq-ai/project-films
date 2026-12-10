// 01 · Replayed (the hook). The live Data Lab playing its bundled example, the public
// quirq-ai/xo-space, top-down at 2x (one commit a second), recorded from the deployed app on
// 10 Dec 2026: commits 10 to 17 fire their gold currents from the author at the root. A ring
// follows the root's portrait from "commit" (the camera drifts); the HUD counts the file atoms
// on screen as each commit lands (364 to 392, from the clone's own layout modules).

import { clip, overlay, CALLOUT_CSS } from "./_kit.mjs";

const M = { x: 110, y: 236, w: 1340 }, H = 595, s = M.w / 1600;
// the portrait drifts with the camera: clip px (882, 100) at 0.5 s to (918, 110) at 9.5 s
const root = (t) => ({ x: M.x + (882 + ((t - 0.5) / 9) * 36) * s, y: M.y + (100 + ((t - 0.5) / 9) * 10) * s });

export default {
  id: "01",
  css: CALLOUT_CSS("s01"),
  html(ctx) {
    const m = clip(ctx, "hook.mp4", M, H, { id: "s01-m", start: ctx.seg.start, dur: ctx.seg.dur });
    return `<div class="fig" id="s01-fig"><span>LIVE</span><i></i><span>QUIRQ-AI/XO-SPACE · PLAYING AT 2× · 10 DEC 2026</span></div>
${m.frame}`;
  },
  extra(ctx) {
    const S = ctx.seg.start, T = ctx.seg.dur;
    const m = clip(ctx, "hook.mp4", M, H, { id: "s01-m", start: S, dur: T });
    const tw = ctx.word("commit"), t1 = tw - 0.15;
    const c = root(tw - S), a = root(t1 - S), b = root(T);
    // the ring takes in the portrait and the name under it (clip px 22 lower, 58 x 62 round)
    const cy = c.y + 22 * s, rx = Math.round(58 * s), ry = Math.round(62 * s);
    const ly = Math.round(cy), lx = M.x + M.w;
    const inner = `<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <g id="s01-rg" data-x0="${(a.x - c.x).toFixed(2)}" data-y0="${(a.y - c.y).toFixed(2)}" data-x1="${(b.x - c.x).toFixed(2)}" data-y1="${(b.y - c.y).toFixed(2)}">
    <ellipse pathLength="100" class="cl" id="s01-c1" cx="${c.x.toFixed(1)}" cy="${cy.toFixed(1)}" rx="${rx}" ry="${ry}"/>
  </g>
  <path pathLength="100" class="cl" id="s01-l1a" d="M${Math.round(c.x + rx + 20)} ${ly}H${lx}"/>
  <path pathLength="100" class="cp" id="s01-l1b" d="M${lx + 6} ${ly}H${lx + 32}"/>
</svg>
<div class="callout-label" id="s01-t1" style="left:${lx + 42}px;top:${ly - 19}px">the commit's author</div>
<div class="mcap" id="s01-t1b" style="left:${lx + 44}px;top:${ly + 24}px">AT THE ROOT</div>`;
    return `${m.video}\n${overlay("s01-ov", S, T, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo([$("s01-m"), $("s01-m-vw")], { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.02);
    k.rise($("s01-fig"), S + 0.1, { y: 8, dur: 0.5 });
    // the HUD counts the file atoms on screen as each commit lands (clip time = scene time)
    const steps = [[0.12, 364, 1.0], [1.13, 370], [2.15, 371], [3.17, 376], [4.19, 388], [5.2, 390], [6.22, 392]];
    for (const [t, v, d] of steps) k.counter(S + t, "FILE ATOMS", v, d || 0.45);
    // "commit": a ring round the root's portrait, following the camera's drift to the end
    const g = $("s01-rg"), t1 = k.word(seg, "commit") - 0.15;
    tl.fromTo(g, { x: +g.dataset.x0, y: +g.dataset.y0 }, { x: +g.dataset.x1, y: +g.dataset.y1, duration: S + T - t1, ease: "none" }, t1);
    k.draw([$("s01-c1")], t1, 0.5, 0, "power2.inOut");
    k.draw([$("s01-l1a")], t1 + 0.32, 0.35, 0, "power2.out");
    k.draw([$("s01-l1b")], t1 + 0.64, 0.15, 0, "power2.out");
    k.rise([$("s01-t1"), $("s01-t1b")], t1 + 0.68, { y: 10, dur: 0.5, stagger: 0.12 });
  },
  sfx(ctx) {
    const S = ctx.seg.start;
    return [1.13, 2.15, 3.17, 4.19, 5.2, 6.22].map((t) => ({ name: "tick", at: S + t, vol: 0.08 }));
  },
};
