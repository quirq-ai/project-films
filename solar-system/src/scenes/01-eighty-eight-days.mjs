// 01 · Eighty-eight days (the hook). The live app's own view, recorded frame by frame on
// 10 Dec 2026 with time at 31.6 days a second (the slider at 10^1.5): Mercury laps the Sun
// in under 3 seconds while Saturn creeps. On "Mercury" a ring picks Mercury up and follows
// it (its label positions, logged per frame); its lap time lands on "eighty-eight". On
// "Saturn" a second ring takes Saturn; its lap time lands on "twenty-nine". The HUD counts the
// app's own clock, days since J2000.0, frame by frame (31.6228 / 30 days a frame).

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { clip, overlay, CALLOUT_CSS } from "./_kit.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const M = { x: 110, y: 214, w: 1300 }, H = 650;
// the clip is page x 310 to 1510, y 200 to 800 of the 1600x1000 capture
const K = 1300 / 1200, X = (x) => M.x + (x - 310) * K, Y = (y) => M.y + (y - 200) * K;
const LOG = fs.readFileSync(path.join(root, "assets/captures/orbits-frames.txt"), "utf8").trim().split("\n").map((l) => JSON.parse(l.split("\t")[2]));
// ring centres: a little below each label, between the label and the body under it
const track = (name, dx, dy, n) => LOG.slice(0, n).map((p) => `${(X(p[name][0] + dx)).toFixed(1)},${(Y(p[name][1] + dy)).toFixed(1)}`).join(";");

export default {
  id: "01",
  css: CALLOUT_CSS("s01") + `
#s01-ov .bd circle { fill: rgba(5, 6, 12, 0.55); stroke: #a9c2ff; stroke-width: 2; }
#s01-ov .bd text { fill: #c8d7ff; font: 600 17px "JetBrains Mono", monospace; }
#s01-ov .li { position: absolute; left: ${M.x + M.w + 34}px; display: flex; gap: 14px; align-items: baseline; white-space: nowrap; }
#s01-ov .li b { font: 600 18px/1 "JetBrains Mono", monospace; color: var(--link); }
#s01-ov .li span { font: italic var(--serif-w) 29px/1.2 var(--serif); color: var(--link); }
#s01-ov .li em { display: block; font: 400 16px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); font-style: normal; margin-bottom: 10px; }
`,
  html(ctx) {
    const m = clip(ctx, "hook.mp4", M, H, { id: "s01-m", start: ctx.seg.start, dur: ctx.seg.dur });
    return `<div class="fig" id="s01-fig"><span>LIVE, 10 DEC 2026</span><i></i><span>31.6 DAYS A SECOND</span></div>
${m.frame}`;
  },
  extra(ctx) {
    const m = clip(ctx, "hook.mp4", M, H, { id: "s01-m", start: ctx.seg.start, dur: ctx.seg.dur });
    const n = Math.ceil(ctx.seg.dur * 30) + 1;
    const badge = (id, k, x, y) => `<g class="bd" id="${id}"><circle cx="${x}" cy="${y}" r="15"/><text x="${x}" y="${y + 6}" text-anchor="middle">${k}</text></g>`;
    const inner = `<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <g id="s01-g1" data-trk="${track("Mercury", 0, 12, n)}"><ellipse pathLength="100" class="cl" id="s01-c1" cx="0" cy="0" rx="52" ry="36"/>${badge("s01-b1", 1, 46, -32)}</g>
  <g id="s01-g2" data-trk="${track("Saturn", -6, 34, n)}"><ellipse pathLength="100" class="cl" id="s01-c2" cx="0" cy="0" rx="96" ry="62"/>${badge("s01-b2", 2, 84, -52)}</g>
</svg>
<div class="li" id="s01-i1" style="top:300px"><b>1</b><span><em>MERCURY</em>88 days a lap</span></div>
<div class="li" id="s01-i2" style="top:430px"><b>2</b><span><em>SATURN</em>29.5 years a lap</span></div>`;
    return `${m.video}\n${overlay("s01-ov", ctx.seg.start, ctx.seg.dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo([$("s01-m"), $("s01-m-vw")], { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.02);
    k.rise($("s01-fig"), S + 0.1, { y: 8, dur: 0.5 });
    // the rings ride on their bodies: one position per video frame, two frames a tween
    const follow = (g) => {
      const p = g.dataset.trk.split(";").map((s) => s.split(",").map(Number));
      tl.fromTo(g, { x: p[0][0], y: p[0][1] }, { x: p[0][0], y: p[0][1], duration: 0.01, ease: "none" }, S);
      for (let i = 2; i < p.length; i += 2) {
        tl.fromTo(g, { x: p[i - 2][0], y: p[i - 2][1] }, { x: p[i][0], y: p[i][1], duration: 2 / 30, ease: "none", immediateRender: false }, S + (i - 2) / 30);
      }
    };
    follow($("s01-g1"));
    follow($("s01-g2"));
    // Mercury on its name; the lap time on "eighty-eight"; the ring lets go as Saturn comes in
    const t1 = k.word(seg, "Mercury") - 0.12, t2 = k.word(seg, "eighty-eight") - 0.1;
    k.draw([$("s01-c1")], t1, 0.5, 0, "power2.inOut");
    tl.fromTo($("s01-b1"), { opacity: 0, scale: 0.6, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, transformOrigin: "50% 50%", duration: 0.3, ease: "back.out(2)" }, t1 + 0.3);
    k.rise($("s01-i1"), t2, { y: 10, dur: 0.5 });
    const t3 = k.word(seg, "Saturn") - 0.12, t4 = k.word(seg, "twenty-nine") - 0.1;
    tl.fromTo([$("s01-c1"), $("s01-b1")], { opacity: 1 }, { opacity: 0, duration: 0.4, ease: "none", immediateRender: false }, t3 - 0.1);
    k.draw([$("s01-c2")], t3, 0.55, 0, "power2.inOut");
    tl.fromTo($("s01-b2"), { opacity: 0, scale: 0.6, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, transformOrigin: "50% 50%", duration: 0.3, ease: "back.out(2)" }, t3 + 0.3);
    k.rise($("s01-i2"), t4, { y: 10, dur: 0.5 });
    // the app's clock, days since J2000.0: frame 0 read Dec 12, 2026 07:00 UTC (t = 9841.79),
    // then 31.6228 / 30 days a frame
    const tAt = (f) => Math.floor(9841.79 + (f * 31.6228) / 30);
    k.counter(S, "DAYS SINCE J2000", tAt(36), 1.2);
    for (let f = 39; f <= Math.floor(T * 30); f += 3) k.counter(S + (f - 3) / 30, "DAYS SINCE J2000", tAt(f), 0.1);
  },
};
