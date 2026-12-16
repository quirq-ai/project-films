// 06 · Where TOML stops. The key arrives with "a number": pears are words, the apple is a number.
// Each line gets its tick, because nothing is wrong (lab/out.txt, part 1: Python's own reader takes
// it without a word). Then a line is drawn along the ground: its work ends there. The last second
// is quiet, with the fruit hanging where nobody is.

import { act } from "./_act.mjs";
import { FILE, file, lineY, stageCss, theApple, thing, tree } from "./_stage.mjs";
import { apple, pear } from "../../assets/plates/src/grow.mjs";
import { GROUND, WALL } from "../../assets/plates/src/tree-geo.mjs";

export default {
  id: "06",
  css: `${stageCss("#s06")}
#s06 .cap { bottom: auto; top: 604px; }
#s06 .cap .cap-unit { font-size: 22px; letter-spacing: 4px; }
#s06 .th.k { transform: scale(.82); transform-origin: 0 0; }
#s06 .kl { font-size: 42px; }
#s06 #s06-g { stroke-width: 5; }
#s06 #s06-lab { right: ${1920 - WALL.x1}px; top: ${GROUND + 30}px; color: var(--link); font-size: 22px; }
#s06 .tk { stroke-width: 4; }
`,
  html(ctx) {
    const p = 'pathLength="100"';
    return `${ctx.fig(3, "PYTHON'S OWN READER, LOCAL RUN")}
${tree(ctx, "s06")}${theApple("s06-apple")}
${file("s06")}
<svg class="ov" viewBox="0 0 1920 1080">${[1, 2, 3, 5, 6].map((n, i) => `<path ${p} class="tk" id="s06-t${i}" d="M${FILE.x + FILE.w - 58} ${lineY(n) + 1}l9 10l18 -22"/>`).join("")}<path ${p} id="s06-g" d="M${WALL.x0 - 4} ${GROUND}H${WALL.x1}"/></svg>
${ctx.cap("s06", { big: "0", unit: "errors", title: "Nothing is wrong", line: "as far as TOML can tell" })}
<div id="s06-k0">${thing("s06-kp", 802, 704, pear(""), "k")}<div class="ser kl" style="left:858px;top:742px">a word</div></div>
<div id="s06-k1">${thing("s06-ka", 1092, 704, apple(""), "k fruit")}<div class="ser kl lk" style="left:1156px;top:742px">a number</div></div>
<div class="mono-l" id="s06-lab">TOML'S WORK ENDS HERE</div>`;
  },
  motion: act(({ S, T, k, w, tw, lit, line, rise, gone, show, hold, $, $$ }) => {
    hold("#s06-l6 .hl", { opacity: 1 });
    gone("#s06-l6 .hl", w("nothing") - 0.2, 0.3);
    // what it knows: a word, a word, a number
    rise("#s06-k0", w("knows") - 0.1, 14, 0.5);
    rise("#s06-k1", w("number") - 0.12, 14, 0.5);
    const a = $("#s06-apple");
    tw(a, { scale: 1, transformOrigin: "0 0" }, { scale: 1.13, transformOrigin: "0 0" }, w("number") - 0.08, 0.2, "power2.out");
    tw(a, { scale: 1.13 }, { scale: 1 }, w("number") + 0.14, 0.45, "power2.inOut");
    // nothing is wrong
    k.capBlock("s06", S + 0.05);
    [0, 1, 2, 3, 4].forEach((i) => line("#s06-t" + i, w("far") - 0.05 + i * 0.36, 0.26));
    // but its work ends here
    line("#s06-g", w("work") - 0.15, 0.9);
    rise("#s06-lab", w("ends") - 0.05, -10, 0.45);
    // a tree can't hand out its own fruit
    tw(".tree", { opacity: 1 }, { opacity: 0.5 }, w("tree") - 0.1, 0.7, "none");
    tw("#s06-k0, #s06-k1, .cap, .ov .tk", { opacity: 1 }, { opacity: 0.35 }, w("tree") - 0.1, 0.7, "none");
  }),
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("number"), vol: 0.18 },
      ...[0, 1, 2, 3, 4].map((i) => ({ name: "tick", at: ctx.word("far") + i * 0.36, vol: 0.09 })),
      { name: "pencil", at: ctx.word("work") - 0.1, vol: 0.2 },
      { name: "seal", at: ctx.word("ends"), vol: 0.22 },
    ];
  },
};
