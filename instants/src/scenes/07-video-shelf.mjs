// 07 · The video shelf. The live Videos page (10 Dec 2026) as the app draws it: posters only,
// nothing plays (components/video/video-grid.tsx:47-57 loads no video until hover, and the film
// never hovers). On "167" the page's own line is underlined ("167 videos, about 111 min in
// all."); on "short" rings draw round the first row's running times; on "Claude" the note at
// right says how they are made (README.md:54: an unattended local claude agent running the
// HyperFrames skill, writing the mp4 and poster into the store).

import { mount } from "./_mount.mjs";

const CROP = { x: 318, y: 30, w: 1194, h: 685 };
const M = { x: 130, y: 206, w: 1150 };

export default {
  id: "07",
  css: `
#s07 .note { position: absolute; left: 1340px; top: 300px; width: 460px; }
#s07 .note .l { font: italic var(--serif-w) 31px/1.3 var(--serif); color: var(--link); }
#s07 .note .m { margin-top: 20px; font: 400 15px/1.6 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--muted); }
#s07 .note2 { position: absolute; left: 1340px; top: 600px; width: 460px; font: 400 15px/1.6 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--muted); }
`,
  html(ctx) {
    const s = M.w / CROP.w;
    const lx = (x) => Math.round((x - CROP.x) * s), ly = (y) => Math.round((y - CROP.y) * s);
    const h = Math.round(CROP.h * s);
    const ring = (cls, x0, y0, x1, y1) => `<rect pathLength="100" class="${cls}" x="${lx(x0) - 8}" y="${ly(y0) - 7}" width="${lx(x1) - lx(x0) + 16}" height="${ly(y1) - ly(y0) + 14}" rx="10"/>`;
    const extra = `<svg class="callouts" viewBox="0 0 ${M.w} ${h}" width="${M.w}" height="${h}"><path pathLength="100" id="s07-u" d="M${lx(328)} ${ly(124)}L${lx(612)} ${ly(124)}"/>${[346, 644, 942, 1240].map((x) => ring("s07-t", x, 618, x + 43, 633)).join("")}</svg>`;
    const m = mount(ctx, "videos@2x.png", CROP, M, { id: "s07-m", extra });
    return `${ctx.fig(4, "THE VIDEO SHELF · LIVE 10 DEC 2026 · POSTERS ONLY")}
${m.html}
<div class="note" id="s07-n"><div class="l">made on a local machine by a claude agent running the HyperFrames skill</div><div class="m">README.MD:54</div></div>
<div class="note2" id="s07-n2">IT WRITES THE MP4 AND ITS POSTER INTO THE STORE, CURIE</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s07-m"), { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s07-m-cam"), { scale: 1.04, transformOrigin: "0% 0%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.draw([$("#s07-u")], k.word(seg, "167") - 0.05, 0.7, 0, "power2.inOut");
    k.draw(Array.from(el.querySelectorAll(".s07-t")), k.word(seg, "short") - 0.2, 0.5, 0.12, "power2.inOut");
    k.rise($("#s07-n"), k.word(seg, "claude") - 0.15, { y: 14, dur: 0.7 });
    k.rise($("#s07-n2"), k.word(seg, "local") - 0.1, { y: 12, dur: 0.6 });
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("short") - 0.2, vol: 0.12 }];
  },
};
