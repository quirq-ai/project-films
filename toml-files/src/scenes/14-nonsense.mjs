// 14 · Write nonsense. Night. The terminal waits and says nothing. The forty is struck out and
// "banana" typed in its place, with its two quote marks, and on the tree the apple gives way to a
// banana that hangs like a new moon. TOML ticks the line: in quote marks it is a word like any
// other. Black says what it always says (lab/out.txt, part 6). Two notes, four seconds each, one
// after the other. The heading still says balck. The last seconds are the film's poster.

import { act } from "./_act.mjs";
import { cakeSvg, charX, FILE, file, lineY, LOW, moon, moonCss, stageCss, term, theApple, theBanana, thePicker, tree } from "./_stage.mjs";

const Y6 = lineY(6);
export default {
  id: "14",
  css: `${stageCss("#s14")}${moonCss("#s14")}
#s14 .wl { left: 760px; top: 644px; }
#s14 .wn { left: 756px; top: 674px; font-size: 140px; color: var(--ink); }
#s14 .small { top: 834px; }
#s14 .ov .tk { stroke-width: 4; }
#s14 #s14-cur { position: absolute; left: ${LOW.x + 62}px; top: ${LOW.y + 71}px; width: 15px; height: 30px; background: var(--ink); opacity: 0; }
`,
  html(ctx) {
    const p = 'pathLength="100"';
    return `${ctx.fig(9, "OUR TEST. LOCAL RUN, BLACK 24.8.0")}
<div id="s14-moon">${moon("s14")}</div>
${tree(ctx, "s14")}${theApple("s14-apple")}${theBanana("s14-ban")}${thePicker("s14")}
${file("s14")}
<svg class="ov" viewBox="0 0 1920 1080"><path ${p} id="s14-cut" d="M${charX(14) - 5} ${Y6 + 2}H${charX(16) + 5}"/><path ${p} id="s14-q0" d="M${charX(14) - 1} ${Y6 + 18}H${charX(15)}"/><path ${p} id="s14-q1" d="M${charX(21) - 1} ${Y6 + 18}H${charX(22)}"/><path ${p} class="tk" id="s14-t" d="M${FILE.x + FILE.w - 58} ${Y6 + 1}l9 10l18 -22"/></svg>
${term("s14", "LOCAL RUN · BLACK 24.8.0", [["c", "black week.py"], ["", `All done!${cakeSvg("s14-cake")}`], ["", "1 file left unchanged."]])}
<div id="s14-cur"></div>
<div class="mono-l wl" id="s14-wl" data-layout-allow-overlap>A SIMPLE WAY TO FIND OUT</div>
<div class="big wn" id="s14-wn">Write nonsense.</div>
<div class="small" id="s14-sm0">OR ASK BLACK ITSELF: <b>black --verbose</b></div>
<div class="small" id="s14-sm1">WITHOUT QUOTE MARKS, TOML ITSELF REFUSES</div>`;
  },
  motion: act(({ S, w, tw, show, rise, gone, lit, line, hold, step, note, type, fig, $$ }) => {
    fig();
    tw("#s14-term", { opacity: 0, y: 14 }, { opacity: 1, y: 0 }, S + 0.15, 0.5, "power3.out");
    hold("#s14-moon, .G-moon, #s14-ban", { opacity: 0 });
    // the cursor waits: silence
    for (let t = S + 0.7, on = true; t < w("And") - 0.6; t += 0.55, on = !on) step("#s14-cur", t, on ? 0 : 0.85, on ? 0.85 : 0);
    step("#s14-cur", w("And") - 0.55, 0.85, 0);
    // write nonsense
    show("#s14-wl", w("simple") - 0.1, 0.4);
    tw("#s14-wn", { opacity: 0, y: 30 }, { opacity: 1, y: 0 }, w("write") - 0.1, 0.55, "power3.out");
    note("#s14-sm0", w("nonsense") - 0.1, w("nonsense") + 4.1);
    // instead of forty, banana
    lit(6, w("Instead") - 0.1);
    line("#s14-cut", w("forty") - 0.1, 0.25);
    const b = w("banana") - 0.12;
    tw("#s14-l6 .n", { opacity: 1 }, { opacity: 0 }, b - 0.05, 0.12, "none");
    tw("#s14-cut", { opacity: 1 }, { opacity: 0 }, b - 0.05, 0.12, "none");
    tw("#s14-l6 .f", { opacity: 0, clipPath: "inset(-4px 100% -4px 0px)" }, { opacity: 1, clipPath: "inset(-4px 100% -4px 0px)" }, b, 0.02, "none");
    tw("#s14-l6 .f", { clipPath: "inset(-4px 100% -4px 0px)" }, { clipPath: "inset(-4px 0% -4px 0px)" }, b + 0.03, 0.5, "steps(8)");
    // the apple gives way, and the moon comes up
    tw("#s14-apple", { opacity: 1, scale: 1, transformOrigin: "0 0" }, { opacity: 0, scale: 0.5, transformOrigin: "0 0" }, b, 0.3, "power2.in");
    tw("#s14-ban", { opacity: 0, scale: 0.2, transformOrigin: "0 0" }, { opacity: 1, scale: 1, transformOrigin: "0 0" }, b + 0.25, 0.7, "back.out(1.4)");
    tw("#s14-moon", { opacity: 0 }, { opacity: 1 }, b + 0.5, 1.4, "none");
    tw(".G-moon", { opacity: 0 }, { opacity: 0.5 }, b + 0.6, 1.6, "none");
    // in quote marks
    line("#s14-q0", w("quote") - 0.08, 0.2);
    line("#s14-q1", w("marks") - 0.12, 0.2);
    note("#s14-sm1", w("nonsense") + 4.45, w("nonsense") + 8.6);
    // TOML doesn't mind
    line("#s14-t", w("mind") - 0.15, 0.3);
    // and Black says
    type("#s14-r0 .cmd", w("And") - 0.5, 0.55, 13);
    show("#s14-r1", w("all") - 0.08, 0.12);
    line($$("#s14-cake path, #s14-cake circle"), w("all"), 0.4, 0.03);
    show("#s14-r2", w("done") - 0.12, 0.15);
  }),
  sfx(ctx) {
    return [
      { name: "seal", at: ctx.word("write") - 0.02, vol: 0.16 },
      { name: "pencil", at: ctx.word("forty") - 0.08, vol: 0.16 },
      { name: "keys", at: ctx.word("banana") - 0.1, vol: 0.2 },
      { name: "tick", at: ctx.word("quote"), vol: 0.12 },
      { name: "tick", at: ctx.word("marks"), vol: 0.12 },
      { name: "tick", at: ctx.word("mind"), vol: 0.16 },
      { name: "keys", at: ctx.word("And") - 0.45, vol: 0.2 },
      { name: "bell", at: ctx.word("all"), vol: 0.09 },
    ];
  },
};
