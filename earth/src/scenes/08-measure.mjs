// 08 · Measure (night). The measurement made live on 10 Dec 2026: flown to Reykjavík, a click
// at the centre of the view (where the place sits), flown to Cape Town, a second click. The
// capture is the Cape Town end: the app's yellow geodesic arrives from the north with its
// label "11,463.6 km", and the Measure panel shows TOTAL DISTANCE 11,463.59 km, 2 points,
// both points' coordinates. On "Click" a ring finds the second point; on "Reykjavík" the
// point list; on the number the total, which the margin repeats large.

import { M, COL, still, CALLOUT_CSS } from "./_kit.mjs";

const CROP = { x: 72, y: 64, w: 1128, h: 642 };

export default {
  id: "08",
  css: CALLOUT_CSS("s08") + `
#s08 .lab { position: absolute; left: ${COL}px; font: 400 18px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); white-space: nowrap; }
#s08 .num { position: absolute; left: ${COL - 4}px; top: 300px; font: var(--display-w) 112px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s08 .unit { position: absolute; left: ${COL}px; top: 432px; font: 400 22px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); white-space: nowrap; }
#s08 .pts { position: absolute; left: ${COL}px; top: 520px; }
#s08 .pts div { font: 400 18px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--ink2); white-space: nowrap; margin-bottom: 18px; }
#s08 .pts div b { font-weight: 500; letter-spacing: 4px; color: var(--ink); margin-right: 12px; }
`,
  html(ctx) {
    const m = still(ctx, "measure-ct", CROP, M, { id: "s08-m" });
    const X = m.X, Y = m.Y;
    return `${ctx.fig(5, "MEASURE · REYKJAVÍK TO CAPE TOWN, LIVE")}
${m.html}
<svg class="callouts onimg" viewBox="0 0 1920 1080" width="1920" height="1080" style="position:absolute;left:0;top:0">
  <circle pathLength="100" class="cl" id="s08-c1" cx="${X(1027)}" cy="${Y(532)}" r="30"/>
  <rect pathLength="100" class="cl" id="s08-c2" x="${X(94)}" y="${Y(594)}" width="${X(432) - X(94)}" height="${Y(682) - Y(594)}" rx="10"/>
  <rect pathLength="100" class="cl" id="s08-c3" x="${X(94)}" y="${Y(365)}" width="${X(429) - X(94)}" height="${Y(516) - Y(365)}" rx="16"/>
</svg>
<div class="lab" id="s08-l0" style="top:250px">TOTAL DISTANCE · THE APP</div>
<div class="num" id="s08-n">11,463.59</div>
<div class="unit" id="s08-u">KM · SURFACE DISTANCE</div>
<div class="pts" id="s08-p">
  <div id="s08-p1"><b>1</b>REYKJAVÍK</div>
  <div id="s08-p2"><b>2</b>CAPE TOWN</div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo($("s08-m"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.02);
    tl.fromTo($("s08-m-cam"), { scale: 1.035, transformOrigin: "40% 60%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.draw([$("s08-c1")], k.word(seg, "Click") - 0.05, 0.45, 0, "power2.out");
    k.draw([$("s08-c2")], k.word(seg, "Reykjavík") - 0.15, 0.5, 0, "power2.out");
    k.rise([$("s08-p1"), $("s08-p2")], k.word(seg, "Reykjavík") - 0.05, { y: 8, dur: 0.45, stagger: 0.35 });
    const n = k.word(seg, "11,463.6") - 0.15;
    k.draw([$("s08-c3")], n, 0.5, 0, "power2.out");
    k.rise($("s08-l0"), n, { y: 8, dur: 0.45 });
    k.rise($("s08-n"), n + 0.1, { y: 16, dur: 0.7 });
    k.rise($("s08-u"), n + 0.35, { y: 8, dur: 0.5 });
    tl.fromTo([$("s08-c1"), $("s08-c2")], { opacity: 1 }, { opacity: 0, duration: 0.4, ease: "none", immediateRender: false }, n + 0.2);
  },
};
