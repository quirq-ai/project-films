// 05 · Fly there. A real fly-to, recorded live on 10 Dec 2026 (flyto.mp4 from 0.4 s, cut as
// flyto-cut.mp4: page y 0 to 870). The Search panel lists "Places worth exploring"; a click
// on Santorini opens its card at 0.567 s and the camera leaves at once: 2.4 s of flight (the
// app's default, Globe @2372 `function Q(e,t=2.4)`; frames 17 to 89 of the clip), then the
// tiles sharpen. A ring marks the pick; a stopwatch in the margin counts the flight to 2.4 s;
// on "Santorini" the landing (camera 15 km up, looking straight down) is named.

import { M, COL, clip, overlay, CALLOUT_CSS } from "./_kit.mjs";

const H = 625;
const s = M.w / 1600;
const X = (x) => Math.round(M.x + x * s), Y = (y) => Math.round(M.y + y * s);

export default {
  id: "05",
  css: CALLOUT_CSS("s05") + `
#s05-ov .watch { position: absolute; left: ${COL}px; top: 236px; }
#s05-ov .watch .lab { font: 400 18px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); white-space: nowrap; }
#s05-ov .watch .num { margin-top: 56px; display: flex; align-items: baseline; gap: 14px; }
#s05-ov .watch .num b { font: var(--display-w) 168px/1 var(--display); color: var(--ink); font-variant-numeric: tabular-nums; }
#s05-ov .watch .num span { font: 400 26px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); }
#s05-ov .stack { top: 560px; }
`,
  html(ctx) {
    const m = clip(ctx, "flyto-cut.mp4", M, H, { id: "s05-m", start: ctx.seg.start, dur: ctx.seg.dur });
    return `${ctx.fig(3, "PICK A PLACE, FLY THERE · LIVE")}
${m.frame}`;
  },
  extra(ctx) {
    const m = clip(ctx, "flyto-cut.mp4", M, H, { id: "s05-m", start: ctx.seg.start, dur: ctx.seg.dur });
    // the Santorini row in the list: page (92, 616) to (448, 668); the landing: the place sits
    // at the centre of the map, page (1028, 500)
    const inner = `<svg class="callouts onimg" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" class="cl" id="s05-c1" x="${X(88)}" y="${Y(612)}" width="${X(452) - X(88)}" height="${Y(672) - Y(612)}" rx="10"/>
  <circle pathLength="100" class="cl" id="s05-c2" cx="${X(1028)}" cy="${Y(500)}" r="40"/>
</svg>
<div class="watch" id="s05-w">
  <div class="lab">CAMERA FLIGHT</div>
  <div class="num"><b id="s05-n">0.0</b><span>S</span></div>
</div>
<div class="stack" id="s05-stack">
  <div class="row" id="s05-k1">LANDS <b>15 KM</b> UP</div>
  <div class="row" id="s05-k2">LOOKING <b>STRAIGHT DOWN</b></div>
</div>`;
    return `${m.video}\n${overlay("s05-ov", ctx.seg.start, ctx.seg.dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo([$("s05-m"), $("s05-m-vw")], { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" }, S);
    k.draw([$("s05-c1")], S + 0.12, 0.35, 0, "power2.out");
    tl.fromTo($("s05-c1"), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, S + 0.62);
    k.rise($("s05-w"), S + 0.2, { y: 10, dur: 0.4 });
    // a stopwatch runs at clock speed: linear, from the click to the landing
    const n = $("s05-n"), o = { v: 0 };
    tl.fromTo(o, { v: 0 }, { v: 2.4, duration: 2.4, ease: "none", onUpdate: () => (n.textContent = o.v.toFixed(1)) }, S + 0.567);
    const sa = k.word(seg, "Santorini") - 0.2;
    k.draw([$("s05-c2")], sa, 0.5, 0, "power2.out");
    k.rise([$("s05-k1"), $("s05-k2")], sa + 0.15, { y: 10, dur: 0.5, stagger: 0.15 });
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.seg.start + 0.56, vol: 0.18 }, { name: "tick", at: ctx.seg.start + 2.97, vol: 0.16 }];
  },
};
