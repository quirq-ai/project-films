// 09 · How changes are found. The live repository panel (10 Dec 2026, no sign-in) beside the
// pipeline plate: what a live import reads from GitHub's public API, in order (github.js).
// Each step draws on its word and rings its part of the real panel: the address field on
// "address", the pinned branch and commit on "pins", the walk on "walks" with the history
// select ringed on "twenty"; then the changed files and the replay after "commits", read in a
// short hold.

import { still, PL, KEYED_CSS, CALLOUT_CSS, IMG } from "./_kit.mjs";

const CROP = { x: 472, y: 608, w: 410, h: 231 };
const M = { x: 160, y: 404, w: 540 };

export default {
  id: "09",
  css: KEYED_CSS("s09") + CALLOUT_CSS("s09") + `
#s09 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
`,
  html(ctx) {
    const m = still(ctx, "live-github@2x.png", IMG, CROP, M, { id: "s09-m" });
    // page px: the address field (486 to 815, 695 to 733); "main · 577850b" (487 to 569, 673
    // to 687); the history select (566 to 658, 739 to 764)
    const box = (id, x0, y0, x1, y1, pad, r) =>
      `<rect pathLength="100" class="cl" id="${id}" x="${m.X(x0) - pad}" y="${m.Y(y0) - pad}" width="${m.X(x1) - m.X(x0) + 2 * pad}" height="${m.Y(y1) - m.Y(y0) + 2 * pad}" rx="${r}"/>`;
    return `${ctx.fig(ctx.seg.fig, "HOW CHANGES ARE FOUND")}
<div class="pw" id="s09-pw" data-layout-allow-overlap>${ctx.plate("pipeline")}</div>
${m.html.replace('class="mount"', 'class="mount" data-layout-allow-overlap')}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  ${box("s09-c1", 486, 695, 815, 733, 6, 14)}
  ${box("s09-c2", 487, 673, 569, 687, 6, 8)}
  ${box("s09-c3", 566, 739, 658, 764, 5, 10)}
</svg>
<div class="mcap" id="s09-mc" style="left:${M.x}px;top:${M.y + m.h + 30}px">LIVE · THE REPOSITORY PANEL</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const $ = (s) => el.querySelector(s);
    const W = (w) => k.word(seg, w);
    tl.fromTo($("#s09-pw"), { scale: 1.02, transformOrigin: "70% 50%" }, { scale: 1, duration: T, ease: "none" }, S);
    tl.fromTo($("#s09-m"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.06);
    k.rise([$(".fig"), $("#s09-mc")], S + 0.15, { y: 8, dur: 0.5, stagger: 0.2 });
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.8, mainSpread: 0.2, detSpread: 0.25 });
    const step = (n, t, ring) => {
      const g = svg.querySelector(".K-" + n);
      if (!g) return;
      k.draw(Array.from(g.querySelectorAll("path,line,circle,polyline,rect,ellipse")), t, 0.55, 0.15, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.06 }, t + 0.18);
      if (ring) k.draw([$(ring)], t + 0.05, 0.5, 0, "power2.inOut");
    };
    step(1, W("address") - 0.2, "#s09-c1");
    step(2, W("pins") - 0.15, "#s09-c2");
    step(3, W("walks") - 0.15);
    k.draw([$("#s09-c3")], W("twenty") - 0.1, 0.45, 0, "power2.inOut");
    // the last two steps are the plate's own; the scene holds 1.4 s after the line to read them
    const c = W("commits");
    step(4, c + 0.25);
    step(5, c + 0.85);
  },
};
