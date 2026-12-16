// 01 · All done, and nothing changed. The file takes its place and its last two lines are typed in:
// the heading says balck from the first second, and nobody says so. The program runs, its own words
// come (lab/out.txt, part 2), and your line of code is as long as it was. Then the question, where
// frame 18 will put the answer.

import { act } from "./_act.mjs";
import { file, sameAsBefore, stageCss, strip, STRIP, wideCss, wideTerm } from "./_stage.mjs";

export default {
  id: "01",
  css: `${stageCss("#s01")}${wideCss("#s01")}
#s01 #s01-n { left: ${STRIP.x + 4}px; top: 648px; }
`,
  html(ctx) {
    return `${file("s01")}
${wideTerm("s01")}
<div class="mono-l" id="s01-n">YOUR CODE, week.py</div>${sameAsBefore("s01")}
${strip("s01")}<div class="same-u" id="s01-u"></div>`;
  },
  motion: act(({ S, w, tw, show, rise, type, lit, line, $, $$ }) => {
    tw("#s01-file", { opacity: 0, y: 14 }, { opacity: 1, y: 0 }, S + 0.02, 0.4, "power3.out");
    tw("#s01-strip", { opacity: 0, y: 14 }, { opacity: 1, y: 0 }, S + 0.1, 0.45, "power3.out");
    show("#s01-n", S + 0.3, 0.3);
    // the two lines of the setting
    type("#s01-l5 .t", S + 0.4, 0.6, 12);
    type("#s01-l6 .t", w("setting") - 0.1, 0.7, 16);
    lit(6, w("setting") + 0.5, w("All") - 0.3);
    // the run
    tw("#s01-term", { opacity: 0, y: 14 }, { opacity: 1, y: 0 }, S + 0.2, 0.45, "power3.out");
    type("#s01-cmd", w("run") - 0.05, 0.6, 13);
    show("#s01-r1", w("All") - 0.06, 0.12);
    line($$("#s01-cake path, #s01-cake circle"), w("done") - 0.15, 0.4, 0.03);
    show("#s01-r2", w("says") - 0.1, 0.15);
    // nothing has changed: the whole line, end to end
    tw("#s01-u", { scaleX: 0 }, { scaleX: 1 }, w("nothing") - 0.1, 0.9, "power2.inOut");
    rise("#s01-same", w("nothing") + 0.1, 10, 0.5);
    tw("#s01-why", { opacity: 0, y: 26, scale: 0.94, transformOrigin: "0% 80%" }, { opacity: 1, y: 0, scale: 1 }, w("Why") - 0.2, 0.55, "back.out(1.5)");
  }),
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.seg.start + 0.42, vol: 0.22 },
      { name: "keys", at: ctx.word("setting") - 0.05, vol: 0.2 },
      { name: "keys", at: ctx.word("run"), vol: 0.22 },
      { name: "bell", at: ctx.word("done"), vol: 0.1 },
      { name: "pencil", at: ctx.word("nothing") - 0.05, vol: 0.14 },
      { name: "seal", at: ctx.word("Why") - 0.02, vol: 0.2 },
    ];
  },
};
