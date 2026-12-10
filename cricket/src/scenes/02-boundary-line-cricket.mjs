// 02 · Boundary Line Cricket. The name lands on "Boundary", the promise under it, beside the
// live menu (menu@2x.png, 10 Dec 2026, cropped to its title, overs and three modes). On "bowl",
// "bat" and "watch" the matching mode line is underlined: [1] Full match, bowl first then
// chase; [2] Chase; [3] Watch the AI sides play (hud.gd:217 to :230). The menu's own hyphens
// are product text inside the capture.

import { still, CALLOUT_CSS } from "./_kit.mjs";

const CROP = { x: 1180, y: 630, w: 840, h: 400 }; // menu@2x.png pixels
const M = { x: 930, y: 336, w: 880 };
const s = M.w / CROP.w;
const X = (x) => Math.round(M.x + (x - CROP.x) * s), Y = (y) => Math.round(M.y + (y - CROP.y) * s);
// the three mode lines in menu@2x.png: x from, x to, text centre y
const MODES = [[1383, 1816, 919], [1319, 1880, 955], [1445, 1755, 992]];

export default {
  id: "02",
  css: CALLOUT_CSS("s02") + `
#s02 .callouts { position: absolute; left: 0; top: 0; overflow: visible; }
#s02 .ul { stroke: #b9cdff; stroke-width: 3.2; fill: none; stroke-linecap: round; stroke-dasharray: 100 110; }
#s02 .nm { position: absolute; left: 120px; top: 272px; font: var(--display-w) 100px/1.0 var(--display); color: var(--ink); white-space: nowrap; }
#s02 .nm div { display: block; }
#s02 .rule { position: absolute; left: 124px; top: 516px; width: 380px; height: 2px; background: var(--ink); transform-origin: 0 50%; }
#s02 .promise { position: absolute; left: 122px; top: 540px; font: italic var(--serif-w) 34px/1.3 var(--serif); color: var(--ink2); white-space: nowrap; }
#s02 .mcap { left: ${M.x}px; top: 794px; }
`,
  html(ctx) {
    const m = still(ctx, "menu@2x.png", { w: 3200, h: 1800 }, CROP, M, { id: "s02-m" });
    const lines = MODES.map(([a, b, y], i) => `<path pathLength="100" class="ul" id="s02-u${i + 1}" d="M${X(a) - 4} ${Y(y) + 15}H${X(b) + 4}"/>`).join("\n  ");
    return `${ctx.fig(ctx.seg.fig, "THE MENU · LIVE, 10 DEC 2026")}
<div class="nm" id="s02-nm"><div id="s02-n1" data-layout-allow-overlap>Boundary Line</div><div id="s02-n2" data-layout-allow-overlap>Cricket</div></div>
<div class="rule" id="s02-rule"></div>
<div class="promise" id="s02-promise">A limited-overs match you can<br>bowl, bat or just watch.</div>
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  ${lines}
</svg>
<div class="mcap" id="s02-mcap">THREE MODES · 1 TO 5 OVERS A SIDE</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s02-m"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.04);
    k.rise($("#s02-mcap"), S + 0.6, { y: 6, dur: 0.5 });
    const b = k.word(seg, "Boundary");
    k.rise([$("#s02-n1"), $("#s02-n2")], b - 0.3, { y: 26, dur: 0.8, stagger: 0.18 });
    k.strike($("#s02-rule"), k.word(seg, "Cricket") - 0.05, 0.7);
    k.rise($("#s02-promise"), k.word(seg, "limited-overs") - 0.25, { y: 12, dur: 0.7 });
    ["bowl", "bat", "watch"].forEach((w, i) => k.draw([$(`#s02-u${i + 1}`)], k.word(seg, w) - 0.12, 0.45, 0, "power2.out"));
  },
};
