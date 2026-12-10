// 02 · This is XO Builders. The name draws its outline on "Builders" and fills, over the app's
// own empty-state line; on the right, a real recording of the live app (10 Dec 2026) with the
// two saved factories hidden: Connect repo, github.com/quirq-ai/book typed into the dialog
// ("Paste"), Enter, the app reads the repository from GitHub without any sign-in, and Book's
// factory from 01 appears ("becomes a factory"). The mount opens on the still of the empty
// canvas taken just before the recording (the same view); the clip starts over it 0.5 s
// in, so the typing falls on "Paste". The dialog's own line sits under the name: "Public repositories ·
// read-only".

import { still, clip, overlay, CALLOUT_CSS } from "./_kit.mjs";

const VID = { w: 1344, h: 840 };
const CROP = { x: 0, y: 0, w: 1344, h: 840 };
const M = { x: 790, y: 216, w: 1020 };
const V0 = 0.5;
// the dialog's repository field, in the 1600x1000 page the clip shows at 0.84
const FIELD = { x: 578, y: 561, w: 444, h: 46 };

export default {
  id: "02",
  css: CALLOUT_CSS("s02") + `
#s02 .wm { position: absolute; left: 110px; top: 250px; width: 640px; height: 150px; }
#s02 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s02 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 116px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.3; stroke-dasharray: 2200; paint-order: stroke; }
#s02 .dek { position: absolute; left: 114px; top: 448px; width: 600px; font: italic var(--serif-w) 38px/1.3 var(--serif); color: var(--ink2); }
#s02 .pill { position: absolute; left: 114px; top: 620px; display: flex; align-items: center; gap: 12px; padding: 12px 22px; border: 1.5px solid var(--line); border-radius: 999px; background: var(--surface); font: 400 18px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--ink2); white-space: nowrap; }
#s02 .pill svg { width: 22px; height: 22px; stroke: var(--ink2); stroke-width: 1.8; fill: none; stroke-linecap: round; stroke-linejoin: round; }
#s02 .src { position: absolute; left: 116px; top: 690px; font: 400 15px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); }
`,
  html(ctx) {
    const m = still(ctx, "canvas-empty@2x.png", { w: 3200, h: 2000 }, { x: 0, y: 0, w: 3200, h: 2000 }, M, { id: "s02-m" });
    const code = `<svg viewBox="0 0 24 24"><path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/></svg>`;
    return `${ctx.fig(2, "CONNECTING A REPOSITORY · LIVE, 10 DEC 2026")}
<div class="wm" id="s02-wm"><svg viewBox="0 0 640 150"><text x="0" y="118">XO Builders</text></svg></div>
<div class="dek" id="s02-dek">Connect a repository. Watch its history become a factory.</div>
<div class="pill" id="s02-pill">${code}Public repositories · read-only</div>
<div class="src" id="s02-src">THE APP'S OWN WORDS</div>
${m.html}`;
  },
  extra(ctx) {
    const m = clip(ctx, "connect-book.mp4", VID, CROP, M, { id: "s02-m", start: ctx.seg.start + V0, dur: ctx.seg.dur - V0 });
    const k = 0.84; // page px to video px
    const x = m.X(FIELD.x * k) - 8, y = m.Y(FIELD.y * k) - 8, w = Math.round(FIELD.w * k * m.s) + 16, h = Math.round(FIELD.h * k * m.s) + 16;
    const inner = `<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" class="cp" id="s02-c1" x="${x}" y="${y}" width="${w}" height="${h}" rx="12"/>
</svg>`;
    return `${m.video}\n${overlay("s02-ov", ctx.seg.start, ctx.seg.dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo([$("s02-m"), $("s02-m-vw")], { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.05);
    const text = $("s02-wm").querySelector("text");
    const b = k.word(seg, "Builders.");
    tl.fromTo(text, { strokeDashoffset: 2200, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.2, ease: "power2.inOut" }, b - 0.75);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.7, ease: "power1.inOut", immediateRender: false }, b + 0.2);
    k.rise($("s02-dek"), b + 0.5, { y: 14, dur: 0.7 });
    // the field is typed into from 1.8 s of the clip; Enter closes the dialog at about 3.4 s
    const t0 = S + 0.5;
    k.draw([$("s02-c1")], Math.max(t0 + 1.6, k.word(seg, "Paste") - 0.1), 0.5, 0, "power2.out");
    tl.fromTo($("s02-c1"), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, t0 + 3.3);
    k.rise($("s02-pill"), k.word(seg, "public") - 0.1, { y: 12, dur: 0.6 });
    k.fade($("s02-src"), k.word(seg, "public") + 0.4, 0.5);
  },
  sfx(ctx) {
    return [{ name: "keys", at: ctx.seg.start + 0.5 + 1.8, vol: 0.12 }, { name: "pencil", at: ctx.word("Builders.") - 0.7, vol: 0.12 }];
  },
};
