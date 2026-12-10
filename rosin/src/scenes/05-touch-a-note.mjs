// 05 · Touch a note (paper). The live app (chart.mp4, 10 Dec 2026): B on the A string is
// touched in the fingering chart and held. Three crops of the one recording: the violin's neck
// (the A string lights, the finger badge lands at the first-finger stop, the bow moves), the
// now panel (B4, "A string · 1st finger", "1st position · 11% of the way to the bridge") and
// the chart's four rows (the chart's header row is left out). The clip starts a hundredth of a
// second before the touch. The sound is the app's own (tools/sound.mjs, group "chart").
// Callouts: the B cell on "chart", the lit string on "A string lights", the badge on "first
// finger", the panel's "11% of the way to the bridge" on "eleven percent".

import { clip, overlay, CALLOUT_CSS } from "./_kit.mjs";
import { CLIP, cueAt, heard } from "./_clips.mjs";

const C = CLIP.chart;
const VIOLIN = { crop: { x: 190, y: 200, w: 1340, h: 300 }, m: { x: 110, y: 214, w: 1700 } };
const PANEL = { crop: { x: 215, y: 705, w: 345, h: 175 }, m: { x: 144, y: 630, w: 430 } };
const CHART = { crop: { x: 565, y: 726, w: 820, h: 154 }, m: { x: 614, y: 630, w: 1161 } };
const BADGE = { x: 480.66, y: 339.36 };
const CELL = { x: 702.6, y: 782 }; // B on the A row: column 2 of 18 across x 594 to 1376
const A_STRING = { x: 760, y: 336 };
const OFF = 8.084; // the B4 is let go at 8.084 s of the recording (tools/out/session4.json)

const mounts = (ctx) => {
  const o = { start: ctx.seg.start + C.delay, dur: ctx.seg.dur - C.delay, mediaStart: C.ms };
  return {
    v: clip(ctx, C.file, VIOLIN.crop, VIOLIN.m, { id: "s05-v", ...o }),
    p: clip(ctx, C.file, PANEL.crop, PANEL.m, { id: "s05-p", ...o }),
    c: clip(ctx, C.file, CHART.crop, CHART.m, { id: "s05-c", ...o }),
  };
};

export default {
  id: "05",
  css: CALLOUT_CSS("s05"),
  html(ctx) {
    const { v, p, c } = mounts(ctx);
    const notes = heard(ctx.segs).filter((n) => n.t >= ctx.seg.start && n.t < ctx.seg.start + ctx.seg.dur).map((n) => n.t);
    return `${ctx.fig(ctx.seg.fig, "TOUCH A NOTE · LIVE, 10 DEC 2026")}
${v.frame}
${p.frame}
${c.frame}
<div id="s05-data" data-notes="${JSON.stringify(notes)}" data-off="${(ctx.seg.start + C.delay + (OFF - C.ms)).toFixed(3)}" hidden></div>`;
  },
  extra(ctx) {
    const { v, p, c } = mounts(ctx);
    const cell = { x: c.X(CELL.x), y: c.Y(CELL.y) };
    const b = { x: v.X(BADGE.x), y: v.Y(BADGE.y) };
    const a = { x: v.X(A_STRING.x), y: v.Y(A_STRING.y) };
    const bx0 = p.X(365), bx1 = p.X(533), by0 = p.Y(805), by1 = p.Y(839);
    const cw = 44 * c.s, ch = 36 * c.s;
    const inner = `<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
<rect pathLength="100" class="cl" id="s05-cell" x="${(cell.x - cw / 2 - 6).toFixed(1)}" y="${(cell.y - ch / 2 - 6).toFixed(1)}" width="${(cw + 12).toFixed(1)}" height="${(ch + 12).toFixed(1)}" rx="12"/>
<path pathLength="100" class="cl" id="s05-al" d="M${a.x + 70},${a.y + 120} L${a.x + 8},${a.y + 14}"/>
<circle pathLength="100" class="cl" id="s05-ring" cx="${b.x}" cy="${b.y}" r="28"/>
<path pathLength="100" class="cl" id="s05-bl" d="M${b.x + 40},${b.y - 90} L${b.x + 14},${b.y - 34}"/>
<rect pathLength="100" class="cl" id="s05-u" x="${bx0}" y="${by0}" width="${bx1 - bx0}" height="${by1 - by0}" rx="8"/>
</svg>
<div class="callout-label on-app" id="s05-at" style="left:${a.x + 40}px;top:${a.y + 122}px">the A string lights</div>
<div class="callout-label on-app" id="s05-bt" style="left:${b.x + 24}px;top:${b.y - 132}px">first finger</div>`;
    return `${v.video}\n${p.video}\n${c.video}\n${overlay("s05-ov", ctx.seg.start, ctx.seg.dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    k.fade(el.querySelector(".fig"), S + 0.2, 0.5);
    tl.fromTo([$("s05-v"), $("s05-v-vw")], { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "power2.out" }, S);
    tl.fromTo([$("s05-p"), $("s05-p-vw"), $("s05-c"), $("s05-c-vw")], { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" }, S + 0.1);
    const notes = JSON.parse(el.querySelector("#s05-data").dataset.notes);
    notes.forEach((t, i) => k.counter(t, seg.counter[0], seg.counter[1] + i + 1, 0.3));
    k.draw([$("s05-cell")], k.word(seg, "chart") - 0.15, 0.5, 0, "power2.out");
    const a = k.word(seg, "lights");
    k.draw([$("s05-al")], a - 0.5, 0.35, 0, "power2.out");
    k.rise($("s05-at"), a - 0.4, { y: 10, dur: 0.45 });
    const f = k.word(seg, "first");
    k.draw([$("s05-ring")], f - 0.1, 0.45, 0, "power2.out");
    k.draw([$("s05-bl")], f + 0.05, 0.3, 0, "power2.out");
    k.rise($("s05-bt"), f + 0.1, { y: 10, dur: 0.45 });
    k.draw([$("s05-u")], k.word(seg, "eleven") - 0.15, 0.6, 0, "power2.out");
    // the note is let go just before the cut: its callouts go with it
    const off = +el.querySelector("#s05-data").dataset.off;
    tl.fromTo(["s05-cell", "s05-al", "s05-at", "s05-ring", "s05-bl", "s05-bt", "s05-u"].map($), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, off);
  },
  sfx(ctx) {
    return [{ name: "rosin-chart", at: cueAt(ctx.segs, "chart"), vol: 0.24, track: 15 }];
  },
};
