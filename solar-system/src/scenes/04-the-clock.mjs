// 04 · The clock. The live app at 1000x625, recorded frame by frame (10 Dec 2026): it opens
// on the current moment, Dec 10, 2026 04:27 UTC, running at 2 days a second. On "slider" the
// thumb is dragged to its left end (0.2 hrs / sec: 10^-2 days, 14.4 minutes, page.tsx:66 to
// :68, :178 to :186), held there on "minutes", then flung to its right end (0.99 yrs / sec:
// 10^2.56 = 363 days) on "almost a year". Numbered callouts land on the words; the list under
// the mount keeps them. The HUD follows the app's own readout, days since J2000.0.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { clip, overlay, CALLOUT_CSS } from "./_kit.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const M = { x: 110, y: 208, w: 1700 }, H = 612;
// page px (1000x625 viewport) to screen: the clip shows page x 0 to 1000, y 0 to 360
const X = (x) => Math.round(M.x + x * 1.7), Y = (y) => Math.round(M.y + y * 1.7);
// the app's clock per frame, from its own readout (it refreshes every few frames)
const J2000 = Date.UTC(2000, 0, 1, 12);
const CLOCK = fs.readFileSync(path.join(root, "assets/captures/speed-frames.txt"), "utf8").trim().split("\n").map((l) => {
  const [f, ro] = l.split("\t");
  const m = ro.match(/^(\w+ \d+, \d+) (\d+):(\d+) UTC$/);
  return [+f, Math.floor((Date.parse(`${m[1]} ${m[2]}:${m[3]} UTC`) - J2000) / 86400000)];
});

export default {
  id: "04",
  css: CALLOUT_CSS("s04") + `
#s04-ov .bd circle { fill: rgba(5, 6, 12, 0.6); stroke: #a9c2ff; stroke-width: 2; }
#s04-ov .bd text { fill: #c8d7ff; font: 600 17px "JetBrains Mono", monospace; }
#s04-ov .li { position: absolute; top: 848px; display: flex; gap: 12px; align-items: baseline; white-space: nowrap; }
#s04-ov .li b { font: 600 18px/1 "JetBrains Mono", monospace; color: var(--link); }
#s04-ov .li span { font: italic var(--serif-w) 29px/1.2 var(--serif); color: var(--link); }
`,
  html(ctx) {
    const m = clip(ctx, "speed-crop.mp4", M, H, { id: "s04-m", start: ctx.seg.start, dur: ctx.seg.dur });
    const ctr = CLOCK.filter(([f]) => f % 6 === 0).map(([f, v]) => `${f}:${v}`).join(";");
    return `${ctx.fig(1, "THE CLOCK · LIVE, 10 DEC 2026")}
<div id="s04-ctr" data-ctr="${ctr}" style="display:none"></div>
${m.frame}`;
  },
  extra(ctx) {
    const m = clip(ctx, "speed-crop.mp4", M, H, { id: "s04-m", start: ctx.seg.start, dur: ctx.seg.dur });
    // the date readout, page (33, 105) to (287, 165); the speed value, page (180, 219) to (291, 238);
    // the slider track, page (30, 240) to (290, 256)
    const rd = { x: X(33) - 4, y: Y(105) - 4, w: X(287) - X(33) + 8, h: Y(165) - Y(105) + 8 };
    const sv = { x: X(180), y: Y(218), w: X(292) - X(180), h: Y(239) - Y(218) };
    const sl = { x: X(28), y: Y(239), w: X(292) - X(28), h: Y(257) - Y(239) };
    const badge = (id, n, x, y) => `<g class="bd" id="${id}"><circle cx="${x}" cy="${y}" r="15"/><text x="${x}" y="${y + 6}" text-anchor="middle">${n}</text></g>`;
    const items = [["the clock opens on now, in UTC", 110], ["slowest: 14 minutes a second", 640], ["fastest: 363 days a second", 1170]];
    const inner = `<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" class="cl" id="s04-c1" x="${rd.x}" y="${rd.y}" width="${rd.w}" height="${rd.h}" rx="16"/>
  ${badge("s04-b1", 1, rd.x + rd.w + 2, rd.y + 4)}
  <rect pathLength="100" class="cl" id="s04-c2" x="${sl.x}" y="${sl.y}" width="${sl.w}" height="${sl.h}" rx="${sl.h / 2}"/>
  <rect pathLength="100" class="cl" id="s04-c3" x="${sv.x}" y="${sv.y}" width="${sv.w}" height="${sv.h}" rx="8"/>
  <rect pathLength="100" class="cl" id="s04-c4" x="${sv.x}" y="${sv.y}" width="${sv.w}" height="${sv.h}" rx="8"/>
  ${badge("s04-b2", 2, sv.x + sv.w + 22, sv.y + sv.h / 2)}
  ${badge("s04-b3", 3, sv.x + sv.w + 22, sv.y + sv.h / 2)}
</svg>
${items.map(([t, x], i) => `<div class="li" id="s04-i${i + 1}" style="left:${x}px"><b>${i + 1}</b><span>${t}</span></div>`).join("\n")}`;
    return `${m.video}\n${overlay("s04-ov", ctx.seg.start, ctx.seg.dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo([$("s04-m"), $("s04-m-vw")], { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.02);
    const pop = (id, t) => tl.fromTo($(id), { opacity: 0, scale: 0.6, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, transformOrigin: "50% 50%", duration: 0.3, ease: "back.out(2)" }, t);
    // 1 · today: the readout
    const t1 = k.word(seg, "today,") - 0.15;
    k.draw([$("s04-c1")], t1, 0.55, 0, "power2.inOut");
    pop("s04-b1", t1 + 0.35);
    k.rise($("s04-i1"), t1 + 0.3, { y: 10, dur: 0.45 });
    // the slider, as the thumb is taken (frame 72)
    const t2 = k.word(seg, "slider") - 0.15;
    k.draw([$("s04-c2")], t2, 0.5, 0, "power2.inOut");
    // 2 · minutes: the speed reads 0.2 hrs / sec (frames 106 to 131): ring it on "from"
    const t3 = k.word(seg, "from") - 0.15;
    k.draw([$("s04-c3")], t3, 0.4, 0, "power2.out");
    pop("s04-b2", t3 + 0.2);
    k.rise($("s04-i2"), t3 + 0.15, { y: 10, dur: 0.45 });
    // 3 · almost a year: 0.99 yrs / sec from frame 146
    const t4 = k.word(seg, "year") - 0.05;
    tl.fromTo([$("s04-b2"), $("s04-c3")], { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, t4 - 0.1);
    k.draw([$("s04-c4")], t4 - 0.05, 0.35, 0, "power2.out");
    pop("s04-b3", t4 + 0.05);
    k.rise($("s04-i3"), t4, { y: 10, dur: 0.45 });
    // the HUD: the app's clock, read off its own date readout every 6 frames
    const pts = $("s04-ctr").dataset.ctr.split(";").map((p) => p.split(":").map(Number));
    k.counter(S, "DAYS SINCE J2000", pts[0][1], 0.6);
    for (const [f, v] of pts.slice(1)) if (f / 30 < T - 0.2) k.counter(S + f / 30, "DAYS SINCE J2000", v, 0.2);
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("year") - 0.05, vol: 0.2 }];
  },
};
