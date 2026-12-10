// 04 · Sanjaya. Day 10's story panel as the live game types it out (story10.mp4, 10 Dec 2026,
// the first 5 s after picking Day 10 on the title screen), then the whole panel as Enter shows
// it (story10-full@1x.png, same framing). The kicker and title are the day's (main.gd:187); the
// story is Sanjaya's telling to the blind king (story.gd:3 to :4, :58 to :62); "Today" is the
// day's objective (story.gd:63). Both are cropped to the panel. Callouts land on "Sanjaya" and
// "today".

import { clipCrop, still, overlay, CALLOUT_CSS } from "./_kit.mjs";

const CROP = { x: 362, y: 142, w: 876, h: 616 };
const M = { x: 120, y: 214, w: 900 };
const CLIP = 5.0; // story10.mp4 is 150 frames at 30 fps
const COL = 1110;

export default {
  id: "04",
  css: CALLOUT_CSS("s04") + `
#s04-ov .callouts, #s04 .callouts { position: absolute; left: 0; top: 0; overflow: visible; }
#s04 .mcap { left: ${M.x}px; top: ${M.y + Math.round(CROP.h * (M.w / CROP.w)) + 22}px; }
#s04-ov .keys, #s04 .keys { position: absolute; left: ${COL}px; font: 400 16px/1.7 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
`,
  html(ctx) {
    // the still sits under the clip and shows once the clip ends
    const m = still(ctx, "story10-full@1x.png", { w: 1600, h: 900 }, CROP, M, { id: "s04-m" });
    return `${ctx.fig(ctx.seg.fig, "BEFORE THE BATTLE · LIVE, 10 DEC 2026")}
${m.html}
<div class="mcap" id="s04-mcap">DAY 10 · THE PANEL TYPES ITSELF OUT; ENTER SHOWS IT ALL</div>`;
  },
  extra(ctx) {
    const c = clipCrop(ctx, "story10.mp4", 1600, 900, CROP, M, { id: "s04-c", start: ctx.seg.start, dur: CLIP });
    const X = c.X, Y = c.Y;
    // panel text in story10-full@1x.png: the title block (636 to 962, 184 to 266);
    // the "Today" objective (400 to 1170, 530 to 586)
    const t = { x: X(630), y: Y(182), w: X(968) - X(630), h: Y(268) - Y(182) };
    const o = { x: X(398), y: Y(528), w: X(1172) - X(398), h: Y(588) - Y(528) };
    const edge = M.x + M.w;
    const y1 = t.y + t.h / 2, y2 = o.y + o.h / 2;
    const inner = `<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" class="cp" id="s04-c1" x="${t.x}" y="${t.y}" width="${t.w}" height="${t.h}" rx="6"/>
  <path pathLength="100" class="cp" id="s04-l1" d="M${t.x + t.w + 2} ${y1}H${COL - 14}"/>
  <rect pathLength="100" class="cp" id="s04-c2" x="${o.x}" y="${o.y}" width="${o.w}" height="${o.h}" rx="6"/>
  <path pathLength="100" class="cp" id="s04-l2" d="M${o.x + o.w + 2} ${y2}H${COL - 14}"/>
</svg>
<div class="callout-label" id="s04-t1" style="left:${COL}px;top:${y1 - 19}px">Sanjaya tells each day<br>to the blind king</div>
<div class="callout-label" id="s04-t2" style="left:${COL}px;top:${y2 - 19}px">and what the day turns on</div>
<div class="keys" id="s04-k2" style="top:${y2 + 30}px">G PLANTS SHIKHANDI'S STANDARD</div>`;
    return `${c.video}\n${overlay("s04-ov", ctx.seg.start, ctx.seg.dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const CLIP = 5.0; // motion() is serialised into the page: it keeps its own copy
    const $ = (id) => document.getElementById(id);
    tl.fromTo([$("s04-m"), $("s04-c-vw")], { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.04);
    k.rise($("s04-mcap"), S + 0.5, { y: 6, dur: 0.5 });
    const a = k.word(seg, "Sanjaya") - 0.15;
    k.draw([$("s04-c1")], a, 0.45, 0, "power2.inOut");
    k.draw([$("s04-l1")], a + 0.35, 0.35, 0, "power2.out");
    k.rise($("s04-t1"), a + 0.6, { y: 10, dur: 0.5 });
    const b = Math.max(k.word(seg, "today") - 0.15, S + CLIP + 0.05);
    k.draw([$("s04-c2")], b, 0.45, 0, "power2.inOut");
    k.draw([$("s04-l2")], b + 0.35, 0.35, 0, "power2.out");
    k.rise([$("s04-t2"), $("s04-k2")], b + 0.6, { y: 10, dur: 0.5, stagger: 0.25 });
  },
  sfx(ctx) {
    return [{ name: "keys", at: ctx.seg.start + 0.3, vol: 0.1 }, { name: "page", at: ctx.seg.start + CLIP, vol: 0.16 }];
  },
};
