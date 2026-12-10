// 02 · Kurukshetra. The name lands on "Kurukshetra", the promise under it, beside the live title
// screen (title.png, 10 Dec 2026, 1600x900 at 1x, cropped to its title and day list). On
// "seven" the seven day buttons are underlined one by one: Days 1, 4, 10, 13, 14, 17 and 18
// (scripts/story.gd:18 to :158, hud.gd's title screen).

import { still, CALLOUT_CSS } from "./_kit.mjs";

const CROP = { x: 436, y: 112, w: 728, h: 588 }; // title.png pixels
const M = { x: 1030, y: 214, w: 700 };
const s = M.w / CROP.w;
const X = (x) => Math.round(M.x + (x - CROP.x) * s), Y = (y) => Math.round(M.y + (y - CROP.y) * s);
// the seven day buttons in title.png: text x from, x to, text centre y
const DAYS = [[692, 906, 401], [651, 947, 447], [692, 906, 493], [696, 903, 539], [709, 890, 585], [740, 859, 631], [714, 886, 677]];

export default {
  id: "02",
  css: CALLOUT_CSS("s02") + `
#s02 .callouts { position: absolute; left: 0; top: 0; overflow: visible; }
#s02 .ul { stroke: #ffd98a; stroke-width: 3; fill: none; stroke-linecap: round; stroke-dasharray: 100 110; filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.7)); }
#s02 .nm { position: absolute; left: 116px; top: 300px; font: var(--display-w) 112px/1.0 var(--display); color: var(--ink); white-space: nowrap; }
#s02 .rule { position: absolute; left: 124px; top: 446px; width: 420px; height: 2px; background: var(--ink); transform-origin: 0 50%; }
#s02 .promise { position: absolute; left: 122px; top: 472px; font: italic var(--serif-w) 36px/1.3 var(--serif); color: var(--ink2); white-space: nowrap; }
#s02 .mcap { left: ${M.x}px; top: ${M.y + Math.round(CROP.h * s) + 24}px; }
`,
  html(ctx) {
    const m = still(ctx, "title.png", { w: 1600, h: 900 }, CROP, M, { id: "s02-m" });
    const lines = DAYS.map(([a, b, y], i) => `<path pathLength="100" class="ul" id="s02-u${i + 1}" d="M${X(a) - 3} ${Y(y) + 13}H${X(b) + 3}"/>`).join("\n  ");
    return `${ctx.fig(ctx.seg.fig, "THE TITLE SCREEN · LIVE, 10 DEC 2026")}
<div class="nm" id="s02-nm" data-layout-allow-overlap>Kurukshetra</div>
<div class="rule" id="s02-rule"></div>
<div class="promise" id="s02-promise">A story-driven tower defense across<br>seven days of the Mahabharata war.</div>
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  ${lines}
</svg>
<div class="mcap" id="s02-mcap">SEVEN DAYS OF THE EIGHTEEN, EACH ONE PLAYABLE</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s02-m"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.04);
    k.rise($("#s02-mcap"), S + 0.6, { y: 6, dur: 0.5 });
    const n = k.word(seg, "Kurukshetra");
    k.rise($("#s02-nm"), n - 0.3, { y: 26, dur: 0.8 });
    k.strike($("#s02-rule"), n + 0.35, 0.7);
    k.rise($("#s02-promise"), k.word(seg, "story-driven") - 0.25, { y: 12, dur: 0.7 });
    const sv = k.word(seg, "seven") - 0.1;
    for (let i = 1; i <= 7; i++) k.draw([$(`#s02-u${i}`)], sv + (i - 1) * 0.11, 0.35, 0, "power2.out");
  },
};
