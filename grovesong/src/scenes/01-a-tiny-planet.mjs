// 01 · A tiny planet. The live planet from above (hook.mp4, recorded on 10 Dec 2026 with the
// interface hidden): three clicks on three trees, and the app's own notes for them (rendered
// from its Web Audio code, tools/notes.mjs: A2 kalimba, D4 handpan, D5 glass) under each
// click. A numbered ring lands on each tree as it sounds, from the click points in the capture
// log; the margin keeps the list, and the HUD counts the trees heard, 1 to 3.

import { clip, overlay, CALLOUT_CSS } from "./_kit.mjs";
import { CLIP } from "./_clips.mjs";

const C = CLIP.hook;
const CROP = { x: 150, y: 0, w: 1060, h: 800 };
const M = { x: 130, y: 162, w: 941 };
// the clicks (tools/out/session.json, recording "hook"): clip time, page point, note
const HITS = [
  { t: 0.799, x: 840, y: 598.2, note: "A2", voice: "kalimba", region: "Kalimba Copse" },
  { t: 2.411, x: 443.7, y: 462.3, note: "D4", voice: "handpan", region: "Handpan Heath" },
  { t: 4.105, x: 995.9, y: 391.9, note: "D5", voice: "glass", region: "Glass Glade" },
];

const parts = (ctx) => clip(ctx, C.file, CROP, M, { id: "s01-m", start: ctx.seg.start + C.delay, dur: ctx.seg.dur - C.delay, mediaStart: C.ms });

export default {
  id: "01",
  css: CALLOUT_CSS("s01") + `
#s01-ov .bd circle { fill: rgba(5, 6, 12, 0.6); stroke: #a9c2ff; stroke-width: 2; }
#s01-ov .bd text { fill: #dce6ff; font: 600 17px "JetBrains Mono", monospace; }
#s01 .side { position: absolute; left: 1140px; top: 300px; width: 660px; }
#s01 .kick { font: 400 17px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); margin-bottom: 34px; white-space: nowrap; }
#s01 .li { display: flex; align-items: baseline; gap: 18px; height: 86px; white-space: nowrap; }
#s01 .li b { font: 600 19px/1 "JetBrains Mono", monospace; color: var(--link); width: 22px; }
#s01 .li .n { font: var(--display-w) 58px/1 var(--display); color: var(--ink); width: 96px; }
#s01 .li .v { font: italic var(--serif-w) 32px/1 var(--serif); color: var(--ink2); }
#s01 .li .r { font: 400 16px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--muted); margin-left: 4px; }
`,
  html(ctx) {
    const m = parts(ctx);
    const items = HITS.map((h, i) => `<div class="li" id="s01-i${i + 1}"><b>${i + 1}</b><span class="n">${h.note}</span><span class="v">${h.voice}</span><span class="r">${h.region.toUpperCase()}</span></div>`).join("\n");
    return `${m.frame}
<div class="side"><div class="kick" id="s01-kick">THREE CLICKS · LIVE, 10 DEC 2026</div>
${items}</div>`;
  },
  extra(ctx) {
    const m = parts(ctx);
    const badge = (id, n, x, y) => `<g class="bd" id="${id}"><circle cx="${x}" cy="${y}" r="15"/><text x="${x}" y="${y + 6}" text-anchor="middle">${n}</text></g>`;
    const rings = HITS.map((h, i) => {
      const x = m.X(h.x), y = m.Y(h.y);
      return `<circle pathLength="100" class="cl" id="s01-c${i + 1}" cx="${x}" cy="${y}" r="34"/>${badge(`s01-b${i + 1}`, i + 1, x + 30, y - 32)}`;
    }).join("\n");
    const inner = `<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">${rings}</svg>`;
    return `${m.video}\n${overlay("s01-ov", ctx.seg.start, ctx.seg.dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo([$("s01-m"), $("s01-m-vw")], { opacity: 0, scale: 1.02 }, { opacity: 1, scale: 1, duration: 0.7, ease: "power2.out" }, S + 0.02);
    k.fade($("s01-kick"), S + 0.35, 0.5);
    // the clicks, in clip time; the video starts at S + delay from clip time ms
    const AT = [0.799, 2.411, 4.105].map((t) => S + 0 + (t - 0));
    AT.forEach((t, i) => {
      const n = i + 1;
      k.draw([$(`s01-c${n}`)], t - 0.02, 0.4, 0, "power2.out");
      tl.fromTo($(`s01-b${n}`), { opacity: 0, scale: 0.6, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, transformOrigin: "50% 50%", duration: 0.3, ease: "back.out(2)" }, t + 0.15);
      k.rise($(`s01-i${n}`), t + 0.1, { y: 12, dur: 0.45 });
      k.counter(t + 0.11, "TREES HEARD", n, 0.3);
    });
  },
  sfx(ctx) {
    // the app's own notes for the three clicks (tools/out/notes.json, group "hook"): the file's
    // first note sits 0.02 s in and sounds at clip time 0.906
    return [{ name: "grove-hook", at: ctx.seg.start + C.delay + (0.906 - C.ms) - 0.02, vol: 0.42, track: 15 }];
  },
};
