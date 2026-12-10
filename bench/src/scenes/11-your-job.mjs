// 11 · Your job. The live board with "Adjust weights and targets" open (both captured
// 10 Dec 2026): Balanced first; on "use case" the five presets are boxed; on "voice" the
// screen crossfades to Voice & live chat (the same page, the preset picked). Callouts on its
// weights (40, 45, 10, 5, 15), its targets (500 ms, 15 tok/s) and, on "rescore", the scores
// of the whole board (89, 79, 76 here; 88, 83, 82 under Balanced).

import { mount } from "./_mount.mjs";

const CROP = { x: 140, y: 270, w: 1160, h: 655 };
const M = { x: 130, y: 236, w: 1100 };

export default {
  id: "11",
  css: `
#s11 .rig { position: absolute; inset: 0; transform-origin: 680px 540px; }
#s11 .callout-label { left: 1262px; }
`,
  html(ctx) {
    const m = mount(ctx, ["board-bal-adj@2x.png", "board-voice-adj@2x.png"], CROP, M, { id: "s11-m" });
    const { X, Y } = m;
    const box = (id, x1, y1, x2, y2, rx) => `<rect pathLength="100" id="${id}" x="${X(x1)}" y="${Y(y1)}" width="${X(x2) - X(x1)}" height="${Y(y2) - Y(y1)}" rx="${rx}"/>`;
    const ring = (id, x, y) => `<circle pathLength="100" class="w" id="${id}" cx="${X(x)}" cy="${Y(y)}" r="19"/>`;
    const yW = Y(388), yT = Y(478), yS = Y(850);
    return `${ctx.fig(9, "USE-CASE PRESETS · LIVE, 10 DEC 2026")}
<div class="rig" id="s11-rig">
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  ${box("s11-all", 200, 281, 917, 317, 18)}
  ${box("s11-pill", 292, 280, 425, 317, 18)}
  ${ring("s11-w0", 418, 388)}${ring("s11-w1", 700, 388)}${ring("s11-w2", 982, 388)}${ring("s11-w3", 1268, 388)}${ring("s11-w4", 418, 449)}
  <path pathLength="100" id="s11-lw" d="M${X(1268) + 22} ${yW}L1250 ${yW}"/>
  ${box("s11-t0", 448, 461, 710, 495, 9)}${box("s11-t1", 729, 461, 992, 495, 9)}
  <path pathLength="100" id="s11-lt" d="M${X(992) + 4} ${yT}L1250 ${yT}"/>
  ${box("s11-sc", 507, 714, 652, 906, 10)}
  <path pathLength="100" id="s11-ls" d="M${X(652) + 4} ${yS}L1250 ${yS}"/>
</svg>
<div class="callout-label" id="s11-tw" style="top:${yW - 18}px">its weights</div>
<div class="callout-label" id="s11-tt" style="top:${yT - 18}px">its targets</div>
<div class="callout-label" id="s11-ts" style="top:${yS - 36}px">the whole board,<br>rescored</div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s11-m"), { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s11-rig"), { scale: 1 }, { scale: 1.012, duration: T, ease: "none" }, S);
    const tUse = k.word(seg, "use"), tVoice = k.word(seg, "voice"), tW = k.word(seg, "weights"), tT = k.word(seg, "targets");
    const tR = k.word(seg, "rescore"), tB = k.word(seg, "board");
    // the five presets, then the one picked
    k.draw([$("#s11-all")], tUse - 0.2, 0.6, 0, "power2.inOut");
    tl.fromTo($("#s11-all"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, tVoice - 0.25);
    tl.fromTo($("#s11-m .im1"), { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power1.inOut" }, tVoice - 0.2);
    k.draw([$("#s11-pill")], tVoice - 0.05, 0.5, 0, "power2.inOut");
    // its weights and targets
    k.draw(Array.from(el.querySelectorAll(".w")), tW - 0.25, 0.4, 0.35, "power2.inOut");
    k.draw([$("#s11-lw")], tW + 0.2, 0.3, 0, "power2.out");
    k.rise($("#s11-tw"), tW + 0.3, { y: 10, dur: 0.45 });
    k.draw([$("#s11-t0"), $("#s11-t1")], tT - 0.2, 0.45, 0.15, "power2.inOut");
    k.draw([$("#s11-lt")], tT + 0.2, 0.3, 0, "power2.out");
    k.rise($("#s11-tt"), tT + 0.3, { y: 10, dur: 0.45 });
    // the whole board, rescored
    k.draw([$("#s11-sc")], tR - 0.15, 0.6, 0, "power2.inOut");
    k.draw([$("#s11-ls")], tR + 0.35, 0.35, 0, "power2.out");
    k.rise($("#s11-ts"), tB - 0.3, { y: 10, dur: 0.5 });
  },
  sfx(ctx) {
    return [{ name: "keys", at: ctx.word("voice") - 0.2, vol: 0.16 }];
  },
};
