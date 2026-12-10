// 05 · Click. A real recording of the live desktop (10 Dec 2026), in the mount of 01: the
// clip starts 1.1 s in, so the click on Docs lands on "Docs" (0.75 s into the scene). The
// window opens at once and docs.quirq.dev loads in it by about 1.9 s ("opens"). A ring marks
// the icon at the click, with the address it goes to; on "window" the window's outline draws
// and its site is named; on "dock" a ring lands on the dock's Open windows button and its
// badge, 1, as the HUD counts the window. Under the video sits the still taken right after
// the recording (win-docs), the same frame, for the clip's last moments.

import { still, clip, overlay, CALLOUT_CSS } from "./_kit.mjs";

const IMG = { w: 3200, h: 2000 };
const VID = { w: 1600, h: 1000 };
const M = { x: 440, y: 216, w: 1040 };
const V0 = 1.1; // the clip's head trim: the click on Docs is at 1.85 s of the recording

export default {
  id: "05",
  css: CALLOUT_CSS("s05") + `
#s05-ov .lb { position: absolute; display: flex; flex-direction: column; gap: 8px; white-space: nowrap; }
#s05-ov .lb.l { right: ${1920 - 418}px; align-items: flex-end; }
#s05-ov .lb.r { left: 1500px; align-items: flex-start; }
#s05-ov .lb b { font: 500 21px/1 "JetBrains Mono", monospace; color: var(--ink); letter-spacing: 0.5px; }
#s05-ov .lb i { font: italic var(--serif-w) 30px/1.1 var(--serif); color: var(--link); }
`,
  html(ctx) {
    const m = still(ctx, "win-docs@2x.png", IMG, { x: 0, y: 0, w: 3200, h: 2000 }, M, { id: "s05-m" });
    return `${ctx.fig(4, "OPENING DOCS · LIVE, 10 DEC 2026")}
${m.html}`;
  },
  extra(ctx) {
    const m = clip(ctx, "open-docs.mp4", VID, { x: 0, y: 0, w: 1600, h: 1000 }, M, { id: "s05-m", start: ctx.seg.start, dur: Math.min(ctx.seg.dur, 6.966 - V0 - 0.05), from: V0 });
    // page coordinates (1600x1000) to the screen
    const X = (x) => m.X(x), Y = (y) => m.Y(y);
    const ix = X(60), iy = Y(211); // the Docs icon
    const w0 = { x: X(165) - 6, y: Y(30) - 6, w: Math.round((1433 - 165) * m.s) + 12, h: Math.round((870 - 30) * m.s) + 12 };
    const ly = Y(182); // between argus-code and quirqy on the right column
    const dx = X(937), dy = Y(941); // Open windows on the dock
    const inner = `<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <circle pathLength="100" class="cp" id="s05-c1" cx="${ix}" cy="${iy}" r="25"/>
  <path pathLength="100" class="cp" id="s05-c1l" d="M${ix - 27} ${iy}L432 ${iy}"/>
  <rect pathLength="100" class="cp" id="s05-c2" x="${w0.x}" y="${w0.y}" width="${w0.w}" height="${w0.h}" rx="10"/>
  <path pathLength="100" class="cp" id="s05-c2l" d="M${w0.x + w0.w} ${ly}L1490 ${ly}"/>
  <circle pathLength="100" class="cp" id="s05-c3" cx="${dx}" cy="${dy}" r="27"/>
  <path pathLength="100" class="cp" id="s05-c3l" d="M${dx + 29} ${dy}L1490 ${dy}"/>
</svg>
<div class="lb l" id="s05-t1" style="top:${iy - 22}px"><b>/launch/docs</b><i>its own address</i></div>
<div class="lb r" id="s05-t2" style="top:${ly - 22}px"><b>docs.quirq.dev</b><i>framed in a window</i></div>
<div class="lb r" id="s05-t3" style="top:${dy - 22}px"><b>OPEN WINDOWS</b><i>the dock counts 1</i></div>`;
    return `${m.video}\n${overlay("s05-ov", ctx.seg.start, ctx.seg.dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo([$("s05-m"), $("s05-m-vw")], { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, S + 0.02);
    // the click: 0.75 s into the scene (1.85 s of the recording)
    const click = S + 0.75;
    k.draw([$("s05-c1")], click - 0.25, 0.35, 0, "power2.out");
    k.draw([$("s05-c1l")], click, 0.4, 0, "power2.out");
    k.rise($("s05-t1"), click + 0.15, { y: 8, dur: 0.45 });
    k.counter(S + 0.02, "WINDOWS", 0, 0.01);
    k.counter(click + 0.1, "WINDOWS", 1, 0.4);
    // the window, framed (the page is in by 1.9 s of the scene)
    const win = Math.max(S + 1.9, k.word(seg, "window.") - 0.15);
    k.draw([$("s05-c2")], win, 0.6, 0, "power2.inOut");
    k.draw([$("s05-c2l")], win + 0.35, 0.4, 0, "power2.out");
    k.rise($("s05-t2"), win + 0.5, { y: 8, dur: 0.45 });
    // the dock counts it
    const dock = k.word(seg, "dock") - 0.1;
    k.draw([$("s05-c3")], dock, 0.4, 0, "power2.out");
    k.draw([$("s05-c3l")], dock + 0.25, 0.4, 0, "power2.out");
    k.rise($("s05-t3"), dock + 0.4, { y: 8, dur: 0.45 });
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.seg.start + 0.75, vol: 0.2 }, { name: "page", at: ctx.seg.start + 0.85, vol: 0.1 }];
  },
};
