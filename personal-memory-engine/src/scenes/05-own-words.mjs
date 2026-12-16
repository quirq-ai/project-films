// 05 Your own words, not a summary. The card as it was typed, above an example of a summary
// that kept the daughter and lost the hour. Next week needs the hour.

import { css, house, homeLabel, card, mini, REMARK } from "./_parts.mjs";
import { TRAY } from "../../assets/plates/src/house-geo.mjs";

export default {
  id: "05",
  css: `
${css("#s05")}
#s05 .under { fill: none; stroke: var(--link); stroke-width: 4; stroke-linecap: round; stroke-dasharray: 100 110; }
#s05 .sum { position: absolute; left: 1000px; top: 590px; width: 806px; height: 152px; }
#s05 .sum svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
#s05 .sum .b { fill: color-mix(in oklab, var(--surface) 55%, transparent); stroke: var(--ink2); stroke-width: 2; stroke-dasharray: 9 7; }
#s05 .sum p { position: absolute; left: 24px; font: var(--serif-w) 38px/1.2 var(--serif); color: var(--ink2); white-space: nowrap; }
#s05 .hole { position: absolute; left: 24px; top: 86px; width: 344px; height: 46px; border: 2px dashed var(--link); border-radius: 4px; text-align: center; font: 500 26px/42px "JetBrains Mono", monospace; color: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(2, "YOUR OWN WORDS, NOT A SUMMARY")}
${house(ctx, "s05", { on: ["door", "tray"], under: { tray: mini({ me: true, x: TRAY[0], y: TRAY[1] - 6, w: 44, h: 30 }) }, hide: ["night", "light", "hands3", "row0", "row1", "row2", "row3", "row4"] })}
${homeLabel("s05")}
<div class="tag" id="s05-k1" style="left:1000px;top:208px">KEPT: WHAT YOU TYPED</div>
${card({ id: "s05-card", me: true, x: 1000, y: 246, w: 806, h: 226, date: "2 JUNE 2026", lines: REMARK, size: 53 })}
<svg class="ov" viewBox="0 0 1920 1080"><path class="under" pathLength="100" id="s05-u" d="M1021,372q110,7 222,2t204,1"/></svg>
<div class="tag" id="s05-k2" style="left:1000px;top:552px">NOT KEPT: A SUMMARY (EXAMPLE)</div>
<div class="sum" id="s05-sum"><svg viewBox="0 0 806 152"><path class="b" d="M1,1H775L805,31V151H1Z"/></svg><p id="s05-st" style="top:28px">Has a daughter who goes to school.</p><div class="hole" id="s05-hole">?</div></div>
<div class="say hot" id="s05-need" style="left:1000px;top:772px;font-size:36px">next week you'll need the part it left out</div>`;
  },
  motion(tl, S, T, k, seg) {
    const { $ } = k, w = (x, n) => k.word(seg, x, n);
    k.fade($("#s05 .fig"), S + 0.05, 0.3);
    k.rise($("#s05-card"), S + 0.1, { y: 14, dur: 0.5 });
    k.rise($("#s05-k1"), S + 0.2, { y: 8, dur: 0.5 });
    k.fade([$("#s05-sum"), $("#s05-k2")], S + 0.5, 0.6);
    tl.fromTo($("#s05-st"), { clipPath: "inset(0 100% -10% 0)" }, { clipPath: "inset(0 0% -10% 0)", duration: 0.9, ease: "none" }, w("summary") - 0.1);
    k.fade($("#s05-hole"), w("guess") - 0.15, 0.35);
    k.draw([$("#s05-u")], w("need") - 0.2, 0.6, 0);
    k.rise($("#s05-need"), w("need") - 0.05, { y: 12 });
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("summary") - 0.05, vol: 0.16 }, { name: "pencil", at: ctx.word("need") - 0.2, vol: 0.14 }];
  },
};
