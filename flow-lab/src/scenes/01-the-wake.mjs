// 01 · The wake (the hook). The live app, Around a cylinder at its defaults, Vorticity view,
// recorded frame by frame at 1x model time (10 Dec 2026, t* 26.07 onward): the wake behind
// the cylinder swings from side to side and sheds swirls, orange one way, blue the other.
// Callouts land on the words: inlet arrows on "stream", the cylinder on "cylinder" (diameter
// 0.21, fluid.ts:29), a double arrow on "swings" (a full swing every 1.71 t*, measured), and
// on "shedding" a ring picks up the orange swirl as it breaks away and rides it downstream
// (its path read off the clip with an orange-weighted centroid in a moving window: clip px
// (925, 445) at 5.32 s to (1255, 465) at 6.10 s, its long axis tilted about 36 degrees).

import { clip, overlay, halo, tag, CALLOUT_CSS } from "./_kit.mjs";

const M = { x: 110, y: 222, w: 1240 }, H = 645;
const s = M.w / 1404;
const X = (x) => Math.round(M.x + x * s), Y = (y) => Math.round(M.y + y * s);
const head = (x, y, t, k = 13) =>
  `M${(x - k * Math.cos(t - 0.45)).toFixed(1)} ${(y - k * Math.sin(t - 0.45)).toFixed(1)}L${x} ${y}L${(x - k * Math.cos(t + 0.45)).toFixed(1)} ${(y - k * Math.sin(t + 0.45)).toFixed(1)}`;

export default {
  id: "01",
  css: CALLOUT_CSS("s01"),
  html(ctx) {
    const m = clip(ctx, "wake-open.mp4", M, H, { id: "s01-m", start: ctx.seg.start, dur: ctx.seg.dur });
    return `<div class="fig" id="s01-fig"><span>LIVE</span><i></i><span>AROUND A CYLINDER · VORTICITY · 10 DEC 2026</span></div>
${m.frame}`;
  },
  extra(ctx) {
    const m = clip(ctx, "wake-open.mp4", M, H, { id: "s01-m", start: ctx.seg.start, dur: ctx.seg.dur });
    const arrows = [130, 365, 600].map((y, i) => {
      const yy = Y(y), x0 = X(16), x1 = X(124);
      return halo(`s01-a${i}`, "path", `d="M${x0} ${yy}L${x1} ${yy}${head(x1, yy, 0)}"`);
    });
    const cy = { x: X(417.8), y: Y(389.5), r: 86 };
    const sw = { x: X(760), y0: Y(240), y1: Y(540) };
    const p0 = { x: X(925), y: Y(445) };
    const inner = `<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <g id="s01-ga">${arrows.join("")}</g>
  ${halo("s01-c1", "circle", `cx="${cy.x}" cy="${cy.y}" r="${cy.r}"`)}
  ${halo("s01-l1", "path", `d="M${cy.x} ${cy.y - cy.r - 4}L${cy.x} ${cy.y - cy.r - 46}"`)}
  ${tag("s01-t1", cy.x, cy.y - cy.r - 60, "a cylinder, 0.21 across")}
  ${halo("s01-c2", "path", `d="M${sw.x} ${sw.y0}L${sw.x} ${sw.y1}${head(sw.x, sw.y1, Math.PI / 2)}${head(sw.x, sw.y0, -Math.PI / 2)}"`)}
  ${halo("s01-l2", "path", `d="M${sw.x} ${sw.y1 + 8}L${sw.x} ${sw.y1 + 82}"`)}
  ${tag("s01-t2", sw.x, sw.y1 + 112, "a full swing every 1.71 t*")}
  <g id="s01-g4"><g transform="translate(${p0.x} ${p0.y}) rotate(-36)">${halo("s01-c4", "ellipse", `cx="0" cy="0" rx="150" ry="68"`)}</g></g>
  <g id="s01-g5">${halo("s01-l4", "path", `d="M${X(1255) + 128} ${Y(465) - 52}L${M.x + M.w + 22} ${Y(465) - 52}"`)}</g>
</svg>
<div class="callout-label" id="s01-t4" style="left:${M.x + M.w + 34}px;top:${Y(465) - 90}px">orange and blue:<br>opposite spins</div>`;
    return `${m.video}\n${overlay("s01-ov", ctx.seg.start, ctx.seg.dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    const pair = (id) => [$(id + "-h"), $(id)];
    const drawPair = (id, at, dur, ease = "power2.inOut") => k.draw(pair(id), at, dur, 0, ease);
    tl.fromTo([$("s01-m"), $("s01-m-vw")], { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.02);
    k.rise($("s01-fig"), S + 0.1, { y: 8, dur: 0.5 });
    // "stream": three inlet arrows at the left edge
    const ts = k.word(seg, "stream") - 0.12;
    [0, 1, 2].forEach((i) => drawPair(`s01-a${i}`, ts + i * 0.1, 0.45, "power2.out"));
    tl.fromTo($("s01-ga"), { opacity: 1 }, { opacity: 0, duration: 0.4, ease: "none", immediateRender: false }, k.word(seg, "wake") + 0.4);
    // "cylinder": ring, leader, label
    const tc = k.word(seg, "cylinder") - 0.15;
    drawPair("s01-c1", tc, 0.5);
    drawPair("s01-l1", tc + 0.4, 0.25, "power2.out");
    k.rise($("s01-t1"), tc + 0.55, { y: 8, dur: 0.45 });
    // "swings": the double arrow behind it, then its period
    const tw = k.word(seg, "swings") - 0.15;
    drawPair("s01-c2", tw, 0.55);
    drawPair("s01-l2", tw + 0.45, 0.25, "power2.out");
    k.rise($("s01-t2"), tw + 0.6, { y: 8, dur: 0.45 });
    // "shedding": a ring picks up the orange swirl and rides it downstream
    // the clip runs from the scene start, so clip time = film time - S
    const sc = 1240 / 1404, g = $("s01-g4");
    const t0 = S + 5.32, t1 = S + 6.1;
    drawPair("s01-c4", t0 - 0.12, 0.32, "power2.out");
    tl.fromTo(g, { x: 0, y: 0 }, { x: (1255 - 925) * sc, y: (465 - 445) * sc, duration: t1 - t0, ease: "none" }, t0);
    drawPair("s01-l4", t1 - 0.25, 0.2, "power2.out");
    k.rise($("s01-t4"), t1 - 0.15, { y: 8, dur: 0.45 });
    tl.fromTo([g, $("s01-g5")], { opacity: 1 }, { opacity: 0, duration: 0.35, ease: "none", immediateRender: false }, t1 + 0.15);
  },
};
