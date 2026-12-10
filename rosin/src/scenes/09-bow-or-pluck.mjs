// 09 · Bow or pluck (night). The live app (bowpluck.mp4, 10 Dec 2026), cropped to the violin
// and the app's toolbar (the chart below is left out). One recording, shown as two clips with
// a jump cut at 3.0 s: D5 bowed and held 2.5 s (the bow moves while it holds), then, from
// 3.726 s of the recording, Pluck already switched on and two plucked notes, D5 and B4, each
// held 1.8 s, ringing and dying away by themselves. The idle 0.85 s between is what is cut.
// The sound is the app's own (groups "bow" and "pluck"). Callouts ring Bow on "Bow" and Pluck
// on "Pluck"; a bar beside the mount grows while the bowed note is held.

import { clip, overlay, CALLOUT_CSS } from "./_kit.mjs";
import { CLIP, cueAt, heard } from "./_clips.mjs";

const B = CLIP.bow, PL_ = CLIP.pluck;
const CROP = { x: 190, y: 90, w: 1230, h: 615 };
const M = { x: 410, y: 214, w: 1300 };
const BOW = { x0: 1114, x1: 1165, y0: 665, y1: 699 };
const PLUCK = { x0: 1167.5, x1: 1225, y0: 665, y1: 699 };

const mounts = (ctx) => ({
  b: clip(ctx, B.file, CROP, M, { id: "s09-m", start: ctx.seg.start + B.delay, dur: PL_.delay - B.delay, mediaStart: B.ms }),
  p: clip(ctx, PL_.file, CROP, M, { id: "s09-q", start: ctx.seg.start + PL_.delay, dur: ctx.seg.dur - PL_.delay, mediaStart: PL_.ms }),
});

export default {
  id: "09",
  css: CALLOUT_CSS("s09") + `
#s09 .side { position: absolute; left: 110px; width: 270px; }
#s09 .side b { display: block; font: var(--display-w) 64px/1 var(--display); color: var(--ink); }
#s09 .side span { display: block; margin-top: 14px; font: 400 15px/1.6 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--muted); }
#s09 .bar { position: absolute; left: 110px; top: 444px; width: 250px; height: 6px; background: var(--link); transform-origin: 0 50%; }
#s09 .bar-t { left: 110px; top: 462px; }
`,
  html(ctx) {
    const { b } = mounts(ctx);
    const notes = heard(ctx.segs).filter((n) => n.t >= ctx.seg.start && n.t < ctx.seg.start + ctx.seg.dur).map((n) => n.t);
    // the bowed D5 is held from 0.372 s to 2.880 s of the recording (tools/out/session3.json)
    const hold = { on: ctx.seg.start + B.delay + (0.372 - B.ms), off: ctx.seg.start + B.delay + (2.88 - B.ms) };
    return `${ctx.fig(ctx.seg.fig, "BOW OR PLUCK · LIVE, 10 DEC 2026")}
${b.frame}
<div class="side" id="s09-bow" style="top:292px"><b>Bow</b><span>HOLDS WHILE<br>YOU PRESS</span></div>
<div class="bar" id="s09-bar"></div>
<div class="mcap bar-t" id="s09-bar-t">HELD 2.5 S</div>
<div class="side" id="s09-pl" style="top:560px"><b>Pluck</b><span>RINGS, THEN FADES<br>ON ITS OWN</span></div>
<div id="s09-data" data-notes="${JSON.stringify(notes)}" data-hold="${JSON.stringify([hold.on, hold.off])}" hidden></div>`;
  },
  extra(ctx) {
    const { b, p } = mounts(ctx);
    const r = (id, m, q) => `<rect pathLength="100" class="cl" id="${id}" x="${m.X(q.x0) - 5}" y="${m.Y(q.y0) - 5}" width="${m.X(q.x1) - m.X(q.x0) + 10}" height="${m.Y(q.y1) - m.Y(q.y0) + 10}" rx="12"/>`;
    const inner = `<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
${r("s09-rb", b, BOW)}
${r("s09-rp", b, PLUCK)}
</svg>`;
    return `${b.video}\n${p.video}\n${overlay("s09-ov", ctx.seg.start, ctx.seg.dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    k.fade(el.querySelector(".fig"), S + 0.2, 0.5);
    tl.fromTo([$("s09-m"), $("s09-m-vw")], { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "power2.out" }, S);
    const data = el.querySelector("#s09-data").dataset;
    const notes = JSON.parse(data.notes);
    notes.forEach((t, i) => k.counter(t, seg.counter[0], seg.counter[1] + i + 1, 0.3));
    const [on, off] = JSON.parse(data.hold);
    const bw = k.word(seg, "Bow");
    k.draw([$("s09-rb")], bw - 0.1, 0.4, 0, "power2.out");
    k.rise($("s09-bow"), bw - 0.05, { y: 12, dur: 0.5 });
    tl.fromTo($("s09-bar"), { scaleX: 0 }, { scaleX: 1, duration: off - on, ease: "none" }, on);
    k.fade($("s09-bar-t"), off + 0.05, 0.3);
    const pl = k.word(seg, "Pluck");
    tl.fromTo($("s09-rb"), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, S + 2.95);
    k.draw([$("s09-rp")], pl - 0.1, 0.4, 0, "power2.out");
    k.rise($("s09-pl"), pl - 0.05, { y: 12, dur: 0.5 });
  },
  sfx(ctx) {
    return [
      { name: "rosin-bow", at: cueAt(ctx.segs, "bow"), vol: 0.24, track: 15 },
      { name: "rosin-pluck", at: cueAt(ctx.segs, "pluck"), vol: 0.3, track: 16 },
    ];
  },
};
