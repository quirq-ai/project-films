// 11 · Auto (night). The live app (auto.mp4, 10 Dec 2026), cropped to the violin and the
// toolbar (the chart below is left out): Spring, I. Allegro chosen, Orchestra on, Auto
// pressed. The button turns to Stop on "Auto"; the solo part plays with the orchestra and
// every note lights its string and finger on the scan. The sound is the app's own (group
// "auto", which runs on under the next frame). Callouts ring Auto, the piece and Orchestra on
// their words, then the fingerboard on "every string". The HUD counts the solo notes.

import { clip, overlay, CALLOUT_CSS } from "./_kit.mjs";
import { CLIP, cueAt, heard } from "./_clips.mjs";

const C = CLIP.auto;
const CROP = { x: 190, y: 90, w: 1230, h: 615 };
const M = { x: 410, y: 214, w: 1300 };
const AUTO = { x0: 223, x1: 314, y0: 662, y1: 701 };
const PIECE = { x0: 318, x1: 770, y0: 664, y1: 700 };
const ORCH = { x0: 1012.5, x1: 1099, y0: 665, y1: 699 };
const BOARD = { x0: 400, x1: 1022, y0: 294, y1: 394 };

const parts = (ctx) => clip(ctx, C.file, CROP, M, { id: "s11-m", start: ctx.seg.start + C.delay, dur: ctx.seg.dur - C.delay, mediaStart: C.ms });

export default {
  id: "11",
  css: CALLOUT_CSS("s11") + `
#s11 .side { position: absolute; left: 110px; top: 300px; width: 285px; }
#s11 .side b { display: block; font: italic var(--serif-w) 38px/1.15 var(--serif); color: var(--ink); white-space: nowrap; }
#s11 .side span { display: block; margin-top: 16px; font: 400 15px/1.6 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--muted); }
#s11 .orch { position: absolute; left: 110px; top: 560px; width: 270px; font: 400 15px/1.6 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--muted); }
#s11 .orch b { display: block; margin-bottom: 8px; font: italic var(--serif-w) 34px/1.1 var(--serif); color: var(--ink); letter-spacing: 0; }
`,
  html(ctx) {
    const m = parts(ctx);
    const notes = heard(ctx.segs).filter((n) => n.t >= ctx.seg.start && n.t < ctx.seg.start + ctx.seg.dur).map((n) => n.t);
    return `${ctx.fig(ctx.seg.fig, "AUTO · LIVE, 10 DEC 2026")}
${m.frame}
<div class="side" id="s11-side"><b>The Four Seasons</b><span>VIVALDI · 12 MOVEMENTS<br>HERE: SPRING, I. ALLEGRO</span></div>
<div class="orch" id="s11-orch"><b>with the orchestra</b>VIOLINS I AND II,<br>VIOLA, CELLO</div>
<div id="s11-data" data-notes="${JSON.stringify(notes)}" hidden></div>`;
  },
  extra(ctx) {
    const m = parts(ctx);
    const r = (id, q, pad = 5, rx = 12) => `<rect pathLength="100" class="cl" id="${id}" x="${m.X(q.x0) - pad}" y="${m.Y(q.y0) - pad}" width="${m.X(q.x1) - m.X(q.x0) + 2 * pad}" height="${m.Y(q.y1) - m.Y(q.y0) + 2 * pad}" rx="${rx}"/>`;
    const inner = `<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
${r("s11-ra", AUTO)}
${r("s11-rp", PIECE)}
${r("s11-ro", ORCH)}
${r("s11-rb", BOARD, 8, 20)}
</svg>`;
    return `${m.video}\n${overlay("s11-ov", ctx.seg.start, ctx.seg.dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    k.fade(el.querySelector(".fig"), S + 0.2, 0.5);
    tl.fromTo([$("s11-m"), $("s11-m-vw")], { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "power2.out" }, S);
    const notes = JSON.parse(el.querySelector("#s11-data").dataset.notes);
    notes.forEach((t, i) => k.counter(t, seg.counter[0], seg.counter[1] + i + 1, 0.12));
    const a = k.word(seg, "Auto");
    k.draw([$("s11-ra")], a - 0.2, 0.4, 0, "power2.out");
    const fs = k.word(seg, "Four");
    k.draw([$("s11-rp")], fs - 0.1, 0.5, 0, "power2.out");
    k.rise($("s11-side"), fs - 0.05, { y: 12, dur: 0.5 });
    tl.fromTo($("s11-ra"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, fs);
    const o = k.word(seg, "orchestra");
    k.draw([$("s11-ro")], o - 0.1, 0.4, 0, "power2.out");
    k.rise($("s11-orch"), o - 0.05, { y: 12, dur: 0.5 });
    tl.fromTo($("s11-rp"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, o);
    const e = k.word(seg, "every");
    k.draw([$("s11-rb")], e - 0.1, 0.7, 0, "power2.inOut");
    tl.fromTo($("s11-ro"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, e);
  },
  sfx(ctx) {
    return [{ name: "rosin-auto", at: cueAt(ctx.segs, "auto"), vol: 0.26, track: 15 }];
  },
};
