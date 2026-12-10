// 09 · Night. The live app at year 10, 01:19 on day 174 (10 Dec 2026), framed like the
// opening: the same tree under the moon. On the words: the GPP readout at 0 on "nothing"; the
// respired readout, 93.1 gC/d, on "breathes"; the net, -93.1 gC/d, on "CO₂". The page's night
// note (below this crop) is left out.

import { still, CALLOUT_CSS } from "./_kit.mjs";

// night-y10@2x.png, page x 353 to 1600, y 128 to 815, shown 1160 wide (as in 01)
const M = { x: 110, y: 214, w: 1160 }, SC = 1160 / 1247;
const X = (x) => Math.round(M.x + (x - 353) * SC), Y = (y) => Math.round(M.y + (y - 128) * SC);
const BOX = { gpp: [1280, 1378], resp: [1383, 1480], net: [1485, 1584] };
const BY0 = Y(320), BY1 = Y(366);

export default {
  id: "09",
  css: CALLOUT_CSS("s09"),
  html(ctx) {
    const m = still(ctx, "night-y10@2x.png", { w: 3200, h: 2000 }, { x: 706, y: 256, w: 2494, h: 1374 }, M, { id: "s09-m" });
    const R = M.x + M.w, mid = Math.round((BY0 + BY1) / 2);
    const bx = (n) => ({ x0: X(BOX[n][0]), x1: X(BOX[n][1]), cx: Math.round((X(BOX[n][0]) + X(BOX[n][1])) / 2) });
    const g = bx("gpp"), r = bx("resp"), n = bx("net");
    const yG = BY0 - 34, yR = BY1 + 40;
    const rect = (id, b) => `<rect pathLength="100" class="cl" id="${id}" x="${b.x0}" y="${BY0}" width="${b.x1 - b.x0}" height="${BY1 - BY0}" rx="8"/>`;
    return `<div class="fig" id="s09-fig"><span>LIVE</span><i></i><span>YEAR 10 · 01:19, DAY 174 · 10 DEC 2026</span></div>
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  ${rect("s09-c1", g)}
  <path pathLength="100" class="cl" id="s09-l1a" d="M${g.cx} ${BY0 - 6}V${yG}H${R}"/>
  <path pathLength="100" class="cp" id="s09-l1b" d="M${R + 6} ${yG}H${R + 30}"/>
  ${rect("s09-c2", r)}
  <path pathLength="100" class="cl" id="s09-l2a" d="M${r.cx} ${BY1 + 6}V${yR}H${R}"/>
  <path pathLength="100" class="cp" id="s09-l2b" d="M${R + 6} ${yR}H${R + 30}"/>
  ${rect("s09-c3", n)}
  <path pathLength="100" class="cl" id="s09-l3a" d="M${n.x1 + 6} ${mid}H${R}"/>
  <path pathLength="100" class="cp" id="s09-l3b" d="M${R + 6} ${mid}H${R + 30}"/>
</svg>
<div class="callout-label" id="s09-t1" style="left:${R + 40}px;top:${yG - 19}px">fixed: 0</div>
<div class="callout-label" id="s09-t2" style="left:${R + 40}px;top:${yR - 19}px">breathing: 93.1 gC a day</div>
<div class="callout-label" id="s09-t3" style="left:${R + 40}px;top:${mid - 19}px">a net loss, as CO₂</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s09-m"), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.02);
    k.rise($("#s09-fig"), S + 0.1, { y: 8, dur: 0.5 });
    const beat = (i, t) => {
      k.draw([$(`#s09-c${i}`)], t, 0.45, 0, "power2.inOut");
      k.draw([$(`#s09-l${i}a`)], t + 0.3, 0.35, 0, "power2.out");
      k.draw([$(`#s09-l${i}b`)], t + 0.6, 0.15, 0, "power2.out");
      k.rise($(`#s09-t${i}`), t + 0.66, { y: 8, dur: 0.45 });
    };
    beat(1, k.word(seg, "nothing") - 0.15);
    beat(2, k.word(seg, "breathes") - 0.15);
    beat(3, k.word(seg, "CO₂") - 0.3);
  },
};
