// 07 · Side by side. A real recording of the live desktop (10 Dec 2026), in the mount of 01
// and 05: Docs is open; the clip starts 1.0 s in, so the click on the website icon lands on
// "another" (0.65 s into the scene). Its repository window opens beside Docs and the two
// share the row (settled by about 1.5 s); a numbered outline draws round each on "two" and
// "share", and the HUD counts the second window. On "Home", "Projects" and "search" rings
// land on those dock buttons, named on the left. The recording runs 6.0 s from its trim; the
// still taken right after it (win-two-web, the same frame) holds the last moments.

import { still, clip, overlay, CALLOUT_CSS, badge } from "./_kit.mjs";

const IMG = { w: 3200, h: 2000 };
const VID = { w: 1600, h: 1000 };
const M = { x: 440, y: 216, w: 1040 };
const V0 = 1.0; // the click on the website icon is at 1.65 s of the recording

export default {
  id: "07",
  css: CALLOUT_CSS("s07") + `
#s07-ov .lb { position: absolute; display: flex; flex-direction: column; gap: 8px; white-space: nowrap; }
#s07-ov .lb.l { right: ${1920 - 418}px; align-items: flex-end; }
#s07-ov .lb.r { left: 1500px; align-items: flex-start; }
#s07-ov .lb b { font: 500 21px/1 "JetBrains Mono", monospace; color: var(--ink); letter-spacing: 0.5px; }
#s07-ov .lb i { font: italic var(--serif-w) 30px/1.1 var(--serif); color: var(--link); }
#s07-ov .dk { position: absolute; right: ${1920 - 418}px; display: flex; gap: 14px; align-items: baseline; white-space: nowrap; font: 500 21px/1 "JetBrains Mono", monospace; color: var(--ink); }
#s07-ov .dk span { display: inline-block; }
#s07-ov .dk .dot { color: var(--muted); }
`,
  html(ctx) {
    const m = still(ctx, "win-two-web@2x.png", IMG, { x: 0, y: 0, w: 3200, h: 2000 }, M, { id: "s07-m" });
    return `${ctx.fig(6, "TWO WINDOWS AND THE DOCK · LIVE, 10 DEC 2026")}
${m.html}`;
  },
  extra(ctx) {
    const m = clip(ctx, "open-second.mp4", VID, { x: 0, y: 0, w: 1600, h: 1000 }, M, { id: "s07-m", start: ctx.seg.start, dur: Math.min(ctx.seg.dur, 7.0 - V0 - 0.05), from: V0 });
    const X = (x) => m.X(x), Y = (y) => m.Y(y);
    const ix = X(1540), iy = Y(43); // the website icon
    // the two windows in the shared row (page coordinates, settled)
    const wA = { x: X(8) - 2, y: Y(30) - 6, w: Math.round(792 * m.s) - 2, h: Math.round(840 * m.s) + 12 };
    const wB = { x: X(802) + 2, y: Y(30) - 6, w: Math.round(790 * m.s) - 2, h: Math.round(840 * m.s) + 12 };
    const dock = [[670, "Home"], [738, "Projects"], [881, "Search"]].map(([x, n]) => ({ x: X(x), y: Y(941), n }));
    const dy = Y(941);
    const inner = `<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <circle pathLength="100" class="cp" id="s07-c1" cx="${ix}" cy="${iy}" r="25"/>
  <path pathLength="100" class="cp" id="s07-c1l" d="M${ix + 27} ${iy}L1490 ${iy}"/>
  <rect pathLength="100" class="cp" id="s07-wa" x="${wA.x}" y="${wA.y}" width="${wA.w}" height="${wA.h}" rx="10"/>
  <rect pathLength="100" class="cp" id="s07-wb" x="${wB.x}" y="${wB.y}" width="${wB.w}" height="${wB.h}" rx="10"/>
  ${badge("s07-b1", 1, wA.x + wA.w / 2, wA.y)}
  ${badge("s07-b2", 2, wB.x + wB.w / 2, wB.y)}
  ${dock.map((d, i) => `<circle pathLength="100" class="cp" id="s07-d${i}" cx="${d.x}" cy="${d.y}" r="24"/>`).join("\n  ")}
  <path pathLength="100" class="cp" id="s07-dl" d="M432 ${dy}L${dock[0].x - 26} ${dy}"/>
</svg>
<div class="lb r" id="s07-t1" style="top:${iy - 22}px"><b>quirq-ai/website</b><i>its repository window</i></div>
<div class="lb l" id="s07-t2" style="top:${dy - 58}px"><i>the dock</i></div>
<div class="dk" id="s07-t3" style="top:${dy - 10}px"><span id="s07-n0">Home</span><span class="dot" id="s07-p1">·</span><span id="s07-n1">Projects</span><span class="dot" id="s07-p2">·</span><span id="s07-n2">Search</span></div>`;
    return `${m.video}\n${overlay("s07-ov", ctx.seg.start, ctx.seg.dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo([$("s07-m"), $("s07-m-vw")], { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, S + 0.02);
    // the click on the website icon: 0.65 s into the scene
    const click = S + 0.65;
    k.draw([$("s07-c1")], click - 0.3, 0.3, 0, "power2.out");
    // the new window covers the icon at 0.7 s: the ring goes, the label names the window
    tl.fromTo($("s07-c1"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, click + 0.35);
    k.draw([$("s07-c1l")], click + 0.05, 0.4, 0, "power2.out");
    k.rise($("s07-t1"), click + 0.2, { y: 8, dur: 0.45 });
    k.counter(click + 0.1, "WINDOWS", 2, 0.4);
    // the two share the row
    const two = Math.max(S + 1.5, k.word(seg, "two") - 0.1);
    k.pop([$("s07-b1"), $("s07-b2")], two, { stagger: 0.12 });
    k.draw([$("s07-wa"), $("s07-wb")], k.word(seg, "share") - 0.1, 0.6, 0.15, "power2.inOut");
    // the dock: Home, Projects, Search
    const d = k.word(seg, "dock") - 0.1;
    k.rise($("s07-t2"), d, { y: 8, dur: 0.45 });
    k.draw([$("s07-dl")], d + 0.1, 0.5, 0, "power2.out");
    const words = ["Home,", "Projects", "search"];
    words.forEach((w, i) => {
      const t = k.word(seg, w) - 0.12;
      k.draw([$("s07-d" + i)], t, 0.35, 0, "power2.out");
      const parts = i === 0 ? [$("s07-n0")] : [$("s07-p" + i), $("s07-n" + i)];
      tl.fromTo(parts, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out", stagger: 0.05 }, t);
    });
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.seg.start + 0.65, vol: 0.2 }, { name: "page", at: ctx.seg.start + 0.75, vol: 0.1 }];
  },
};
