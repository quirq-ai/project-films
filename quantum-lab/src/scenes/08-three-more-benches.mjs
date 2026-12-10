// 08 · Three more benches, one mount, live (10 Dec 2026), each on its words:
//   uncertainty (unc-squeeze.mp4 from 3.6 s to its end, page y 55 to 829, the last frame held
//     1.0 s): the position wave is squeezed from 0.33 to 0.15 nm and the velocity spread
//     widens from 176 to 383 km/s;
//   spin (spin-zxz.mp4 from 4.2 s, page y 215 to 989): analyzers Z, X, Z; every atom leaves
//     the last one up or down;
//   entanglement (bell-both.png, page y 215 to 989): Bell's test, S = 2.84 ± 0.04 for
//     entangled pairs, 1.95 ± 0.06 for classical twins, "any instructions: 2 at most".
// The index at the right follows the app's own bench numbers, and so does the HUD; each row's
// reading arrives once the mount has shown it.

import { still, clip, overlay, CALLOUT_CSS } from "./_kit.mjs";

const M = { x: 110, y: 228, w: 980 }, H = 620;
const s = 980 / 1224;
const X = (x) => Math.round(M.x + x * s);
const Yu = (y) => Math.round(M.y + (y - 55) * s), Yb = (y) => Math.round(M.y + (y - 215) * s);
const CX = M.x + M.w + 42;

