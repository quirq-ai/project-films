// 10 · It really was all done. One ruler for three numbers. Forty, which nobody asked for, still
// hangs on the wall. Black has a number of its own in its basket, 88 (its default; lab/out.txt,
// part 2 and const.py). Your line is 85 characters long, so it ends before the mark.

import { act } from "./_act.mjs";
import { cakeSvg, CHAR, file, RULE, ruler, stageCss, strip, STRIP, theApple, thePicker, thing, tree } from "./_stage.mjs";
import { apple } from "../../assets/plates/src/grow.mjs";

const X40 = CHAR(40), X85 = CHAR(85), X88 = CHAR(88), N85 = 1500, B = STRIP.y + STRIP.h;
export default {
  id: "10",
  css: `${stageCss("#s10")}
#s10 #s10-a88 { transform: scale(.8); }
#s10 #s10-t88 text { fill: var(--ink); stroke: var(--surface); stroke-width: 9; paint-order: stroke; stroke-linejoin: round; }
#s10 .pit { height: 730px; -webkit-mask-image: none; mask-image: none; }
#s10 .num { top: 792px; width: 160px; text-align: center; font-size: 84px; }
#s10 .of { top: 824px; }
#s10 .ok { position: absolute; left: 120px; top: 788px; width: 470px; height: 90px; box-sizing: border-box; border-radius: 12px; background: var(--ink); color: var(--bg); display: flex; align-items: center; padding-left: 32px; font: 500 36px/1 "JetBrains Mono", monospace; white-space: pre; }
#s10 .ok .cake { width: 150px; height: 66px; margin-left: 22px; }
#s10 .ov .ink { stroke: var(--ink); }
`,
  html(ctx) {
    const p = 'pathLength="100"';
    return `${ctx.fig(6, "THREE NUMBERS ON ONE RULER")}
${tree(ctx, "s10")}${theApple("s10-apple")}${thePicker("s10", thing("s10-a88", 1680, 524, apple("88", { leafy: false })))}
${thing("s10-t88", 1680, 524, `<text x="0" y="74" text-anchor="middle" font-size="50" class="display">88</text>`)}
${file("s10")}
<div class="mono-l" id="s10-n" style="left:${STRIP.x + 4}px;top:612px">YOUR CODE, week.py</div>
${ruler("s10")}${strip("s10")}
<svg class="ov" viewBox="0 0 1920 1080"><path ${p} id="s10-m40" d="M${X40} ${RULE.y + 24}V${B + 16}"/><path ${p} class="ink" id="s10-m88" d="M${X88} ${RULE.y + 14}V${B + 16}"/><path ${p} class="ink" id="s10-m85" d="M${STRIP.x + STRIP.tx} ${B - 12}H${X85}V${B + 6}H${N85}V${B + 18}"/></svg>
<div class="big num lk" id="s10-40" style="left:${X40 - 80}px">40</div><div class="mono-l of lk" id="s10-l40" style="left:${X40 + 54}px">NOBODY ASKED</div>
<div class="mono-l of" id="s10-l85" style="right:${1920 - N85 + 50}px">YOUR LINE</div><div class="big num" id="s10-85" style="left:${N85 - 80}px">85</div>
<div class="mono-l of" id="s10-l88" style="right:${1920 - X88 + 46}px">THE DEFAULT</div><div class="big num" id="s10-88" style="left:${X88 - 80}px">88</div>
<div class="ok" id="s10-ok">All done!${cakeSvg("s10-cake")}</div>`;
  },
  motion: act(({ S, w, tw, show, rise, lit, line, hold, hang, fig, $, $$ }) => {
    fig();
    tw("#s10-strip, #s10-rule", { opacity: 0, y: 26 }, { opacity: 1, y: 0 }, S + 0.1, 0.55, "power3.out", { stagger: 0.08 });
    show("#s10-n", S + 0.4, 0.3);
    // nobody asked for your forty
    lit(6, w("asked") - 0.05, w("Black") - 0.1);
    line("#s10-m40", w("forty") - 0.3, 0.4);
    rise("#s10-40", w("forty") - 0.12, 14, 0.45);
    show("#s10-l40", w("forty") + 0.15, 0.35);
    hang("#s10-apple", w("forty") - 0.1, 6);
    // its own number comes out of its own basket
    tw("#s10-a88", { y: 110, opacity: 0 }, { y: 0, opacity: 1 }, w("own") - 0.1, 0.6, "back.out(1.5)");
    show("#s10-t88", w("own") + 0.3, 0.25);
    show("#s10-l88", w("default") - 0.1, 0.35);
    line("#s10-m88", w("eighty-eight") - 0.2, 0.4);
    rise("#s10-88", w("eighty-eight") - 0.1, 14, 0.45);
    // your line ends before it
    line("#s10-m85", w("long") - 0.1, 1.2);
    show("#s10-l85", w("line") - 0.05, 0.35);
    rise("#s10-85", w("eighty-five") - 0.12, 14, 0.45);
    // so it was all done
    tw("#s10-ok", { opacity: 0, y: 16 }, { opacity: 1, y: 0 }, w("really") - 0.1, 0.45, "power3.out");
    line($$("#s10-cake path, #s10-cake circle"), w("all") - 0.1, 0.4, 0.03);
  }),
  sfx(ctx) {
    return [
      { name: "page", at: ctx.seg.start + 0.15, vol: 0.16 },
      { name: "pencil", at: ctx.word("forty") - 0.2, vol: 0.14 },
      { name: "seal", at: ctx.word("own") + 0.15, vol: 0.2 },
      { name: "pencil", at: ctx.word("eighty-eight") - 0.05, vol: 0.18 },
      { name: "pencil", at: ctx.word("long"), vol: 0.2 },
      { name: "bell", at: ctx.word("all"), vol: 0.1 },
    ];
  },
};
