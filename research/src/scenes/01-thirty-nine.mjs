// 01 · Thirty-nine. The hook: the live llm-serving topic page (research.quirq.dev, captured
// 10 Dec 2026), cropped to its second finding (llm-serving/README.md:56-60). The camera
// starts tight on the number and eases back; a ring lands on 39 on "thirty-nine", the line
// "requests wait in line." is underlined on "queue", and the finding's Source line is
// ringed on "source". TOPICS counts up to the hub's one topic.

import { mount } from "./_mount.mjs";

// The second finding with its neighbours, 1x pixels of live-topic-tall (1600 x 3400).
const CROP = { x: 200, y: 1968, w: 700, h: 360 };
const M = { x: 330, y: 214, w: 1260 };
// Text boxes measured on the live page at the capture size (FACTS.md).
const N39 = [516, 2092, 537, 2118];
const WAIT = [295, 2125, 486, 2151];
const SRC = [291, 2185, 665, 2219]; // "Source: summary/users.csv, samples.csv."

export default {
  id: "01",
  css: `
#s01 .live { position: absolute; left: 120px; top: 168px; display: flex; align-items: center; gap: 14px; font: 400 17px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); }
#s01 .live b { font-weight: 500; color: var(--link); }
#s01 .live i { display: block; width: 40px; height: 1.5px; background: var(--line); }
#s01 .dot { width: 9px; height: 9px; border-radius: 50%; background: var(--link); }
#s01 .callouts path, #s01 .callouts rect, #s01 .callouts ellipse { stroke-width: 3; }
#s01-m-cam { transform-origin: ${((N39[0] - CROP.x) * (M.w / CROP.w)).toFixed(0)}px ${((N39[1] - CROP.y) * (M.w / CROP.w)).toFixed(0)}px; }
`,
  html(ctx) {
    const s = M.w / CROP.w;
    const lx = (x) => +((x - CROP.x) * s).toFixed(1), ly = (y) => +((y - CROP.y) * s).toFixed(1);
    const w = M.w, h = Math.round(CROP.h * s);
    const svg = `<svg class="callouts" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">
  <ellipse pathLength="100" id="s01-c39" cx="${(lx(N39[0]) + lx(N39[2])) / 2}" cy="${(ly(N39[1]) + ly(N39[3])) / 2}" rx="${((N39[2] - N39[0]) * s) / 2 + 16}" ry="${((N39[3] - N39[1]) * s) / 2 + 10}"/>
  <path pathLength="100" id="s01-wait" d="M${lx(WAIT[0])} ${ly(WAIT[3]) + 5}L${lx(WAIT[2])} ${ly(WAIT[3]) + 5}"/>
  <rect pathLength="100" id="s01-src" x="${lx(SRC[0]) - 8}" y="${ly(SRC[1]) - 6}" width="${(SRC[2] - SRC[0]) * s + 16}" height="${(SRC[3] - SRC[1]) * s + 12}" rx="12"/>
</svg>`;
    const m = mount(ctx, "live-topic-tall@2x.png", CROP, M, { id: "s01-m", extra: svg });
    return `<div class="live" id="s01-live"><span class="dot"></span><b>LIVE</b><i></i><span>RESEARCH.QUIRQ.DEV/LLM-SERVING · 10 DEC 2026</span></div>
${m.html}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s01-m"), { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s01-live"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.15);
    // tight on the number, then back to the whole finding, then a slow drift
    // (the camera's origin, on the number, is set in this scene's css)
    const cam = $("#s01-m-cam");
    tl.fromTo(cam, { scale: 1.32 }, { scale: 1, duration: 2.6, ease: "power3.inOut" }, S);
    tl.fromTo(cam, { scale: 1 }, { scale: 1.03, duration: Math.max(0.2, T - 2.6), ease: "none", immediateRender: false }, S + 2.6);
    k.draw([$("#s01-c39")], k.word(seg, "thirty-nine") - 0.05, 0.7, 0, "power2.inOut");
    k.draw([$("#s01-wait")], k.word(seg, "queue") - 0.15, 0.6, 0, "power2.out");
    k.draw([$("#s01-src")], k.word(seg, "source") - 0.35, 0.8, 0, "power2.inOut");
  },
  sfx(ctx) {
    const S = ctx.seg.start;
    return [
      { name: "tick", at: S + 0.5, vol: 0.18 },
      { name: "pencil", at: ctx.word("thirty-nine") - 0.05, vol: 0.2 },
      { name: "pencil", at: ctx.word("queue") - 0.15, vol: 0.16 },
      { name: "pencil", at: ctx.word("source") - 0.35, vol: 0.18 },
    ];
  },
};
