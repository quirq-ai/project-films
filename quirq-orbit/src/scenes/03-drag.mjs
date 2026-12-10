// 03 · Drag the sky. A real drag on the live home page (10 Dec 2026, drag2.mp4): after a 9 s
// settle the mouse presses on empty sky at page (1480, 560), drags to (1030, 470) over 1.2 s
// and lets go; 2.6 s after the press it moves to (1300, 720) and rests. The ring swings with
// the drag and coasts to rest (js/scene.js:363-365, :423); the Research globe drifts under the
// resting pointer and swells to 1.08 (:435-444). The recording has no cursor, so a dot marks
// the pointer along the shot's own steps. The clip starts 0.55 s in, so the press lands on
// "Drag"; the ring around Research is drawn on "globe" and follows it (tools/track.py).

import { clip, overlay, LIVE, CALLOUT_CSS, SIDE_CSS } from "./_kit.mjs";

const M = { x: 110, y: 224, w: 1024 };
const FROM = 0.55; // media time at the scene's start
// Research's centre in drag2.mp4 (page px): x from the tracked box, y from before the hover
// lit its label (the label's glow lifts the box once it is hovered).
const RESEARCH = [[4.5, 1320, 702], [5.0, 1328, 702.5], [5.5, 1338, 703], [6.0, 1344, 703.5], [6.5, 1352, 704], [7.0, 1358, 704.5]];

export default {
  id: "03",
  css: CALLOUT_CSS("s03") + SIDE_CSS("s03") + `
#s03 #s03-n1 { top: 300px; }
#s03 #s03-n2 { top: 392px; }
#s03 #s03-n3 { top: 484px; }
`,
  html(ctx) {
    const m = clip(ctx, "drag2.mp4", M, { id: "s03-m", start: ctx.seg.start, dur: ctx.seg.dur, from: FROM });
    return `${LIVE("QUIRQ ORBIT · A DRAG")}
${m.frame}
<div class="nt" id="s03-n1"><b>DRAG</b><span>press on empty sky, drag left</span></div>
<div class="nt" id="s03-n2"><b>LET GO</b><span>the ring coasts to rest</span></div>
<div class="nt" id="s03-n3"><b>REST</b><span>the globe beneath grows 8%</span></div>`;
  },
  extra(ctx) {
    const m = clip(ctx, "drag2.mp4", M, { id: "s03-m", start: ctx.seg.start, dur: ctx.seg.dur, from: FROM });
    const p = { x: m.X(1480), y: m.Y(560) }, q = { x: m.X(1030), y: m.Y(470) }, r = { x: m.X(1300), y: m.Y(720) };
    const ang = Math.atan2(q.y - p.y, q.x - p.x);
    const head = (x, y, t, s = 13) => `M${(x - s * Math.cos(t - 0.45)).toFixed(1)} ${(y - s * Math.sin(t - 0.45)).toFixed(1)}L${x} ${y}L${(x - s * Math.cos(t + 0.45)).toFixed(1)} ${(y - s * Math.sin(t + 0.45)).toFixed(1)}`;
    const trail = `M${p.x} ${p.y}L${q.x} ${q.y}${head(q.x, q.y, ang)}`;
    const g0 = RESEARCH[0];
    const c = { x: m.X(g0[1]), y: m.Y(g0[2]) }, rr = Math.round(135 * m.s);
    // the ring's keys: scene-relative seconds, offsets from its first centre (screen px)
    const data = RESEARCH.map(([t, x, y]) => `${(t - FROM).toFixed(3)},${(m.X(x) - c.x).toFixed(1)},${(m.Y(y) - c.y).toFixed(1)}`).join(";");
    const inner = `<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <g id="s03-pr"><circle pathLength="100" class="halo" cx="${p.x}" cy="${p.y}" r="22"/><circle pathLength="100" class="thick" cx="${p.x}" cy="${p.y}" r="22"/></g>
  <g id="s03-tr"><path pathLength="100" class="halo" d="${trail}"/><path pathLength="100" class="thick" d="${trail}"/></g>
  <g id="s03-rg" data-k="${data}"><circle pathLength="100" class="halo" cx="${c.x}" cy="${c.y}" r="${rr}"/><circle pathLength="100" class="thick" cx="${c.x}" cy="${c.y}" r="${rr}"/></g>
  <circle class="dot" id="s03-dot" cx="${p.x}" cy="${p.y}" r="8" data-q="${q.x - p.x},${q.y - p.y}" data-r="${r.x - p.x},${r.y - p.y}"/>
</svg>`;
    return `${m.video}\n${overlay("s03-ov", ctx.seg.start, ctx.seg.dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    const W = (w) => k.word(seg, w);
    const F = 0.55, at = (media) => S + media - F; // a moment in the recording, in film time
    tl.fromTo([$("s03-m"), $("s03-m-vw")], { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S + 0.02);
    // the press, the drag, the let-go (the shot's own steps)
    const dot = $("s03-dot");
    const [qx, qy] = dot.dataset.q.split(",").map(Number), [rx, ry] = dot.dataset.r.split(",").map(Number);
    tl.fromTo(dot, { opacity: 0, scale: 0.4, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, transformOrigin: "50% 50%", duration: 0.25, ease: "back.out(2)" }, at(0.9));
    k.draw(Array.from($("s03-pr").querySelectorAll("circle")), at(0.95), 0.35, 0, "power2.out");
    tl.fromTo(dot, { x: 0, y: 0 }, { x: qx, y: qy, duration: 1.4, ease: "none" }, at(1.0));
    k.draw(Array.from($("s03-tr").querySelectorAll("path")), at(1.0), 1.4, 0, "none");
    tl.fromTo($("s03-pr"), { opacity: 1 }, { opacity: 0, duration: 0.4, ease: "none", immediateRender: false }, at(2.5));
    k.rise($("s03-n1"), W("Drag") - 0.05, { y: 10, dur: 0.45 });
    k.rise($("s03-n2"), W("swings") - 0.1, { y: 10, dur: 0.45 });
    // rest: the pointer moves onto a spot and waits; a globe drifts under it and swells
    tl.fromTo(dot, { x: qx, y: qy }, { x: rx, y: ry, duration: 0.35, ease: "power2.inOut", immediateRender: false }, at(3.6));
    tl.fromTo($("s03-tr"), { opacity: 1 }, { opacity: 0.3, duration: 0.5, ease: "none", immediateRender: false }, at(3.5));
    const g = $("s03-rg");
    const key = g.dataset.k.split(";").map((s) => s.split(",").map(Number));
    for (let i = 0; i < key.length - 1; i++) {
      const [t, x, y] = key[i], [t2, x2, y2] = key[i + 1];
      tl.fromTo(g, { x, y }, { x: x2, y: y2, duration: t2 - t, ease: "none", immediateRender: i === 0 }, S + t);
    }
    k.draw(Array.from(g.querySelectorAll("circle")), W("globe") - 0.1, 0.55, 0, "power2.out");
    k.rise($("s03-n3"), W("swells") - 0.15, { y: 10, dur: 0.45 });
  },
};