export default {
  id: "08",
  css: CALLOUT_CSS("s08") + `
#s08 .idx { position: absolute; left: ${CX}px; top: 250px; width: ${1810 - CX}px; }
#s08 .idx .row { height: 170px; }
#s08 .idx .hd { display: flex; align-items: baseline; gap: 20px; }
#s08 .idx .n { font: 400 18px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); }
#s08 .idx .w { font: var(--display-w) 58px/1 var(--display); color: var(--ink); }
#s08 .idx .rd { margin-top: 14px; padding-left: 46px; font: italic var(--serif-w) 29px/1.25 var(--serif); color: var(--link); white-space: nowrap; }
`,
  html(ctx) {
    const m = still(ctx, "bell-both@2x.png", { w: 3200, h: 2000 }, { x: 0, y: 430, w: 2448, h: 1548 }, M, { id: "s08-m" });
    const row = (i, n, w, rd) => `<div class="row" id="s08-i${i}"><div class="hd"><span class="n">${n}</span><span class="w">${w}</span></div><div class="rd" id="s08-r${i}">${rd}</div></div>`;
    return `${ctx.fig(ctx.seg.fig, "UNCERTAINTY · SPIN · ENTANGLEMENT · LIVE")}
${m.html}
<div class="idx">${row(1, "02", "Uncertainty", "0.15 nm wide, its speed spreads to 383 km/s")}${row(2, "05", "Spin", "up or down, never in between")}${row(3, "06", "Entanglement", "S = 2.84, where any instructions stop at 2")}</div>`;
  },
  extra(ctx) {
    const S = ctx.seg.start, end = S + ctx.seg.dur;
    const tSpin = ctx.word("Spin") - 0.35, tBell = ctx.word("Entangled") - 0.3;
    const u = clip(ctx, "s08-unc.mp4", M, H, { id: "s08-u", start: S, dur: tSpin + 0.4 - S });
    const p = clip(ctx, "s08-spin.mp4", M, H, { id: "s08-p", start: tSpin, dur: tBell + 0.4 - tSpin });
    // uncertainty: the "Δv = ... km/s" label and its bar at the end of the squeeze, page (600 to
    // 873, 443 to 463)
    const c1 = { cx: X(736), cy: Yu(453), rx: 124, ry: 22 };
    // spin: the two counters at the end of the line, page (1134 to 1200, 330 to 470)
    const c2 = { cx: X(1165), cy: Yb(398), rx: 44, ry: 66 };
    // Bell: "S = 2.84 ± 0.04", page (1090 to 1195, 828 to 845); "any instructions: 2 at most", page y 912
    const c3 = { cx: X(1142), cy: Yb(836), rx: 56, ry: 15 }, ux1 = X(978), ux2 = X(1110), uy = Yb(926);
    const inner = `<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <ellipse pathLength="100" class="cl" id="s08-c1" cx="${c1.cx}" cy="${c1.cy}" rx="${c1.rx}" ry="${c1.ry}"/>
  <ellipse pathLength="100" class="cl" id="s08-c2" cx="${c2.cx}" cy="${c2.cy}" rx="${c2.rx}" ry="${c2.ry}"/>
  <ellipse pathLength="100" class="cl" id="s08-c3" cx="${c3.cx}" cy="${c3.cy}" rx="${c3.rx}" ry="${c3.ry}"/>
  <path pathLength="100" class="cl" id="s08-c4" d="M${ux1} ${uy}H${ux2}"/>
</svg>`;
    return `${u.video}\n${p.video}\n${overlay("s08-ov", S, end - S, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    const tSpin = k.word(seg, "Spin") - 0.35, tBell = k.word(seg, "Entangled") - 0.3;
    tl.fromTo([$("s08-m"), $("s08-u-vw")], { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.02);
    // the index: all three rise, the current one stays bright
    k.rise([$("s08-i1"), $("s08-i2"), $("s08-i3")], S + 0.1, { y: 10, dur: 0.5, stagger: 0.07 });
    tl.fromTo([$("s08-i2"), $("s08-i3")], { opacity: 0.32 }, { opacity: 0.32, duration: 0.01, immediateRender: false }, S + 0.65);
    const swap = (from, to, t) => {
      tl.fromTo($(from), { opacity: 1 }, { opacity: 0.32, duration: 0.35, ease: "none", immediateRender: false }, t);
      tl.fromTo($(to), { opacity: 0.32 }, { opacity: 1, duration: 0.35, ease: "none", immediateRender: false }, t);
    };
    swap("s08-i1", "s08-i2", tSpin);
    swap("s08-i2", "s08-i3", tBell);
    k.counter(S + 0.05, "BENCH", 2, 0.6);
    k.counter(tSpin + 0.1, "BENCH", 5, 0.6);
    k.counter(tBell + 0.1, "BENCH", 6, 0.6);
    // each reading once the mount has shown it (the squeeze reaches 383 km/s at about S + 2.9)
    k.rise($("s08-r1"), Math.max(k.word(seg, "spreads") + 0.2, S + 2.75), { y: 8, dur: 0.45 });
    k.rise($("s08-r2"), k.word(seg, "down") - 0.1, { y: 8, dur: 0.45 });
    k.rise($("s08-r3"), k.word(seg, "two") - 0.2, { y: 8, dur: 0.45 });
    // the mount's captures change on the words: spin fades in over the squeeze, then gives way to Bell's test
    tl.fromTo($("s08-p-vw"), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power1.inOut" }, tSpin);
    tl.fromTo($("s08-p-vw"), { opacity: 1 }, { opacity: 0, duration: 0.35, ease: "power1.inOut", immediateRender: false }, tBell);
    // callouts on "spreads", "up", "limit" and "two"
    const t1 = k.word(seg, "spreads") - 0.2;
    k.draw([$("s08-c1")], t1, 0.5, 0, "power2.inOut");
    tl.fromTo($("s08-c1"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, tSpin);
    const t2 = k.word(seg, "up") - 0.15;
    k.draw([$("s08-c2")], t2, 0.5, 0, "power2.inOut");
    tl.fromTo($("s08-c2"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, tBell);
    k.draw([$("s08-c3")], k.word(seg, "beat") - 0.1, 0.5, 0, "power2.inOut");
    k.draw([$("s08-c4")], k.word(seg, "limit") - 0.1, 0.45, 0, "power2.inOut");
  },
};
