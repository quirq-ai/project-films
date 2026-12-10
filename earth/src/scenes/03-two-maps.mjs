// 03 · Two maps. The same view of Kyoto twice, captured live on 10 Dec 2026: Esri's satellite
// imagery (kyoto-sat), then the street map after one click on "Maps" (kyoto-map). The page
// crop leaves out the side panel and the credit row. On "switch" a ring finds the map-type
// switch; on "street" the street map wipes in over the satellite image, left to right, and
// the margin names the two Esri services (Globe @860 and @944).

import { M, COL, still, CALLOUT_CSS } from "./_kit.mjs";

const CROP = { x: 456, y: 96, w: 1144, h: 650 };

export default {
  id: "03",
  css: CALLOUT_CSS("s03") + `
#s03 .im1 { clip-path: inset(0 0 0 0); }
#s03 .stack { top: 250px; }
#s03 .big { position: absolute; left: ${COL}px; font: var(--display-w) 56px/1.05 var(--display); color: var(--ink); white-space: nowrap; }
#s03 .svc { position: absolute; left: ${COL}px; font: 400 17px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
#s03 .rule { position: absolute; left: ${COL}px; width: 420px; height: 1.5px; background: var(--line); }
`,
  html(ctx) {
    const m = still(ctx, ["kyoto-sat", "kyoto-map"], CROP, M, { id: "s03-m" });
    const X = m.X, Y = m.Y;
    return `${ctx.fig(1, "TWO BASE MAPS · KYOTO, LIVE")}
${m.html}
<svg class="callouts onimg" viewBox="0 0 1920 1080" width="1920" height="1080" style="position:absolute;left:0;top:0">
  <rect pathLength="100" class="cl" id="s03-c1" x="${X(1406)}" y="${Y(126)}" width="${X(1582) - X(1406)}" height="${Y(174) - Y(126)}" rx="20"/>
  <circle pathLength="100" class="cl" id="s03-c2" cx="${X(1028)}" cy="${Y(500)}" r="44"/>
</svg>
<div class="big" id="s03-b1" style="top:236px">Satellite</div>
<div class="svc" id="s03-v1" style="top:306px">ESRI WORLD_IMAGERY</div>
<div class="rule" id="s03-r" style="top:350px"></div>
<div class="big" id="s03-b2" style="top:380px">Street map</div>
<div class="svc" id="s03-v2" style="top:450px">ESRI WORLD_STREET_MAP</div>
<div class="callout-label" id="s03-t" style="left:${COL}px;top:520px">same place, same view,<br>one click apart</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo($("s03-m"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.02);
    tl.fromTo($("s03-m-cam"), { scale: 1.03, transformOrigin: "60% 55%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.rise([$("s03-b1"), $("s03-v1")], S + 0.3, { y: 10, dur: 0.6, stagger: 0.1 });
    k.strike($("s03-r"), S + 0.6, 0.5);
    const sw = k.word(seg, "switch") - 0.1;
    k.draw([$("s03-c1")], sw, 0.45, 0, "power2.out");
    const st = k.word(seg, "street") - 0.15;
    tl.fromTo($("s03-m-i1"), { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.0, ease: "power2.inOut" }, st);
    k.rise([$("s03-b2"), $("s03-v2")], st + 0.2, { y: 10, dur: 0.6, stagger: 0.1 });
    tl.fromTo([$("s03-b1"), $("s03-v1")], { opacity: 1 }, { opacity: 0.45, duration: 0.5, ease: "none", immediateRender: false }, st + 0.3);
    k.draw([$("s03-c2")], k.word(seg, "Kyoto") - 0.15, 0.5, 0, "power2.out");
    k.rise($("s03-t"), k.word(seg, "Kyoto") + 0.2, { y: 10, dur: 0.5 });
    tl.fromTo($("s03-c1"), { opacity: 1 }, { opacity: 0, duration: 0.35, ease: "none", immediateRender: false }, st + 1.2);
  },
};
