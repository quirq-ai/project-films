// 02 · Quantum Lab. The name lands on "Quantum", the promise under it on "Schrodinger" (written
// without the umlaut here; the live sheet's own text keeps it), beside the live overview sheet
// (10 Dec 2026, overview@2x.png, page x 420 to 1180, y 170 to 830). Callouts on the words: the
// seven station cards on "seven", the sheet's own "drag, fire and measure" on "drag".

import { still, CALLOUT_CSS } from "./_kit.mjs";

const M = { x: 1073, y: 228, w: 737 };
// page px to screen: the sheet's crop starts at page (420, 170), 0.9697 screen px per page px
const PS = 737 / 760;
const PX = (x) => Math.round(M.x + (x - 420) * PS), PY = (y) => Math.round(M.y + (y - 170) * PS);

export default {
  id: "02",
  css: CALLOUT_CSS("s02") + `
#s02 .nm { position: absolute; left: 116px; top: 236px; font: var(--display-w) 124px/0.98 var(--display); color: var(--ink); white-space: nowrap; }
#s02 .rule { position: absolute; left: 122px; top: 388px; width: 420px; height: 2px; background: var(--ink); transform-origin: 0 50%; }
#s02 .promise { position: absolute; left: 120px; top: 410px; font: italic var(--serif-w) 38px/1.25 var(--serif); color: var(--ink2); white-space: nowrap; }
`,
  html(ctx) {
    const m = still(ctx, "overview@2x.png", { w: 3200, h: 2000 }, { x: 840, y: 340, w: 1520, h: 1320 }, M, { id: "s02-m" });
    // the seven cards, page (457, 475) to (1143, 737); the sheet's line "live as you drag, fire and measure", page y 441
    const cards = { x: PX(452), y: PY(470), w: PX(1148) - PX(452), h: PY(742) - PY(470) };
    const cy = cards.y + Math.round(cards.h / 2), uy = PY(452), ux1 = PX(457), ux2 = PX(692), ly2 = 562;
    return `<div class="nm" id="s02-nm">Quantum Lab</div>
<div class="rule" id="s02-rule"></div>
<div class="promise" id="s02-promise">The Schrodinger equation, solved live.</div>
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" class="cl" id="s02-c1" x="${cards.x}" y="${cards.y}" width="${cards.w}" height="${cards.h}" rx="12"/>
  <path pathLength="100" class="cl" id="s02-l1a" d="M${cards.x - 6} ${cy}H${M.x}"/>
  <path pathLength="100" class="cp" id="s02-l1b" d="M${M.x - 6} ${cy}H${M.x - 360}"/>
  <path pathLength="100" class="cl" id="s02-c2" d="M${ux1} ${uy}H${ux2}"/>
  <path pathLength="100" class="cl" id="s02-l2a" d="M${ux1 - 6} ${uy}H${M.x}"/>
  <path pathLength="100" class="cp" id="s02-l2b" d="M${M.x - 6} ${uy}L${M.x - 66} ${ly2}H${M.x - 360}"/>
</svg>
<div class="callout-label" id="s02-t1" style="right:${1920 - (M.x - 372)}px;top:${cy - 19}px">seven benches</div>
<div class="callout-label" id="s02-t2" style="right:${1920 - (M.x - 372)}px;top:${ly2 - 19}px">drag, fire, measure</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo($("s02-m"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    const q = k.word(seg, "Quantum");
    tl.fromTo($("s02-nm"), { opacity: 0, y: 30, clipPath: "inset(0 0 100% 0)" }, { opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)", duration: 0.7, ease: "power3.out" }, q - 0.1);
    k.strike($("s02-rule"), q + 0.45, 0.7);
    k.rise($("s02-promise"), k.word(seg, "Schrodinger") - 0.1, { y: 14, dur: 0.6 });
    const t1 = k.word(seg, "seven") - 0.1;
    k.draw([$("s02-c1")], t1, 0.55, 0, "power2.inOut");
    k.draw([$("s02-l1a")], t1 + 0.4, 0.12, 0, "power2.out");
    k.draw([$("s02-l1b")], t1 + 0.5, 0.35, 0, "power2.out");
    k.rise($("s02-t1"), t1 + 0.75, { y: 10, dur: 0.45 });
    tl.fromTo([$("s02-c1"), $("s02-l1a"), $("s02-l1b"), $("s02-t1")], { opacity: 1 }, { opacity: 0.0, duration: 0.4, ease: "none", immediateRender: false }, k.word(seg, "drag") - 0.45);
    const t2 = k.word(seg, "drag") - 0.1;
    k.draw([$("s02-c2")], t2, 0.4, 0, "power2.inOut");
    k.draw([$("s02-l2a")], t2 + 0.3, 0.12, 0, "power2.out");
    k.draw([$("s02-l2b")], t2 + 0.4, 0.35, 0, "power2.out");
    k.rise($("s02-t2"), t2 + 0.65, { y: 10, dur: 0.45 });
  },
};
