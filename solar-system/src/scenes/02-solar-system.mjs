// 02 · Solar System. The name lands on "Solar", the promise under it, beside the live app as
// it opens (10 Dec 2026, 09:12 UTC on its own clock, time running at 2 days a second). Callouts
// on the words: the app's own subtitle ("Real orbital mechanics from a mean-element
// ephemeris") on "ephemeris", the eclipse predictor panel on "predictor". Their labels sit
// above the mount with short leaders down to what they name.

import { still, CALLOUT_CSS } from "./_kit.mjs";

// open@2x.png is the 1600x1000 page at 2x; the mount shows page y 0 to 950
const M = { x: 720, y: 248, w: 1060 };
const S2 = 1060 / 1600, PX = (x) => Math.round(M.x + x * S2), PY = (y) => Math.round(M.y + y * S2);

export default {
  id: "02",
  css: CALLOUT_CSS("s02") + `
#s02 .rig { position: absolute; inset: 0; }
#s02 .nm { position: absolute; left: 120px; top: 236px; font: var(--display-w) 132px/0.96 var(--display); color: var(--ink); }
#s02 .nm div { display: block; }
#s02 .rule { position: absolute; left: 124px; top: 520px; width: 420px; height: 2px; background: var(--ink); transform-origin: 0 50%; }
#s02 .promise { position: absolute; left: 122px; top: 544px; font: italic var(--serif-w) 36px/1.25 var(--serif); color: var(--ink2); white-space: nowrap; }
`,
  html(ctx) {
    const m = still(ctx, "open@2x.png", { w: 3200, h: 2000 }, { x: 0, y: 0, w: 3200, h: 1900 }, M, { id: "s02-m" });
    // the subtitle, page (31, 61) to (262, 94); the predictor panel, page (1265, 16) to (1585, 152)
    const sub = { x: PX(31) - 5, y: PY(61) - 4, w: PX(262) - PX(31) + 10, h: PY(94) - PY(61) + 8 };
    const pr = { x: PX(1265) - 5, y: PY(16) - 5, w: PX(1585) - PX(1265) + 10, h: PY(152) - PY(16) + 10 };
    const lx1 = sub.x + 24, lx2 = pr.x + pr.w - 40;
    return `<div class="nm" id="s02-nm"><div id="s02-n1" data-layout-allow-overlap>Solar</div><div id="s02-n2" data-layout-allow-overlap>System</div></div>
<div class="rule" id="s02-rule"></div>
<div class="promise" id="s02-promise">Real orbits, and the next eclipse.</div>
<div class="rig" id="s02-rig">
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" class="cl" id="s02-c1" x="${sub.x}" y="${sub.y}" width="${sub.w}" height="${sub.h}" rx="6"/>
  <path pathLength="100" class="cl" id="s02-l1a" d="M${lx1} ${sub.y - 4}V${M.y}"/>
  <path pathLength="100" class="cp" id="s02-l1b" d="M${lx1} ${M.y - 6}V228"/>
  <rect pathLength="100" class="cl" id="s02-c2" x="${pr.x}" y="${pr.y}" width="${pr.w}" height="${pr.h}" rx="12"/>
  <path pathLength="100" class="cl" id="s02-l2a" d="M${lx2} ${pr.y - 4}V${M.y}"/>
  <path pathLength="100" class="cp" id="s02-l2b" d="M${lx2} ${M.y - 6}V228"/>
</svg>
<div class="callout-label" id="s02-t1" style="left:${lx1 - 12}px;top:190px">a mean-element ephemeris</div>
<div class="callout-label" id="s02-t2" style="right:${1920 - lx2 - 12}px;top:190px">the eclipse predictor</div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s02-m"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.04);
    tl.fromTo($("#s02-rig"), { scale: 1, transformOrigin: "70% 50%" }, { scale: 1.012, duration: T, ease: "none" }, S);
    const g = k.word(seg, "Solar");
    k.rise([$("#s02-n1"), $("#s02-n2")], g - 0.3, { y: 26, dur: 0.8, stagger: 0.16 });
    k.strike($("#s02-rule"), k.word(seg, "System") - 0.05, 0.7);
    k.rise($("#s02-promise"), k.word(seg, "System") + 0.35, { y: 12, dur: 0.7 });
    const beats = [["ephemeris", 1], ["predictor", 2]];
    for (const [w, i] of beats) {
      const t = k.word(seg, w) - 0.2;
      k.draw([$(`#s02-c${i}`)], t, 0.55, 0, "power2.inOut");
      k.draw([$(`#s02-l${i}a`)], t + 0.35, 0.25, 0, "power2.out");
      k.draw([$(`#s02-l${i}b`)], t + 0.55, 0.2, 0, "power2.out");
      k.rise($(`#s02-t${i}`), t + 0.62, { y: 8, dur: 0.5 });
    }
  },
};
