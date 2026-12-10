// 07 · Replays. The six off my outswinger on 10 Dec 2026, replayed by the game on its own
// (ball05.mp4 8.2 to 14.7 s; cut as replay.mp4): Side-on as the shot is played, then the Ball
// cam into the stand. On "Sixes" a ring picks out the game's own tag, "REPLAY · SIX ·
// F. Adeyemi · 68 m"; on "wickets" the rule (wickets, sixes and appeals, replay.gd:302 to :309);
// on "twelve" what it records (the console on the day: 13 players, 533 bones, 10 stumps and
// bails, the last 12 s at 120 Hz). The camera names under the mount follow the cuts.

import { clip, overlay, CALLOUT_CSS } from "./_kit.mjs";

const M = { x: 120, y: 214, w: 1150 }, H = 647;
const X = (x) => Math.round(M.x + x * 0.71875), Y = (y) => Math.round(M.y + y * 0.71875);
const COL = 1330;

export default {
  id: "07",
  css: CALLOUT_CSS("s07") + `
#s07-ov .callouts { position: absolute; left: 0; top: 0; overflow: visible; }
#s07-ov .onimg { filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.6)); }
#s07-ov .onimg .cl { stroke: #ffffff; stroke-width: 3; }
#s07-ov .keys { position: absolute; left: ${COL}px; font: 400 16px/1.75 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
#s07-ov .keys b { font-weight: 500; color: var(--ink); }
#s07-ov .big { position: absolute; left: ${COL}px; font: var(--display-w) 96px/0.9 var(--display); color: var(--ink); }
#s07-ov .big span { font: 400 20px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); margin-left: 14px; }
#s07 .mcap { left: ${M.x}px; top: ${M.y + H + 22}px; }
`,
  html(ctx) {
    const m = clip(ctx, "replay.mp4", M, H, { id: "s07-m", start: ctx.seg.start, dur: ctx.seg.dur });
    return `${ctx.fig(ctx.seg.fig, "AUTO REPLAY · LIVE, 10 DEC 2026")}
${m.frame}
<div class="mcap" id="s07-cam1">REPLAY CAMERA · SIDE-ON</div>
<div class="mcap" id="s07-cam2">REPLAY CAMERA · BALL CAM</div>`;
  },
  extra(ctx) {
    const m = clip(ctx, "replay.mp4", M, H, { id: "s07-m", start: ctx.seg.start, dur: ctx.seg.dur });
    // the tag, video px (12 to 211, 11 to 32)
    const tg = { x: X(12) - 5, y: Y(11) - 5, w: X(211) - X(12) + 10, h: Y(32) - Y(11) + 10 };
    const edge = M.x + M.w, ly = 262;
    const inner = `<svg class="callouts onimg" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" class="cl" id="s07-c1" x="${tg.x}" y="${tg.y}" width="${tg.w}" height="${tg.h}" rx="7"/>
  <path pathLength="100" class="cl" id="s07-l1a" d="M${tg.x + tg.w / 2} ${tg.y + tg.h}V${ly}H${edge}"/>
</svg>
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <path pathLength="100" class="cp" id="s07-l1b" d="M${edge + 4} ${ly}H${COL - 12}"/>
</svg>
<div class="callout-label" id="s07-t1" style="left:${COL}px;top:${ly - 19}px">a six, 68 m:<br>it replays by itself</div>
<div class="keys" id="s07-k1" style="top:${ly + 78}px">SO DO WICKETS AND APPEALS</div>
<div class="big" id="s07-k2" style="top:530px">12<span>SECONDS KEPT</span></div>
<div class="keys" id="s07-k3" style="top:632px"><b>120 Hz</b> · 13 PLAYERS<br>533 BONES<br>10 STUMPS AND BAILS</div>`;
    return `${m.video}\n${overlay("s07-ov", ctx.seg.start, ctx.seg.dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo([$("s07-m"), $("s07-m-vw")], { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.02);
    // the clip cuts from Side-on to Ball cam 2.5 s in (a white flash in the game's replay)
    k.rise($("s07-cam1"), S + 0.4, { y: 6, dur: 0.4 });
    tl.fromTo($("s07-cam1"), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, S + 2.45);
    k.rise($("s07-cam2"), S + 2.7, { y: 6, dur: 0.4 });
    const t = k.word(seg, "Sixes") - 0.15;
    k.draw([$("s07-c1")], t, 0.4, 0, "power2.inOut");
    k.draw([$("s07-l1a")], t + 0.25, 0.4, 0, "power2.out");
    k.draw([$("s07-l1b")], t + 0.62, 0.2, 0, "power2.out");
    k.rise($("s07-t1"), t + 0.65, { y: 10, dur: 0.5 });
    k.rise($("s07-k1"), k.word(seg, "wickets") + 0.1, { y: 8, dur: 0.5 });
    const tw = k.word(seg, "twelve") - 0.15;
    k.rise($("s07-k2"), tw, { y: 16, dur: 0.6 });
    k.rise($("s07-k3"), tw + 0.35, { y: 8, dur: 0.5 });
  },
};
