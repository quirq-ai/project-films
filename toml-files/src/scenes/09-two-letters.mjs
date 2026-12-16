// 09 · Two letters. Its real questions (lab/out.txt, part 2), each on a slip: the first two large,
// the two about the project's Python version small and dim. Then the heading is taken out of the
// file and read letter by letter, and only now is anything said about it: two rings, and the arrows
// between them.

import { act } from "./_act.mjs";
import { bigCss, bigPlate, BIG, file, letterX, stageCss, theApple, thePicker, tree } from "./_stage.mjs";

const cx = (i) => letterX(i) + BIG.cw / 2, cy = BIG.y + BIG.h / 2;
export default {
  id: "09",
  css: `${stageCss("#s09")}${bigCss("#s09")}
#s09 .q { position: absolute; left: 120px; width: 560px; box-sizing: border-box; border: 2px solid var(--ink); border-radius: 8px; background: var(--surface); display: flex; align-items: center; justify-content: space-between; padding: 0 28px; font: 600 38px/1 "JetBrains Mono", monospace; color: var(--ink); box-shadow: 0 22px 40px -28px rgba(28,27,24,.45); white-space: nowrap; }
#s09 .q em { font: italic var(--serif-w) 54px/1 var(--serif); }
#s09 .q.s { height: 58px; font-size: 18px; font-weight: 500; padding: 0 16px; border-width: 1.5px; color: var(--ink2); box-shadow: none; } #s09 .q.s em { font-size: 25px; }
`,
  html(ctx) {
    const p = 'pathLength="100"', a = cx(1), l = cx(2);
    return `${ctx.fig(5, "ITS REAL QUESTIONS. LOCAL RUN, BLACK 24.8.0")}
${tree(ctx, "s09")}${theApple("s09-apple")}${thePicker("s09")}
${file("s09")}
<div class="q" id="s09-q0" style="top:570px;height:96px"><span>tool?</span><em id="s09-y0">yes</em></div>
<div class="q" id="s09-q1" style="top:682px;height:96px"><span>tool.black?</span><em id="s09-y1">no</em></div>
<div class="q s" id="s09-q2" style="top:794px;width:176px"><span>project?</span><em>yes</em></div>
<div class="q s" id="s09-q3" style="top:794px;left:312px;width:368px"><span>project.requires-python?</span><em>no</em></div>
${bigPlate("s09")}
<svg class="ov" viewBox="0 0 1920 1080" style="stroke-width:5"><ellipse ${p} id="s09-r1" cx="${a}" cy="${cy + 18}" rx="66" ry="74"/><ellipse ${p} id="s09-r2" cx="${l}" cy="${cy}" rx="68" ry="96"/></svg>`;
  },
  motion: act(({ S, w, tw, show, rise, gone, lit, hot, line, hold, $, $$ }) => {
    tw("#s09-tree", { opacity: 0.3 }, { opacity: 1 }, S + 0.1, 0.6, "none");
    // the slips come down one by one, and their answers on the words
    const slip = (s, at, r, to) => tw(s, { opacity: 0, y: -26, rotation: r }, { opacity: to || 1, y: 0, rotation: 0 }, at, 0.45, "power3.out");
    slip("#s09-q0", w("wrote") - 0.1, -2);
    slip("#s09-q1", w("wrote") + 0.15, 2);
    slip("#s09-q2", w("wrote") + 0.4, -2, 0.62);
    slip("#s09-q3", w("wrote") + 0.5, 2, 0.62);
    tw("#s09-y0", { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1 }, w("Yes") - 0.08, 0.3, "back.out(2)");
    hot("tool", w("Yes") - 0.1, w("No") - 0.2);
    hot("toolT", w("Yes") - 0.1, w("No") - 0.2);
    tw("#s09-y1", { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1 }, w("No") - 0.08, 0.3, "back.out(2)");
    // the hoop stays empty, and shakes its head once
    const no = w("No") - 0.05;
    [[0, -12, 0.14], [-12, 12, 0.22], [12, -6, 0.2], [-6, 0, 0.16]].reduce((t, [a, b, d]) => { tw("#s09 .pk", { x: a }, { x: b }, t, d, "sine.inOut"); return t + d; }, no);
    // look at the heading again
    lit(5, w("heading") - 0.1);
    tw("#s09-q0, #s09-q1", { opacity: 1 }, { opacity: 0.4 }, w("again") - 0.1, 0.5, "none");
    tw("#s09-q2, #s09-q3", { opacity: 0.62 }, { opacity: 0.3 }, w("again") - 0.1, 0.5, "none");
    line("#s09-lead", w("again") - 0.15, 0.55);
    tw("#s09-bp", { opacity: 0, scaleX: 0.9, transformOrigin: "0 50%" }, { opacity: 1, scaleX: 1 }, w("again") + 0.15, 0.4, "power3.out");
    // ("a" is also a word earlier in the line, so the letter is the second one)
    ["B", "A", "L", "C", "K"].forEach((c, i) => tw("#s09-c" + i, { opacity: 0, y: 26 }, { opacity: 1, y: 0 }, w(c, c === "A" ? 1 : 0) - 0.12, 0.32, "back.out(1.8)"));
    // two letters have changed places
    line("#s09-r1", w("Two") - 0.1, 0.5);
    line("#s09-r2", w("letters") - 0.1, 0.5);
    tw("#s09-c1, #s09-c2", { color: "var(--ink)" }, { color: "var(--link)" }, w("Two") - 0.05, 0.4, "none");
  }),
  sfx(ctx) {
    return [
      { name: "page", at: ctx.word("wrote") - 0.05, vol: 0.16 },
      { name: "tick", at: ctx.word("Yes"), vol: 0.18 },
      { name: "lock", at: ctx.word("No") - 0.05, vol: 0.16 },
      { name: "pencil", at: ctx.word("again") - 0.1, vol: 0.18 },
      ...["B", "A", "L", "C", "K"].map((c) => ({ name: "tick", at: ctx.word(c, c === "A" ? 1 : 0) - 0.05, vol: 0.16 })),
      { name: "pencil", at: ctx.word("Two") - 0.05, vol: 0.2 },
      { name: "pencil", at: ctx.word("letters") - 0.05, vol: 0.18 },
    ];
  },
};
