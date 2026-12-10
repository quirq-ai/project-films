// 01 · Block ten. The hook: the sandbox's #general, as Aster Labs' own peer holds it (the
// project's own screenshot, docs/screens/chat.png), cropped to the messages and the start of
// the "Under the hood" panel. The view eases back from tight on Alice's Friday message while
// COMMONS · BLOCKS counts up to 11 (blocks 0 to 10). Callouts land on the words: the
// endorsement on "endorsed", block 10 (in the message and in the panel) on "block", and the
// commit time on "committed".

import { mount } from "./_mount.mjs";

// chat.png pixels (2160x1350): the messages and the panel's first two blocks.
const CROP = { x: 495, y: 150, w: 1655, h: 550 };
const M = { x: 166, y: 236, w: 1588 };

export default {
  id: "01",
  css: `
#s01 .src { position: absolute; left: 120px; top: 168px; display: flex; align-items: center; gap: 14px; font: 400 17px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); }
#s01 .src b { font-weight: 500; color: var(--ink2); }
#s01 .src i { display: block; width: 40px; height: 1.5px; background: var(--line); }
#s01 .rig { position: absolute; inset: 0; }
#s01 .callouts .ul { stroke-width: 3; }
`,
  html(ctx) {
    const m = mount(ctx, "repo-chat.png", CROP, M, { id: "s01-m" });
    const { X, Y } = m;
    // the receipt line under Alice's 07:30 PM message, and block 10 in the message and the panel
    const uy = Y(676) + 5;
    const ring = (id, x0, y0, x1, y1, pad = 6, rx = 9) => `<rect pathLength="100" id="${id}" x="${X(x0) - pad}" y="${Y(y0) - pad}" width="${X(x1) - X(x0) + 2 * pad}" height="${Y(y1) - Y(y0) + 2 * pad}" rx="${rx}"/>`;
    return `<div class="src" id="s01-src"><b>SCREENSHOT</b><i></i><span>THE SANDBOX · #general</span></div>
<div class="rig" id="s01-rig">
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <path pathLength="100" class="ul" id="s01-ue" d="M${X(580)} ${uy}L${X(983)} ${uy}"/>
  ${ring("s01-rb", 604, 627, 690, 643, 5, 7)}
  ${ring("s01-rp", 1556, 266, 2136, 316, 4, 12)}
  <path pathLength="100" class="ul" id="s01-uc" d="M${X(1137)} ${uy}L${X(1296)} ${uy}"/>
</svg>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s01-m"), { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" }, S + 0.05);
    // tight on the Friday message, then back to the whole view, then a slow drift
    const rig = $("#s01-rig");
    tl.fromTo(rig, { scale: 1.04, transformOrigin: "34% 62%" }, { scale: 1, duration: 1.4, ease: "power3.inOut" }, S);
    tl.fromTo(rig, { scale: 1 }, { scale: 1.012, duration: Math.max(0.2, T - 1.4), ease: "none", immediateRender: false }, S + 1.4);
    tl.fromTo($("#s01-src"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.15);
    k.counter(S + 0.35, "COMMONS · BLOCKS", 11, 2.6);
    k.draw([$("#s01-ue")], k.word(seg, "endorsed") - 0.1, 0.6, 0, "power2.inOut");
    const b = k.word(seg, "block");
    k.draw([$("#s01-rb")], b - 0.15, 0.5, 0, "power2.inOut");
    k.draw([$("#s01-rp")], b + 0.2, 0.7, 0, "power2.inOut");
    k.draw([$("#s01-uc")], k.word(seg, "committed") - 0.1, 0.5, 0, "power2.inOut");
  },
  sfx(ctx) {
    const S = ctx.seg.start;
    return [
      { name: "tick", at: S + 0.6, vol: 0.16 },
      { name: "tick", at: S + 1.5, vol: 0.16 },
      { name: "tick", at: S + 2.6, vol: 0.18 },
      { name: "pencil", at: ctx.word("endorsed") - 0.1, vol: 0.16 },
      { name: "pencil", at: ctx.word("block") + 0.2, vol: 0.16 },
    ];
  },
};
