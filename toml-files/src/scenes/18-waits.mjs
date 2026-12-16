// 18 · It waits to be asked. Everything from 01 is back in its place: the file with the two letters
// the wrong way round, the same words from Black, your line as long as it was, and the question.
// Then the answer takes the question's place, in two lines. The tree stands behind it as a ghost.
// Then where to read more, the writer's credit, and stillness. The counter stays at 1.

import { act } from "./_act.mjs";
import { closeCss, closeHtml } from "./_close.mjs";
import { file, sameAsBefore, stageCss, strip, STRIP, tree, wideCss, wideTerm } from "./_stage.mjs";

export default {
  id: "18",
  css: `${stageCss("#s18")}${wideCss("#s18")}
#s18 #s18-n { left: ${STRIP.x + 4}px; top: 648px; }
#s18 .ans { left: 752px; font-size: 138px; }
${closeCss("#s18")}`,
  html(ctx) {
    return `${tree(ctx, "s18")}
${file("s18")}
${wideTerm("s18")}
<div id="s18-line"><div class="mono-l" id="s18-n">YOUR CODE, week.py</div>${sameAsBefore("s18")}
${strip("s18")}<div class="same-u" id="s18-u"></div></div>
<div class="big ans" id="s18-a0" style="top:232px">It gives no orders.</div>
<div class="big ans lk" id="s18-a1" style="top:384px">It waits to be asked.</div>
${closeHtml("s18")}`;
  },
  motion: act(({ S, k, w, end, tw, show, rise, gone, lit, hold, $, $$ }) => {
    // all of 01, at once and in its place
    hold("#s18-tree", { opacity: 0 });
    tw("#s18-file, #s18-term, #s18-line", { opacity: 0 }, { opacity: 1 }, S + 0.05, 0.4, "none");
    tw("#s18-why", { opacity: 0, y: 26, scale: 0.94, transformOrigin: "0% 80%" }, { opacity: 1, y: 0, scale: 1 }, w("why") - 0.4, 0.5, "back.out(1.5)");
    // because a settings file
    gone("#s18-why, #s18-term", w("Because") + 0.1, 0.4);
    tw("#s18-tree", { opacity: 0 }, { opacity: 0.1 }, w("settings") - 0.2, 1.2, "none");
    [1, 2, 3, 5, 6].forEach((n, i) => lit(n, w("settings") - 0.05 + i * 0.07, w("It") - 0.2 + i * 0.04));
    rise("#s18-a0", w("gives") - 0.12, 26, 0.6);
    rise("#s18-a1", w("It") - 0.12, 26, 0.6);
    // it makes your answer clear, and no more than that
    lit(6, w("makes") - 0.1);
    gone("#s18-line", end - 0.35, 0.45);
    k.rise($("#s18-more"), end + 0.1, { y: 16, dur: 0.7 });
    k.rise($("#s18-url"), end + 0.35, { y: 16, dur: 0.7 });
    k.rise($("#s18-credit"), end + 0.8, { y: 12, dur: 0.8 });
  }),
  sfx(ctx) {
    return [
      { name: "seal", at: ctx.word("why") - 0.02, vol: 0.16 },
      { name: "page", at: ctx.word("Because"), vol: 0.14 },
      { name: "pencil", at: ctx.word("gives") - 0.05, vol: 0.12 },
      { name: "seal", at: ctx.word("asked") - 0.05, vol: 0.26 },
    ];
  },
};
