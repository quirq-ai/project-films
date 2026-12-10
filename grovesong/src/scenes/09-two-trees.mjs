// 09 · Two trees (night). Bell Hollow, live (trees.mp4, 10 Dec 2026, interface hidden): the
// walker stands between a tall tree and a short one. Its first frame holds while the line
// begins; the clip plays from "tall": a click on tree 5 (height 18.76) lights it and its label,
// B2, and the app plays it; then tree 45 (height 11.84), A6. Under each click, the app's own
// note (tools/notes.mjs, group "trees"). A numbered ring lands on each tree as it sounds;
// heights and notes are from tools/facts.mjs. The HUD counts them: 4, 5.

import { clip, overlay, CALLOUT_CSS } from "./_kit.mjs";
import { CLIP } from "./_clips.mjs";

const C = CLIP.trees;
const CROP = { x: 0, y: 40, w: 1280, h: 720 };
const M = { x: 110, y: 222, w: 1150 };
// the clicks (tools/out/trees.json) and the notes they played (tools/out/notes.json), clip time
const HITS = [
  { x: 737.4, y: 305.8, t: 0.768, note: "B2", hz: "123 HZ", tree: 5, h: "18.76", say: "the tall one, low" },
  { x: 955.3, y: 512.2, t: 2.648, note: "A6", hz: "1760 HZ", tree: 45, h: "11.84", say: "the short one, high" },
];

const parts = (ctx) => clip(ctx, C.file, CROP, M, { id: "s09-m", start: ctx.seg.start + C.delay, dur: ctx.seg.dur - C.delay, mediaStart: C.ms, poster: "trees-first.png" });

export default {
  id: "09",
  css: CALLOUT_CSS("s09") + `
#s09-ov .bd circle { fill: rgba(5, 6, 12, 0.6); stroke: #a9c2ff; stroke-width: 2; }
#s09-ov .bd text { fill: #dce6ff; font: 600 17px "JetBrains Mono", monospace; }
#s09 .side { position: absolute; left: 1322px; top: 300px; width: 490px; }
#s09 .kick { font: 400 16px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); margin-bottom: 40px; white-space: nowrap; }
#s09 .li { margin-bottom: 44px; }
#s09 .li .top { display: flex; align-items: baseline; gap: 16px; white-space: nowrap; }
#s09 .li b { font: 600 19px/1 "JetBrains Mono", monospace; color: var(--link); width: 22px; }
#s09 .li .n { font: var(--display-w) 64px/1 var(--display); color: var(--ink); }
#s09 .li .v { font: italic var(--serif-w) 30px/1 var(--serif); color: var(--ink2); }
#s09 .li .r { margin: 12px 0 0 38px; font: 400 15px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--muted); white-space: nowrap; }
`,
  html(ctx) {
    const m = parts(ctx);
    const items = HITS.map((h, i) => `<div class="li" id="s09-i${i + 1}"><div class="top"><b>${i + 1}</b><span class="n">${h.note}</span><span class="v">${h.say}</span></div><div class="r">TREE ${h.tree} · HEIGHT ${h.h} · ${h.hz}</div></div>`).join("\n");
    return `${ctx.fig(ctx.seg.fig, "TWO TREES · LIVE, 10 DEC 2026")}
${m.frame}
<div class="side"><div class="kick" id="s09-kick">BELL HOLLOW · BELLS</div>
${items}</div>`;
  },
  extra(ctx) {
    const m = parts(ctx);
    const badge = (id, n, x, y) => `<g class="bd" id="${id}"><circle cx="${x}" cy="${y}" r="15"/><text x="${x}" y="${y + 6}" text-anchor="middle">${n}</text></g>`;
    const rings = HITS.map((h, i) => {
      const x = m.X(h.x), y = m.Y(h.y);
      return `<circle pathLength="100" class="cl" id="s09-c${i + 1}" cx="${x}" cy="${y}" r="32"/>${badge(`s09-b${i + 1}`, i + 1, x - 30, y + 34)}`;
    }).join("\n");
    const inner = `<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">${rings}</svg>`;
    return `${m.video}\n${overlay("s09-ov", ctx.seg.start, ctx.seg.dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo($("s09-m"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.02);
    k.fade(el.querySelector(".fig"), S + 0.3, 0.5);
    k.fade($("s09-kick"), k.word(seg, "bell") - 0.1, 0.5);
    // the video starts 2.732 s in, from clip time 0; the notes sound at clip 0.768 and 2.648
    const AT = [0.768, 2.648].map((t) => S + 2.732 + t);
    AT.forEach((t, i) => {
      const n = i + 1;
      k.draw([$(`s09-c${n}`)], t - 0.02, 0.4, 0, "power2.out");
      tl.fromTo($(`s09-b${n}`), { opacity: 0, scale: 0.6, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, transformOrigin: "50% 50%", duration: 0.3, ease: "back.out(2)" }, t + 0.15);
      k.rise($(`s09-i${n}`), t + 0.05, { y: 12, dur: 0.45 });
      k.counter(t + 0.1, "TREES HEARD", 3 + n, 0.3);
    });
  },
  sfx(ctx) {
    // the file's first note sits 0.02 s in and sounds at clip time 0.768
    return [{ name: "grove-trees", at: ctx.seg.start + C.delay + (0.768 - C.ms) - 0.02, vol: 0.5, track: 16 }];
  },
};
