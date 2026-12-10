// 01 · Inputs, not positions. The hook: a real kickoff on the live game (recorded 10 Dec 2026,
// the web build, You against Bot Tide), cropped clear of the game's own HUD. The HUD TICK runs
// with the clip (the game's tick readout went 66 to 610 over these nine seconds). On the
// right, what crosses the network each tick: "inputs" lands on its word, "positions" arrives
// on "not" and is struck through on "positions".

import { clip, CALLOUT_CSS } from "./_mount.mjs";

const CROP = { x: 100, y: 50, w: 1400, h: 900 };
const M = { x: 120, y: 226, w: 1000 };

export default {
  id: "01",
  css: CALLOUT_CSS("s01") + `
#s01 .side { position: absolute; left: 1196px; top: 236px; width: 600px; }
#s01 .side .mc { font: 400 17px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); white-space: nowrap; }
#s01 .side .mc + .mc { margin-top: 14px; }
#s01 .side .rule { height: 1.5px; width: 560px; margin: 44px 0 34px; background: var(--line); transform-origin: 0 50%; }
#s01 .word { position: relative; display: flex; align-items: center; gap: 22px; margin-top: 18px; height: 108px; }
#s01 .word .w { position: relative; font: var(--display-w) 104px/1 var(--display); letter-spacing: -0.01em; }
#s01 .word.in .w { color: var(--link); }
#s01 .word.out .w { color: var(--ink2); }
#s01 .word .chip { font: 500 20px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--link); border: 2px solid var(--link); border-radius: 999px; padding: 10px 16px; }
#s01 .word .x { position: absolute; left: -6px; right: -6px; top: 58%; height: 5px; background: var(--ink); transform-origin: 0 50%; }
`,
  html(ctx) {
    const m = clip(ctx, "clip-start.mp4", CROP, M, { id: "s01-m", start: ctx.seg.start, dur: ctx.seg.dur });
    return `<div class="live" id="s01-live"><span class="dot"></span><b>LIVE</b><i></i><span>LOCKSTEP ARENA · 10 DEC 2026</span></div>
${m.frame}
<div class="side">
  <div class="mc" id="s01-p1">UP TO FOUR PLAYERS</div>
  <div class="mc" id="s01-p2">ONE PHYSICS WORLD</div>
  <div class="rule" id="s01-rule"></div>
  <div class="mc" id="s01-p3">ACROSS THE NETWORK, EACH TICK</div>
  <div class="word in" id="s01-wi"><span class="w">inputs</span><span class="chip">3 B</span></div>
  <div class="word out" id="s01-out"><span class="w">positions<span class="x" id="s01-x"></span></span></div>
</div>`;
  },
  extra(ctx) {
    return clip(ctx, "clip-start.mp4", CROP, M, { id: "s01-m", start: ctx.seg.start, dur: ctx.seg.dur }).video;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo([$("s01-m"), $("s01-m-vw")], { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.02);
    tl.fromTo($("s01-live"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.15);
    // the game's tick readout: 66 at the clip's first frame, sixty a second after it; each
    // half-second step lands on the tick the clip shows at its end
    k.counter(S + 0.05, "TICK", 96, 0.45);
    for (let i = 1; i <= Math.floor((T - 0.05) / 0.5); i++) k.counter(S + i * 0.5, "TICK", Math.min(610, 66 + 30 * (i + 1)), 0.5);
    k.rise($("s01-p1"), k.word(seg, "four") - 0.1, { y: 10, dur: 0.5 });
    k.rise($("s01-p2"), k.word(seg, "world") - 0.1, { y: 10, dur: 0.5 });
    k.strike($("s01-rule"), k.word(seg, "tick") - 0.2, 0.7, 0);
    k.rise($("s01-p3"), k.word(seg, "crosses") - 0.15, { y: 10, dur: 0.5 });
    k.rise($("s01-wi"), k.word(seg, "inputs") - 0.12, { y: 20, dur: 0.6, ease: "back.out(1.6)" });
    k.rise($("s01-out"), k.word(seg, "not") - 0.12, { y: 20, dur: 0.5 });
    k.strike($("s01-x"), k.word(seg, "positions") + 0.15, 0.45, 0);
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("inputs") - 0.05, vol: 0.22 },
      { name: "pencil", at: ctx.word("positions") + 0.12, vol: 0.22 },
    ];
  },
};
