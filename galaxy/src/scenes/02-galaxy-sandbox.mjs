// 02 · Galaxy Sandbox. The name lands on "Galaxy", the promise under it, beside the live app
// as it opens (the Trio, 10 Dec 2026, with its own hint and dock). Callouts on the words: the
// hint on "hurl", the big blue spiral (2,400 stars round one core) on "spiral".

import { still, CALLOUT_CSS } from "./_kit.mjs";

// trio-app.png is page x 0 to 1600, y 100 to 1000 at 1.44375 file px per page px
const M = { x: 720, y: 236, w: 1060 };
const PX = (x) => Math.round(M.x + x * 0.6625), PY = (y) => Math.round(M.y + (y - 100) * 0.6625);

export default {
  id: "02",
  css: CALLOUT_CSS("s02") + `
#s02 .rig { position: absolute; inset: 0; }
#s02 .nm { position: absolute; left: 120px; top: 200px; font: var(--display-w) 118px/0.98 var(--display); color: var(--ink); }
#s02 .nm div { display: block; }
#s02 .rule { position: absolute; left: 124px; top: 466px; width: 380px; height: 2px; background: var(--ink); transform-origin: 0 50%; }
#s02 .promise { position: absolute; left: 122px; top: 488px; font: italic var(--serif-w) 34px/1.25 var(--serif); color: var(--ink2); white-space: nowrap; }
`,
  html(ctx) {
    const m = still(ctx, "trio-app.png", { w: 2310, h: 1300 }, { x: 0, y: 0, w: 2310, h: 1300 }, M, { id: "s02-m" });
    // the hint pill, page (568, 822) to (1031, 851); the blue spiral, centre page (458, 405)
    const hint = { x: PX(568) - 6, y: PY(822) - 7, w: PX(1031) - PX(568) + 12, h: PY(851) - PY(822) + 14 };
    const sp = { cx: PX(458), cy: PY(405), rx: 190, ry: 186 };
    const a = (150 * Math.PI) / 180, sx = Math.round(sp.cx + sp.rx * Math.cos(a)), sy = Math.round(sp.cy + sp.ry * Math.sin(a));
    const hy = hint.y + hint.h / 2, sly = 604;
    return `<div class="nm" id="s02-nm"><div id="s02-n1" data-layout-allow-overlap>Galaxy</div><div id="s02-n2" data-layout-allow-overlap>Sandbox</div></div>
<div class="rule" id="s02-rule"></div>
<div class="promise" id="s02-promise">Spiral galaxies you throw by hand.</div>
<div class="rig" id="s02-rig">
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" class="cl" id="s02-c1" x="${hint.x}" y="${hint.y}" width="${hint.w}" height="${hint.h}" rx="${hint.h / 2}"/>
  <path pathLength="100" class="cl" id="s02-l1a" d="M${hint.x - 6} ${hy}H${M.x}"/>
  <path pathLength="100" class="cp" id="s02-l1b" d="M${M.x - 6} ${hy}H300"/>
  <ellipse pathLength="100" class="cl" id="s02-c2" cx="${sp.cx}" cy="${sp.cy}" rx="${sp.rx}" ry="${sp.ry}"/>
  <path pathLength="100" class="cl" id="s02-l2a" d="M${sx - 4} ${sy + 3}L${M.x} ${sly}"/>
  <path pathLength="100" class="cp" id="s02-l2b" d="M${M.x - 6} ${sly}H560"/>
</svg>
<div class="callout-label" id="s02-t1" style="left:122px;top:${hy - 19}px">drag to hurl</div>
<div class="callout-label" id="s02-t2" style="left:122px;top:${sly - 19}px">a spiral: 2,400 stars, one core</div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s02-m"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.04);
    tl.fromTo($("#s02-rig"), { scale: 1, transformOrigin: "60% 45%" }, { scale: 1.016, duration: T, ease: "none" }, S);
    const g = k.word(seg, "Galaxy");
    k.rise([$("#s02-n1"), $("#s02-n2")], g - 0.3, { y: 26, dur: 0.8, stagger: 0.16 });
    k.strike($("#s02-rule"), k.word(seg, "Sandbox") - 0.05, 0.7);
    k.rise($("#s02-promise"), k.word(seg, "Sandbox") + 0.3, { y: 12, dur: 0.7 });
    const beats = [["hurl", 1], ["spiral", 2]];
    for (const [w, i] of beats) {
      const t = k.word(seg, w) - 0.15;
      k.draw([$(`#s02-c${i}`)], t, 0.55, 0, "power2.inOut");
      k.draw([$(`#s02-l${i}a`)], t + 0.32, 0.35, 0, "power2.out");
      k.draw([$(`#s02-l${i}b`)], t + 0.62, 0.3, 0, "power2.out");
      k.rise($(`#s02-t${i}`), t + 0.7, { y: 10, dur: 0.5 });
    }
  },
};
