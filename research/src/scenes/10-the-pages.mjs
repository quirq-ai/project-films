// 10 · The pages (night). Two live outputs of the topic (10 Dec 2026). First the report, in
// the reading layout present gives it ("laid out like a journal article",
// packages/present/lib/reading.js:1): its contents are ringed on "journal" and the last
// entry, Sources, on "sources" (closing sections such as Sources are set as back matter,
// reading.js:68-70). On "app" the report steps back and the topic's app comes forward:
// its run count is ringed on "run" and the top of its leaderboard on "leaderboard".

import { mount } from "./_mount.mjs";

const RC = { x: 200, y: 360, w: 1200, h: 420 };
const RM = { x: 260, y: 214, w: 1400 };
const AC = { x: 220, y: 168, w: 1160, h: 524 };
const AM = { x: 600, y: 316, w: 1120 };
// Boxes measured on the live pages (1x, FACTS.md).
const TOC = [1152, 379, 1376, 763];
const TOC_SOURCES = [1152, 735, 1262, 763];
const RUNS = [520, 182, 795, 254]; // the "10 runs" tile
const TOP = [229, 512, 1371, 579]; // rank 1 row

export default {
  id: "10",
  css: `
#s10 .mount { box-shadow: 0 2px 6px rgba(0,0,0,.18), 0 40px 80px -30px rgba(0,0,0,.6); }
#s10 .callout-label { font-size: 30px; }
`,
  html(ctx) {
    const r = mount(ctx, "live-report-tall@2x.png", RC, RM, { id: "s10-r" });
    const a = mount(ctx, "live-app@2x.png", AC, AM, { id: "s10-a" });
    const box = (m, id, [x0, y0, x1, y1], p = 8, cls = "") => `<rect pathLength="100" class="${cls}" id="${id}" x="${m.X(x0) - p}" y="${m.Y(y0) - p}" width="${Math.round((x1 - x0) * m.s) + 2 * p}" height="${Math.round((y1 - y0) * m.s) + 2 * p}" rx="12"/>`;
    return `${ctx.fig(6, "THE PAGES · LIVE, 10 DEC 2026")}
<div class="rig" id="s10-rr" style="position:absolute;inset:0">
${r.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  ${box(r, "s10-c1", TOC, 12)}
  ${box(r, "s10-c2", TOC_SOURCES, 6)}
</svg>
<div class="callout-label" id="s10-t1" style="left:${r.X(TOC[0]) - 12}px;top:${r.Y(RC.y + RC.h) + 30}px">the back matter: Sources</div>
</div>
<div class="rig" id="s10-ar" style="position:absolute;inset:0">
${a.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  ${box(a, "s10-c3", RUNS, 6)}
  ${box(a, "s10-c4", TOP, 6)}
</svg>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s10-r"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s10-rr"), { scale: 1, transformOrigin: "50% 40%" }, { scale: 1.02, duration: 3.6, ease: "none" }, S);
    k.draw([$("#s10-c1")], k.word(seg, "journal") - 0.2, 0.7, 0, "power2.inOut");
    const src = k.word(seg, "sources");
    k.draw([$("#s10-c2")], src - 0.1, 0.5, 0, "power2.inOut");
    k.rise($("#s10-t1"), src + 0.2, { y: 10, dur: 0.5 });
    // the report steps back; the app comes forward
    const app = k.word(seg, "app");
    tl.to($("#s10-rr"), { scale: 0.8, x: -150, y: -60, opacity: 0.28, duration: 0.8, ease: "power3.inOut" }, app - 0.45);
    tl.fromTo($("#s10-ar"), { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, app - 0.35);
    tl.fromTo($("#s10-a-cam"), { scale: 1 }, { scale: 1.025, duration: Math.max(0.3, S + T - app), ease: "none" }, app);
    k.draw([$("#s10-c3")], k.word(seg, "run") - 0.15, 0.55, 0, "power2.inOut");
    k.draw([$("#s10-c4")], k.word(seg, "leaderboard") - 0.1, 0.7, 0, "power2.inOut");
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("journal") - 0.2, vol: 0.14 },
      { name: "pencil", at: ctx.word("sources") - 0.1, vol: 0.14 },
      { name: "page", at: ctx.word("app") - 0.45, vol: 0.22 },
      { name: "tick", at: ctx.word("run") - 0.15, vol: 0.18 },
      { name: "pencil", at: ctx.word("leaderboard") - 0.1, vol: 0.16 },
    ];
  },
};
