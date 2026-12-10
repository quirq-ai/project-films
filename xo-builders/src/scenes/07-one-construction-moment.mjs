// 07 · One construction moment. A real recording of the live app (10 Dec 2026): xo-space main
// focused, the commit card open on commit 7 of 12 (4843638 by quirq-gates, +428 / -25 in 4
// files), play pressed 0.4 s in. The replay builds commit 7, then commit 8 (e7092ba, also
// quirq-gates, +119 / -149) from 5.9 s. Callouts: on "commit" a ring on the timeline's current
// mark, which steps to mark 8 when commit 8 starts; on "worker" the card's author row; on
// "card" its added and removed lines. The HUD shows the commit being built, 7 then 8.

import { clip, overlay, badge, CALLOUT_CSS } from "./_kit.mjs";

const VID = { w: 1344, h: 840 };
const CROP = { x: 222, y: 100, w: 1122, h: 728 };
const M = { x: 810, y: 216, w: 1000 };
const STEP = 5.9; // commit 8 starts here in the clip
// video px (the 1600x1000 page at 0.84)
const MARK7 = { x: 840, y: 757 }, MARK8 = { x: 923, y: 757 };
const AUTHOR = { x1: 1104, y1: 256, x2: 1204, y2: 292 };
const STATS = { x1: 1100, y1: 314, x2: 1252, y2: 354 };

export default {
  id: "07",
  css: CALLOUT_CSS("s07") + `
#s07-ov .note { position: absolute; left: 122px; top: 560px; font: 400 17px/1.6 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
`,
  html(ctx) {
    const m = clip(ctx, "replay-main.mp4", VID, CROP, M, { id: "s07-m", start: ctx.seg.start, dur: ctx.seg.dur });
    return `${ctx.fig(6, "XO-SPACE, MAIN · COMMITS 7 AND 8 OF 12 · LIVE")}
${m.frame}`;
  },
  extra(ctx) {
    const m = clip(ctx, "replay-main.mp4", VID, CROP, M, { id: "s07-m", start: ctx.seg.start, dur: ctx.seg.dur });
    const r = (b, pad = 8) => `x="${m.X(b.x1) - pad}" y="${m.Y(b.y1) - pad}" width="${m.X(b.x2) - m.X(b.x1) + 2 * pad}" height="${m.Y(b.y2) - m.Y(b.y1) + 2 * pad}"`;
    const k7 = { x: m.X(MARK7.x), y: m.Y(MARK7.y) };
    const items = ["one commit, one construction moment", "the worker: its recorded author", "the card: lines added and removed"];
    const inner = `<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <g id="s07-g1"><circle pathLength="100" class="cp" id="s07-c1" cx="${k7.x}" cy="${k7.y}" r="20"/>${badge("s07-b1", 1, k7.x - 30, k7.y - 30)}</g>
  <rect pathLength="100" class="cp" id="s07-c2" ${r(AUTHOR)} rx="10"/>
  ${badge("s07-b2", 2, m.X(AUTHOR.x1) - 30, m.Y(AUTHOR.y1) - 4)}
  <rect pathLength="100" class="cp" id="s07-c3" ${r(STATS)} rx="10"/>
  ${badge("s07-b3", 3, m.X(STATS.x1) - 30, m.Y(STATS.y1) + 4)}
</svg>
${items.map((t, i) => `<div class="li" id="s07-i${i + 1}" style="left:120px;top:${300 + i * 74}px"><b>${i + 1}</b><span>${t}</span></div>`).join("\n")}
<div class="note" id="s07-note">MAIN · 12 COMMITS, FIRST-PARENT PATH<br>BUILT ONE COMMIT AT A TIME</div>`;
    return `${m.video}\n${overlay("s07-ov", ctx.seg.start, ctx.seg.dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo([$("s07-m"), $("s07-m-vw")], { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S);
    const at = [k.word(seg, "commit") - 0.1, k.word(seg, "worker") - 0.1, k.word(seg, "card") - 0.1];
    at.forEach((t, i) => {
      const n = i + 1;
      k.draw([$(`s07-c${n}`)], t, 0.45, 0, "power2.out");
      tl.fromTo($(`s07-b${n}`), { opacity: 0, scale: 0.6, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, transformOrigin: "50% 50%", duration: 0.3, ease: "back.out(2)" }, t + 0.2);
      k.rise($(`s07-i${n}`), t + 0.1, { y: 10, dur: 0.45 });
    });
    // the timeline's current mark steps from commit 7 to commit 8
    const STEP = 5.9; // commit 8 starts here in the clip
    const dx = (923 - 840) * (1000 / 1122); // mark 7 to mark 8, video px to screen px (M.w / CROP.w)
    tl.fromTo($("s07-g1"), { x: 0 }, { x: dx, duration: 0.35, ease: "power2.inOut", immediateRender: false }, S + STEP);
    k.rise($("s07-note"), at[2] + 0.8, { y: 8, dur: 0.5 });
    k.counter(S, "COMMIT", 7, 0.01);
    k.counter(S + STEP, "COMMIT", 8, 0.4);
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.seg.start + STEP, vol: 0.16 }];
  },
};
