// 12 · What insights counts (night). The live Insights page (10 Dec 2026): six tiles and posts
// by month. Insights keeps no data of its own: it adds up the records it is given
// (app/insights/page.tsx:51-79). As each word comes a ring draws round its tile and the column
// at right names what is summed, with the full number behind the rounded one (tallied from all
// 539 records in Curie on the day, FACTS.md): posts, slides, commits, files, size; on "month"
// the chart, posts by the month their research last changed.

import { mount } from "./_mount.mjs";

const CROP = { x: 318, y: 160, w: 1194, h: 610 };
const M = { x: 130, y: 236, w: 1010 };

export default {
  id: "12",
  css: `
#s12 .sums { position: absolute; left: 1210px; top: 236px; width: 600px; }
#s12 .row { display: flex; align-items: baseline; gap: 18px; height: 76px; border-bottom: 1.5px solid var(--line); }
#s12 .row .k { width: 120px; flex: none; font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); }
#s12 .row .v { font: var(--display-w) 40px/1 var(--display); color: var(--ink); }
#s12 .row .w { font: italic var(--serif-w) 24px/1.2 var(--serif); color: var(--link); }
#s12 .row .c { display: block; margin-top: 6px; font: 400 14px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--muted); font-style: normal; }
`,
  html(ctx) {
    const s = M.w / CROP.w;
    const lx = (x) => Math.round((x - CROP.x) * s), ly = (y) => Math.round((y - CROP.y) * s);
    const h = Math.round(CROP.h * s);
    const ring = (id, x0, y0, x1, y1) => `<rect pathLength="100" id="${id}" x="${lx(x0) - 6}" y="${ly(y0) - 6}" width="${lx(x1) - lx(x0) + 12}" height="${ly(y1) - ly(y0) + 12}" rx="14"/>`;
    const tiles = [["s12-t1", 329], ["s12-t3", 725], ["s12-t4", 923], ["s12-t5", 1121]];
    const extra = `<svg class="callouts" viewBox="0 0 ${M.w} ${h}" width="${M.w}" height="${h}">${tiles.map(([id, x]) => ring(id, x, 168, x + 184, 278)).join("")}${ring("s12-sl", 340, 243, 416, 263)}${ring("s12-ch", 329, 300, 1503, 762)}</svg>`;
    const m = mount(ctx, "insights@2x.png", CROP, M, { id: "s12-m", extra });
    const row = (id, k, v, w, c) => `<div class="row" id="${id}"><span class="k">${k}</span><span class="v">${v}</span><span class="w">${w}<span class="c">${c}</span></span></div>`;
    return `${ctx.fig(8, "WHAT INSIGHTS COUNTS · app/insights/page.tsx · LIVE 10 DEC 2026")}
${m.html}
<div class="sums">
${row("s12-a", "POSTS", "539", "every record", "records.length")}
${row("s12-b", "SLIDES", "3,074", "every slide of every post", "post.slides")}
${row("s12-c", "COMMITS", "9,733", "summed from each folder's git", "meta.git.commits")}
${row("s12-d", "FILES", "77,764", "summed file counts", "meta.fileCount")}
${row("s12-e", "SIZE", "11 GB", "summed bytes", "meta.bytes")}
${row("s12-f", "BY MONTH", "264", "in Nov 2026, the busiest", "occurredAt: research last changed")}
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s12-m"), { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s12-m-cam"), { scale: 1.03, transformOrigin: "0% 0%" }, { scale: 1, duration: T, ease: "none" }, S);
    const beats = [["posts", "#s12-t1", "#s12-a"], ["slides", "#s12-sl", "#s12-b"], ["commits", "#s12-t3", "#s12-c"], ["files", "#s12-t4", "#s12-d"], ["size", "#s12-t5", "#s12-e"], ["month", "#s12-ch", "#s12-f"]];
    for (const [w, ring, row] of beats) {
      const t = k.word(seg, w);
      k.draw([$(ring)], t - 0.15, 0.45, 0, "power2.inOut");
      k.rise($(row), t - 0.1, { y: 10, dur: 0.45 });
    }
  },
  sfx(ctx) {
    return ["posts", "commits", "size"].map((w) => ({ name: "tick", at: ctx.word(w), vol: 0.12 }));
  },
};
