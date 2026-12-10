// 01 · Where does a B go (paper, the hook). The live app (hook.mp4, recorded 10 Dec 2026, no
// sign-in): Rosin's opening view of the scanned violin, cropped to the violin (the dock under
// it is left out). B4 is touched on the A string at 0.38 s and held: the string lights, the
// finger badge "1" sits at the first-finger stop, the bow moves at the bridge. The sound is the
// app's own (tools/sound.mjs, group "hook"). A ring lands on the badge on "B"; "first finger"
// and "on the A string" label the badge and the lit string. The HUD counts the note.

import { clip, overlay, CALLOUT_CSS } from "./_kit.mjs";
import { CLIP, cueAt, heard } from "./_clips.mjs";

const C = CLIP.hook;
const CROP = { x: 190, y: 96, w: 1340, h: 520 };
const M = { x: 110, y: 200, w: 1700 };
const BADGE = { x: 480.66, y: 339.36 }; // the B4's finger badge (page px, tools/out/session4.json)
const A_STRING = { x: 640, y: 338 }; // a point on the lit A string

const parts = (ctx) => clip(ctx, C.file, CROP, M, { id: "s01-m", start: ctx.seg.start + C.delay, dur: ctx.seg.dur - C.delay, mediaStart: C.ms });

export default {
  id: "01",
  css: CALLOUT_CSS("s01") + `
#s01 .live { left: 110px; top: 160px; }
`,
  html(ctx) {
    const m = parts(ctx);
    const notes = heard(ctx.segs).filter((n) => n.t >= ctx.seg.start && n.t < ctx.seg.start + ctx.seg.dur).map((n) => n.t);
    return `${m.frame}
<div class="mcap live" id="s01-live">ROSIN, LIVE · 10 DEC 2026</div>
<div id="s01-data" data-notes="${JSON.stringify(notes)}" hidden></div>`;
  },
  extra(ctx) {
    const m = parts(ctx);
    const b = { x: m.X(BADGE.x), y: m.Y(BADGE.y) };
    const a = { x: m.X(A_STRING.x), y: m.Y(A_STRING.y) };
    const inner = `<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
<circle pathLength="100" class="cl" id="s01-ring" cx="${b.x}" cy="${b.y}" r="30"/>
<path pathLength="100" class="cl" id="s01-l1" d="M${b.x + 46},${b.y - 96} L${b.x + 16},${b.y - 36}"/>
<path pathLength="100" class="cl" id="s01-l2" d="M${a.x - 24},${a.y + 98} L${a.x},${a.y + 4}"/>
</svg>
<div class="callout-label on-app" id="s01-t1" style="left:${b.x + 30}px;top:${b.y - 140}px">first finger</div>
<div class="callout-label on-app" id="s01-t2" style="left:${a.x - 130}px;top:${a.y + 102}px">on the A string</div>`;
    return `${m.video}\n${overlay("s01-ov", ctx.seg.start, ctx.seg.dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo([$("s01-m"), $("s01-m-vw")], { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "power2.out" }, S);
    k.fade($("s01-live"), S + 0.3, 0.5);
    const notes = JSON.parse(el.querySelector("#s01-data").dataset.notes);
    notes.forEach((t, i) => k.counter(t, seg.counter[0], seg.counter[1] + i + 1, 0.3));
    k.draw([$("s01-ring")], k.word(seg, "B") - 0.12, 0.5, 0, "power2.out");
    const f = k.word(seg, "first");
    k.draw([$("s01-l1")], f - 0.15, 0.35, 0, "power2.out");
    k.rise($("s01-t1"), f - 0.05, { y: 10, dur: 0.45 });
    const a = k.word(seg, "string");
    k.draw([$("s01-l2")], a - 0.45, 0.35, 0, "power2.out");
    k.rise($("s01-t2"), a - 0.35, { y: 10, dur: 0.45 });
  },
  sfx(ctx) {
    return [{ name: "rosin-hook", at: cueAt(ctx.segs, "hook"), vol: 0.24, track: 15 }];
  },
};
