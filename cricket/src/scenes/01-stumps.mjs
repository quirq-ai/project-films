// 01 · Stumps. The open: a bowled wicket from my own chase on 10 Dec 2026, as the game
// replayed it by itself (ball 0.4 of the second match, bowled2-auto.mp4 5.2 to 9.8 s: End-on,
// then the Stump cam at 0.3x; the last frame is held 2.4 s; cut as open.mp4). The delivery's
// own numbers stack up in the margin from the console line; on "rigid" rings pick out a flown
// stump and a bail in the held frame and lead to the label.

import { clip, overlay, CALLOUT_CSS } from "./_kit.mjs";

const M = { x: 120, y: 214, w: 1150 }, H = 647; // 1600x900 video at 0.71875
const X = (x) => Math.round(M.x + x * 0.71875), Y = (y) => Math.round(M.y + y * 0.71875);
const COL = 1330;

export default {
  id: "01",
  css: CALLOUT_CSS("s01") + `
#s01-ov .callouts { position: absolute; left: 0; top: 0; overflow: visible; }
#s01-ov .onimg { filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.6)); }
#s01-ov .onimg .cl { stroke: #ffffff; stroke-width: 3; }
#s01-ov .stack { position: absolute; left: ${COL}px; top: 236px; }
#s01-ov .stack div { font: 400 18px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); white-space: nowrap; margin-bottom: 18px; }
#s01-ov .stack b { font-weight: 500; color: var(--ink); }
#s01 .mcap { left: ${M.x}px; top: ${M.y + H + 22}px; }
`,
  html(ctx) {
    const m = clip(ctx, "open.mp4", M, H, { id: "s01-m", start: ctx.seg.start, dur: ctx.seg.dur });
    return `${ctx.fig(ctx.seg.fig, "BOWLED · THE GAME'S OWN REPLAY")}
${m.frame}
<div class="mcap" id="s01-mcap">LIVE, 10 DEC 2026 · END-ON, THEN STUMP CAM AT 0.3x</div>`;
  },
  extra(ctx) {
    const m = clip(ctx, "open.mp4", M, H, { id: "s01-m", start: ctx.seg.start, dur: ctx.seg.dur });
    // the held frame (source 9.8 s): the flown off stump leans from (130, 740) to (350, 315);
    // a bail tumbles at (680, 625)
    const st = { x: X(350), y: Y(315) }, bl = { x: X(680), y: Y(625) };
    const ly = 560;
    const inner = `<svg class="callouts onimg" viewBox="0 0 1920 1080" width="1920" height="1080">
  <circle pathLength="100" class="cl" id="s01-c1" cx="${st.x}" cy="${st.y}" r="30"/>
  <circle pathLength="100" class="cl" id="s01-c2" cx="${bl.x}" cy="${bl.y}" r="28"/>
  <path pathLength="100" class="cl" id="s01-l1" d="M${st.x + 26} ${st.y + 14}L${M.x + M.w} ${ly}"/>
  <path pathLength="100" class="cl" id="s01-l2" d="M${bl.x + 24} ${bl.y - 14}L${M.x + M.w} ${ly}"/>
</svg>
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <path pathLength="100" class="cp" id="s01-l3" d="M${M.x + M.w + 4} ${ly}H${COL - 12}"/>
</svg>
<div class="stack" id="s01-stack">
  <div id="s01-k1"><b>SEAM</b> · 127 km/h</div>
  <div id="s01-k2">PITCHED <b>5.7 m</b> FROM THE STUMPS</div>
  <div id="s01-k3"><b>BOWLED</b> · MIDDLE STUMP</div>
</div>
<div class="callout-label" id="s01-t1" style="left:${COL}px;top:${ly - 19}px">every stump and bail<br>is a rigid body of its own</div>`;
    return `${m.video}\n${overlay("s01-ov", ctx.seg.start, ctx.seg.dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo([$("s01-m"), $("s01-m-vw")], { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power1.out" }, S);
    k.rise($("s01-mcap"), S + 0.5, { y: 6, dur: 0.5 });
    k.rise([$("s01-k1"), $("s01-k2"), $("s01-k3")], k.word(seg, "hits") - 0.1, { y: 10, dur: 0.5, stagger: 0.22 });
    const r = k.word(seg, "rigid") - 0.2;
    k.draw([$("s01-c1"), $("s01-c2")], r, 0.5, 0.15, "power2.inOut");
    k.draw([$("s01-l1"), $("s01-l2")], r + 0.3, 0.4, 0.1, "power2.out");
    k.draw([$("s01-l3")], r + 0.62, 0.25, 0, "power2.out");
    k.rise($("s01-t1"), r + 0.7, { y: 10, dur: 0.5 });
  },
  sfx(ctx) {
    // the ball reaches the stumps in the Stump cam 1.7 s in (source 6.9 s)
    return [{ name: "tick", at: ctx.seg.start + 1.68, vol: 0.2 }];
  },
};
