// 01 · A factory rises. The hook: a real recording of the live app (10 Dec 2026) building
// quirq-ai/book from its empty base. The mount opens on the still of that base (taken just
// before the recording, same camera), and the clip starts at 1.0 s: Book's first commit
// (3858b3f, its root) lands on the empty disk half a second in ("lands"), the worker walks in
// and six sections rise by about 6 s of the clip ("rises"). The HUD counts the files the
// commit lands, 0 to 34 (the app's own "34 files · 6 sections"), while the buildings rise.

import { still, clip, overlay, CALLOUT_CSS } from "./_kit.mjs";

const VID = { w: 1298, h: 730 };
const VCROP = { x: 0, y: 0, w: 1298, h: 730 };
// the recording is the CSS region x 330 to 1670, y 300 to 1054 of a 2000x1250 page
const IMG = { w: 2000, h: 1250 };
const ICROP = { x: 330, y: 300, w: 1340, h: 754 };
const M = { x: 370, y: 216, w: 1180 };
const V0 = 1.0; // the clip starts here, after the still of the empty base

export default {
  id: "01",
  css: CALLOUT_CSS("s01") + `
#s01-ov .tag { position: absolute; display: flex; gap: 14px; align-items: baseline; font: 400 17px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); white-space: nowrap; }
#s01-ov .tag b { font-weight: 400; color: var(--ink2); }
`,
  html(ctx) {
    const s = still(ctx, "book-base-z@1x.png", IMG, ICROP, M, { id: "s01-m" });
    return `${ctx.fig(1, "QUIRQ-AI/BOOK · LIVE, 10 DEC 2026")}
${s.html}`;
  },
  extra(ctx) {
    const m = clip(ctx, "book-build.mp4", VID, VCROP, M, { id: "s01-c", start: ctx.seg.start + V0, dur: ctx.seg.dur - V0 });
    const inner = `<div class="tag" id="s01-t1" style="left:${M.x + 24}px;top:${M.y + 22}px"><b>BASE</b>EMPTY DISK · 0 FILES</div>
<div class="tag" id="s01-t2" style="left:${M.x + 24}px;top:${M.y + 22}px"><b style="letter-spacing:2px">3858b3f</b>FIRST COMMIT · 34 FILES · 6 SECTIONS</div>`;
    return `${m.video}\n${overlay("s01-ov", ctx.seg.start, ctx.seg.dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo($("s01-m"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S);
    // the clip: the commit lands 0.5 s in, the buildings stand by about 6 s
    const land = S + 1.0 + 0.5;
    k.rise($("s01-t1"), S + 0.3, { y: 8, dur: 0.45 });
    tl.fromTo($("s01-t1"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, land - 0.1);
    k.rise($("s01-t2"), land + 0.3, { y: 8, dur: 0.5 });
    k.counter(land, "FILES", 34, 5.0);
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.seg.start + 1.5, vol: 0.18 }];
  },
};
